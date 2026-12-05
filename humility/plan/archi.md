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

# web

use zustand for states.

always use zustand global store instead of react use state. pass explicit id if multiple instances.

never use react use state on `App`.

to persist or bind url param, set state and subscribe directly below definition. do not use middleware.

no use ref.


