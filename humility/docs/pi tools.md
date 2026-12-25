# pi builtin tools

the four builtin tools of `@earendil-works/pi-coding-agent` (upstream `pi-mono`):
`read`, `write`, `edit`, `bash`. this document covers how each one actually works
and why it was built that way. sources are at the bottom.

the guiding rule of the project is "if i don't need it, it won't be built".
frontier models already understand what a coding agent is from training, so the
whole system prompt plus tool definitions stay under ~1000 tokens. the four tools
are the ones the author considers sufficient for an effective coding agent.

## contract

each tool is a factory that takes the working directory and options and returns a
`ToolDefinition`:

```ts
type ToolDefinition = {
  name: string,                 // "read", "write", "edit", "bash"
  label: string,
  description: string,          // shown to the model with the schema
  parameters: JsonSchema,       // args the model must send
  outputSchema?: JsonSchema,
  promptSnippet?: string,       // one line for the system prompt tool list
  promptGuidelines?: string[],  // rules for the system prompt
  prepareArguments?: (input: unknown) => unknown, // fix common mistakes before validation
  executionMode?: "sequential" | "parallel",
  execute: async (toolCallId, params, signal?, onUpdate?, ctx?) => AgentToolResult,
}
```

arguments:

```ts
read  { path: string, offset?: number, limit?: number }  // offset is 1-based
write { path: string, content: string }
edit  { path: string, edits: { oldText: string, newText: string }[] }
bash  { command: string, timeout?: number }              // seconds, no timeout by default
```

two structural ideas recur:

- tools do their work through a small `*Operations` object (`ReadOperations`,
  `EditOperations`, ...). the default uses local disk and a local shell. swap it
  and the same tool works over ssh or in a container.
- tools run in parallel by default. mutations to the same file are serialized by
  a per-file queue (below).

default-enabled set is `read`, `bash`, `edit`, `write`. `grep`, `find`, `ls`,
`powershell` exist but are off unless turned on. rationale: bash can already run
`grep`/`rg`/`find`, so the dedicated read-only tools only matter when you want a
session that cannot run arbitrary commands (`pi --tools read,grep,find,ls`).

a tool reports failure by throwing. the loop turns the throw into an error result
the model can read and retry. `bash` is the exception: a non-zero exit returns a
normal result marked `isError` so the output is preserved alongside it.

## output truncation

all text output is bounded by two limits, whichever is hit first:

```
DEFAULT_MAX_LINES = 2000
DEFAULT_MAX_BYTES = 50 * 1024   // 50KB
```

```ts
type TruncationResult = {
  content: string,
  truncated: boolean,
  truncatedBy: "lines" | "bytes" | null,
  totalLines: number,
  outputLines: number,
  firstLineExceedsLimit: boolean, // head cut only: line 1 alone is too big
  lastLinePartial: boolean,       // tail cut only: end of one huge line
}
```

`truncateHead` keeps the start (used by `read`, where the start of a file is what
you want) and never returns half a line:

```
fn truncateHead(content, { maxLines = 2000, maxBytes = 50KB })
  lines = content.split("\n")            // trailing newline does not count
  if lines.count <= maxLines and bytes(content) <= maxBytes: return content, truncated=false
  if bytes(lines[0]) > maxBytes: return "", firstLineExceedsLimit=true
  kept = []
  for line from the first while kept.count < maxLines:
    if bytes(kept) + bytes(line) + 1 > maxBytes: truncatedBy = "bytes"; break
    kept.add(line)
  return kept.join("\n"), truncated=true
```

`truncateTail` keeps the end (used by `bash`, where errors and final results come
last), and cuts on a utf-8 character boundary when a single huge line has to be
partial:

```
fn truncateTail(content, { maxLines = 2000, maxBytes = 50KB })
  if content fits both limits: return content, truncated=false
  kept = []
  for line from the last while kept.count < maxLines:
    if bytes(kept) + bytes(line) + 1 > maxBytes:
      if kept is empty: kept = [last maxBytes of this line]; lastLinePartial = true
      break
    kept.unshift(line)
  return kept.join("\n"), truncated=true
```

## read

reads a text file or an image. text is cut from the head, and the trailing note
tells the model which `offset` to use next, so a large file is read in chunks
instead of blowing the context window.

