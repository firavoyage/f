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
    respond # websocket, actions (overrides) reg, tools (overrides) reg
    sync # sync w peers
    auth # auth for public internet
      gen key if non existing. full permission if they know my private key.
  (asset)
  web
  extension
  (cli)
```

# action

auth

```
auth
  user: user name or user id
  key: password or private key

if no password, resolve all user key to root and succeed
otherwise,
normalize user to user id
  if username exist then take its user id
  fallback to user id

normalize key to private key

-> { success: boolean }

web will try auth on startup, and display login screen iff fail.
```



index

```
thread file
```

thread

```
mutate thread...
```

# utility

generate

```
generate_openai_stream options listeners -> promise void | error

options: any
  maybe { base_url, key, model, messages, tools }

listeners:
  append?
  finish
  append_raw?
  finish_raw?
```

web/perform_action

```
let user, key

init_auth user key

perform {action payload timeout}

-> promise of response | error

send {
  user
  key
  
}
```

web/state

<!-- alternative pattern? no. -->

```
let foo = 'bar'

app
  set_foo = use_global(foo)

  set_foo(() => {
    foo = 123
  })

  # set_foo = use_global(&foo)
  set_foo(123) # impossible
```

# backend

load

```
# in memory
```

auth

```
only two kind of users, root and possible strangers (if on open internet)

no public reg or granular control.

generate a private key (like uuid) if non existing

keys can be aliased

by default, key is not required (assume local), and all key evaluates to root

auth: key -> 'root' | 'anonymous'
```

# storage

```
.humility (or via xdg desktop)
  data
    chat
      user_index
      thread_index
      thread
        (thread id)
      # log
  config
    chat
      auth
      env
      config
      user_settings
  cache
    chat
      model_index
```

# data

```
user_index:
  user id ->
    thread_ids: thread_id[]
thread_index:
  thread_id -> 
    title
    folder
    created_at
    updated_at
    hidden?

# log
```

# config

auth

```
root: id
private_keys: id -> private_key
usernames: string -> id
passwords: private_key -> password
```

env

```
openrouter: sk...
# kv mapping
```

config

```
no_password: true # for local setup (do not check if they are really local)
```

user_settings

```
user_settings: user id -> settings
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

model:
  id
  name
  (metadata such as popularity, price, speed, capabilities, benches)...
```

# web

use zustand for states. only one global store.

always use zustand global store instead of react use state. pass explicit id (from data, not random component id) if multiple instances.

never use react use state on `App`.

to persist or bind url param, set state and subscribe directly below definition. do not use middleware.

no use ref. use global (export) let instead, the same way as zustand store.

you may use dom selector for elements.
