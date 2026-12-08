features and ux

# ux/ia/ixd



# action and broadcast

```

```

# data structure

thread

```
tree: message id ->
  children: message id[]
  focus: message id?
messages: message id -> message
```

message

```
role: system | user | assistant | tool
...
```

system/user message (prompt)

```
role
content
```

assistant message (reply)

```
role
content
reasoning
tool_calls: tool_call[]
  id
  type: 'function'
  
```

thread index

```

```

# source file structure



# storage file structure



# config

```
no password = true # prefer local convenience default over remote sec
xdg = false # widely requested among tinkerers
```

# utility



# utility/web



# web

later

# visual design

later

# cli

later

# tui

later