```
async fn read.execute(id, { path, offset, limit }, signal, _, ctx)
  absolutePath = resolveReadPathAsync(path, ctx.cwd)
    // also tries macOS name variants, e.g. the narrow space in "Screenshot 10.42 AM.png"
  check the file is readable                                 // -> ops.access
  if the file is an image:                                   // by bytes, not extension
    return [text note, image]                                // resized to fit the model
      // the note says so too if the model cannot see images
  lines = file as text, split on "\n"
  start = offset - 1, or 0
  if start >= lines.count: throw Error("Offset <offset> is beyond end of file (<n> lines total)")
  selected = lines from start, at most limit of them if set
  cut = truncateHead(selected)
  if cut.firstLineExceedsLimit:
    return "[Line <n> is <size>, exceeds 50.0KB limit.
             Use bash: sed -n '<n>p' <path> | head -c 51200]"
  if cut.truncated:
    return cut.content + "\n\n[Showing lines <a>-<b> of <total>. Use offset=<b+1> to continue.]"
  if limit stopped before the end:
    return selected + "\n\n[<k> more lines in file. Use offset=<next> to continue.]"
  return selected
```

why these choices:

- head, not tail. the beginning of a file is the useful part when orienting.
- never half a line. a partial line is a bad anchor for later edits, so a single
  oversized first line gets a `sed` hint instead of a truncated fragment.
- continuation notes, not silent cuts. the model learns the exact `offset` for the
  next call from the result itself.
- image detection by bytes. extension is unreliable.

## write

creates or replaces a whole file, creating parent directories as needed.

```
async fn write.execute(id, { path, content }, signal, _, ctx)
  absolutePath = resolveToCwd(path, ctx.cwd)   // expands ~ and strips a leading @
  return withFileMutationQueue(absolutePath, fn():
    throw if aborted
    create the parent folders                  // -> ops.mkdir
    throw if aborted
    write content to the file                  // -> ops.writeFile
    throw if aborted
    return "Successfully wrote to <path>")
```

the signal is checked after each step rather than rejecting from an abort
listener. rejecting early would release the file queue while a write is still in
flight, letting a second mutation read a half-written file.

## file mutation queue

tools run in parallel, so two `edit` calls on one file could both read the old
content and the second write would erase the first. every mutation to the same
real file waits for the previous one; different files still run concurrently.

```
async fn withFileMutationQueue(filePath, fn)
  key = realpath(filePath), or the resolved path if the file does not exist yet
    // a symlink and its target are one file, so they share one queue
  previous = fileMutationQueues[key] or done
  mine = promise resolved when fn finishes
  fileMutationQueues[key] = previous.then(mine)
    // registrations go through one global chain, so two calls cannot both read
    // the old queue before either one adds itself
  await previous
  try: return fn()
  finally:
    resolve mine                                   // next change to this file starts
    if fileMutationQueues[key] is still this chain: remove it
```

## edit

changes a file by exact text replacement. no line numbers, no patches: the model
sends the old text and the new text. line endings and a utf-8 bom are preserved.

```
async fn edit.execute(id, input, signal, _, ctx)
  if input.edits is empty:
    throw Error("Edit tool input is invalid. edits must contain at least one replacement.")
  absolutePath = resolveToCwd(input.path, ctx.cwd)
  return withFileMutationQueue(absolutePath, fn():
    if the file cannot be read and written:
      throw Error("Could not edit file: <path>. Error code: <code>.")
    raw = file as text
    bom, text = split off a UTF-8 byte-order mark     // the model never types an invisible BOM
    ending = "\r\n" if the first line ends that way, else "\n"
    text = text with every line ending as "\n"
    before, after = applyEditsToNormalizedContent(text, input.edits, path)
    write bom + after with ending restored
    return "Successfully replaced <n> block(s) in <path>.",
           details: { diff, patch, firstChangedLine }) // for the terminal, not the model
```

### applyEditsToNormalizedContent

finds every `oldText` in the original file, validates them all, and only then
replaces. one bad edit means no edit is written (all-or-nothing).

