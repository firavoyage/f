plan

# intent

an elegant chat interface. server authoritative, append only history, plain web. this is the implementation spec: protocol, storage, events, flows. the layer between spec and impl is nobody's concern.

# protocol

two things on the socket.

actions are request/response. non mutative actions return something meaningful (`chat.read`, `chat.list`, `provider.models`). mutative ones are fire and forget: the action does the work and the result arrives as a broadcast, so the caller renders from the broadcast, not from the response.

broadcasts are server to all clients. every client hears everything. a client on a chat can ignore other chats, a client on files can ignore the index, but ignoring is an optimization and not required now.

a mutative action does not need a response. `message.send` returns void and the client clears the prompt on send, not on reply. if the prompt should be kept on failure, that is a later problem, not a protocol one.

# storage

```
data/
  chat/index.sqlite
  chat/chats/<id>.jsonl
  chat/tools/<tool_call_id>.txt
  config/preferences.yaml
```

sqlite is the index. the jsonl logs are the truth. the index is rebuildable from the logs.

## index

```
chat_item(
  id text primary key,
  title text,
  folder text,
  created_at integer,
  updated_at integer,
  status text,
  info text
)
```

- times are ms, via `utility/time`. `created_at`, `updated_at`.
- `folder` is a slash path. nesting is implied by the path, nothing else decides it.
- `status` is a plain string. `delete_chat` sets `'deleted'`.
- `info` is a json blob for whatever an extension or a later feature needs. no schema imposed on it.
- no general filter. queries are the ones the ui actually calls: `list_chats` (active), `list_archived`, `list_deleted`, `search_chats`. add a query when there is a caller, not before.

use `node:sqlite` `DatabaseSync`, as the reference does.

## log

one append only jsonl per chat.

```
type event = {
  id: string
  parent: string
  created_at: number
  finished_at: number
  type: event_type
  data: any
}
```

- `parent` is the event this one hangs off. the first event (`create chat`) has no parent.
- `finished_at` is set on messages and generations when they settle, 0 while live.
- appends per chat are serialized (`appends[id]` chaining), so two writers cannot interleave lines.
- read dedupes by event id, keeping the latest line per id, and tolerates torn or non json lines. append only means a rewrite of an event id is a correction, not an error.

# events

```
create chat        data: config
message            data: message
message update     data: {id, ...patch}
update config      data: config
generation start   data: {message}
generation finish  data: {message, reason, usage}
```

- `create chat` is the first line. its data is the initial config, so a chat is born with a tool set.
- `message` creates a message. the assistant placeholder is a `message` with empty content and `finished_at: 0`. one event type for user, assistant, tool, and placeholder.
- `message update` finalizes: it writes the accumulated content and `finished_at` at the end of a generation or on abort.
- `update config` applies to the next turn, never the running one. context is built when the turn starts.
- `generation start` and `generation finish` mark the loop. active state is derived from the log: a generation start with no finish after it. no server side state flag needed for correctness.
- no `view` event. view state is local until it earns sync.

```
type message = {
  role: 'user' | 'assistant' | 'tool'
  content: string | part[]
  tool_calls?: {id: string, name: string, args: any}[]
  tool_call_id?: string
  usage?: any
}
```

`content` is a string or an array of parts for multimodal. a tool result is its own `message` with `role: 'tool'` and `tool_call_id`, a sibling in the chain, not a block inside the assistant message. render pairs the request and result by id; storage keeps one shape.

```
type config = {
  provider?: string
  model?: string
  reasoning?: string
  tools?: string[]
}
```

# live state

stream chunks never touch the log. the server keeps a buffer per active chat and broadcasts chunks as they arrive. the client appends the chunk to the message and rerenders.

```
broadcast chat.event  {chat, events: event[]}   # persisted, anyone joining later sees these
broadcast chat.stream {chat, message, delta}    # ephemeral, never logged
```

at `generation finish`, the loop persists the accumulated content once as `message update`, then broadcasts `chat.event`. at abort, the same flush, so the partial is never lost. a reload mid stream reads the partial from live state instead.

# flows

## send

```
message.send {chat, parent, content, mode: 'steer' | 'queue'}
```

not generating:

```
server: append message (user) to parent
        append message (assistant placeholder, empty) as its child
        append generation start
        broadcast chat.event for the three
        detached: run the loop
web:    clear the prompt, the broadcast does the rest
```

generating: the message is still appended and broadcast, child of the live assistant message. nothing is queued in memory. only the running loop's behavior differs.

- `mode: 'steer'` — the loop checks for a new user child at every turn boundary, after each tool result and before the next model call. when it finds one: finalize the current assistant message with what accumulated, append generation finish, then the user message becomes the head, a new assistant placeholder is appended as its child, generation start, continue in the same loop. the next model call sees partial assistant plus the steer, which is what generating on partial content means.
- `mode: 'queue'` — the loop ignores it. at generation finish it notices the head is a user message with no reply child and starts a new loop. if the loop was on its last turn this is identical to steer.

