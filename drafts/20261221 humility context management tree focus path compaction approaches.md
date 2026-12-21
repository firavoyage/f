# how does pi agent store threads

December 19, 2026

### how does pi agent store threads

In the **Pi coding agent**, conversation threads—natively called **sessions**—are stored  \[Highlight start\] locally on your filesystem as append-only **JSONL files organized as a tree structure** \[Highlight end\] . Depending on whether you are using core Pi or a multi-agent extension, storage differs slightly. [](https://pi.dev/packages/pi-threading)

#### Core Pi Agent Storage (Default)

By default, Pi saves every session directly to your home directory without requiring a database. [](https://www.youtube.com/watch?v=gTeujlv8qK0)

* **File Path.** Sessions are saved under `~/.pi/agent/sessions/--<working-directory>--/<timestamp>_<uuid>.jsonl`, where the working directory path is encoded into the folder name (for example, `--Users-name-project--`).
* **Tree Structure via JSONL.** Each line in the `.jsonl` file is a standalone JSON object representing a message, tool call, or event. Every entry includes an `id`, a `parentId`, a role, content, and a timestamp. [](https://rohitghumare.com/blog/inside-the-pi-harness/)
* **Branching & Compaction.** Because entries point to a `parentId`, a single file holds multiple conversational branches. Running `/tree` moves the active leaf node to explore alternative paths without overwriting history, while `/fork` or `/clone` splits a branch into a brand-new `.jsonl` file. When context gets full, Pi appends a compaction summary as a new entry rather than deleting or mutating earlier lines, preserving prompt cache prefixes.

#### Extension-Based Thread Storage

If you use Pi's package ecosystem for multi-agent orchestration, extensions manage "threads" in dedicated directories or external databases:

* **Cross-Thread Coordination ([pi-threading](https://pi.dev/packages/pi-threading)).** Each Pi process acts as an independent thread with a journal, state file, and inbox. By default, these are stored locally in a `.thread/` folder, though you can pass `--thread-storage` flags to store and sync threads across machines using **Redis**, **MongoDB**, or an **HTTP** backend.
* **Background Agent Workflows ([pi-standard-agents](https://pi.dev/packages/pi-standard-agents?name=hooks)).** Multi-agent runs write their data under `.pi/standard-agents/runs/<runId>/`. Inside each run directory, individual agent threads live in `store/threads/<threadId>/`, split into `thread.json` (state, children, termination status) and `messages.json` (conversation history). [](https://pi.dev/packages/pi-standard-agents?name=hooks)

Are you looking to **inspect or parse session files** programmatically, or are you trying to **configure shared storage** across multiple Pi agents? Let me know and I can share the exact schema or setup steps.

+2

* [](https://pi.dev/packages/pi-threading)  
Pi.dev  
pi-threading · Packages  
Each pi process becomes a thread with a stable identity. Each thread gets a journal, a state file, and an inbox for cross-thread e...
* [](https://www.youtube.com/watch?v=gTeujlv8qK0)  
YouTube·Alejandro AO  
PI Architecture EXPLAINED | Agent Loop, Tools, TUI and More  
PI sessions are stored in a tree structure in the user's home directory under \`py/agent/sessions/\`. are stored as JSONL files. Thi...  
38:59
* [](https://edward40.com/p/pi-agent-internal/)  
edward40.com  
Inside Pi Agent  
Pi can also summarize the path being left and attach that context to the destination. Use /tree when alternatives belong to one se...

Show all

## how is the current focus path stored

how is the current focus path stored

December 19, 2026

### how is the current focus path stored

The current focus path is **not stored as an explicit pointer or separate metadata field**; instead, it is dynamically derived by walking backward from the **most recently appended entry (`leafId`)** to the root via `parentId` links. [](https://deepwiki.com/badlogic/pi-mono/4.3-session-management-and-history-tree)

#### How Pi Tracks and Reconstructs the Active Path

* **Implicit Leaf Pointer on Disk.** Because the `.jsonl` file is strictly append-only, the last tree entry written to the bottom of the file is always treated as the active leaf. There is no separate `activeLeafId` field written in the session header or a sidecar state file. [](https://github.com/earendil-works/pi/issues/316)
* **In-Memory `leafId` Tracking.** At runtime, `SessionManager` holds an internal `leafId` property in memory. Every time you send a message or the agent executes a tool, Pi appends a new entry with `parentId: currentLeafId` and updates `leafId` to the new entry's `id`. [](https://docs.pi.dev/latest/session-format)
* **Switching Branches (`/tree`).** When you navigate to an earlier node in `/tree`, `SessionManager.branch(entryId)` updates `leafId` in memory. If you switch branches without sending a prompt yet, no new line is written to disk; once you send a new message or Pi records a `branch_summary`, that new entry gets appended to the end of the file pointing to the chosen `parentId`, permanently making that branch the new tail on disk. [](https://liuyaowen.cn/en/posts/agent-llm-engineering/pi-session-tree-jsonl-branch-compaction-context)
* **Context Reconstruction (`buildSessionContext`).** Whenever Pi loads a session or prepares an LLM request, it starts at the leaf node (the last entry in the file) and follows `parentId` pointers upward until `parentId` is `null` (or hits a `compaction` boundary), reversing that chain to produce the linear conversation context.

#### Exception: `pi-threading` Extension

If you are using the **pi-threading** package rather than core Pi sessions, thread state is tracked explicitly in a JSON state file inside `.thread/` (or in Redis/MongoDB/HTTP) rather than derived from an append-only tree tail.

Are you building a **custom parser or UI** for `.jsonl` session files, or trying to **programmatically switch branches** using the `SessionManager` SDK? Let me know and I can share the exact traversal logic or TypeScript methods.

+2

* [](https://docs.pi.dev/latest/session-format)  
Pi.dev  
Session File Format - Pi Documentation  
Session entries form a tree structure via id / parentId fields, enabling in-place branching without creating new files. is a UUID.
* [](https://deepwiki.com/badlogic/pi-mono/4.3-session-management-and-history-tree)  
DeepWiki  
Session Management & History Tree | badlogic/pi-mono - DeepWiki  
The SessionManager resolves paths based on the cwd (Current Working Directory). The cwd is used to find or create the appropriate ...
* [](https://github.com/earendil-works/pi/issues/316)  
GitHub  
Session tree format · Issue #316 · earendil-works/pi - GitHub  
Switch session storage from linear JSONL to tree structure. Each entry gets uuid and parentUuid fields. Session header includes ve...

Show all

## does it store if you change focus wo sending a new msg on a prev version

does it store if you change focus wo sending a new msg on a prev version

December 19, 2026

### does it store if you change focus wo sending a new msg on a prev version

 \[Highlight start\] **No—switching your focus via `/tree` without sending a new message (or generating a branch summary) does not persist to disk.** \[Highlight end\]  If you quit and resume the session later, Pi will revert to whatever the last appended entry in the `.jsonl` file was. [](https://liuyaowen.cn/en/posts/agent-llm-engineering/pi-session-tree-jsonl-branch-compaction-context)

#### What Happens on Disk During a `/tree` Switch

* **Selecting "No Summary" (No Disk Write).** Calling `SessionManager.branch(entryId)` only updates the `leafId` pointer in memory. Because Pi strictly uses append-only writes and never rewrites existing lines or headers, nothing is written to the `.jsonl` file until you actually send a new prompt or trigger an event (like changing models or adding a `/label`). [](https://www.developersdigest.tech/blog/pi-hands-on-run-modes-session-trees-guide)
* **Selecting "Summarize Branch" (Writes Immediately).** When you switch branches via `/tree`, Pi prompts whether you want to summarize the branch you are leaving. If you choose to summarize, Pi immediately appends a `branch_summary` entry to the bottom of the file (`parentId` set to your target node, and `fromId` pointing to the old leaf). Because that entry is now the last line in the file, your new focus position **is** saved to disk even before you type a message. [](https://docs.pi.dev/latest/session-format)
* **Picking a User Message vs. Assistant Message.** Note that in `/tree`, selecting an earlier **user message** actually moves the in-memory leaf to that message's _parent_ and pre-fills the prompt text in your input editor so you can edit and resubmit it. Until you hit Enter to submit that edited prompt, the file on disk remains untouched.

#### Workaround to Save Focus Without Prompting

If you want to move your focus point to an earlier node and lock it in on disk without sending a message to the LLM, you can append a lightweight metadata entry at that point—such as adding a bookmark with **`/label`** or toggling the model/thinking level—which writes a new entry pointing to your chosen `parentId` at the tail of the file. 

Are you trying to **programmatically set or persist the active leaf** via the `SessionManager` API, or looking for a way to **bookmark checkpoints** in the CLI? Let me know and I can walk through the exact commands or methods.

+5

* [](https://www.developersdigest.tech/blog/pi-hands-on-run-modes-session-trees-guide)  
www.developersdigest.tech  
Hands-On With Pi: Run Modes and JSONL Session Trees  
When you switch branches via pi offers to summarize the abandoned branch and attach a branch\_summary entry at the new position - y...
* [](https://liuyaowen.cn/en/posts/agent-llm-engineering/pi-session-tree-jsonl-branch-compaction-context)  
liuyaowen.cn  
Agent Runtime Series (6): Pi Session Tree: How a Single JSONL ...  
When tree navigation needs to preserve information from the branch being left, it can generate a summary and store it as an entry ...
* [](https://docs.pi.dev/latest/session-format)  
Pi.dev  
Session File Format - Pi Documentation  
Created when switching branches via /tree with an LLM generated summary of the left branch up to the common ancestor. Captures con...

Show all

## how is the approach on ux

how is the approach on ux

December 19, 2026

### how is the approach on ux

[Pi](https://pi.dev/)’s UX is  \[Highlight start\] built around a **minimalist terminal UI (TUI) that treats conversation history like Git branches** rather than a linear chat log or a destructive "undo" stack \[Highlight end\] . The underlying append-only JSONL tree directly shapes how you interact with the agent. [](https://github.com/NousResearch/hermes-agent/issues/357)

#### 1\. Context Hygiene Over "Undo" (`/tree`)

* **Branching vs. Rewinding.** Unlike tools where going back deletes or hides later messages (like Claude Code's `/rewind`), Pi’s `/tree` (or double-pressing `Esc`) opens an interactive ASCII tree selector inside the terminal. You can jump to any past node, explore a tangent, and jump back without losing work. [](https://github.com/can1357/oh-my-pi/blob/main/docs/session-tree-plan.md)
* **Summarize-on-Leave.** When you switch away from a branch in `/tree`, Pi asks if you want to summarize the abandoned path. Selecting yes compresses that noisy exploration (e.g., debugging logs or failed attempts) into a single `branch_summary` node on your active path—giving you a "subagent-like" workflow in a single session without bloating your context window.
* **Conversation Only (Not File Rollback).** A deliberate UX boundary is that `/tree` only manages LLM context, never your filesystem. Code rollbacks are explicitly left to `git`.

#### 2\. Fast TUI Navigation & Filtering

Because raw JSONL trees contain tool calls, compaction boundaries, and metadata, Pi’s `/tree` selector includes built-in filtering and bookmarking to keep navigation fast: 

* **View Filters.** You can toggle views inside the tree selector—such as `default` (hiding internal settings), `user-only` (showing only your prompts), `no-tools`, or `labeled-only`—so you don't have to scroll past dozens of tool outputs to re-edit a prompt.
* **Bookmarks (`/label`).** Pressing `Shift+L` in the tree or running `/label` lets you tag important milestones (e.g., "working auth" or "before refactor") so you can filter directly to safe checkpoints later.
* **Input Pre-filling.** Selecting an earlier user message in `/tree` automatically loads that message's text back into your bottom editor so you can tweak and re-send it immediately.

#### 3\. Friction Points & Community UX Workarounds

Because Pi intentionally avoids rewriting files or persisting "read-only" cursor movements, a few UX quirks arise that the community frequently solves with extensions:

* **Ephemeral Browsing.** Moving your focus in `/tree` without sending a message or summarizing isn't saved on disk, which can surprise users who close the terminal expecting their cursor position to stick.
* **Verbose Trees in Long Sessions.** Jumping back one or two prompts can feel heavy when a single turn generates 15 tool-call nodes. Extensions like [pi-navigator](https://pi.dev/packages/pi-navigator) add one-step shortcuts like `/undo` (jump to last user prompt) and `/start-branch` \+ `/return` (checkpoint and auto-summarize back), while [pi-session-tree-explorer](https://pi.dev/packages/@monkeyman520/pi-session-tree-explorer?name=pi-coding-agent&page=29) adds live previews, smart folding, and persistent view states. [](https://pi.dev/packages/@monkeyman520/pi-session-tree-explorer?name=pi-coding-agent&page=29)

Are you evaluating Pi's UX to **design your own agent harness**, or looking for **extensions and shortcuts** to streamline your daily workflow in Pi? Let me know and I can share specific design trade-offs or recommended plugins.

+7

* [](https://github.com/NousResearch/hermes-agent/issues/357)  
GitHub  
Tree-Structured Sessions with Branching & Navigation (inspired by ...  
Pi stores sessions as JSONL files with an append-only tree structure. Appending creates a child of the current leaf. The append-on...
* [](https://www.reddit.com/r/PiCodingAgent/comments/1tmomfo/tree%5Fnavigation%5Futilities/)  
Reddit·r/PiCodingAgent  
Tree navigation utilities : r/PiCodingAgent - Reddit  
Tree navigation utilities. /tree command to navigate session tree. I need first to apply filter, then select my previous message.
* [](https://stacktoheap.com/blog/2026/02/26/pi-tree-context-window-management/)  
stacktoheap.com  
Managing Context Windows with pi /tree: Branches, Summaries, and ...  
Fast undo/recovery from a bad. Persist outcomes to files, not just chat text. \* Use branch summarization when leaving heavy branch...

Show all

## "does it store if you change focus wo sending a new msg on a prev version" how is the approach on ux

"does it store if you change focus wo sending a new msg on a prev version" how is the approach on ux

December 19, 2026

### "does it store if you change focus wo sending a new msg on a prev version" how is the approach on ux

Pi’s UX treats changing focus without sending a message as  \[Highlight start\] **"read-only previewing" rather than a committed state change** \[Highlight end\] , prioritizing file integrity and zero-overhead exploration over persistence.

#### How the UX Handles Unsaved Focus Changes

* **Safe, Non-Destructive Browsing.** Because moving your cursor in `/tree` only updates the in-memory `leafId` without writing to disk, you can freely inspect old branches, load an earlier user prompt into your editor to see what you wrote, and cancel or jump elsewhere without cluttering your `.jsonl` history with empty navigation events.
* **Intentional Commitment ("Write on Action").** Pi delays disk persistence until you take a meaningful action—sending a new prompt, generating a `branch_summary`, or adding a `/label`. Visually, your terminal immediately updates the chat viewport to reflect the selected branch so you see the exact context the LLM _will_ see, even though the file on disk hasn't moved yet.
* **The Trade-Off (Surprise on Restart).** The main UX downside is a mental-model mismatch: if you jump back to an earlier node to "reset" your workspace, close the terminal before typing your next prompt, and later run `pi --resume`, Pi opens at the _last written_ entry rather than where you left your cursor.

#### How Users & Extensions Smooth Over This UX

* **Built-In "Commit" Gesture (`/label`).** In the core TUI, pressing `Shift+L` inside `/tree` (or running `/label`) acts as an explicit "save my spot here" button—appending a lightweight label entry to disk that locks in your focus position without triggering an LLM call.
* **Extension Workarounds.** Community tools like pi-session-tree-explorer bridge this gap by adding sidecar UI state or explicit checkpoint commands, while [pi-navigator](https://pi.dev/packages/pi-navigator) wraps branch jumps in `/start-branch` and `/return` workflows so state transitions feel explicit rather than silent.

Are you designing a **similar tree-based chat UX** and weighing how to persist cursor state, or looking for a **quick Pi extension/hook** to auto-save focus changes on `session_tree` events? Let me know and I can share the exact `pi.on("session_tree", ...)` hook pattern.

## how is it on ux if you save focus

how is it on ux if you save focus

December 19, 2026

### how is it on ux if you save focus

 \[Highlight start\] Persisting every focus change on disk shifts the UX from **"explore freely, commit on action"** to **"what you see is always saved,"** \[Highlight end\]  which removes restart surprises at the cost of extra visual noise and architectural complexity.

#### 1\. Where the UX Improves

* **Zero Restart Surprises.** If you rewind to an earlier node, close your laptop, and run `pi --resume` the next day, your viewport and active context are right where you left them instead of snapping back to an abandoned branch.
* **Predictable Mental Model.** Users coming from GUI apps (like ChatGPT, Claude, or IDEs) expect scrolling or switching versions to behave like selecting an active tab—where the last selected tab stays active across reloads without needing to type a message first.
* **Seamless Multi-Tool / External Sync.** If an external viewer, IDE plugin, or second CLI reads the `.jsonl` file, it immediately knows which branch you are looking at without guessing or inspecting your editor buffer.

#### 2\. Where the UX Degrades (The Trade-Offs)

* **Tree & Timeline Clutter (in Append-Only Logs).** Because Pi derives the active leaf from the _last line_ of an append-only file, saving a focus change requires appending a dummy "focus/pointer" entry every time you click around in `/tree`. Browsing 5 branches just to read old outputs creates 5 zero-content pointer nodes in your file, cluttering raw logs and forcing UI filters to hide "navigation noise."
* **Accidental Branch Abandonment.** If you jump back to an old node just to copy-paste a snippet, forget to jump back to your main branch, and restart the app, you might accidentally send your next prompt onto the old branch without realizing your active leaf moved permanently.
* **File Mutation vs. Sidecar State Dilemma.** If you avoid append-only pointer entries by updating a separate `state.json` or rewriting a header line, you break Pi's core guarantee that a single self-contained `.jsonl` file holds everything—introducing potential race conditions or desyncs when files are copied or synced.

#### Practical Middle Ground

Most modern tree-based agent UIs solve this by separating **cursor persistence** from **conversation history**:

* Keep the `.jsonl` strictly for _content and explicit milestones_ (messages, tool calls, `/label`, `branch_summary`).
* Store the active `leafId` in a lightweight **sidecar index/UI state file** (e.g., `~/.pi/agent/ui-state.json` keyed by session UUID) so resuming restores your last viewed branch without polluting the underlying conversation tree.

Are you designing **your own tree-based session storage** and deciding between append-only entries vs. a sidecar state file, or looking to **implement auto-save focus in Pi** via a custom extension? Let me know and I can outline the exact data model or hook code.

## just conclusion

just conclusion

December 19, 2026

### just conclusion

**Saving focus makes the UX predictable across restarts, while keeping it ephemeral keeps the history clean and encourages risk-free browsing.**

* **If you don't save focus (Pi's approach):** Browsing old branches feels lightweight and non-destructive, and your `.jsonl` history only records real work—at the risk of losing your cursor spot if you quit before sending a message.
* **If you do save focus:** Resuming always matches what you last looked at on screen, at the cost of either cluttering your append-only log with navigation events or introducing a separate UI state file to track your cursor.

Would you like to see a **minimal sidecar state schema** or a **Pi hook snippet** to test saving focus in practice?

## give a conclusion, not pros cons

give a conclusion, not pros cons

December 19, 2026

### give a conclusion, not pros cons

**Saving focus delivers a far more intuitive, predictable UX because users naturally expect their last viewed branch to stay active across restarts—provided you store that cursor position in a separate UI state file so it never pollutes the append-only conversation history.**

Would you like to see a **minimal sidecar state schema** or a **Pi extension hook** to implement this cleanly?

## what about compaction

what about compaction

December 19, 2026

### what about compaction

**Compaction in** Pi **works as an append-only checkpoint entry (`type: "compaction"`) that summarizes older messages without deleting them from disk.** [](https://docs.pi.dev/latest/session-format)

#### 1\. How It Is Stored on Disk

* **Append-Only `CompactionEntry`.** When compaction runs (either manually via `/compact` or automatically when `contextTokens > contextWindow - reserveTokens`), Pi appends a new `compaction` object to the tail of the `.jsonl` file with its own `id` and `parentId`.
* **Boundary Pointer (`firstKeptEntryId`).** Instead of mutating or deleting old lines, the compaction entry records a `summary` string and a `firstKeptEntryId` (or a `retainedTail` snapshot in newer versions) marking the exact entry where raw conversation history resumes.
* **Safe Cut Points.** Pi enforces message protocol invariants when choosing `firstKeptEntryId` so it never splits a `tool_call` from its corresponding `tool_result`. [](https://www.developersdigest.tech/blog/pi-hands-on-run-modes-session-trees-guide)

#### 2\. How It Rebuilds Context & Interacts with Branches

* **Context Reconstruction.** When `buildSessionContext()` walks backward from the active leaf to build the LLM prompt, it stops walking up the `parentId` chain once it hits the `compaction` boundary. It feeds the model `[Compaction Summary] + [Entries from firstKeptEntryId to Leaf]`, while keeping all earlier entries intact in the file for inspection or exports. [](https://docs.pi.dev/latest/compaction)
* **Branch Independence.** Because a `compaction` entry is just another node in the tree, compacting one branch does **not** affect sibling branches. If you jump via `/tree` to an earlier node above the compaction entry and start a new branch, that branch sees the full uncompacted history from that point upward.
* **Iterative Updates.** If a compacted branch fills up again later, the next compaction takes the previous summary plus the newly accumulated messages to produce an updated summary—preventing an endless chain of nested summaries. [](https://news.ycombinator.com/item?id=49289654)

Are you looking to **customize the compaction prompt or triggers** via `settings.json` / the `session_before_compact` hook, or examining how **compaction interacts with prompt caching**? Let me know and I can share the configuration or code details.

+5

* [](https://docs.pi.dev/latest/compaction)  
Pi.dev  
Compaction Reference - Pi Documentation  
Choose a Model Manage Sessions and Context. Entry types ( CompactionEntry , Recovery preserves the existing lifecycle and queue or...
* [](https://news.ycombinator.com/item?id=49289654)  
Hacker News  
How Compaction Works in Pi - Hacker News  
Instead of compaction, has anyone seen a successful implementation of pruning? That is, the agent looks at the conversation histor...
* [](https://liuyaowen.cn/en/posts/agent-llm-engineering/pi-session-tree-jsonl-branch-compaction-context)  
liuyaowen.cn  
Agent Runtime Series (6): Pi Session Tree: How a Single JSONL ...  
Compaction also changes the context through entries Long conversations need their early history compressed. Pi doesn't delete the ...

Show all

## does it have compaction builtin

does it have compaction builtin

December 19, 2026

### does it have compaction builtin

 \[Highlight start\] **Yes, compaction is built directly into core** [Pi](https://en.wikipedia.org/wiki/Pi) and enabled by default \[Highlight end\] —no plugins or extensions are required. [](https://github.com/badlogic/pi-mono/blob/main/packages%2Fcoding-agent%2Fdocs%2Fcompaction.md)

#### Built-In Compaction Features

* **Automatic Threshold Compaction.** Enabled out of the box (`"enabled": true` in `settings.json`), it automatically triggers whenever `contextTokens > contextWindow - reserveTokens` (with `reserveTokens` defaulting to `16384` and `keepRecentTokens` defaulting to `20000`).
* **Automatic Overflow Recovery.** If a single model request unexpectedly exceeds the context window limit, Pi automatically catches the overflow error, compacts the session, and retries the turn.
* **Manual `/compact` Command.** You can trigger compaction anytime with `/compact`—optionally passing custom focus instructions like `/compact focus on the API schema and test failures`.
* **Built-In Branch Summarization.** When switching branches via `/tree`, Pi natively offers to summarize the branch you are leaving and append it as a `branch_summary` node.
* **Extension Hooks (Optional).** While everything works out of the box, Pi exposes `session_before_compact` and `session_before_tree` hooks if you ever want to override the summarization model or write custom compaction logic. [](https://pi.dev/packages/pi-compaction-model)

Would you like to see the **`settings.json` options** to tune Pi's compaction thresholds, or how to **route compaction to a cheaper/faster model**?

+1

* [](https://docs.pi.dev/latest/compaction)  
Pi.dev  
Compaction Reference - Pi Documentation  
This reference describes automatic compaction, branch summarization, persisted entries, and extension hooks. For the user workflow...
* [](https://github.com/badlogic/pi-mono/blob/main/packages%2Fcoding-agent%2Fdocs%2Fcompaction.md)  
GitHub  
pi/packages/coding-agent/docs/compaction.md at main  
You can still compact manually with /compact . this override triggers compaction above 600K tokens and keeps the ordinary 20000 re...
* [](https://pi.dev/packages/pi-compaction-model)  
Pi.dev  
pi-compaction-model · Packages  
Multiple extensions can handle session\_before\_compact , and the last extension that returns a compaction result wins. Avoid config...

Show all

## how does the default compaction work, what are the common approaches of compaction, pros cons, what do ppl say

how does the default compaction work, what are the common approaches of compaction, pros cons, what do ppl say

December 19, 2026

### how does the default compaction work, what are the common approaches of compaction, pros cons, what do ppl say

#### 1\. How Pi’s Default Compaction Works

Pi’s built-in compaction ([Compaction Reference](https://docs.pi.dev/latest/compaction)) uses **iterative, structured LLM summarization with a protected recent tail**:

* **Trigger.** It runs before a turn when `contextTokens > contextWindow - reserveTokens` (default `reserveTokens: 16384`), or automatically if an API call returns a context-overflow error. [](https://docs.pi.dev/latest/compaction)
* **Safe Cut-Point Selection.** Pi walks backward from the newest entry until it accumulates `keepRecentTokens` (default `20000`). It snaps the boundary (`firstKeptEntryId`) to a clean turn or message boundary so it never splits a `tool_call` from its `tool_result` (if forced to cut mid-turn, it summarizes the split turn prefix separately and merges it). [](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/src/core/compaction/compaction.ts)
* **Structured Summary & Cumulative File Tracking.** Pi serializes everything from the start of the session (or the previous compaction's `firstKeptEntryId`) up to the cut point and sends a standalone summarization call. The prompt enforces a strict markdown schema: **Goal**, **Constraints & Preferences**, **Progress** (Done / In Progress / Blocked), **Key Decisions**, **Next Steps**, **Critical Context**, plus `<read-files>` and `<modified-files>` tags that carry forward across repeated compactions.
* **Non-Destructive Append.** It appends a `CompactionEntry` to the `.jsonl` file and rebuilds future context as `[System Prompt] + [Summary] + [Entries from firstKeptEntryId onward]`.

---

#### 2\. Common Compaction Approaches (Pros & Cons)

| Approach                                                              | How It Works                                                                                                              | Pros                                                                                                  | Cons                                                                                                                               |
| --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| **1\. Rolling Structured Summarization** _(Pi's default)_             | Compresses older turns into a structured state card while keeping the newest N tokens verbatim.                           | High compression ratio; keeps goals and file lists organized; easy to tune.                           | **Lossy**—nuance, edge cases, and negative constraints can vanish; causes a cold-cache prefill spike when triggered.               |
| **2\. Observation Masking / Tool Pruning** _(e.g., pi-smart-compact)_ | Replaces bulky old tool outputs (file reads, test logs) with placeholders while keeping user/assistant dialogue intact.   | Preserves exact user intent and conversation flow; fast and cheap (often deterministic, no LLM call). | Still grows linearly over very long sessions; eventually needs summarization as a fallback.                                        |
| **3\. Deterministic / Pointer-Based Compaction** _(e.g., pi-vcc)_     | Uses rule-based pruning and replaces sections with searchable pointers/IDs that the agent can re-fetch via a recall tool. | Near-instant execution; zero summarization hallucinations; **reversible** via lookup tools.           | Relies on the model knowing _when_ and _how_ to query past entries; smaller models often struggle to use recall tools effectively. |
| **4\. Task / Region Scoped Compaction** _(e.g., pi-task-compaction)_  | Agent explicitly marks begin\_task / end\_task boundaries and compresses completed subtasks into single summaries.        | Aligns compaction with natural workflow boundaries; keeps active task context spotless.               | Adds tool overhead during execution; requires the model to manage boundaries reliably.                                             |
| **5\. Fresh Session + Scratchpad Handoff**                            | Agent writes progress to a pinned note/file, resets the context window completely, and re-orients from the notes.         | Zero "context rot"; completely eliminates accumulated noise and failed paths.                         | Hard break in continuity; anything not explicitly written to the scratchpad is lost.                                               |

2\. Common Compaction Approaches (Pros & Cons)

---

#### 3\. What Developers & Users Say

* **Loss of Constraints & Verification State.** On [Hacker News](https://news.ycombinator.com/item?id=49289654) and [r/PiCodingAgent](https://www.reddit.com/r/PiCodingAgent/comments/1uro7u4/measured%5Fwhat%5Fcompaction%5Factually%5Fdoes%5Fto%5Fgate/), developers note that while summaries retain high-level facts well, they frequently drop subtle negative constraints ("don't touch X") or lose track of whether an action was actually verified versus merely discussed—requiring users to re-remind the agent after compaction.
* **Latency & Prompt Cache Hits.** Because Pi's default compactor serializes the old conversation into a brand-new standalone prompt, users on [r/PiCodingAgent](https://www.reddit.com/r/PiCodingAgent/comments/1wc6v2k/the%5Fautocompaction%5Fis%5Fso%5Ffrustrating%5Fand/) and [r/AI\_Agents](https://www.reddit.com/r/AI%5FAgents/comments/1whf1yt/how%5Fare%5Fpeople%5Fhandling%5Fthe%5Ftradeoff%5Fbetween/) point out that auto-compaction triggers an uncached prefill stall right in the middle of work. Practitioners recommend waiting until natural task boundaries or idle gaps rather than compacting on a fixed schedule.
* **Strong Ecosystem Workarounds.** Consensus across r/PiCodingAgent is that while Pi's built-in compactor is a solid baseline (especially on large-context frontier models), heavy users frequently swap in extensions like [pi-smart-compact](https://pi.dev/packages/pi-smart-compact) (staged tool pruning before summarizing), [pi-keep-head-compaction](https://pi.dev/packages/pi-keep-head-compaction) (pinning the initial prompt/rules verbatim), or deterministic/note-taking workflows for local models. [](https://pi.dev/packages/pi-smart-compact)

Are you trying to **tune Pi's built-in compaction settings** for your workflow, or evaluating **which extension or compaction strategy** to adopt for long-running sessions?

+13

* [](https://docs.pi.dev/latest/compaction)  
Pi.dev  
Compaction Reference  
When It Triggers Auto-compaction triggers when: contextTokens. By default, reserveTokens is 16384 tokens. It only decides when com...
* [](https://pi.dev/packages/pi-smart-compact)  
Pi.dev  
pi-smart-compact · Packages  
Want to inspect a real summary first? Preparing the summary uses the configured model. Explain the trade-off and get permission be...
* [](https://www.reddit.com/r/PiCodingAgent/comments/1ynraq9/some%5Fhighlights%5Ffrom%5Fexperimental%5Fresults%5Fon/)  
Reddit·r/PiCodingAgent  
Some highlights from experimental results on compaction behaviour ...  
Especially for smaller local models. I use an extension which gives the agent note-taking tools and the guidance to use them, and ...

Show all

## what do ppl say on approaches

what do ppl say on approaches

December 19, 2026

### what do ppl say on approaches

Across research benchmarks and developer discussions on Reddit, **no single compaction strategy wins everywhere—practitioners are converging on hybrid pipelines (observation masking first, summarization second) combined with subagent isolation and external markdown state files.**

#### 1\. Simple Observation Masking Beats Pure Summarization on Cost & Speed

* **Research Consensus.** JetBrains Research's paper (_The Complexity Trap_) found that replacing bulky old tool outputs with short placeholders (`[Masked: 15 results]`) cuts token costs by **over 50%** while matching or slightly beating LLM summarization on SWE-bench solve rates. Because tool outputs make up \~84% of agent tokens, stripping them deterministically avoids extra LLM latency, summarization hallucinations, and prompt-cache invalidation. [](https://arxiv.org/html/2508.21433v3)
* **The Hybrid Sweet Spot.** Combining both—masking old tool results as a first pass and only running LLM summarization once the remaining dialogue hits a ceiling—pushed efficiency even further, cutting costs an additional 7–11% while boosting task solve rates.

#### 2\. Pure LLM Summarization Quietly Loses Verification & Edge Cases

* **Safety & State Drift.** In empirical experiments shared on [r/PiCodingAgent](https://www.reddit.com/r/PiCodingAgent/comments/1uro7u4/measured%5Fwhat%5Fcompaction%5Factually%5Fdoes%5Fto%5Fgate/), practitioners found that prose summaries retain high-level facts well but quietly blur **whether an action was actually verified versus merely discussed**—causing \~3.5% of gated actions to misfire compared to uncompacted context.
* **Loss of Exact Identifiers.** On [r/LocalLLM](https://www.reddit.com/r/LocalLLM/comments/1xnjzxr/sliding%5Fcontext%5Fretrieval%5For%5Fsummarise%5Fand/), developers note that auto-summaries frequently drop exact error strings, commit hashes, and negative constraints ("don't touch X"), forcing users to keep raw logs retrievable. [](https://www.reddit.com/r/PiCodingAgent/comments/1uro7u4/measured%5Fwhat%5Fcompaction%5Factually%5Fdoes%5Fto%5Fgate/)

#### 3\. Deterministic / Pointer Compaction (`pi-vcc`, `pi-blackhole`)

* **Loved for Local Models, Tricky for Recall.** Commenters on [r/LocalLLaMA](https://www.reddit.com/r/LocalLLaMA/comments/1weolwq/what%5Fpidev%5Fplugin%5Fdo%5Fyou%5Fsuggest%5Ffor%5Fcontext/) favor deterministic compaction extensions like `pi-vcc` and `pi-blackhole` because compaction happens instantaneously with zero LLM summarization pass.
* **The Catch.** Multiple commenters on [r/PiCodingAgent](https://www.reddit.com/r/PiCodingAgent/comments/1ucu75a/longrunning%5Fagents%5Fcontext%5Fmanagement/) and [r/PiCodingAgent](https://www.reddit.com/r/PiCodingAgent/comments/1y96q6g/ive%5Fbeen%5Fexperimenting%5Fwith%5Fcontext%5Fcompaction/) note that pure pointer compaction relies on the agent actively calling recall tools (which smaller models often fail to do) and can create stale conflicting goals if background memory extractors don't update when the user pivots. [](https://www.reddit.com/r/PiCodingAgent/comments/1ucu75a/longrunning%5Fagents%5Fcontext%5Fmanagement/)

#### 4\. Practitioner Consensus: Avoid Compaction When You Can

Across [r/AI\_Agents](https://www.reddit.com/r/AI%5FAgents/comments/1whf1yt/how%5Fare%5Fpeople%5Fhandling%5Fthe%5Ftradeoff%5Fbetween/) and [r/PiCodingAgent](https://www.reddit.com/r/PiCodingAgent/comments/1xebhdw/question%5Fof%5Fcompaction/), experienced users treat mid-task compaction as a last resort and rely on three habits instead:

* **Subagent Offloading.** Run noisy builds, test suites, and code reviews in isolated subagent sessions so only a clean final report ever enters the main thread.
* **External State Files (`NOW.md` / Handoffs).** Commenters on [r/LocalLLaMA](https://www.reddit.com/r/LocalLLaMA/comments/1qrbs69/memory%5Fsystem%5Ffor%5Fai%5Fagents%5Fthat%5Factually/) and [r/PiCodingAgent](https://www.reddit.com/r/PiCodingAgent/comments/1t6eth2/strategies%5Fto%5Fmanage%5Fthe%5Fcontext%5Fbloat/) prefer having the agent write explicit handoff notes or a pinned `NOW.md` file at task boundaries rather than trusting automatic rolling summaries.
* **Workflow-Aligned Timing.** Never compact on a fixed turn cadence—trigger compaction at natural task completions or during idle gaps after the provider's KV cache has already expired. [](https://www.reddit.com/r/PiCodingAgent/comments/1t6eth2/strategies%5Fto%5Fmanage%5Fthe%5Fcontext%5Fbloat/)

Are you **architecting compaction for your own agent** (and deciding between observation masking vs. hybrid summarization), or looking for **concrete Pi setup recommendations** to prevent context rot in long coding sessions?

+12

* [](https://www.reddit.com/r/PiCodingAgent/comments/1uro7u4/measured%5Fwhat%5Fcompaction%5Factually%5Fdoes%5Fto%5Fgate/)  
Reddit·r/PiCodingAgent  
measured what compaction actually does to gate decisions - Reddit  
\~3.5% of irreversible actions (payments, sends) went through when they should have been blocked. summaries keep the facts fine — t...
* [](https://www.reddit.com/r/PiCodingAgent/comments/1t6eth2/strategies%5Fto%5Fmanage%5Fthe%5Fcontext%5Fbloat/)  
Reddit·r/PiCodingAgent  
Strategies to Manage the Context Bloat : r/PiCodingAgent - Reddit  
user-written summaries outperform automated compaction … can automate this workflow using \`/skill:create-handoff\` and \`/skill:resu...
* [](https://www.reddit.com/r/PiCodingAgent/comments/1ucu75a/longrunning%5Fagents%5Fcontext%5Fmanagement/)  
Reddit·r/PiCodingAgent  
Long-running agents, context management : r/PiCodingAgent - Reddit  
Commenters are exploring specialized plugins—such as \`pi-blackhole\` (which combines deterministic compaction from \`pi-vcc\` with \`p...

Show all

# in what tasks do ppl hit 1m context limit

December 19, 2026

### in what tasks do ppl hit 1m context limit

People hit a **1 million token context limit** (roughly 700,000+ words or 1,500 pages of text) when  \[Highlight start\] working with massive, interconnected datasets that cannot be easily broken into smaller pieces without losing critical context \[Highlight end\] .

Here are the most common tasks where users max out a 1M context window:

#### 1\. Software Engineering & Codebases

* **Whole-Repo Debugging:** Feeding an entire mid-sized repository (10,000 to 50,000+ lines of code) into the prompt so the model can trace bugs across dozens of interconnected files, dependencies, and configuration scripts.
* **Legacy System Migrations:** Uploading an entire legacy codebase (e.g., an old Java or PHP monolith) alongside documentation for a modern framework to map out a full migration plan.
* **Massive Log Analysis:** Dumping thousands of pages of server logs, stack traces, and telemetry data to find the root cause of an intermittent system crash.

#### 2\. Legal, Financial, & Enterprise Analysis

* **M&A Due Diligence:** Analyzing hundreds of contracts, corporate filings, compliance documents, and email threads simultaneously to spot hidden liabilities or conflicting clauses.
* **Litigation Discovery:** Reviewing massive troves of court transcripts, depositions, and evidence logs to build timelines or find contradictions in witness statements.
* **Multi-Year Financial Audits:** Ingesting several years' worth of 10-K filings, earnings call transcripts, and spreadsheets for multiple companies at once to perform deep comparative financial modeling.

#### 3\. Multimodal Processing (Video & Audio)

Multimodal tokens add up much faster than plain text:

* **Long-Form Video Analysis:** Analyzing 1 to 2 hours of continuous video (like security footage, recorded user testing sessions, or full-length movies) where every second consumes hundreds of visual and audio tokens.
* **Podcast & Meeting Archives:** Feeding dozens of hours of transcribed interviews, customer support calls, or town hall meetings to extract recurring themes and sentiment shifts.

#### 4\. Academic & Scientific Research

* **Literature Reviews:** Uploading 30 to 50 full-length PDF research papers at once to synthesize findings, compare methodologies, and identify gaps in a specific field.
* **Genomic & Clinical Data:** Cross-referencing lengthy patient medical histories with massive clinical trial datasets and medical guidelines.

#### 5\. Creative Writing & Worldbuilding

* **Novel Series & Game Lore:** Feeding an entire multi-book manuscript, character bibles, and worldbuilding encyclopedias into the model to check for plot holes, timeline inconsistencies, or continuity errors before publishing.

#### 6\. Long-Running Agentic Workflows

* **Autonomous Coding/Research Agents:** When an AI agent runs in a loop—browsing the web, reading documentation, writing code, running tests, and reading error outputs—the conversation history compounds rapidly, often hitting 1M tokens within 20 to 50 automated steps.

Are you running into context limits on a specific project? If you tell me **what kind of data you're working with** (code, PDFs, video, etc.), I can suggest strategies to optimize your token usage.

## real world examples

real world examples

December 19, 2026

### real world examples

Real-world workflows routinely hit the **1 million token limit** when tasks require cross-referencing hundreds of interconnected files, processing long video/audio streams, or running autonomous agents that accumulate massive conversation histories.

#### 1\. Software Engineering & Incident Response

* **2:00 AM Production Outages:** An on-call engineer feeds an AI coding tool (like Claude Code) the relevant service's source code, the last 30 minutes of server logs, the recent deployment diff, and Datadog monitoring traces all at once to pinpoint why production crashed.
* **Legacy Monolith Migrations:** Upgrading an entire application from PHP 7.4 to PHP 8.3 or migrating a React codebase across hundreds of components. Holding the whole dependency graph in memory allows the model to trace how a change in the authentication module breaks the billing or notification services.
* **Full-Repo Security & Dependency Audits:** Dumping 50,000+ lines of code (a medium-sized repository) into a single prompt to trace a TypeScript type change through every consumer, mock, test fixture, and serializer—or to hunt for leaked API tokens and database vulnerabilities across the whole project.

#### 2\. Legal, Education, & Enterprise Operations

* **Contract & Procurement Deviations:** A legal team loads a 150-page vendor contract alongside the company's internal procurement policy and three previously executed agreements. In one pass, the model cross-references specific clauses (e.g., matching Section 14.3(b) against an indemnification schedule in Exhibit D) to flag hidden risks.
* **University Student Advising Agents:** Higher-education platforms feed a single student's entire multi-year academic transcript, financial aid status, LMS assignment submissions, and CRM advising notes into one prompt to generate personalized degree and course-load recommendations.
* **Regulatory & Patent Portfolio Reviews:** Researchers and patent attorneys upload 10 to 15 dense, full-length scientific journal articles or massive regulatory filings in a single pass to find overlapping claims or research gaps without losing the thread through document chunking.

#### 3\. Multimodal & Linguistic Edge Cases

* **Learning an Endangered Language From Scratch:** Google researchers fed Gemini a 500-page reference grammar book, a dictionary, and \~400 parallel sentences for **Kalamang** (a Papuan language spoken by fewer than 200 people with virtually no online presence). Using only that 1M-token context, the model learned to translate English to Kalamang at the level of a human learner.
* **Long-Form Video & Transcript Audits:** Processing 8 to 10 hours of continuous audio transcripts or 1+ hours of raw video (such as recorded user-testing sessions or security footage) to spot specific visual events or sentiment shifts across hours of footage.

#### 4\. Autonomous Coding & Research Loops

* **Compounding Agent Histories:** When developers let autonomous coding agents run unassisted—executing terminal commands, reading documentation, running test suites, and ingesting multi-thousand-line error outputs—every step gets appended to the prompt. Because each turn re-sends the growing history, a single debugging loop can burn through 1M tokens in just a few dozen automated steps.

#### The Real-World Catch: "Context Rot"

Even when a task fits inside 1 million tokens, practitioners often hit an accuracy wall before reaching the hard limit. Benchmarks and production testing show that recall degrades as the window fills—a phenomenon known as **context rot** or the "lost in the middle" problem. Because latency spikes (taking up to 1–2 minutes just to process the initial prompt) and API costs multiply rapidly, many engineering teams deliberately cap their working context around **200,000 to 250,000 tokens** for tasks requiring strict precision.

Would you like to explore how to **structure prompts to prevent context rot**, or see **cost and latency breakdowns** for running 1M-token workflows?

+11

* [](https://aistudio.google.com/docs/long-context?gl=us)  
Google AI Studio  
Long context - Gemini API | Google AI Studio  
Many Gemini models come with large context windows of 1 million or more tokens. - In Gemini 4 ( gemini-4-carbon , gemini-4-neon , ...
* [](https://ivankolodiy.medium.com/claudes-1m-context-window-is-finally-here-here-s-what-actually-changed-3d0949c15259)  
Medium·Ivan Kolodii  
Claude's 1M Context Window Is Finally Here. Here's What Actually ...  
Claude Opus 4.6 1M context A real-world take on what this update means for agentic engineering workflows After spending a day test...
* [](https://www.reddit.com/r/AgentsOfAI/comments/1tdwprm/is%5F1m%5Fcontext%5Factually%5Fuseful%5Fin%5Freal%5Fprojects%5For/)  
Reddit·r/AgentsOfAI  
Is 1M context actually useful in real projects, or does it just postpone ...  
Value of 1M Context Windows: Several commenters argue that a 1M token context window is practically useful because model attention...

Show all

# real world examples of tasks hitting 1m context limit on swe

December 19, 2026

### real world examples of tasks hitting 1m context limit on swe

Real-world software engineering tasks rarely hit the **1 million token context limit** from static source code alone; instead, they hit it through  \[Highlight start\] **accumulated agent loops, massive tool outputs, and repository-wide dependency tracing** \[Highlight end\] . [](https://flowtivity.ai/blog/deepswe-benchmark-1m-vs-262k-context-deepseek-v4-flash/)

To put the scale in perspective, 1 million tokens equals roughly **750,000 words or 15,000 pages of code**. While a single core microservice might take 50K tokens and a medium monorepo around 500K tokens, specific engineering workflows rapidly blow past the 830K–1M usable ceiling. [](https://www.verdent.ai/guides/claude-code-1m-context-window)

#### 1\. Runaway Tool Outputs & Log Dumps

The fastest way coding agents hit the 1M ceiling in practice is via unbounded tool calls during debugging: [](https://www.youtube.com/watch?v=dFn44QSt8fg&t=501)

* **Verbose Test Suites & Compiler Traces.** An agent running an end-to-end integration test suite that fails across hundreds of assertions can dump tens of thousands of lines of stack traces back into the conversation history in a single turn.
* **Unfiltered Database & API Payloads.** When debugging data pipelines, an agent executing a broad query (like `SELECT *` instead of a targeted `WHERE` clause) or pulling unpaginated JSON logs via an MCP tool can spike token usage from 100K to nearly 1M in a single step. [](https://hackernoon.com/the-long-context-trap-why-throwing-1m-tokens-at-a-problem-is-lazy-engineering)
* **Accidental Ingestion of Build Artifacts.** Automated repo-packing scripts that forget to exclude `package-lock.json`, minified bundles, `.svg` assets, or generated protobuf files immediately exhaust the window before any actual code reasoning begins.

#### 2\. Multi-File Dependency Tracing & Migrations

Certain holistic tasks genuinely require holding a massive chunk of a codebase in working memory simultaneously: 

* **End-to-End Type & Schema Propagation.** Tracing a breaking change—such as updating a core TypeScript interface or a shared `.proto` contract—from its definition through every downstream consumer, mock, test fixture, and serializer across a monorepo.
* **Major Framework Upgrades.** Executing a cross-cutting migration (e.g., upgrading React 18 to 19 or migrating legacy ORM patterns) across hundreds of components where changing one file requires knowing the exact state and patterns of its callers.
* **Large-Scale PR & Security Audits.** Reviewing a 200-file pull request diff alongside the repository's architectural rules to check if a change violates a constraint defined several modules away.

#### 3\. Long-Running Agentic "Kitchen Sink" Sessions

Even when working on smaller codebases, autonomous agents accumulate massive token footprints over multi-hour sessions: [](https://dev.to/gabrielanhaia/your-coding-agents-1m-token-context-is-a-trap-small-tasks-in-fresh-sessions-win-eoi)

* **Iterative Trial-and-Error Loops.** When an agent gets stuck on a stubborn bug, every failed patch, linter error, `git diff`, and terminal output remains in the active window. Across 40 to 50 tool-use turns, a 30K-token codebase easily balloons past 1M tokens. [](https://www.mindstudio.ai/blog/claude-1m-token-context-window-agents)
* **Multi-Task Context Drift.** Using a single persistent session across an entire workday—fixing a flaky test, refactoring a module, and chasing a CSS bug in the same thread—fills the window with stale code and rejected approaches.

#### Practical Caveat: "Context Rot" Before 1M

In production SWE workflows, developers rarely _want_ to reach 1M tokens. Benchmarks and engineering reports consistently show that model accuracy degrades well before the hard limit—often experiencing noticeable **"context rot" (hallucinations, forgotten instructions, or repeating fixed bugs) between 200K and 300K tokens**. Because of this, most agent harnesses (like Claude Code) enforce automatic compaction or recommend clearing context around 150K–200K tokens rather than letting tasks hit the 1M wall. [](https://www.reddit.com/r/AgentsOfAI/comments/1tdwprm/is%5F1m%5Fcontext%5Factually%5Fuseful%5Fin%5Freal%5Fprojects%5For/)

Are you trying to **optimize an agent workflow** to avoid hitting context limits, or **benchmarking a specific model/codebase**? If you share your stack or agent setup, I can suggest targeted context-pruning strategies.

+8

* [](https://jream.com/blog/context-engineering-managing-one-million-token-windows)  
jream.com  
Context Engineering for 1M-Token Windows: Avoiding Context Rot  
A 1M-token ceiling gives agents room to inspect large codebases or regulatory documents when necessary, yet treating that capacity...
* [](https://www.verdent.ai/guides/claude-code-1m-context-window)  
Verdent AI  
Claude Code: 1M Context Power - Verdent AI  
With 1M context, Claude can hold the entire dependency graph in view for a medium-sized service and reason across it without losin...
* [](https://dev.to/gabrielanhaia/your-coding-agents-1m-token-context-is-a-trap-small-tasks-in-fresh-sessions-win-eoi)  
DEV Community  
Your Coding Agent's 1M-Token Context Is a Trap. Small Tasks in ...  
Project memory and pinned files reach every later session's agent, Each agent runs its own interface in a real terminal, so /clear...

Show all