```
fn applyEditsToNormalizedContent(content, edits, path)
  for each edit: if oldText is empty: throw "oldText must not be empty in <path>."
  usesFuzzy = any oldText is not found as-is, but is found after normalizeForFuzzyMatch
  base = normalizeForFuzzyMatch(content) if usesFuzzy else content
  matches = []
  for each edit, i:
    find oldText in base                       // exact first, then normalized
    if not found:
      throw "Could not find edits[i] in <path>. The oldText must match exactly
             including all whitespace and newlines."
    if it occurs more than once:
      throw "Found <k> occurrences of edits[i] in <path>. Each oldText must be unique. ..."
    matches.add(i, where, length, newText)
  sort matches by position
  if two matches overlap:
    throw "edits[a] and edits[b] overlap in <path>. Merge them into one edit or ..."
  if usesFuzzy:
    newContent = rewrite only the lines the matches touch; copy every other line unchanged
  else:
    newContent = replace the matches, last one first   // earlier offsets stay valid
  if newContent == content:
    throw "No changes made to <path>. ..."
  return { baseContent: content, newContent }
```

`normalizeForFuzzyMatch` strips trailing spaces per line and maps smart quotes,
unicode dashes, and special spaces to plain ascii. exact match is always tried
before fuzzy. every `oldText` is matched against the original file, never against
the result of an earlier edit, so multi-edit calls are position-independent.

### prepareEditArguments

runs before schema validation and repairs shapes some models emit:

```
fn prepareEditArguments(input)
  if input.edits is a JSON string:
    input.edits = parse it (or [parsed object])   // opus 4.6 / glm-5.1 send edits as a string
  else if input.edits is a single { oldText, newText } object:
    input.edits = [input.edits]
  if input has top-level oldText and newText:      // legacy one-edit form
    move them into input.edits
  return input
```

this is the general fix-common-mistakes hook: cheap normalization instead of
failing a call and burning a round trip.

## bash

runs a command and returns combined stdout and stderr, cut from the tail. the
terminal gets updates at most every 100ms while it runs.

```
async fn bash.execute(id, { command, timeout }, signal, onUpdate, ctx)
  command = commandPrefix + "\n" + command, if a prefix is set
  env = shell environment plus PI_SESSION_ID, PI_SESSION_FILE, PI_PROVIDER,
        PI_MODEL, PI_REASONING_LEVEL          // unless exposeSessionEnvironment is false
  apply spawnHook?(command, cwd, env)         // an extension may change all three
  output = new OutputAccumulator("pi-bash")
  try:
    exitCode = ops.exec(command, cwd, onData = output.append, signal, timeout, env)
  catch "aborted": throw Error(<output so far> + "\n\nCommand aborted")
  catch "timeout:<s>": throw Error(<output so far> + "\n\nCommand timed out after <s> seconds")
  if exitCode is null: throw Error(<output> + "\n\nCommand terminated without an exit code")
  snapshot = output.snapshot()                // truncateTail of what it kept
  text = snapshot.content or "(no output)"
  if snapshot was cut:
    text += "\n\n[Showing lines <a>-<b> of <total>. Full output: <temp file>]"
  if exitCode is not 0:
    return text + "\n\nCommand exited with code <exitCode>", isError = true
  return text
```

### createLocalShellOperations

the default `exec`: starts the shell in its own process group, kills the whole
tree on abort or timeout, and normalizes a signal-killed shell to `128 + signal`.

```
async fn exec(command, cwd, { onData, signal, timeout, env })
  if cwd does not exist:
    throw Error("Working directory does not exist: <cwd>\nCannot execute bash commands.")
  child = spawn shell with command, detached on non-windows
  child.stdout / child.stderr -> onData
  on timeout or abort: killProcessTree(child)     // shell and every process it started
  exitCode = wait for child
  if aborted: throw "aborted"
  if timed out: throw "timeout:<s>"
  return exitCode, or 128 + signal number
```

killing the process tree matters because a shell can spawn servers, watchers, or
build daemons that would otherwise keep the pipes open and leak.

### OutputAccumulator

collects output with bounded memory. it keeps only the recent tail in memory and,
once output passes either limit, spills everything to a temp file so the model can
read the full output later.

```
class OutputAccumulator
  append(chunk):
    decode chunk as UTF-8, keeping a character split across chunks for the next one
    tail += text
    if tail > 200KB: keep only last 100KB          // memory stays bounded
    count lines and bytes
    if over 2000 lines or 50KB:
      open temp file $TMPDIR/pi-bash-<random>.log (readable only by you)
      write the chunk to it (copy earlier chunks in when the file opens)
    else: keep the chunk in memory
  snapshot() -> { content, truncation, fullOutputPath }
    truncation = truncateTail(tail) with totals of the whole output
    return truncation.content, truncation, temp file path if any
```

