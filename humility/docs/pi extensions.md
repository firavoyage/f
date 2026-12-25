# pi extensions

pi's core is deliberately small: a handful of built-in tools (`read`, `write`, `edit`, `bash`, `grep`, `find`, `ls`, `powershell`) plus a basic TUI. Everything else is built as an extension, not baked in. plan mode, subagents, permission gates, MCP, todos, background shells, custom providers: none ship in the kernel, all are reachable through the extension api.

an extension is a TypeScript module exporting a default factory:

```ts
import type { ExtensionAPI } from "@earendil-works/pi-coding-agent"

export default function (pi: ExtensionAPI) {
  pi.on("session_start", (_event, ctx) => ctx.ui.notify("loaded", "info"))
  pi.registerTool({ /* ... */ })
  pi.registerCommand("hello", { handler: async (args, ctx) => {} })
}
```

no compile step. pi loads extensions with jiti at runtime, so `.ts` runs directly.

## where extensions live

discovery goes exactly one level deep from trusted locations:

| location | scope |
|---|---|
| `~/.pi/agent/extensions/*.ts` or `*.js` | global |
| `~/.pi/agent/extensions/*/index.ts` | global, subdirectory |
| `~/.pi/agent/extensions/*/package.json` with `pi.extensions` | global, manifest |
| `.pi/extensions/...` | project-local, same layouts |

plus explicit paths and npm/git packages via `settings.json` (`packages`, `extensions`) and `builtin:<name>` entries. project-local extensions only load after the project is trusted. `pi -e ./path.ts` loads one ad hoc; only auto-discovered extensions hot-reload with `/reload`.

larger extensions can be directories with helper modules, or packages with a `package.json` and `node_modules` (deps must be in `dependencies`; devDependencies are not installed for distributed packages).

## architecture

three layers, cleanly separated:

```
ExtensionFactory (your default export)
        |
   loader.ts   discover, jiti-load, run factory -> Extension object
        |
   runner.ts   bind real session, build ctx, dispatch events
        |
   wrapper.ts  ToolDefinition -> AgentTool
```

### loader

each factory call produces an `Extension` object owning maps of handlers, tools, commands, flags, shortcuts, renderers. registration methods mutate extension-local state only. the api splits into two paths:

- registration (`registerTool`, `on`, `registerCommand`, ...) writes into the extension's own maps.
- actions (`sendMessage`, `setActiveTools`, `exec`, ...) are stubs until the runner binds a live `AgentSession`.

this delayed binding keeps loading a pure declaration phase with no side effects. `registerProvider` calls made during load are queued and flushed once the model registry is ready. a factory may return a promise; pi awaits it before `session_start`, `resources_discover`, and provider flush.

extension modules are cached per `cwd + generation`; project switch clears it and `/reload` bumps the generation.

### runner

`bindCore(actions, contextActions, providerActions)` replaces the stubs. `ctx` is built with lazy getters (`get ui()`, `get cwd()`, `get model()`, `get signal()`) so it stays fresh across session switches instead of snapshotting stale values.

events dispatch serially in extension load order. handler errors are caught per handler and never propagate, so one bad extension cannot crash pi.

### wrapper

registered tools are wrapped into `AgentTool`s, each execute getting a fresh context. a tool that registers more tools mid-execute triggers a tool-set refresh for the next model turn. a registration matching a built-in name overrides it; omitted render slots fall through to the built-in renderer (so a wrapper only needs `execute`).

## how and where extensions inject

everything hangs off the prompt/agent lifecycle. hooks fire at these points:

**input pipeline**

1. extension commands (`/name`) run their handler; the `input` event does not fire.
2. `input` handlers can intercept, transform, or handle raw text before expansion.
3. skill commands (`/skill:name`) and prompt templates expand.
4. `before_agent_start` can inject a message and/or rewrite the system prompt.

**run and turns**

```
input -> before_agent_start -> agent_start -> turns -> agent_end
                                    ^                       |
                                    |   more work? (retry, compact, queued)
                                    +-----------------------+
                                                       agent_before_settle
                                                             |
                                                       agent_settled
```

