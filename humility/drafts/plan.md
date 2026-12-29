plan

# purpose

features.md is an inventory, not a roadmap. this is the order to build it in, and the shape the code takes so that the inventory stays reachable.

the goal is not feature parity with anyone. it's a chat app that is plain to read, cheap to extend, and correct about history.

# principles

1. web only for now. no cli, no tui, no desktop. they are the same core with another view, and a second view is only worth writing once the first one is real.
2. server authoritative. the client sends actions, the server appends events and broadcasts. this is what makes multi device and send/steer/queue fall out for free instead of being synced later.
3. jsonl is the truth, everything else rebuildable. delete the index and lose nothing.
4. every state is a valid state. partial, broken, half generated. never write guards that assume a clean tree.
5. extensions later, but design the seams now: hooks at message render, tool render, generation, and broadcast. no plugin loader yet.

# scope

build in vertical slices. each slice is usable on its own, and none of them are scaffolding for a later one.

## 1. chat container

routes, nav, empty chat, jsonl events persisted, list of chats, chat creation and deletion. no generation.

proves: event log, rebuild, routing, auto rerender.

## 2. generation

provider config in preferences, model selection per chat, send, stream, abort, reload while streaming.

server runs the loop and appends events. the client never holds the stream, it reads events.
steer and queue are deferred, but the events they need (`message`) exist from here.

proves: generation, streaming over websocket, provider settings.

## 3. history

branch from any message, edit, retry per generation, regenerate. view state (switch sibling) persisted or not.

this is where event sourcing earns its keep; nothing else about it should be clever.

## 4. reading

progressive disclosure of internals, tool call/result pairing, rich renderers for common tools with plain fallback, md components, scroll behavior, toc-ish navigation within a chat.

## 5. reach

multi device is already true once the server is authoritative. reach means: remote access, auth, compression, static asset caching. last because it's deployment, not design.

## later, not planned

multi tenant, agent teams, sandbox, messenger bridges, cli/tui, file/folder ops in the files app beyond list and view.

# data

```
data/
  chat/<chat_id>.jsonl
  config/preferences.yaml
  index/cache.sqlite
```

jsonl per chat, one line per event, append only.

```
{ id, chat, parent, time, type, data }
```

- id: unique, time order irrelevant
- parent: the event this one follows, forming a tree, empty for chat creation
- type: noun verb, e.g. `message create`, `message update`, `generation start`, `generation finish`, `chat update`
- data: type specific payload

rules:

- content changes append new events, never rewrite a line. edits, retries and branches are all just events with the right parent.
- when two events are ambiguous, time decides. no vector clocks, no per field merge.
- anything unlisted (ui state, drafts, scroll) is not history and is not synced. keep it in memory or preferences.

index:

- sqlite is a folder scan plus a rebuild action. chat order, message text, search.
- if the log and the index disagree, the log wins and the index is rebuilt.
- start without the index if it's ever in the way.

# backend

```
backend
  action
    chat.ts        # list, read, create
    message.ts     # send, edit, retry, abort
    provider.ts    # presets, models fetch
  broadcast
    chat.ts        # appended events, folded by the client
  generation.ts    # the loop
  store.ts         # jsonl append and read
  index.ts
```

- an action is a control: it may append events. a broadcast is the fan out: it never appends.
- each chat is a fold over its own log; the server keeps folded chats in memory and folds on read.
- generation lives on the server so any tab, or any device, can attach to or abort it.

# web

```
web
  component
    Chat.tsx, ChatList.tsx, Message.tsx, Composer.tsx, Providers.tsx
  design/plain.css
```

- chat state is a fold over events, the same fold as the backend but without generation. one function, shared.
- the composer sends intent, not state: send, later steer or queue. it never mutates the message list.
- view state is local unless it proves worth syncing.

# open questions

- per chat jsonl or one log. per chat is simpler to read and delete, worse for a single ordered stream. going with per chat.
- sqlite at all before search exists, or an in memory scan first. leaning scan first, index when it hurts.
- does a generation write events incrementally or once at finish. incrementally, otherwise reloading mid stream is a special case.
- are messages the unit or blocks within a message. messages, with tool pairing as a render concern, not storage.
- how much of `plain.css` survives the chat ui. it should survive; if chat needs new primitives, those are tokens, not overrides.
