plan

# thoughts

i have some ideas initially, and after reading your 



# purpose

features.md is an inventory. this is the shape and the order, written as concrete flows so it can be judged, annotated, or thrown out line by line.

# principles

1. web only. cli, tui, desktop are the same core with another view, worth nothing until the first view is real.
2. server authoritative. the client sends actions, the server appends events and broadcasts. multi device and steer/queue fall out instead of being synced later.
3. jsonl is the truth. sqlite is an index and is rebuildable from the logs.
4. every state is a valid state. partial replies, aborted generations, orphaned branches. never guard against a clean tree.
5. order is fixed, timing is not. `parent` decides the tree, `time` breaks ties.
6. mutations live in actions, not in web broadcast handlers. unlike preferences, the chat's truth is on the server, so appending cannot happen client side.
7. extensions later. only plan the seams: message render, tool render, generation, broadcast.

# data

```
data/
  chat/<chat_id>.jsonl
  chat/tool/<tool_call_id>.txt
  index/chat.sqlite
  config/preferences.yaml
```

## event

one line per event, append only, per chat.

```
type event = {
  id: string
  chat: string
  parent: string | null
  time: number
  type: event_type
  data: any
}

type event_type =
  | 'chat create'
  | 'chat update'
  | 'chat delete'
  | 'message create'
  | 'message patch'
  | 'generation finish'
```

`chat create` is the first line and has `parent: null`. everything else points at an earlier event.

## message

a message's `data` is `{role, blocks}`. a block is a renderable unit, so pairing a tool call with its result is storage, not a render trick, and progressive disclosure is just hiding blocks.

```
type block =
  | {type: 'text', text: string}
  | {type: 'tool', id: string, name: string, args: any}
  | {type: 'result', id: string, output: string, truncated: boolean}

type message_data = {
  role: 'user' | 'assistant' | 'tool'
  blocks: block[]
}
```

`message patch` is `{message, index, block}`. `index == blocks.length` appends, otherwise it replaces. streaming text is repeated patches of the same text block, so no deltas are concatenated and any prefix of the log is a valid message. full text per patch is fine, payload size does not matter here.

a live generation is a message with no `generation finish` after it. nothing else marks it.

## sqlite

```
chat(
  id text primary key,
  title text,
  created integer,
  updated integer,
  provider text,
  model text,
  messages integer,
  events integer,
  deleted integer default 0
)
```

`events` is the line count of the jsonl. on boot, a chat whose file line count differs from its row is re-read and its row rewritten. the log always wins.

list is a query, not a folder walk. that alone earns the index: `select * from chat where not deleted order by updated desc`.

# flows

notation: `web → action` is a request, `server → broadcast` is a push to every connected client.

## open chat page

```
web: perform('chat.list', {})
server: rows = select ... order by updated desc
        return {chats: rows}

web: ChatList subscribes 'chat.summary'
      upsert row by id, refetch nothing
```

the page always lists everything. no recents, no paging, no "show more". `chat.summary` fires on every index write.

```
type summary = {id, title, updated, messages, provider, model, deleted}
```

## create chat

```
web: perform('chat.create', {id, provider, model})   // id is a client uuid
server: append {type: 'chat create', parent: null, data: {provider, model}}
        insert index row {title: 'new chat', updated: now, events: 1}
        broadcast 'chat.summary' {chat: row}
        return {chat: row}

web: route to /chat/<id>, the row is already in the list from the broadcast
```

client generated ids mean creation needs no response to route. the response exists only for the current tab.

## open chat

```
web: perform('chat.read', {id, since: last_event_time})
server: read the jsonl from the index offset, or all of it
        return {chat: row, events}
web: fold(events) into chat state, render
      subscribe 'chat.event' → if payload.chat == current, append and refold
```

reading while generating is not special. the fold shows a live message, and events keep arriving.

## send

```
web: perform('message.send', {chat, parent, content})

server, inside the action, synchronously:
  if a generation is active on this chat → defer to steer/queue (not now: return busy)
  user = append {type: 'message create', parent, data: {role: 'user', blocks: [{type: 'text', text: content}]}}
  reply = append {type: 'message create', parent: user, data: {role: 'assistant', blocks: []}}
  broadcast 'chat.event' {chat, events: [chat create..., user, reply]}
  update index {updated, messages, events}, broadcast 'chat.summary'
  return {message: reply}   // the action does not wait for generation

server, the generation loop, detached:
  for each flush of the stream:
    append {type: 'message patch', parent: reply?, data: {message: reply, index: 0, block: {type: 'text', text: accumulated}}}
    broadcast 'chat.event' {chat, events: [...]}
  on tool call:
    append patch {index: n, block: {type: 'tool', ...}}, broadcast
    run the tool, append patch {index: n + 1, block: {type: 'result', ...}}, broadcast
  at the end:
    append {type: 'generation finish', data: {usage, reason}}
    broadcast 'chat.event'
    update index, broadcast 'chat.summary'
```

the action returns before the first token. every later byte is an event, so reload, second tab, and second device are the same code path.

abort:

```
web: perform('message.abort', {chat, message})
server: abort controller stops the loop
        loop appends {type: 'generation finish', data: {reason: 'abort'}}
```

## edit

editing is a sibling, not a rewrite.

