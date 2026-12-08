archi

# file structure

```
source
  localization
    en
    (lang)
  utility
    (util)
    web
      (util using web api)
  action
    (action)
    index
  backend
    serve # setup boilerplate
    respond # websocket, action and tool registries (overridable)
    sync # sync w peers
    auth # auth for public internet, toggled by remote config; local skips via no_password
      gen key if non existing. full permission if they know my private key.
  (asset)
  web
  extension
  (cli)
```

# storage

```
.humility (or via xdg desktop)
  data
    auth
      usernames: username -> user_id
      passwords: user_id -> password
      private_keys: user_id -> private_key
    chat
      user
        (user id)
          thread_index
      thread
        (thread id)
      # log
    object # content addressed storage for images attachments artifacts
  config
    chat
      config
      user
        (user id)
          settings
          env
  cache
    chat
      model_index
```

# backend

state

```
# more convenient in memory representation of database
# may be more up to date than db when you defer syncing for frequent updates before finish

# on auth, load their threads
thread_owner: thread id -> user_id # derived from user_index, memory only
threads: thread id -> thread

machines

clients # socket, can send
subscribers: thread id -> subscribers

is_active: thread id -> boolean # true while >= 1 stream is open

# built on init from first party imports, overridable by reassignment
actions: name -> action
tools: name -> tool
```

init

```
init
  ensure machine_id
  ensure root user and its private key
  load users and their thread indexes
  build actions and tools from first party imports
```

respond

```
respond request
  auth once per connection, then trust
  when machine_id is given, relay request to that machine and relay the response back
  otherwise call actions[request.action] with request.payload and send back
```

sync

```
# assume no conflict or race cond

# on connection (startup/back online), sync w remotes
sync
  merge_thread_index
  read_threads
  for threads of different updated_at,
  if the latest one contains the last message of the old one, overwrite,
  otherwise branch the current one and overwrite

# laptop (behind cgnat maybe) connects to vps, not vice versa
# techincally they can talk in two way via socket though
# mobile connect to vps (via server settings if web app hosted elsewhere)
when connected, they broadcast to each other like any clients
using standard actions, though incl. some normal users would not trigger
```

serve

```
# hono setup boilerplate
```

# action

all actions are sent by utility/web/perform and run on backend.

they mutate in memory state and broadcast properly.
actions receive payload only; user_id is in payload for user actions, and derived from thread_owner for thread actions.

---

auth once on respond. trust them, do not check permissions on any actions.

---

auth

```
auth
  user: username or user_id
  key: password or private_key

if no_password, resolve all users to root and succeed
otherwise,
normalize_user user -> user_id
  username = user -> its user_id, user_id = user -> itself, otherwise root user_id

succeed if private_key of user_id = key, or password of user_id = key
# private_key alone is sufficient; username and password are just aliases

-> { success: boolean }

web will try auth on startup, and display login screen iff fail.
```

thread

```
list threads
  user

create thread
  user
  thread id = random id
  thread = thread_template
  title
  folder
-> thread id

subscribe thread
  thread id

  add to subscribers, broadcast set thread

unsubscribe thread
  thread id

  remove from subs

rename thread title
  thread id
  title

move thread
  thread id
  folder

pin thread
  thread id

archive thread
  thread id

delete thread
  thread id

focus message
  thread id
  parent
  focus

send message
  thread id
  message id = random id
  message
  options
= append message, generate reply

edit message
  thread id
  parent
  message
= unset focus on parent, append message, generate reply

branch message
  thread id
  message id? # last msg, if given, empty its children and unset focus
  new thread id = random id
-> new thread id

modify message
  thread id
  message id
  message

retry
  thread id
  message id # user
= unset focus on message id, generate reply

steer message
  thread id
  message id = random id
  message
  options
= if active, append to steered messages; otherwise send now

queue message
  thread id
  message id = random id
  message
  options
= if active, append to queued messages; otherwise send now

abort thread
  thread id

  set inactive, stop all its streams

# users would not do these, but connected machines can
# quick mutations are not synced across machines

sync thread index

read thread
  thread id

set thread
  thread id
  thread

set message
  thread id
  message id
  message

# below might be sematically private (still exports and handles if called)

append message
  thread id
  message id = random id
  message

generate_reply
  thread id
  message id = random id
  options: chat options

  append empty reply,
  build context, 
  generate openai stream,
    append(delta of key -> string): mutate thread, on that message, map delta, init key as '' if non existing, concat string,
    finish(message): update thread, set that message
    # append raw, finish raw
  parse tools
  if steered msgs,
    append all steered,
    generate
  otherwise if tools
    call tools sequentially
    when the last one finishes, generate
  otherwise if queued msgs,
    append all,
    generate

call_tool
  thread id
  message id = random id
  id # tool id
  name
  arguments

  append empty tool result,
  get tool from registry, call it, 
  handle append and finish like generate

cancel_tool
  thread id
  message id = random id
  id # tool id

  append empty tool result

# update in memory state wo writing to disk
# only call it when streaming
mutate thread
  thread id
  mutation: new thread | thread -> new thread | thread -> undefined

# update in memory state and write to disk
update thread
  thread id
  mutation: new thread | thread -> new thread | thread -> undefined

thread_template: thread = { ... }

thread = {
  tree: node ->
    children: message id[]
    focus?: message id
  messages: message id -> message
  # branch/delete are visibility only; messages are not pruned
    role
    content
    reasoning? # for role assistant
    tools? # for role assistant
    ...
  # last_message_customization
}

node = root = number | message_id
```

