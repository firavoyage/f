features and ux

# action and broadcast

client perform actions. most actions do not respond meaningfully. they broadcast state change. some actions (esp non mutative ones, e.g. read) may return data.

no throttling or debouncing.

no logging or event sourcing.

---

for all websockets, reconnect every second. no exponential backoff or random.

---

all imports are from index.

---

actions can be extended to make features work. and extensions often inject or override actions.

---

broadcast

```
# only when you perform action here, you generate broadcast id

remotes: machine_id <-> client
sent broadcasts: Set<broadcast id>
received broadcasts: broadcast id -> machine id

clients: Set<client> # all connected clients
subscribers: thread id -> Set<client>

# thread index (and thus thread info) is always needed, even if it may target some thread id
thread specific actions = 
  update thread
  update tree
  update message
  append message

broadcast: action, payload, broadcast id = random id
  broadcast to all remotes unless originated there
  broadcast to all clients unless it's thread specific and it's non subscriber

# backend will only receive broadcasts from peer remotes
receive broadcast: action, payload, broadcast id, machine id
  skip if originated here

  save broadcast id, machine id
  call action from backend state (action registry)

perform action
  call action from backend state (action registry)

subscribe thread

unsubscribe thread
```

---

thread

```
# fundemental actions, crud

# read and update are essential
# create and delete can be update under the hood
# no hard delete or gc

# all actions take one object param
# fundamental actions may take a second param, broadcast id

# only create thread sets both thread and thread info
create thread
  thread id = random id
  thread = thread template
  thread info
  broadcast id
  -> thread id

read thread index

update thread info
  thread id
  thread info
  broadcast id

read thread

update thread
  thread id
  thread
  broadcast id

update tree
  thread id
  tree
  broadcast id

update message
  thread id, message id = random id, message
  broadcast id

# arrow means mapping, whether dict or fn. delta is record<string, string> here.
append message: thread id, message id, delta: (string -> string) ->
  for all key on delta, init as empty string on message if non existing, concat string

set thread is active
```

thread builtin extensions

```
# action/chat

create message: thread id, message id = random id, message, parent = last message id, should focus = true -> message id
  update message
  build path
  update tree add children to parent, and focus

# set active/inactive properly

generate reply: message id, messages = build context
  generate oai stream into message id
  trigger finish stream

call tool
  create message
  get tool from server state, call it, stream into the message
  trigger finish stream

# does nothing when already running
generate reply with tools
  generate reply

  while tools
    parse tools
    for each tool sequentially
      call tool, await finish
    generate reply
  trigger finish loop

# trigger abort, finish everything as is, set error, set inactive
# they are not expected to append or finish after abort, and let it work normally if they do for some reasons
abort thread

# fire immediately if already rested
create pending action: event, request payload

# when trigger, take all pending, replace w [] (sync, no race cond), and call sequentially
```

controls, or abstract actions

```
# defined on client (e.g. web, not source/action), they just perform fundamental actions

rename folder
  update info for all threads inside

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

send message = create message and generate reply with tools

edit message: thread id, parent message id, message
  create message and generate reply with tools

retry reply: thread id, parent message id # parent is user message
  create message send same message

# they see "modify" rather than a general "update"
modify message = update message

# focus does persist and sync. in the future, skip this action if you wanna make it local on frontend
focus message
  update tree

delete message
  update tree
    remove such child
    if focused, set focus to (prev) sibling or unset

pending steered messages, pending queued messages = thread id -> []

steer message
  create pending action 'finish_stream'
    create message
    generate reply with tools

queue message
  create pending action 'finish_loop'
    create message
    generate reply with tools
```

---

settings

```
read settings

update settings
  settings
  broadcast id
```

---

model index

```
# broadcast update modal index might be ignored by backend remotes and you broadcast anyway

read model index -> void
  if existing cache
    broadcast update modal index

  fetch basic info from openrouter
  broadcast update modal index
  fetch details (e.g. speed) for each model from openrouter
  broadcast update modal index

model index: model info[]

model info:
  id
  name
  popularity
  price
    input
    output
  speed
    ttft
    tps
  capabilities
    # io formats
  quality # later, benchmarks
```

---

storage

(todo)

```
# content addressed

create object

read object
```

---

automation

(todo)

---

sync

on connection, you read thread index, import new threads, take the latest (by `updated_at`) for existing threads, and merge thread index.

you will read remote threads iff it's non existing here, or if it has more recent update.

take means overwrite. you assume very rare conflicts and overwrite anyway.

