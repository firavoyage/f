features and ux

# ux and ia

on app you have sidebar, main, and side panel. sidebar for navigation. main and panel as workspace desk, can be chat, files, terminal, or views in general. you may use global search or command palette for efficiency.

main and panel are similar. they display tabs. main shows one tab. panel shows one or a few and tab bar. you may show either or both on screen.

---

routing

```
/ # new chat
/c/(thread_id) # message id are just id attr (role is role attr, ignore aria stuff) on html so linking would work, if supported in the future. you do not handle it when not on focus path. prefer branching for this use case.
/chats # /c -> /chats
/files
/files {path, machine_id?}
```

---

specifically,

sidebar

```
(sidebar toggle) (search) (more)

(more)
  group by folder >
    none # flat
    project # only top level folder
    folder # full folder hierarchy
    date # later
    unread # later
    state # later
    custom groups # later
  sort by last activity >
    name
    date created # created at
    last activity # updated at
  ---
  preferences
  keyboard shortcuts # later
  help # later
  about humility # later

# nav links
New Chat
Chats
Files

(threads)
  (folder) > ... (more)
    popup: cwd, ...
  (thread) ... (more)
    pin
    rename
    move to folder
  view all -> /chats # later
```

chat

```
# user message prose is rendered as textarea, enter triggers edit/retry, ctrl enter triggers branch and send
# edit button focuses user message for identical content (as you click, you have retry button otherwise)

# retry and branch are shown on both prompt and reply but trigger the same action
# versions on prompt are edits
# versions on reply are retries

title bar
  sidebar toggle
  title, thread info actions, share, panel toggle # later

(messages)
  message prose
  message controls
    copy edit more (versions) (timeago) # edit shows on user msg
    versions
      1 2 3 4 5 # by default you can go directly wo nav back and forth on <1/5>
    more
      retry
      branch

prompt field
  "Write a message..."
  attach # "@", "/"
    upload photo
    take a screenshot # later
    add from library (files), upload from computer # later
  dictate, voice # later
  send
status bar
  (folder) # "Add to project" when empty
  options
    model
    reasoning effort
    toolset # later
```

file

```
# supported ext are rendered
```

markdown file

```
(prose)
(toc) # on the right
```

settings

(todo)

```
# appearance is the first focused tab, though you may toggle chat options more frequently
# it's recommended to use commands (e.g. inc/dec/set reasoning effort, loop through pinned models), or options on prompt field if you prefer gui

appearance # combine general, appearance, and behavior to reduce mental overhead
  lang = en

  color mode: system | light | dark = system
  # theme
  # accent
  # density
  # motion
  # contrast
  # dynamic loading = off

  wrap long code = off

  stream replies = true # later
  show only completed paragraphs = true # later
  fade in = false # later

  auto scroll on send: put your message on top | put your message on bottom | scroll to bottom of reply | off
  auto scroll to bottom of thread on open = off
chat
  model # a dedicated component
  reasoning effort

  instructions # later
  preset of instructions (personal info, tone, specific aspects) # later

  # memory

  use per thread options = off # later, replace current settings on open thread, or you may turn it off if you prefer simplicity or like you wanna ignore dated model or irrelevant config all at once

  presets # later
    save current
    import/export
    (preset)
      default for new threads # replace current settings on new thread

  capabilities # later, general tools (connectors or functions)
    artifacts
    charts and diagrams in chat
    create and edit files
  knowledge # later, general on demand instructions, name desc and details
providers
  chat
  web search
  # specific model by use case
devices # later
plugins # later, specific powerful extensions
notifications # later
keyboard shortcuts
```

global search

(todo)

```
# vscode like
# search everything (incl. commands, though not prioritized)
```

command palette

(todo)

```
# technically same ModalSearch component as global search
# prepend `>`
```

# ixd

you do not create arbitrary empty threads on new chat. you create after they send first message.

---

by default you scroll the new user message to top on send.

on web, you may attach `last` attr to the last msg, have plenty (1dvh) margin bottom if last msg is user, or min height for `last & role=assistant`.

---

vim

```
# extension/web/vim

esc to blur
i to focus prompt if document active element isnt of field tag

settings
  # scroll height > 1 -> px, otherwise -> percentage of client height
  scroll height for jk
  scroll height for du
  scroll height for (shift) space
  scroll behavior: instant | smooth = instant
```

---

zen mode

```
# extension/web/zen mode

hide titlebar

hide sidebar, message controls, and attach/options on prompt field, unless hover or focused

hide scrollbar on chat
```

---

copy on select

```
settings
  copy on select for: everywhere | only replies
  clear selection after copy = true
  copy as markdown = false
```

---

propmt drafts

```
# web

you may maintain thread id -> lastest prompt mapping on localstorage
```

