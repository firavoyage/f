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
# generally flat
# group settings on ux, not here
# for example, have web_search.providers instead of web_search: {providers, ...}

appearance.language: en | ...
appearance.color_theme: system | light | dark # color theme refers to dark mode here. design stylesheet is separate (if supported). in vscode color themes are really literally color themes, and light/dark are group labels, coupled. here it's a global attr your design system may take.
appearance.density: comfortable | compact # -> semantic spacing tokens
appearance.animation: fluid | reduced # -> semantic transition duration tokens
behavior

chat.providers: name ->
  base_url
  key: 'raw key' or $env_var = $name
chat.current_options: chat options
chat.presets: name -> chat options
web_search.providers: name ->
  key: = $name
```

chat options

```
model:
  provider
  model id
reasoning_effort?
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
