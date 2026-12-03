# pi-better-edit

research notes on **`pi-better-edit`**, a pi extension that replaces the default
`read` / `edit` file tools (and adds `undo_last_edit`) with hash-anchored,
MVCC-backed line addressing.

sources:

- local install `~/.pi/agent/npm/node_modules/pi-better-edit` (v2.22.0) — README,
  `src/`, `prompts/`, live store schema
- web: `pi.dev/packages/pi-better-edit`, `github.com/Rianico/pi-better-edit`,
  `cdn.jsdelivr.net/npm/pi-better-edit@2.21.2/src/...`
- this repo: `docs/pi agent tools.md` (comparison baseline)

> [!NOTE] This session already runs it. The `read` / `edit` / `undo_last_edit`
> tools described in the system prompt are `pi-better-edit`'s, not pi's built-ins.
> it is pinned in `~/.pi/agent/npm/package.json` (`"pi-better-edit": "2.22.0"`)
> and its state store is live at
> `~/.local/state/pi-better-edit/hash-store.sqlite` (17 MB).

## 1. what it is

- package `pi-better-edit@2.22.0`, MIT, author `rianico`, ~4.7k downloads/mo.
- an **extension**, not a library. `package.json` declares
  `"pi": { "extensions": ["./dist/index.js"] }`, so `pi install npm:pi-better-edit`
  loads it on startup with zero config.
- peer deps: `@earendil-works/pi-coding-agent >= 0.75.0`, `pi-tui`, `typebox`.
  runtime deps: `diff`, `file-type`, `unbash`, `xxhash-wasm`, optional `web-tree-sitter`.
- Node >= 24.
- it registers three tools under the same names pi uses, so it *replaces* the
  built-ins: `read`, `edit`, `undo_last_edit`.

entry point (`index.ts`, the manifest target):

```ts
export default function (pi: ExtensionAPI): void {
  regRead(pi, { spanProvider: createReadSpanProvider() })
  regEdit(pi)
  regEditUndo(pi)
  registerWriteHook(pi)         // write tool is hooked, not replaced
  registerSearchHook(pi)        // bash grep/rg view interception seam
  registerLensCommand(pi)
  attachIOBridgeAdapter()       // pi-lens read-before-edit bridge
  const session = createStoreSession()
  pi.on("session_start", () => session.attach())
  pi.on("session_start", hooks.onSessionStart)
  pi.on("tool_result", hooks.onToolResult)
  registerJanitorHooks(pi, { afterShutdownPass: () => session.detach() })
}
```

## 2. core idea

the README's framing: **context space is the scarce resource, host compute is
free**. so move verification, coordinate tracking, snapshotting and alignment off
the model and into the runtime.

- **$O(R)$ payloads** — an edit emits two 4-char anchors plus the replacement
  text, never the surrounding unchanged code. classic `str_replace` needs
  $O(S+R)$.
- **0-token auto-rebase** — a formatter, a git checkout, or a concurrent edit
  that shifts lines around the target is absorbed host-side; the model does not
  re-read or retry.
- **fail-closed, reject-and-serve** — when a target *is* contested, the edit is
  refused, the file is left byte-identical, and the refusal returns fresh
  `HASH│content` rows so the retry needs no separate `read`.
- the README cites an arXiv preprint (`arXiv:2607.12713`) claiming 22%–58%
  generated-token savings, and TokDrift (`arXiv:2510.14972`) to argue 4-char
  base62 anchors tokenise stably where numeric line prefixes fragment.

## 3. tools and schemas

### read

serves each line as `HASH│content`; the 4-char hash is the edit anchor.

```ts
read({
  file: string,
  windows?: Array<
    { offset?: number, limit?: number }        // 1-indexed, limit default 50
  | { around_anchor: string, radius?: number } // radius default 10
  >,                                            // max 16 windows
  mode?: "served" | "verbatim" | "outline",     // default "served"
})
```

- `served` (default) grants an active **lease** on every returned row — across
  all windows, so disjoint regions can be edited in one follow-up call.
- `verbatim` returns plain text with no anchors and **is not capped by the line
  budget** (for prose you will not edit).
- `outline` serves only symbol declaration lines as point anchors (tree-sitter
  via optional `web-tree-sitter` + grammars in the state root); caller `windows`
  are ignored.