full sync is irrelevant when connected and broadcasts will be used.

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
updated_at # both thread info and thread content update
parent id? # like automation id, or parent thread id for subagents
user id? # no isolation, maybe a frontend filter for trusted friends
```

folder index

```
folder -> folder info
```

folder info

```
cwd
chat options # later
```

---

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
payload # exact return of action, often void
```

broadcast payload

```
broadcast id
action
payload
```

---

event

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
  tool
    read
    write
    edit
    bash
    web fetch
    web search
    ...
  web
    ...
  ...
utility
  (util) # put it here if it doesnt use web/node api, even if it's meant for web
  web
    (util using web api)
  backend
    (util using node api)
localization
  en.json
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
    folder_index
    thread
      (thread id)
    log # later
      (thread id)
  object # content addressed storage for images attachments artifacts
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
# flat (e.g. appearance.mode instead of appearance: { mode: ... })
```

env

```
# env is only used on server startup and expanded ever since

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
thread index

threads: thread id -> thread

is active: thread id -> bool # if anything unfinished, iff no aborter
thread aborter: thread id -> Set<abort>
  abort if possible
  update (finish) message w current content, plus an aborted status
  # it should not append after abort. if it really does, just let it append normally. you do not handle undefined behaviors.

pending actions: thread id, event -> request payload[]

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
# await import

for now, load every builtin extension and all actions into state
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
  append? # append message if it streams
  finish # update message
  append_raw? # maybe raw delta object
  finish_raw? # maybe full stream text

abort: {current: () => abort if possible}
```

---

thread

```
thread template

build path: thread -> message id[]

build message node path: thread -> message node[]
  id: message id # exclude root
  parent: node
  siblings: message id[] # incl. itself
  children: message id[]
  focus

build context: thread -> "messages" for oai compatible api
  concat consecutive user msgs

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

---

search

```
# fuzzysort
search: {target: string, result: any}[], top_k = inf -> result[]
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

keyboard

scroll

perform action (connect websocket, perform)

# web archi

routing

```
/ -> new chat
/c/(thread_id) -> conversation
/chats # /c -> /chats
/files path = home, machine_id? -> files | file preview
```

on conversation,

message id is id attr. so `#(message_id)` linking will work.

role is `role` (not `data-role`).

---

icons

use codicons from iconify.

```
import 'iconify-icon'

Icon name =
  <iconify-icon icon="codicon:(name)"></iconify-icon>
```

---

text and labels

use `utility/text`.

---

state

use only one zustand global store and use no use state on app.

clear state transitions. easier for extensions.

no middlewares. sync localstorage or url explicitly to customize routing, url push/replace, or initial (nil) state behavior.

no perf. it can rerender on every keystroke.

---

use native `<a>` for links.

# ux and ia

component structure

these are of semantic meaning, or css classes. actual tsx files do not structure this way.

```
app
  sidebar # push on desktop, overlay on mobile
  main
  float # only shown on desktop
  panel # (later) push on desktop, page on mobile
  modal # initial focus, shift(tab) trap, restore focus

sidebar
  titlebar
    [layout-sidebar-left-off] # sidebar toggle
    # no logo or text
  scroll
    nav
      [add] New chat
      [search] Search # open global search
      [comment-discussion] Chats
      [files] Files
      [clockface] Scheduled
      [kebab-vertical] More
        Preferences
        Keyboard Shortcuts # later
        Help # later
        About # later
    Pinned # if any, does not exclude from elsewhere
      thread...
    Recents [chevron-down] [kebab-vertical]
      [kebab-vertical]
        group by folder >
          none
          project # only top level folder
          folder # full folder hierarchy
        sort by last activity >
          name
          date created
          last activity
      folder...
        thread...
      Show all -> /chats

sidebar minimized # later
  only show titlebar and nav icons

sidebar collapsed
  only show floating titlebar

folder
  (folder) [chevron-down] [kebab-vertical]
    [edit] Rename
    [settings] Config

thread
  (title) [kebab-vertical]
    [pinned] Pin | [unpin] Unpin
    [edit] Rename
    [folder] Move to folder

main: conversation | chats | files | file preview

modal: global search | input modal | select modal | autocomplete modal | preferences | folder config

autocomplete: arbitrary input w a few existing options (e.g. move to folder)
  select none by default, trapped inside 1 ~ n when you listup/listdown once
  keyboard select fills input
  mouse click submit directly
  when typing, fill in and select the guess like omnibox, if the last key isnt backspace/del

folder config
  # machine id = local
  local directory
  instructions
```

chats

```
thread hierarchy, render like on sidebar for now
```

conversation