synced arbitrary storage is out of scope.

# action and broadcast

clients usually do not request data when possible. they perform actions via controls. they subscribe what they need (typically a specific thread). and they receive broadcasts to update ui state.

for example, they may send a message. and they will receive update tree (a new assistant message), update message (an empty message), some append message (message delta if streamed), and a last update message (finalized complete message incl. finished_at and stats).

you may connect remotes, such as your laptop localhost and your vps. they will do a complete sync on connection (startup or back online) and receive broadcasts from each other.

in the future, broadcasts and file writes could be throttled. for broadcasts, you may append to an array and fire some special {type broadcast, action batch, payload broadcasts}. for files, you may simply take only the last write in a time window and raw append (if really used) can be concatted.

broadcasts may also write jsonl log.

---

thread

```
# crud

# read and update are essential
# create and delete can be a kind of update

# all actions take one object param

# you always broadcast to remotes
# for thread index updates, you broadcast to all clients
# for thread updates, you broadcast to subscribers

# for the actions that may broadcast, they take an additional machine id, which passes down to broadcast fn. when you receive a broadcast from remote, you do not broadcast back to that exact machine id. (assume no complex looping remote graph)

# only broadcasting actions eventually mutate
# updates can look like polymorphed set state
# update: data -> (set data)
# update: (data -> new data) -> (set new data)
# update: (data -> void) -> (set data, assume in place mutation)

create thread
  thread id = random id
  thread = thread template
  thread info
  -> thread id

read thread index
  user id?
  -> filtered thread index (or thread index when user id absent)

# set thread info (metadata) as a whole on thread index
update thread info

# read thread content
read thread

# set thread content (tree, messages, ...) as a whole
update thread

update tree

update message: thread id, message id = random id, message

# arrow means mapping, whether dict or fn. delta is record<string, string> here.
append message: thread id, message id, delta: (string -> string) ->
  for all key on delta, init as empty string on message if non existing, concat string

set thread is active

subscribe thread

unsubscribe thread

generate reply: message id, messages = build context
  generate oai stream into message id

call tool
  create message
  get tool from server state, call it, stream into the message

generate reply with tools
  generate reply
  concat and send steered messages
  while tools
    parse tools
    for each tool sequentially
      call tool, await finish
      concat and send steered messages
    generate reply
    concat and send steered messages
  concat and send queued messages

send message = append and, if not already active (in loop), generate reply with tools

# focus is content. it does persist on backend and sync across devices normally. not now, but you could skip its action on frontend controller and force tree to some localstorage state.
focus message

delete message
  remove such child, set focus to (prev) sibling (unset if needed)

edit message: thread id, parent message id, message
  update tree, unset parent focus
  send message

retry reply: thread id, parent message id # parent message id is user
  update tree, unset parent focus
  send same message

abort thread

pending steered messages, pending queued messages = thread id -> []

steer message
  send if inactive
  append to pending steered messages

queue message
  send if inactive
  append to pending queued messages
```

abstract actions and controls

```
# defined on client (e.g. web), they just perform fundamental actions and have no capability of broadcasting or disk persistence

rename thread

move thread

pin/unpin/archive/unarchive/delete/restore/... thread

branch thread
  thread id
  new thread id = random id
  last message id

  remove children and unset focus of last message on a copy
  create thread

  -> new thread id

# they see "modify" rather than a general "update"
modify message = update message

create message: thread id, message id = random id, message, parent = last message id, should focus = true -> message id
  update message
  build path
  update tree add children to parent, and focus


```

---

storage

```
# content addressed

create object

# update object info

read object
```

---

automation

(todo)

```
create automation

update automation

read automation

list automation
```

# sync

you connect your laptop to vps. maybe not vice versa if behind cgnat. they can talk in two way after connection.

will cause no problems if you connect back. it changes nothing on the `remotes: machine_id -> client` mapping.

for all websockets, reconnect every second. no exponential backoff or random.

---

full sync

on connection, you read thread index, import new threads, take the latest (by `updated_at`) for existing threads, and merge thread index.

you will read remote threads iff it's non existing here, or if it has more recent update.

take means overwrite. you assume very rare conflicts and overwrite anyway. it works pretty well and any hardening is out of scope.

---

when connected, you listen for broadcasts and simulate the crud locally.

# data structure

thread

```
# a thread should have only one root
# better to create special threads of parent id

tree: root | message id -> # root: number = 0
  children: message id[]
  focus: message id?
messages: message id -> message
options? # per thread settings, like model reasoning effort
```

message

```
type: message | ... (custom data)
created_at
finished_at?
role: system | user | assistant | tool
...
```

system/user (prompt)

```
content
```

assistant message (tool calls / reply)