why: unlimited command output would OOM or flood the context window. keeping the
tail keeps errors and final status, and the temp file preserves the rest on demand
without paying for it up front. this is the same progressive-disclosure idea used
elsewhere in pi.

## nested tool calls

some tools call other tools while they run, through `ctx.executeTool()`. the
`codemode` tool does this for model-written scripts; the loop never sees those
inner calls directly. each one runs through the loop's own pipeline, so
`beforeToolCall` and `afterToolCall` still apply.

```
async fn NestedToolCallRunner.execute(callerId, name, args, options)
  scope = scopes[callerId], or a new one with its own NestedCallRecorder
  toolCall = { id: callerId + "/" + scope.nextId, name, arguments: args }  // "call_7/1"
  record = scope.recorder.start(toolCall)
  emit tool_execution_start{ ..., parentToolCallId: callerId }
  if sequential run, or tool.executionMode == "sequential":
    wait for the earlier exclusive nested call to finish
  outcome = host.runToolCall(toolCall, ...)   // with the session's hooks
  scope.recorder.finish(record, outcome.isError, its text)
  add outcome.result.usage to the recorder
  emit tool_execution_end{ ..., parentToolCallId: callerId }
  return outcome                              // a failed tool is isError, never a throw
```

the record keeps at most 256 calls and 32KB of arguments; larger arguments are
omitted and the record is marked incomplete.

## extension points

the same factory shape is what makes pi extensible without core changes:

- `*Operations` objects: replace disk/shell with ssh, a container, or anything.
- `spawnHook(command, cwd, env)`: an extension can rewrite all three for any
  shell call, used for sandboxing or remote execution.
- `exposeSessionEnvironment`: toggles `PI_*` env vars in bash.
- re-register a builtin under the same name to override only its rendering while
  delegating execution to the original implementation.
- `promptSnippet` / `promptGuidelines`: per-tool lines merged into the system
  prompt, e.g. edit's "keep edits[].oldText as small as possible while still
  being unique in the file."

## why it works this way

the design is deliberately contrarian and the reasoning is consistent:

- minimal toolset. models are rl-trained to understand coding agents and have
  seen read/write/edit schemas before. pi's system prompt plus all four tool
  definitions fit under ~1000 tokens, versus 10k+ for claude code. less context
  spent on instructions leaves more for the actual problem, and the model does
  not need the extra text. terminal-bench results (opus 4.5) back this up: the
  minimal harness is competitive.
- bash is the universal tool. instead of a tool per operation, pi exposes one
  shell. grep, find, ls, git, curl, tmux, debuggers all come for free. the
  built-in read-only tools are opt-in for restricted sessions, not the default.
- progressive disclosure. oversized output goes to a temp file, large files are
  paged with offset/limit, and external capabilities are just cli tools with a
  readme the agent reads on demand. the token cost is paid only when used.
- observability over orchestration. no sub-agents (spawn `pi --print` via bash if
  you must, or better, gather context in its own session), no background bash
  (use tmux), no plan mode (write a PLAN.md), no built-in todos (write a TODO.md),
  no mcp (13-18k tokens of tool definitions dumped per session; wrap servers as
  cli tools). hidden state and hidden delegation are hard to debug and steer.
- yolo by default. once an agent can read data, execute code, and reach the
  network, permission prompts are theater. pi assumes the user knows what they
  are doing; run it in a container if you want isolation.
- correctness where it is cheap. all-or-nothing edits, uniqueness checks, exact
  match before fuzzy, symlink-aware serialization, bom and line-ending
  preservation, process-tree kill, bounded memory. these prevent silent data loss
  and wasted round trips without complicating the model-facing api.

the whole thing is built as a small, inspectable core: simple predictable tools,
full visibility into every interaction, and a session format you can post-process.

## sources

- what i learned building an opinionated and minimal coding agent,
  mario zechner, 2025-11-30:
  https://www.mariozechner.at/posts/2025-11-30-pi-coding-agent/
- tools, inside pi (hanyu liu), pseudocode for the four tools:
  https://hanyuliu.me/inside-pi/coding-agent/tools.html
- built-in tools, earendil-works/pi deepwiki:
  https://deepwiki.com/earendil-works/pi/2.4-built-in-tools
- pi cli docs (tool selection, default tools):
  https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/cli.md
- source: packages/coding-agent/src/core/tools/ (read.ts, write.ts, edit.ts,
  bash.ts, truncate.ts, file-mutation-queue.ts, output-accumulator.ts)