```
# edit button focuses user message for identical content, and perform edit otherwise

# retry and branch are shown on both prompt and reply but trigger the same action
# versions on prompt are edits
# versions on reply are retries

# edit only shows on user msg

(messages)
  message prose
  message controls
    [copy] [edit] [kebab-vertical] versions timeago
    versions
      [chevron-left] 1/5 [chevron-right]
    [kebab-vertical]
      [refresh] retry
      [indent] branch
    timeago
      just now | 2 mins ago | 23 hours ago | 2026-12-25 16:20

message prose
  textarea for role=user
  markdown for role=assistant # support dollar symbol, oai style bracket latex, code blocks (no line num or copy button)

# support "@", "/" later
prompt
  prompt field
    "Write a message..."
  prompt actions
    [add] # attach
      upload photo
      take a screenshot # later
      add file # later
    dictate, voice # later
    [settings]
      'Folder foo/bar' | 'Add to folder'
      Model
        select of all models by popularity, pinned first
      Reasoning effort
      Tools [chevron-right]
        [check] read | [] read
        write
        edit
        bash
        search # web_search
        ...
    [arrow-up] # send
```

files

```
# no icon
# cwd = folder cwd = home
..
Documents
Pictures
Videos
```

file preview

```
# supported ext are rendered
# for now only markdown

prose
toc # on the right
```

settings

```
# all settings sync and persist on backend

appearance # combine general, appearance, and behavior to reduce mental overhead
  lang = en

  color mode: system | light | dark = system
  # theme
  # accent
  # density
  # motion
  # contrast
  # dynamic loading = off

  code theme = solarized # light/dark properly
  wrap long code = off

  stream replies = true # ignore append message on frontend otherwise
  show only completed paragraphs = true
  fade in = false

  auto scroll on send: put new message on top | put new message on bottom | scroll to bottom of reply | off = put new message on top
  auto scroll to bottom of thread on open = on

  number of recent threads = 10
chat
  model # a dedicated component
    (search) # fuzzysort, index both id and name
    [check], model name, price, speed, [pinned]/[unpin]
    # when not available, show [ellipsis]

  reasoning effort

  instructions # append literally to system prompt
  preset of instructions (personal info, tone, specific aspects) # later

  memory # later

  use per thread options = off # later

  presets # later
    save current
    import/export
    (preset)
      default for new threads # replace current settings on new thread

  capabilities # later
    artifacts
    charts and diagrams in chat
    create and edit files
  knowledge # later
providers
  chat
    openrouter: key
  web search
    exa: key
devices # later
plugins # later
notifications # later
privacy # later
keyboard shortcuts # technically {command, key, when?: fn, prevent default = true, stop propagation = true}[]
  new chat: ctrl+shift+o
  new chat: alt+n
  send message: enter
  search everything: ctrl+p
  search commands: ctrl+shift+p
  search in page: ctrl+k
  # list down/up are used for select popup, modal search/select/autocomplete, etc.
  list down: downarrow
  list down: ctrl j
  list up: uparrow
  list up: ctrl k
  dismiss: esc
```

global search

```
(no prefix) -> search everything, prioritize threads
> -> search commands
@ -> search messages in current thread | search files on current folder (direct children shown on page for now, no backend call)
```

---

select

trap focus, handle esc and outside click.

loop.

impose max width height and scroll.

use layout effect and position relative to show on the right direction.

does not trap scroll.

does not follow mouse.

---

on new chat, you do not create thread. you do after they send first msg.

---

it can scroll past bottom, e.g. to put the new user message on top on send.

attach `last` attr to the last msg, have plenty (1dvh) margin bottom for last & role=user and min height for last & role=assistant.

# ixd

`extension/web`

---

quick edit

```
user message prose is rendered as textarea.

listen for enter. when focused on some user message, trigger edit or retry if identical, and ctrl enter for branch and send
```

---

vim

```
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
# hide: visibility hidden

hide titlebar

hide message controls, and attach/options on prompt field, unless hover or focused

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
# clear after send, handle new chat properly
maintain thread id -> lastest prompt mapping on localstorage
```

no synced arbitrary storage.

# visual design

utilitarian design

flat. borderless, shadowless. stretched, no inset.

---

styling utils

```
scroll

prose: style html tags inside

link: w-full focus hover click

button: focus hover click rounded-full

# select popup, modal
popup: py 1.5, rounded
```

---

no inset, containers do not impose padding directly.

links on sidebar take w-full and a bit px.

---

icon buttons take `.button` style.

others (thread link, select item, model list item, file list item, etc.) take `.link` style.

when an icon button sits on a link, the icon button should be slightly smaller than full height of link. for example, more on thread, pin on model list.

`<a>` in prose take whatever prose theme, separately (you never use tag selector in `App`).

---

for now, on icon buttons, no tooltip, title attr, or alt text.

# cli

later

# tui

later