index

```
export stringify as serialize, parse as deserialize from yaml
deconstruct and export parse stringify from json

auth file
config file
env file

thread index file
get user thread index file user_id
get user settings file user_id

get thread file thread_id

reexport all actions
```

# data

```
user_index:
  user_id ->
    thread_ids: thread_id[]
thread_index:
  thread_id ->
    title
    folder
    created_at
    updated_at
    pinned?
    archived?
    deleted?

# log
```

# config

config

```
# static server config

no_password: true # for local setup (do not check if they are really local)
machine_id = random id # generate and write on init if non existing

remote.url
remote.username
remote.password
```

users

```
root: id
private_keys: user_id -> private_key
usernames: string -> user_id
passwords: user_id -> password
```

settings

```
# flatten in code
# for example, have web_search.providers instead of web_search: {providers, ...}

appearance
  language: en | ...

  color_mode: system | light | dark
  density: comfortable | compact
  animation: system | fluid | reduced
  # contrast: system | high | normal
  # dynamic loading = off

  font size: xs sm md (base) lg xl # base rem

  wrap long code = off

  auto scroll on send: put your message on top | put your message on bottom | scroll to last paragraph of reply | off
  auto scroll to bottom on open thread = off

chat
  customization: chat options
  # presets: name -> chat options

  providers: provider name ->
    base_url
    key: 'raw key' or $env_var = $name

web_search: provider name ->
  key = $name
```

chat options

```
model:
  provider
  model id
reasoning_effort?

instructions: instruction[]
  type: raw | personal_info |  | ...
  content: string | some structured objects
```

# cache

model_index

```
updated_at
models: model[]
  id
  name
  (metadata such as popularity, price, speed, capabilities, benches)...
```

# routing

```
login
# signup out of scope

c/thread id
s/thread id (shared readonly copy)
file?path=...
... (terminal, ...)

(any page)?(param)=(value) # if the state takes
```

# web

use zustand for states. only one global store.

always use zustand global store instead of react use state. pass explicit id (from data, not random component id) if multiple instances.

never use react use state on `App`.

to persist or bind url param, set state and subscribe directly below definition. do not use middleware.

no use ref. use global (export) let instead, the same way as zustand store.

you may use dom selector for elements.

---

structure

```
app
  sidebar
  main
    chat | file | ...
  modal

chat
  conversation.scroll
    message role = user expanded? # :not expanded -> max height
      textarea.message_prose
      message controls
    message role = assistant
      message_details
        summary Worked for 10s
        details
          message_reasoning
            summary Reasoning
            details
          message_tool
            summary Write some file
            details
          message_reasoning
            summary Reasoning
            details
          message_tool
            summary Search for some query on the web
            details
      message_prose.prose # prose styles html tags
      message controls
    message...
  prompt
    prompt_field.scroll
      textarea # global field-sizing: content;

file
  folder | markdown | code | ... | text
  # will have
```

---

settings

```
appearance
chat # default tab
providers
  chat
  web search
server
  server = current main url

  remote?
  username?
  password?
```

prefer switch over checkbox for boolean

prefer (multi)select over radio for union

have dedicated components for ux

# utility

prefer helpers in same file.

only create utility for reuse.

you may separate completely static deps. you dont have to.

---

generate

```
generate_openai_stream options listeners abort -> promise void | error

options: any
  maybe { base_url, key, model, messages, tools }

listeners:
  append?
  finish
  append_raw?
  finish_raw?

abort: {current: () => abort if possible}
```

thread

```
build_focus_path thread root = 0
-> message_id[]

build_context thread
  concat consecutive user messages or replies
-> messages object for oai compatible api
```

# utility/web

keyboard

```
# sth like mousetrap hotkeyjs or tinykeys
```

perform_action

```
let user, key

init_auth user key

perform {action payload timeout? machine_id?}
  send {
    user
    key
    machine_id
    action
    payload
  }
-> promise of response | error
```