- lines over pi's `DEFAULT_MAX_BYTES` (50 KB) become an unservable placeholder
  rather than blowing context.
- PNG/JPG/GIF/WebP come back as image attachments; binary and directories are
  rejected.

typebox (`src/read.ts:130`): `windows` items are a `Type.Union` of an anchor
window and an offset window, with `additionalProperties: false` and
`maxItems: 16`.

### edit

```ts
edit({
  file: string,
  edits: Array<{
    anchor_from: string,   // bare 4-char anchor, inclusive lower bound
    anchor_to: string,     // inclusive upper bound
    at?: "in-place" | "before" | "after",   // default in-place
    text?: string,         // payload: bare content, "" deletes in place
    text_ref?: { anchor_from, anchor_to, file?, mode: "copy" | "cut" },
  }>,                                        // 1..32 items
  mode?: "general" | "literal",              // default general
  dry_run?: boolean,
})
```

payload contract (`src/payload-contract.ts`):

- flat, discriminator-free: exactly one of `text` / `text_ref` per item; both or
  neither is refused naming the keys.
- `text` is verbatim, splits on `\n`. `""` deletes the range in place; with
  `before`/`after` an empty `text` is a **no-op insert** (`[W_NOOP_INSERT]`).
- `at` must be `"in-place"` (not `in_place`); `before`/`after` require a
  single-line resolved target.
- `text_ref` copies bytes of another **served span**. `mode` is mandatory:
  `"copy"` keeps the source, `"cut"` also retires it. `file` may name another
  served file (a "foreign-source" ref); a foreign `cut` commits insert +
  source retirement as one correlated transaction.
- **EOF rule**: `at: "after"` on the last anchor splices before the file's own
  trailing newline, adding/removing no terminator. `text: "P"` on `a\nb\n`
  gives `a\nb\nP\n`; on `a\nb` gives `a\nb\nP` (still unterminated).
- batches are atomic: every item validates before the first rename; a failure
  writes nothing. `EDITS_MAX_ITEMS = 32`.
- `dry_run: true` validates anchors/leases and computes the diff without
  writing, recording undo, or moving leases.

### undo_last_edit

```ts
undo_last_edit({ path: string })
```

- restores the previous content at the **effective EOL**, plus the original
  anchors.
- backed by snapshot-pinned `file_undo` rows; survives restarts.
- refuses `[E_UNDO_STALE]` if the file changed externally after the edit.

## 4. data model (the MVCC store)

`src/hash-store.ts` + `src/snapshot-store/` own one SQLite DB per state root
(`${XDG_STATE_HOME:-~/.local/state}/pi-better-edit/hash-store.sqlite`, WAL mode).
live schema from the installed store:

```sql
file_snapshots(snapshot_id, path, snapshot_hash, line_count, created_at,
               committed, anchor_generation, stat_key, UNIQUE(path, snapshot_hash))
line_lineage(snapshot_id, line_number, line_id, canon_hash, anchor, raw_hash,
             PRIMARY KEY(snapshot_id, line_number))
line_id_counters(path PRIMARY KEY, next_id)
served_leases(session_id, file_path, anchor, line_id, canon_hash,
              served_snapshot_hash, served_line_number, updated_at, retired_at,
              PRIMARY KEY(session_id, file_path, anchor))
served_session_meta(session_id, file_path, reported, outline_folds, hashes,
                    blocked_hashes, epoch_id, updated_at,
                    PRIMARY KEY(session_id, file_path))
file_undo(path, session_id, content, bom, ending, effective_ending,
          pre_image_mixed, hashes, result_content, snapshot_hash,
          transaction_id, raw_pre, anchor_generation, updated_at,
          PRIMARY KEY(session_id, path))
cut_intent(txn_id, target_path, created_at, direction)
meta(key, value)
```

the three ideas the schema encodes:

1. **content-addressed snapshots** (`file_snapshots`) — every modification
   commits a snapshot keyed by content checksum, so state is reproducible.
2. **coordinate-independent identity** (`line_lineage.line_id`) — a line keeps a
   monotonic integer id as its line number moves. anchors bind to the id, not
   the position, which is what makes formatter/exterior-shift tolerance work.
3. **session-keyed leases** (`served_leases`) — the grant is
   `(session_id, file_path, anchor)`. nothing crosses sessions.