`agent_end` is not final-idle; `agent_before_settle` is the last actionable boundary (can append entries and request one continuation) and `agent_settled` is notification-only.

**per model request**, in order: `context` (mutate messages), `context_with_system` (full transcript incl. system), `before_provider_headers`, `before_provider_request` (inspect/replace payload), `after_provider_response`, `provider_stream_event`, then `message_start`/`message_update`/`message_end`.

**per tool call**: `tool_execution_start` -> `tool_call` (block or mutate input) -> `tool_execution_update` -> `tool_result` (modify result) -> `tool_execution_end`.

**session lifecycle**: `project_trust`, `session_start`, `resources_discover`, `session_before_switch`/`_fork`/`_compact`/`_tree`, `session_compact`, `session_shutdown`, `model_select`, `thinking_level_select`, `user_bash`, `ui_prompt_start`/`end`, `cache_warming_decision`, `mcp_servers_change`.

injection is by category:

- **system prompt**: `before_agent_start` returns `systemPrompt` (chained across handlers) or mutates `systemPromptOptions` (`sections`, `selectedTools`, `promptGuidelines`, ...). prefer structured options: pi diffs the resulting sections and appends a single system message patching only what changed, preserving a cached prefix.
- **persistent messages**: `before_agent_start` returns `message`; `pi.sendMessage()` injects custom messages that participate in LLM context; `pi.sendUserMessage()` injects an actual user message.
- **durable non-context**: `pi.appendEntry()` stores TUI-only data that survives restarts.
- **tool results**: `tool_result` handlers patch `content`/`details`/`isError`/`usage` as chained middleware.
- **ui**: `ctx.ui` at any point.

## dispatch semantics

events differ in how handler return values are treated:

| pattern | behavior |
|---|---|
| notification | return values ignored |
| in-place mutation | later handlers see changes (`before_provider_headers.headers`, `tool_call.input`, `systemPromptOptions`) |
| chained transform | later handler receives earlier return (`input`, `context`, `tool_result`, `message_end`, `before_provider_request`) |
| gate | handled input / blocked tool / cancelled session op stops the fallback path |
| last override | last `cache_warming_decision` action wins |

handlers run in extension load order then registration order. `pi.on()` returns an unsubscribe limited to that registration; adding/removing does not affect a dispatch in progress.

## capabilities

### tools

`pi.registerTool()` registers a tool callable by the model. fields: `name`, `label`, `description`, `parameters` (TypeBox / JSON Schema), `promptSnippet` (one-line `<tools>` entry), `promptGuidelines` (per-tool `<rules>` bullets, which must name the tool), `execute(toolCallId, params, signal, onUpdate, ctx)`, `renderCall`/`renderResult`, `executionMode: "sequential"`, `defaultActive`, `exposure`, `namespace`, `annotations`, `outputSchema`, `prepareArguments`, `terminate`.

- registration works during load or after startup (in events/commands), refreshing the tool list immediately.
- `pi.getActiveTools()` / `setActiveTools()` / `getAllTools()` manage the active set at runtime for dynamic tool loading.
- `withFileMutationQueue()` serializes custom file mutations with built-in `edit`/`write` when tools run in parallel.
- output must be truncated using `truncateHead`/`truncateTail` (built-in limit 50KB / 2000 lines) to avoid context overflow.
- nested tool calls via `ctx.executeTool()` run through the same validation and hooks, carrying `parentToolCallId`, and their usage rolls up into the caller.

### tool exposure

`exposure` controls reachability: `direct` (declared + callable), `model-only` (declared, not callable), `codemode` (callable from scripts), `deferred` (findable by `tool_search`), `hidden` (registered but unreachable). namespaces group tools (`name__tool`), with `registerPendingNamespace` for still-starting servers.

### commands, shortcuts, flags

`pi.registerCommand(name, { description, handler, getArgumentCompletions })`, `pi.registerShortcut("ctrl+x", {...})`, `pi.registerFlag("my-flag", {...})`. duplicate command names get numeric suffixes (`/review:1`).

### providers, models, MCP