```
content
reasoning
tool_calls: tool_call[]
  id
  name: string
  arguments: string
usage?
perf?
model
error?
status?
```

tool message (result)

```
name
arguments
content
error?
status?
```

thread index

```
thread id -> thread info
```

thread info

```
title
folder
type: 'chat' | 'automation' | 'subagent' | ... = 'chat'
status: '' # like html class, e.g. 'archived unread pinned shared'
created_at
updated_at # reflect both thread info and thread content
parent id? # like automation id, or parent thread id for subagent
user id? # no sec or isolation, but your trusted friends may see just their own threads on frontend
```

project index

```
# later
# bind cwd, custom instructions, etc. to folders
# also helps index files
```

payload (perform action and respond)

```
type: request | response | broadcast
...
```

request payload

```
request id
action
payload
private key?
machine id? # when given, it proxies the request
```

response payload

```
request id
payload
```

broadcast payload

```
action
payload
```

event (in log, for event sourcing)

```
# a line in jsonl
action
created_at
payload
```

# source file structure

```
action
  thread # thread and message
  storage # attachments and artifacts
  automation
  path # define file location via utility/file
  index # reexport everything
backend
  serve # setup boilerplate
  init # e.g. generate random machine id
  state
  respond # websocket, handle actions, broadcast
  sync # handle broadcasts from remotes
  auth
extension
  read
  write
  edit
  bash
  web fetch
  web search
  ...
utility
  (util) # put it here if it doesnt use web/node api, even if it's meant for web
  web
    (util using web api)
  backend
    (util using node api)
localization
  en
  (lang)
asset
web
(cli)
```

# storage file structure

```
# .yaml generally

data
  chat
    thread_index
    thread
      (thread id)
    log
      (thread id)
  object # later, content addressed storage for images attachments artifacts
config
  auth
  config
  env
  chat
    settings
cache
  chat
    model_index
```

# config

auth

```
private key # e.g. sha256 of random id
```

config

```
# static server config

machine_id = random id # fixed after init if non existing
no password = true # prefer local convenience default over remote sec
xdg = false # widely requested among tinkerers
```

settings

```
# user settings
# extensible
# flat in code (e.g. appearance.mode instead of appearance: { mode: ... }), though nested here for readability
# the exact taxonomy of settings ux have a separate mapping on frontend
# extensions are generally namespaced like `vim.scroll_height_jk` wo some "ext" prefix. do not handle name collision.

appearance
  mode: system | light | dark

privacy
  share by default = true # they can access when they know thread id
```

env

```
# referenced as $key in settings (assume no secrets starting w dollar symbol)
# key -> value

openrouter: ...
exa: ...
```

# backend

auth

```
auth private key -> boolean
  if no password, true
  otherwise match
```

state

```
# perf/gc out of scope
# client is stable across ws listener calls
# you have client.send

remotes: machine_id <-> client
clients: Set<client> # all connected clients, e.g. for thread index updates
subscribers: thread id -> Set<client>

thread index

threads: thread id -> thread

is active: thread id -> bool # if anything unfinished, iff no aborter
thread_aborter: thread id -> Set<abort>
  abort if possible
  update (finish) message w current content, plus an aborted status
  # it should not append after abort. if it really does, just let it append normally. you do not handle undefined behaviors.

---

actions

tools

---

# extensions may define new actions and perform their specific ones
load action
  overwrite action

# extensions may override builtins
load tool
  overwrite tool
```

init

```
# like await import

for now, just load every builtin extension and all actions
```

respond

```
auth request
  try auth (if no password or if they have key)
  check whitelisted actions (e.g. read on shared thread)

respond request
  auth only once
  call action

proxy request
```

# extension

extensions take all server state (actions, tools, etc.) and current thread as mutative reference and inject any code, directly, or as functions on some registry.

extensions can inject instructions and set config.

plan mode can changes tool set and system prompt of current thread on (de)activate.

knowledge extension grabs the index, i.e. names and desc, into system prompt, and tells where to read the details.

extensions can decorate actions and render custom ui.

a grammar learning extension decorates send. they create message of "grammar" type, send a direct "generate oai stream" extracting the last msg from thread, before calling the regular send. on web it may render a custom block. it would be rendered as normal assistant if they do not render.

gen ui instructs custom formatting, and hooks render markdown. it may take certain code blocks or html tags, and render as mermaids, charts, or iframes. it may make follow ups clickable, which fires send message.

ask, when it finds such output, mounts a selection component, which sends message.

extensions can hook tools.

a git extension captures state before mutative tools. it may hijack finish to inform the hash to revert.

a permission extension takes the tool fn, does nothing until it broadcasts their own type, listens and shows on frontend, sends an approval or cancellation into the handler of its own action.

extensions can mutate thread in non standard ways and trigger custom workflows or agentic loops.

