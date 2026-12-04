# pi agent tools vs this repo

notes on the default `read` / `write` / `edit` / `bash` tools of the pi coding agent
(`@earendil-works/pi-coding-agent`), their schema and implementation, and how they
compare to the tools loaded in `source/extension/` here.

sources consulted:

- local install `~/.bun/install/global/node_modules/@earendil-works/pi-coding-agent/dist/core/tools/*.js`
  (v1.6.0): `read.js`, `write.js`, `edit.js`, `edit-diff.js`, `bash.js`,
  `output-accumulator.js`, `truncate.js`, `file-mutation-queue.js`, `path-utils.js`
- web: `github.com/earendil-works/pi` `packages/coding-agent/src/core/tools/*`,
  `hanyuliu.me/inside-pi/coding-agent/tools.html`, `pidocs.site` built-in tools
- this repo: `source/extension/{read,write,bash}.ts`, `source/backend/tools.ts`,
  `source/utility/{file,subprocess}.ts`

## 1. tool contract

### pi: `ToolDefinition`

pi tools are full definitions, not just a schema + fn:

```ts
{
  name, label,
  description,                      // shown to the model
  promptSnippet, promptGuidelines,  // folded into the system prompt
  parameters,                       // typebox Type.Object -> JSON schema
  outputSchema,                     // structured result for codemode/programmatic callers
  constrainedSampling: { type: "json_schema", strict: "prefer" },
  prepareArguments,                 // repair malformed model args before validation
  renderShell,
  execute(toolCallId, params, signal, onUpdate, ctx) {
    return { content: [{ type: "text", text }], details, structuredContent, isError }
  },
  ...renderers,                     // TUI rendering
}
```

`wrapToolDefinition` converts a `ToolDefinition` into the runtime `AgentTool`
(`dist/core/tools/tool-definition-wrapper.js`). key points:

- `signal: AbortSignal` is a real first-class argument. tools must observe it.
- `onUpdate` streams partial output while the tool runs.
- `ctx` carries `cwd`, the model, `sessionManager`, `thinkingLevel`, etc.
- `execute` returns `content` blocks; a failed tool either throws (the runtime marks
  the result as an error) or returns `isError: true` (bash does this for non-zero exit).
- `details` / `structuredContent` carry machine-readable results (truncation info,
  diff, full output path) that the model text does not repeat.

### this repo: `tool_definition`

`source/backend/tools.ts` is a simple registry:

```ts
type tool_definition = {
  name: string
  description: string
  parameters: Record<string, any>   // plain JSON schema
  fn(options, append, finish): any
}
```

`load()` stores into a map, `list_tools()` maps to OpenAI's
`{ type: 'function', function: { name, description, parameters } }`, `call_tool()`
looks the tool up and runs `fn`. `append({ content })` streams a delta,
`finish({ content, error })` settles the message.

differences that matter:

| | pi | this repo |
|---|---|---|
| schema source | typebox, validated + `prepareArguments` repair | hand-written JSON schema, no validation/repair |
| abort | `signal` passed in and checked after each await | none; `run_command` only has a timeout kill |
| streaming | `onUpdate` throttled (bash: 100ms) | `append` on every chunk, no throttle |
| errors | throw (or `isError`), message text only | `finish({ content: String(error), error })`, error object kept |
| result detail | `details` + `structuredContent` | only `content` |
| prompt metadata | snippet/guidelines injected | description only |

## 2. schemas

pi (typebox → JSON schema):

```jsonc
// read
{ "path": "string", "offset": "number?", "limit": "number?" }   // offset 1-indexed
// write
{ "path": "string", "content": "string" }
// edit
{ "path": "string",
  "edits": [ { "oldText": "string", "newText": "string" } ] }
// bash
{ "command": "string", "timeout": "number?" }                   // seconds, no default
```

this repo:

```jsonc
// read
{ "path": "string" }
// write
{ "path": "string", "content": "string" }
// bash
{ "command": "string", "timeout": "number?", "cwd": "string?" } // timeout default 60
```

no `edit` tool exists here. the only way to change a line is to `write` the whole
file again.

pi's `edit` also repairs model mistakes in `prepareEditArguments`: `edits` sent as a
JSON string, a single edit object instead of a one-element array, or the legacy
top-level `{ oldText, newText }` are all normalized into `edits[]`.