`pi.registerProvider(name, config)` registers or overrides providers (custom baseUrl, apiKey with `$ENV`, models, OAuth, `refreshModels`, native `Provider`). `pi.registerVirtualModel()` routes requests to a physical model. `pi.registerMcpServer(name, config)` connects MCP servers per session.

### user interaction and UI

`ctx.ui` covers dialogs (`select`, `confirm`, `input`, `editor`, with `timeout`/`signal` and `blockedKind`), notifications (`notify`), and a large set of tui customizations:

- `setStatus` (footer status), `setWidget` (above/below editor), `setFooter`, `setHeader`, `setTitle`, `setWorkingMessage`, `setWorkingIndicator`.
- `setEditorText` / `getEditorText` / `pasteToEditor`, `addAutocompleteProvider`, `setToolsExpanded`.
- `setEditorComponent` (custom vim/emacs editors via `CustomEditor`), `setTheme`.
- `ctx.ui.custom()` for full components replacing the editor, optionally as an overlay with anchor/size options.
- `registerMessageRenderer` (context-participating messages), `registerEntryRenderer` (TUI-only entries), `registerMarkdownTransformer` (display-only markdown pass), `registerToolRenderer` (resolve rendering for any tool).

### session persistence and control

`pi.appendEntry` / `appendUsage`, `setSessionName`, `setLabel`. command context adds `getSystemPromptOptions`, `waitForIdle`, `newSession`, `fork`, `navigateTree`, `switchSession`, `reload`, `compact`. state for branching tools should be stored in tool result `details` and rebuilt from `getBranch()`, not from every entry.

### resources and shared event bus

`resources_discover` contributes skill/prompt/theme paths at startup or reload. `pi.events` is a shared bus for inter-extension communication.

## limitations

- extensions run in-process with full OS permissions. they can read prompts, tool calls, files, credentials, and session history. trust the source.
- no unregister for tools. withdraw one by re-registering with `exposure: "hidden"`.
- discovery is one level deep; deeper packages must declare entry points in a manifest.
- factories may run in invocations with no session. do not start processes/sockets/watchers from the factory; defer to `session_start` and close in `session_shutdown`.
- after session switch/fork/reload, old `pi` and `ctx` objects are invalidated and throw. only use the replacement `ctx` passed to `withSession`; captured raw objects (e.g. an old `SessionManager`) are the extension's own responsibility.
- `ctx.mode` differs: `custom()`, component factories, and terminal input only work in `"tui"`; rpc mode routes dialogs over JSON and ignores factories; json/print have no UI.
- command-only session control methods (`newSession`, `fork`, `reload`, ...) deadlock if called from event handlers.
- overriding a built-in tool requires reproducing its exact result shape and `details` type; prompt snippet/guidelines are not inherited.
- tool argument validation is JSON-Schema only: TypeBox refinements, BigInt/Undefined/Void, codecs, and custom formats do not apply.
- notification handlers must not do slow work on streaming events; gate handlers should fail closed.
- at most one markdown transformer per extension; re-registering replaces it.

## why it is designed this way

- **minimal core, maximal extension.** pi refuses to dictate a workflow. the kernel does the least (tools + TUI) so plan mode, permissions, MCP, and subagents can be built without touching core code.
- **clear ownership.** registration mutates extension-local data; actions need the shared session backend. nothing is shared across extensions at the registration layer.
- **pure load phase.** delayed binding via throwing stubs means importing an extension has no side effects and providers need not be ready at load time.
- **lazy context.** getters instead of snapshots avoid the classic "used after replace" bug across session switches and reloads.
- **serial, predictable dispatch.** load order plus per-handler try/catch keeps behavior deterministic and isolates failures; pi survives a bad extension.
- **dispatch modes match event meaning.** fire-and-forget for observation, first-cancel-wins for gates, chain for transforms.
- **fail-safe gates.** tool-call errors block the tool rather than letting a call through, and a blocked call still emits `tool_execution_end` so every finalized call is observable.
- **cache-aware prompt injection.** structured `systemPromptOptions` are diffed into a single patch so prompt edits usually keep the provider's cached prefix.

the result is a pluginized, event-driven kernel: extensions own behavior, the core stays small, and pi stays out of the way of whatever workflow you want.
