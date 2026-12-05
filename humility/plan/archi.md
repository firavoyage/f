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

auth. can public key be sha256 of private?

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
# only two kind of users, root and strangers

```