## 3. per-tool implementation

### read

pi (`dist/core/tools/read.js`):

1. `resolveReadPathAsync` — resolves against `ctx.cwd`, expands `~`, strips a leading
   `@`, and retries macOS filename variants (AM/PM narrow no-break space, NFD,
   curly quote).
2. `ops.access` to check readability.
3. `detectImageMimeType` — if the bytes are an image (jpg/png/gif/webp/bmp) it returns a
   text note plus an image block; `processImage` resizes to the model's limits and notes
   when the model cannot see images.
4. text: `startLine = offset - 1`. lines come from either a streaming reader
   (`selectLinesFromStream`, bounded memory: only the lines `truncateHead` would show are
   kept, the rest are counted) or, for unusual ranges, a whole-file buffer.
5. `offset` past the end throws `Offset N is beyond end of file (M lines total)`.
6. result text:
   - first line over the byte cap:
     `[Line N is 1.2MB, exceeds 50.0KB limit. Use bash: sed -n 'Np' path | head -c 51200]`
   - truncated: `content` + `[Showing lines a-b of total. Use offset=b+1 to continue.]`
     (adds `(50.0KB limit)` when the byte limit was hit)
   - user `limit` stopped early: `[k more lines in file. Use offset=next to continue.]`

this repo (`source/extension/read.ts` + `source/utility/file.ts`):

- `read_file` resolves a **relative** path, rejects absolute paths, `~`, and `\0`, then
  resolves `realpath` of both cwd and the target to block `..`/symlink escape.
- returns `readFile(path, 'utf8')` in full.
- no offset/limit, no images, **no truncation at all**. a 100MB log read is returned as
  one tool message and blown into the context.

### write

pi: `resolveToCwd` (absolute/`~` allowed), then `withFileMutationQueue(path, ...)`:
`mkdir -p` the parent, `writeFile`, return `Successfully wrote to <path>`.

this repo: `write_file` does the same containment checks as read, `mkdir -p`, then
`writeFile`, and returns `wrote <N> chars to <path>`.

gap: no mutation queue. two parallel writes to one file can interleave; pi serializes
them per realpath so a symlink and its target share one queue.

### bash

pi (`dist/core/tools/bash.js`):

- `createShellToolDefinition` with `OutputAccumulator`.
- command runs in `ctx.cwd` (no `cwd` parameter), `spawn(shell, [...args, command])`,
  detached on unix, its own process group.
- timeout is optional and validated: `> 0`, finite, max `2147483647`ms. on timeout (or
  abort) `killProcessTree(pid)` kills shell *and* descendants.
- stdout/stderr stream into the accumulator; `onUpdate` is throttled to
  `BASH_UPDATE_THROTTLE_MS = 100`.
- exit code: `0` → ok; non-zero → content + `Command exited with code N` and
  `isError: true`; killed by signal → `128 + signal`; missing → 1.