```
web: perform('message.edit', {chat, message, content})
server: original = fold.find(message)
        user = append {type: 'message create', parent: original.parent, data: {role: 'user', blocks: [...]}}
        reply = append {type: 'message create', parent: user, data: {role: 'assistant', blocks: []}}
        broadcast, generate
```

the old branch stays in the log forever. the fold keeps `children[parent] = [ids]` and the active branch, so both versions are renderable.

## retry / regenerate

```
web: perform('generation.retry', {chat, message})
server: old = fold.find(message)
        reply = append {type: 'message create', parent: old.parent, data: {role: 'assistant', blocks: []}}
        generate
```

same as edit, one parent up.

## switch version

not an event. the fold gives siblings, the view picks one.

```
let view = {active: Record<parent_id, child_id>}   // local state
Message: siblings = children[parent]
         render siblings.length > 1 ? `2/3` and arrows : nothing
```

if this proves predictable enough to want on every device, it becomes a `view` event later. not now.

## rename, delete

```
web: perform('chat.update', {chat, patch: {title}})
server: append {type: 'chat update', data: patch}
        patch index row, broadcast 'chat.summary' and 'chat.event'

web: perform('chat.delete', {chat})
server: append {type: 'chat delete'}
        index deleted = 1, row disappears from list, file stays
```

nothing purges the file. deletion is a flag, so it is undoable and the log stays complete.

## config

per chat, appended as `chat update` because it changes what a generation means.

```
{provider, model, reasoning, tools}
```

the composer reads the folded config. global provider credentials stay in preferences as today.

## providers

```
web: perform('provider.models', {provider})
server: fetch the openrouter model list (or preset), cache in data/cache/
        return [{id, name, popularity}]
```

the provider form checks models into preferences. `preferences.update` keeps its current flow: action relays a broadcast, every client applies, server persists.

## boot

```
backend index.ts:
  open/create index/chat.sqlite
  for each data/chat/*.jsonl:
    if no row, or row.events != line count:
      read the file, append missing events to a fresh fold, upsert the row
  for each row without a file:
    mark deleted
```

the fold is only kept in memory for chats with a live generation. everything else folds on read. one chat is cheap to fold and the log is already in the page cache.

# fold

one function, shared, no i/o, no generation.

```
fold(events) → {
  chat: {id, title, provider, model, ...},
  messages: Record<id, message>,
  children: Record<parent_id, id[]>,
  head: id,
  generating: boolean
}
```

the viewer walks `children` from the root along the active picks. everything else in the log is unreachable history, which is exactly what a branch is.

lives at `source/shared/chat.ts`. this is the first module both backend and web import, and the first pressure on the current layout.

# backend

```
backend
  action
    chat.ts      # chat.list, chat.read, chat.create, chat.update, chat.delete
    message.ts   # message.send, message.edit, message.retry, message.abort
    provider.ts  # provider.models
    index.ts
  store.ts       # jsonl append, read, line count
  index.ts       # sqlite open, reindex, queries
  generation.ts  # the loop, abort controllers per chat
  websocket.ts
```

there is no `backend/broadcast/chat.ts`. client broadcasts stay preferences only; chat writes happen in actions because the write and the push are one decision.

# web

```
web
  component
    Chat.tsx, ChatList.tsx, Message.tsx, Block.tsx, Composer.tsx, Providers.tsx
  design/plain.css
```

- chat state is `fold(events)`. controls mutate events and view state, broadcasts append events. rerender is automatic.
- the composer never edits the message list. it performs an intent and lets the broadcast land.
- rendering: known blocks rich, unknown blocks plain (args and raw output). known tools start with read, write, edit, bash.
- progressive disclosure is a per message collapse state, auto collapsed only after the generation finishes, never while streaming.

# slices

1. container: chat.list/read/create/update/delete, index, fold, list and empty chat. no generation.
2. generation: provider config, model pick, send, stream, abort, reload mid stream.
3. history: edit, retry, branch switch.
4. reading: block renderers, tool pairing, collapse, scroll.
5. reach: auth, remote access, asset caching. deployment, not design.
6. later, unplanned: steer, queue, multi tenant, agent teams, sandbox, bridges, cli/tui.

# tools and context

empirical, borrowed from pi and only what pays for itself.

- truncation: one const in preferences, `tool_output_limit`. on truncate, full output goes to `data/chat/tool/<id>.txt`, the block keeps the path and `truncated: true`. cheap, and it's the standard way to avoid losing what the model already read.
- sequential tool execution. no parallel machinery for operations that take milliseconds.
- no approval prompts. this machine is trusted.
- context: system prompt plus `AGENTS.md` from the chat's cwd. no summarizer yet, prefer auto save to file over compression.
- no tool registry factories. a tool is `{name, schema, run}` and a renderer is optional.

review: which of these to keep before slice 2. the rest are not planned.

# open questions

- flush cadence for `message patch` while streaming. time or characters, as a pref const. leaning 200 chars or 500ms, whichever first.
- `node:sqlite` is experimental, `better-sqlite3` is native, `bun:sqlite` is not node. needs a decision, and node compatibility is required.
- title from the first user message truncated, or a model call. truncated for now, no extra request per chat.
- do open chats fold on read every time, or stay folded while mounted. keeping the fold only for live generations is simpler; revisit if it shows.
- where the fold's active branch lives if view state ever syncs. not now.