constants (`src/constants.ts`):

| constant | value | meaning |
| --- | --- | --- |
| `SERVED_MAX_LINES` | 200_000 | per-call served memory budget (anchors+text) |
| `MAX_READ_WINDOWS` | 16 | windows per read result |
| `EDITS_MAX_ITEMS` | 32 | items per edit batch |
| `SERVED_TTL_MS` | 7 days | lease TTL pinning a snapshot |
| `SERVED_ROWS_CAP` | 150 | dense serve budget |
| `SEARCH_MAX_MATCHES` / `SEARCH_MAX_TOTAL_ROWS` | 50 / 150 | above this bash search passes through raw |
| `BASH_SEARCH_MAX_FILES` / `WALK_MAX_FILES` | 10 / 200 | multi-file / recursive bounds |
| `DIFF_REMOVED_CAP` / `_EDGE` | 6 / 2 | long deletion renders head+tail |
| `MAX_BYTES` | 100 MB | file admission |
| `NOOP_LOOP_THRESHOLD` | 3 | identical edit 3x ⇒ `[E_NOOP_LOOP]` |

### anchor generation (`src/hashline/hash-identity.ts`)

1. **raw-byte identity** — an anchor derives from the line's *raw* bytes
   (ADR-0013), so a whitespace change rotates that line's anchor. the frozen
   28-code-point whitespace class (ADR-0002) is *not* the identity any more; it
   is the alignment/verification digest.
2. **xxHash32 + base62** — hash the raw line seeded with the file's canonical
   absolute path, project into 4 chars of `[A-Za-z0-9]`. all-digit spellings are
   reserved (so anchors never look like line numbers), leaving
   `62^4 - 10^4 = 14,766,336` per file.
3. **coprime probing** — duplicate/colliding lines probe with stride
   `62^2 + 62 + 1 = 3907` (coprime with the space), so every line in a file gets
   a *unique* anchor. exhaustion → `[E_LARGE_FILE]`.

canon is trim-only (`CANON_VERSION = 4`): strip one leading and one trailing run
of the frozen whitespace class, never an interior run. `canonDigest(line)`
(`String(xxh32(canon(line)))`) is what `line_lineage.canon_hash` and
`served_leases.canon_hash` store; `rawDigest` is the separate exact-bytes digest
used to prove a homogeneous run holds one spelling.

## 5. resolution and rebase

`src/hashline/lease-resolve.ts`, `resolve.ts`, `patience-pairing.ts`,
`src/mutation-engine/pipeline.ts`:

- **on-demand CAS materialization** — the current disk state is materialized and
  checked against the latest committed lineage.
- **Patience LIS alignment** (`pairSnapshots`, `pairLineage`) — `O(m log m)`
  unique-pin backbone with a bounded DP fallback (`computeLCSPaths`,
  `pairingScanBudget`) and minimal-displacement tie-breaking, so a duplicate line
  keeps its identity.
- **homogeneous-run ordinal carry** (`carryHomogeneousRuns`) extends pairing over
  runs of identical lines using raw digests.
- **working-buffer rebase** — a multi-item batch rebases each item against the
  preceding item's delta before applying, in reverse offset order.
- **span contiguity gate** — the interior of the target span is asserted not
  torn; this is what drives span mode below.
- **WAL lineage commit** — the final snapshot + lease updates commit atomically.

what happens when the file moves under you (from the README):

| change between `read` and `edit` | outcome |
| --- | --- |
| whitespace / re-indent only | **applied** with the pre-rewrite anchor |
| lines inserted above target | **applied** with the pre-rewrite anchor |
| token change on the target line | `[E_TARGET_LOST]`, file untouched |
| NBSP → space on target line | applied (canon survives) |
| ZWSP → space on target line | `[E_TARGET_LOST]` (canon moves) |

the rule: a rewrite is free when the target line's **canon** does not move. the
anchor moves with the bytes; the lease follows the `line_id`.

## 6. span mode, errors, warnings

`edit.span_mode` (env `PI_BETTER_EDIT_SPAN_MODE`), default `hint`:

- **hint** — an unserved interior line does not block the edit. the diff shows
  an empty gutter for rows never served, folds long unserved runs
  (`- ... [12 lines deleted (3 unserved)] ...`), and the applied warning
  `[MODEL] [W_UNSERVED_INTERIOR]` names the unserved file lines once.
- **strict** — refused before any write, rowless, as
  `[MODEL] [E_UNSERVED_RANGE] Strict span mode refused the edit to <path>: 3 of the 9 file lines it replaces were never served.`
  plus `Unserved file lines: 4-6`. file stays byte-identical; read those lines
  then retry.

domain rejections (`[E_*]`, the notable ones):

| code | meaning |
| --- | --- |
| `E_BAD_PAYLOAD` | schema violation |
| `E_MALFORMED_ANCHOR` | not a bare 4-char base62 token |
| `E_UNKNOWN_ANCHOR` / `E_FOREIGN_ANCHOR` | no lease this session / anchor served for another file |
| `E_STALE_ANCHOR` | anchor no longer resolves to its leased identity |
| `E_STALE_RANGE` | a line in range changed on disk, or a boundary was never served |
| `E_UNVERIFIED_RANGE` | one boundary retired while the surviving bound is live and unshifted |
| `E_UNSERVED_RANGE` | strict mode, unserved interior |
| `E_TARGET_LOST` | identity deleted/reordered without stable bounds |
| `E_SUSPICIOUS_TEXT` | replacement line starts with an anchor prefix (fix: `mode: "literal"`) |
| `E_BATCH_ABORT` | overlapping spans in one batch |
| `E_NOOP_LOOP` | same edit 3× without change |
| `E_EMPTY_RANGE`, `E_NOT_FOUND`, `E_ACCESS`, `E_UNSUPPORTED_FILE`, `E_LOSSY_TEXT` | file-level guards |
| `E_UNDO_STALE` / `E_UNDO_UNAVAILABLE` / `E_UNDO_REVERT_FAILED` | undo guards |
| `E_LARGE_FILE`, `E_INTERNAL_INVARIANT`, `E_UNKNOWN` | limits / internal |

applied warnings (`[W_*]`): `W_NEVER_SERVED_SHAPE`, `W_SERVED_PREFIX_MISMATCH`,
`W_REVERSED_ANCHORS` (auto-swapped), `W_UNICODE_LITERAL`, `W_LITERAL_BYPASS`,
`W_NOOP`, `W_NOOP_INSERT`, `W_EOL_REWRITTEN`, `W_UNSERVED_INTERIOR`.
read warning: `W_MIXED_EOL` (a page served a file with mixed terminators).

the messages are deliberately *state*, not just error text: a rejection that
serves rows **grants leases**, so the model repairs in one turn.

## 7. features

- **formatter insensitivity** — reindent/reformat, operator spacing, and
  line-ending style are all free between read and edit; the lease survives.
- **invisible-codepoint disclosure** — when an edit drops a code point from a
  frozen disclosure set, a caret sub-row names class, Unicode name and column
  (`▲ [col 13: U+00A0 NO-BREAK SPACE removed]`). rows stay byte-faithful;
  permissive, not preventive (ADR-0009).
- **selection-range note** — a read header names the enclosing structural blocks
  of the window's first line, e.g.
  `[app.py (lines 250-264 of 2698 total; in class Flask > method parse_args (span 230-290))]`.
  setting `read.selectionRange`, default on; failures log to `selection-range.log`.
- **bash view interception** (`registerSearchHook`, `src/bash-view-*`,
  `src/bash-*`): pure views/searches (`cat`, `cat -n`, `nl -ba`, `head`, `tail`,
  `sed -n`, `grep`, `rg`, `rg --files`) are rewritten from raw stdout into
  `HASH│content` rows under a `[Bash view: <file> (...)]` header, and the rows
  carry leases, so the next edit needs no read. display tails (`cat -A`, `od -c`,
  `xxd`, `hexdump -C`), context windows (`grep -A/-B/-C`), and verified compound
  chains also serve. over-cap searches, pipelines with transforms, errors,
  stderr, and unverified compounds pass through **byte-identical** (ADR-0006,
  ADR-0033, ADR-0048).
- **MVCC multi-session** — leases keyed by session; concurrent edits to other
  regions auto-rebase; contention fails closed with fresh rows. resuming a
  session (`pi -c`) keeps the session id, so old anchors stay valid. the README
  still warns against running concurrent agents on the same workspace and
  recommends per-agent `git worktree`s.