a fuse extension overrides send message and sends your request to a few models, overrides build context to only include prev reply from the same model (or first model if nonexistent), and decorates render message prose to prepend a model id on markdown content. it may also creates a summary.

a bench extension overrides send message, does nothing, and create same sub threads ("subagents") of distinct models, hooks call tool to block web access and rewrite path to each folder (or docker).

extensions can run code directly on web and mutate dom.

a sidechat branches the current thread and shows on the same page.

extensions can run code directly on backend and import all code like a builtin.

an export extension may take thread index, read all threads, format filenames and markdown content in a custom way, and append into a folder.

---

two extensions might not be compatible regardless of loading order. it's not to be completely solved.

in the future you may have some abstractions for common use cases or injection behaviors.

# extension/tool

builtin tools

```
# structure to match oai api
# generally, the fn signature, or desc, on instructions, and the fn, maybe `call(params, listeners, abort)` (like generate_openai_stream)

write

read

edit

# no sec, full shell env
# call an arbitrary string that can contain multiple commands or heredoc as if in terminal, rather than pointing to some binary and passing arg array
bash

web fetch = wrap web fetch jina like a tool

# use a service
web fetch jina

# fetch, extract main content via mozilla readability, and convert to md
# web fetch readability

web search = wrap web search exa like a tool 

web search exa
```

# utility

text

```
text: string -> string
  # in the future, take the localization text
  make it title case, i.e. split by underscores, capitalize each part of length threshold, and concat w spaces
```

time

```
# in ms

now -> timestamp

format ...
```

schedule

(todo)

---

generate

```
generate_openai_stream options listeners abort -> promise void | error

options: { base_url, key, model, messages, tools }

listeners:
  append? # append message
  finish # update message
  append_raw? # maybe raw delta object, out of scope
  finish_raw? # maybe full stream text, out of scope

abort: {current: () => abort if possible}
```

---

thread

```
empty thread

build path: thread -> message id[]

build message node path: thread -> message node[]
  id: message id # exclude root
  parent: node
  siblings: message id[] # incl. itself
  children: message id[]
  focus

build context: thread -> "messages" for oai compatible api

# progressive disclosure for response details
render messages: thread
  # example algorithm
  maintain details

  iterate messages,
  for prompt, append to result
  for assistant,
  append its reasoning and tool call requests to details
  for assistant w non empty content,
  append and clear details, append assistant message
  for tool result,
  put its content on the matching tool call request

  ->
  type: prompt
  content: user message
  versions: message id[]
  |
  type: details
  content[]: reasoning | tool
    type: reasoning
    content: reasoning text
    |
    type: tool
    content: tool message
  |
  type: reply
  content: assistant message
  versions: message id[]
```

thread index

```
build thread index hierarchy -> item[]
  type: folder
  content: item[]
  |
  type: atom
  content: thread info

# a custom way to render wo indentation
render thread index hierarchy
  thread index hierarchy
  is collapsed: folder name -> bool

  iterate items,
  for atom, append it,
  for folder, append its content recursively and append whitespace after it
  merge consecutive whitespace to one

  ->
  type: folder
  id: folder name
  label
  |
  type: atom
  id: thread id
  label
  |
  type: whitespace
```

thread info

```
# used by pin/unpin/...
toggle status
```

# utility/backend

file

```
# async file op

let app_name, should_follow_xdg

init desktop
  app_name
  should_follow_xdg

data ... -> xdg data, or .app_name/data/...

config

cache

---

home, cwd

---

join, resolve

---

basename, stemname, dirname, extname

---

mkpath

---

read

# mkpath dirname if non existing
touch

# mkpath dirname if non existing
write

# touch if non existing
append
```

# utility/web

(later)

keyboard

scroll

perform action (connect websocket, perform)

# web

later

# visual design

later

# cli

later

# tui

later

# note on refactor from version 0

the last version of source is on `archive/0.17`.

---

deprecate the "node_modules/lib" in favor of specific utilities.

lib relies on implicit imports via global this hack and sync methods (just to avoid await for dx).

utilities are explicit and only serves this project.

---

on web, use only one zustand global store and use no use state on app.

it makes state transition clear and centralized and benefits extensions (get and set state anywhere wo hacking closure).

use no middlewares. sync localstorage or url explicitly to avoid abstraction leaks, like in prev "lib/web/state" where routing, url push/replace, or initial (nil) state behavior could not be customized.

skip perf engineering for now. it can rerender on every keystroke.

---

generally, you may take it for same logics. fine to ignore completely and just build from scratch.

---

there are request, response, and broadcast.

now you have action, instead of some separate "event" in broadcast. though technically it's a subset of actions. some other actions either call the fundamental ones or are non mutative.

---
