features and ux

# ux/ia/ixd

# ixd

you do not create arbitrary empty threads. you create after they send first message.

# action and broadcast

clients usually do not request data when possible. they perform actions via controls. they subscribe what they need (typically a specific thread). and they receive broadcasts to update ui state.

for example, they may send a message. and they will receive update tree (a new assistant message), update message (an empty message), some append message (message delta if streamed), and a last update message (finalized complete message incl. finished_at and stats).

you may connect remotes, such as your laptop localhost and your vps. they will do a complete sync on connection (startup or back online) and receive broadcasts from each other.

broadcasts and file writes are throttled.

```
# crud

# all delete are soft delete

# all actions take one object param

# you always broadcast to remotes
# for thread index updates, you broadcast to all clients
# for thread updates, you broadcast to subscribers

create thread
  thread id = random id
  thread = thread template
  thread info
  -> thread id

update thread

update thread info # replace thread info as a whole

append message: thread id, message id, delta: (string -> string) ->
  for all key on delta, init as empty string on message if non existing, concat string

update message

# only actions above broadcast and write to disk

read thread

send message


```

server state

```
# perf/gc out of scope

remotes: machine_id -> client
clients: Set<client> # all connected clients, e.g. for thread index updates
subscribers: thread id -> Set<client> # client is stable across listener calls
  send

thread index

threads: thread id -> thread

is_active: thread id -> bool # if anything unfinished (typically llm or tool call)

actions

tools
```

# sync

you connect your laptop to vps. maybe not vice versa if behind cgnat. they can talk in two way after connection.

will cause no problems if you connect back. it changes nothing on the `remotes: machine_id -> client` mapping.

reconnections every second for all websockets. no exponential backoff or random.

---

full sync

on connection, you read thread index, import new threads, take the latest (by `updated_at`) for existing threads, and merge thread index.

you will read remote threads iff it's non existing here, or if it has more recent update.

take means overwrite. you assume rare conflicts and overwrite anyway.

---

when connected, you listen for broadcasts and simulate the crud locally.

# data structure

thread

```
tree: root | message id -> # root: number = 0
  children: message id[]
  focus: message id?
messages: message id -> message
```

message

```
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
```

tool message (result)

```
content
error?
```

thread index

```
thread id -> thread info
title
folder
type: 'chat' | 'automation' | ... = 'chat'
status: '' # like html class, e.g. 'archived unread pinned'
created_at
updated_at
```

# source file structure

```
action
  (action)
  index
backend
  serve # setup boilerplate
  state
  respond # websocket, handle actions, broadcast
  sync # handle broadcasts from remotes
  auth
utility
  (util)
  web
    (util using web api)
  backend
    (util using node api)
localization
  en
  (lang)
asset
web
extension
(cli)
```

# storage file structure

```
data
  chat
    user
      (user id)
        thread_index
    thread
      (thread id)
    # log
  object # content addressed storage for images attachments artifacts
config
  auth
  config
  chat
    settings
    env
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
machine_id = random id # fixed after init if non existing
no password = true # prefer local convenience default over remote sec
xdg = false # widely requested among tinkerers
```

# backend



# utility

time

```
# in ms

now -> timestamp

format ...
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

later

# web

later

# visual design

later

# cli

later

# tui

later