- abort → `...\n\nCommand aborted`; timeout → `...\n\nCommand timed out after N seconds`
  (plus a note if the shell had already exited and only background processes kept the
  pipes open, #11613).
- `structuredContent` = `{ output, truncated, full_output_path?, exit_code, wall_time_seconds }`,
  where `output` may be up to `1MB` with an omission marker.

this repo (`source/extension/bash.ts` + `source/utility/subprocess.ts`):

- `spawn(command, { cwd, shell: true, env })`, `cwd` defaults to `homedir()` and can be
  overridden by the model.
- `timeout` defaults to 60s; on timeout it sets `timed_out` and `child.kill('SIGTERM')`.
  only the shell process is killed, not the process tree.
- `output += text` keeps the **entire** output in memory; `append(text)` is called for
  every chunk with no throttle and no cap.
- result: `result.output`, or `result.output + "\ntimed out after Ns"`. no exit code is
  reported, and a non-zero exit is not an error.

### edit

pi (`dist/core/tools/edit.js` + `edit-diff.js`), exact-text replacement:

- `access` R_OK|W_OK, read file, `splitBom`, `normalizeToLF`, then
  `applyEditsToNormalizedContent`.
- every `oldText` must be unique in the original content; multiple edits are all matched
  against the same original and must not overlap, otherwise the call is rejected
  (`Found N occurrences ...`, `edits[i] ... overlap ...`, `oldText must not be empty`).
- matching is exact first, then **fuzzy**: NFKC, trailing whitespace stripped, smart
  quotes → `'`/`"`, dashes → `-`, unicode spaces → ` `. fuzzy hits are widened back to
  whole lines and overlaid on the original, so untouched lines keep their bytes and CRLF.
- if the result equals the input, it is an error (`No changes made ...`).
- the diff is computed **before** writing (`generateEditDiff`) and returned in `details`,
  so the model sees the patch; the write is inside `withFileMutationQueue`.
- returns `Successfully replaced N block(s) in <path>.`

this repo: no edit tool, no diff, no fuzzy matching, no mutation queue.

## 4. truncation and failure behaviour

the constants (`dist/core/tools/truncate.js`):

```ts
DEFAULT_MAX_LINES   = 2000
DEFAULT_MAX_BYTES   = 50 * 1024      // 50KB
GREP_MAX_LINE_LENGTH = 500            // per grep match line
```

two independent limits, whichever hits first. output never contains half a line except
one documented bash edge case.

**`truncateHead`** (read): keep the *start*. if line 1 alone is over the byte cap, return
empty content with `firstLineExceedsLimit: true`. otherwise collect complete lines until
the line count or byte count is exceeded.

**`truncateTail`** (bash): keep the *end*, where errors and the final result are. walks
lines backwards. if not even one line fits, it keeps the last `maxBytes` of that single
line cut on a UTF-8 boundary (`lastLinePartial: true`), and the note becomes
`[Showing last 8.0KB of line 42 (line is 12.0MB). Full output: /tmp/pi-bash-....log]`.

`truncateLine` caps a grep match line at 500 chars with a `... [truncated]` suffix;
`sliceHead`/`sliceTail` never split a surrogate pair.

**`OutputAccumulator`** bounds bash memory:

- keeps a decoded tail; when it grows past `maxRollingBytes * 2` (= 200KB) it trims to
  the last `maxRollingBytes` (= 100KB).
- once total output passes 2000 lines / 50KB it opens
  `$TMPDIR/pi-bash-<hex>.log` (mode `0600`, flag `wx`) and copies the buffered chunks in,
  so the model can read the full output later.
- `snapshot()` runs `truncateTail` on the tail and reports the *whole* output's
  `totalLines`/`totalBytes`, so the note is truthful: `[Showing lines a-b of total.
  Full output: <path>]`.
- `readFullOutput(1MB)` returns head+tail around `[... N bytes omitted ...]` for
  programmatic callers.

### this repo's behaviour

`source/utility/subprocess.ts` accumulates everything:

```ts
child.stdout.on('data', (chunk) => { let text = String(chunk); output += text; append(text) })
child.stderr.on('data', (chunk) => { let text = String(chunk); output += text; append(text) })
```

there is no line cap, no byte cap, no temp file, and no partial-line handling. a command
that prints hundreds of MB will exhaust memory in `output`, stream every chunk to the
websocket, and push the whole thing into the model context. `read` has the same problem
(`readFile` verbatim).

failures here are returned as a normal result: `finish({ content: String(error), error })`.
the surface is still marked as an error through the `error` field on the message, but the
model-visible text is just the `String(error)`. pi instead throws a clean, actionable
message and marks `isError`, and keeps structured `details` (truncation ranges, diff,
full-output path) beside it.

## 5. summary of gaps

1. **no truncation** in `read` or `bash`: unbounded memory and context. port
   `truncateHead` / `truncateTail` and the continuation / full-output notes. this is the
   most valuable single change.
2. **no `edit` tool**: whole-file rewrites are expensive and race-prone. pi's exact-text
   replacement with uniqueness checks and a returned diff is the model.
3. **no abort propagation**: `run_command` ignores the generation abort except via timeout.
   pi threads `signal` through and kills the process tree.
4. **no mutation queue**: concurrent writes to one file can lose data. pi keys a queue by
   `realpath`.
5. **bash timeout differs**: pi has no default and validates the range; here it defaults to
   60s and can only kill the shell.
6. **no output throttling / details / structured content**: every chunk is broadcast;
   pi throttles updates and exposes `details`/`structuredContent`.
7. **schema is unchecked**: pi validates and repairs arguments (`prepareArguments`);
   here `parameters` is only sent to the provider.