persisting instead of holding is the whole trick. a steered message nobody consumed is a real user message, so after a restart or reload it is just the head and a normal loop picks it up. steering costs one check and zero state.

## abort

```
message.abort {chat}
```

abort the controller. the loop's finally block flushes the buffer, appends `message update` with `finished_at`, then `generation finish` with `reason: 'abort'`, and broadcasts. because chunks never persisted, abort must flush or the partial is gone.

## edit and retry

both are a send with an explicit parent, so both are branches.

```
message.send {chat, parent, content}          # edit: parent is the edited message's parent
message.send {chat, parent, mode}             # retry: parent is the user message, a new assistant sibling
```

an edit appends the new user message as a sibling of the original and generates on it. a retry appends a new assistant placeholder as a sibling of the old reply and regenerates. the old branch stays in the log forever. sibling order comes from `created_at`.

retry can carry metadata in the message or the following event (`retry: true`, source id) so the ui can render a retry differently from an edit. it is just data, no new event type.

## view

siblings come from the fold. switching is local state, `{[parent]: child_id}`. if it proves predictable enough to want everywhere, it becomes an event later.

## read and list

```
web:   await perform('chat.read', {id})
server: {item, events, live?}
         live is the in memory buffer for an active generation
web:   set the chat id and loaded flag after the await
```

js is single threaded and the socket preserves order, so every broadcast before the read resolves is either another chat or unconsumed, and every broadcast after it applies. this is why setting `loaded` after the await is correct and not a race.

```
chat.list {} -> {items}
web subscribes chat.item and upserts by id. no refetch.
```

`chat.item` fires on every index write (create, config, title, delete, updated_at bump).

## boot

open the database, then for each `chat/chats/*.jsonl` with no row build the row from the log. for each row with no file, status deleted. read dedupes, so a partially written last line is skipped, not fatal.

# context

`build_context(item, events)` walks the active branch and maps messages to openai compatible shape. config is read at turn start, so a mid turn `update config` does not change the running turn. anything unlisted (drafts, scroll, open panels) is not history and stays local.

# backend

```
backend
  action
    chat.ts      # chat.list, chat.read, chat.create, chat.update, chat.delete
    message.ts   # message.send, message.edit (send), message.retry (send), message.abort
    provider.ts  # provider.models
    index.ts
  chat_storage.ts  # sqlite index and jsonl appends
  generation.ts    # the loop, abort controllers per chat
  websocket.ts
```

`chat_storage.ts` follows `archive/2.6/backend/chat_storage.ts`: columns as data, `init_database`, `list_chats`, `create_chat`, `read_chat`, `update_chat`, `delete_chat`, `append_chat`, `read_events`. the pieces I keep from it are the per chat append chain and the latest by id dedupe.

`generation.ts` owns the in memory buffers and controllers, keyed by chat. on finish it clears the buffer and persists. it is the only place that knows a chat is live.

# web

```
web
  component
    Chat.tsx        # fold, view state
    ChatList.tsx    # chat.item upsert
    Message.tsx
    Tool.tsx
    Composer.tsx
    Providers.tsx
  shared/chat.ts    # fold, build_context, types
  design/plain.css
```

`shared/chat.ts` is imported by both backend and web, the first such module. it is pure: events to chat, messages to context. no i/o.

the composer performs an intent and clears. it never edits the message list. rendering: known tool names render rich and fall back to the name plainly, unknown args render as a yaml code block, results as text. collapse per message, auto collapsed only after the turn finishes, never mid stream.

# slices

1. container — chat_storage, chat.list/read/create/update/delete, boot rebuild, ChatList and an empty chat. no generation.
2. generation — provider config, model pick, message.send, chat.stream, generation finish, abort, read live.
3. history — branches, edit, retry, view switching.
4. reading — tool renderers, collapse, scroll, md.
5. steer and queue — one check in the loop, one mode flag. small once 2 and 3 exist.
6. reach — auth, remote access, assets. deployment, not design.

folders beyond a `folder` string, fs linked instructions, cas images, agent teams, cli/tui: not planned.

# tools and context, empirical

- truncation: `tool_output_limit` in preferences. on truncate the full output goes to `chat/tools/<id>.txt`, the message keeps the path. standard, cheap.
- sequential tools. no parallelism machinery.
- no approval prompts. trusted machine.
- no tool registry factories. a tool is `{name, schema, run}` and a renderer is optional.

review before slice 2. the rest is not planned.

# open

- does `message update` handle a tool result, or is a tool result a fresh `message` with role tool. leaning fresh, so update only ever means finalize.
- title from the first user message truncated, or a model call. truncated for now.
- keep the fold for open chats, or only for live ones. only live for now, revisit if folding on every read shows.