- **pi-lens bridge** — mirrors every served line and mutation to
  `pi-lens:io-bridge`, satisfying its read-before-edit guard without extra reads.
- **EOL config** — `eol` = `AUTO|LF|CRLF|CR` (env `PI_BETTER_EDIT_EOL`). `AUTO`
  uses the file's dominant terminator (ties → LF, then CRLF, then CR); mixed
  files warn `[W_MIXED_EOL]`; a write that changes terminators warns
  `[W_EOL_REWRITTEN]`; undo restores the effective EOL, not the original mixture.
  `write` is untouched.
- **lifecycle** — `session_shutdown` runs a janitor pass and detaches; the store
  keeps leases/snapshots/undo. a host calling raw `AgentSession.dispose()` must
  `await releaseHashStore({ force: true })` (exported from the package root)
  (ADR-0020).

## 8. comparison

### vs pi's default read/edit (see `docs/pi agent tools.md`)

| | pi default | pi-better-edit |
| --- | --- | --- |
| read addressing | plain text + line numbers in notes | `HASH│content` with session leases |
| read slicing | `offset`/`limit` | up to 16 disjoint windows, `around_anchor`, `mode` |
| edit payload | `{path, edits:[{oldText,newText}]}` | `{file, edits:[{anchor_from,anchor_to,text\|text_ref,at}]}` |
| edit matching | exact then fuzzy | exact anchor→`line_id` resolution, never fuzzy |
| stale handling | error text, model re-reads | reject-and-serve fresh rows, 1-turn repair |
| formatter drift | fuzzy may save you, may mis-match | canon rebase, fails closed on token change |
| concurrency | `withFileMutationQueue` per realpath | per-session MVCC leases + WAL commit |
| undo | none | `undo_last_edit`, persistent |
| cross-file | none | `text_ref` copy/cut, correlated cut txn |
| batch | many edits, all-or-nothing | up to 32, atomic, working-buffer rebase |

### vs this repo (humility)

humility has **no** anchor/edit layer at all (`source/extension/`), so every
advantage above is absent: no edit tool, whole-file `write`, whole-file `read`,
no truncation, no leases, no undo, no concurrency guard (`docs/pi agent tools.md`
§5). the pi-better-edit model is the richest reference if a line-addressed edit
path is ever added here: the minimal viable subset would be read→anchors,
anchor→line lookup, uniqueness, and a fail-closed range check.

## 9. local install facts

- package dir: `~/.pi/agent/npm/node_modules/pi-better-edit` (full `src/` ships;
  `dist/` is the bundled entry).
- pinned in `~/.pi/agent/npm/package.json` alongside `pi-bar`, `pi-usage-widget`,
  `pi-web-access`.
- state root: `~/.local/state/pi-better-edit/` — `hash-store.sqlite` (17 MB),
  `-wal`/`-shm`, `diagnostics.log`, `selection-range.log`, `.migration-v1`,
  `grammars/` (tree-sitter `.wasm` for outline mode).
- settings root: `${PI_CODING_AGENT_DIR:-~/.pi/agent}/extensions/pi-better-edit/settings.json`
  (global) or `.pi/agents/pi-better-edit/settings.json` (project);
  `PI_BETTER_EDIT_CONFIG_DIR` relocates both.
- slash commands: `/pi-better-edit settings`, `/pi-better-edit bash-view ...`,
  `/pi-better-edit lens ...`.
- served prompts live in `prompts/*.md` and are loaded into tool description +
  guidelines; e.g. `read.md` teaches the outline workflow (>200 lines → outline,
  span <150 lines in one call, 60-line window for bigger functions).

## 10. caveats

- the arXiv token-savings and tokenizer figures are the README's own claims;
  they were not independently verified here.
- `pi.dev` and `github.com` fetches were blocked by the local proxy
  (fake-IP SSRF guard), so the web side is search-snippet + jsdelivr source;
  the local v2.22.0 install is the authoritative source used above.
- the README's links to `docs/adr/*` and `docs/reference/*` are **not shipped**
  in the npm package (files list is `dist,index.ts,src,prompts,README.md,LICENSE`),
  so ADR references here are only as complete as the README's summaries.
