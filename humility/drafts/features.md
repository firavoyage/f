features and ux

# ux/ia/ixd



# action and broadcast

clients usually do not request data when possible. they perform actions via controls. they subscribe what they need. and they receive broadcasts to update ui state.

for example, they may send a message. and they will receive update tree (a new assistant message) update message (an empty template )

broadcasts and file writes are throttled.

```
# crud
# all delete are soft delete

create thread

read thread

update thread


```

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
thread id ->
title
folder
type?: 'chat' | 'automation' | ...
status: '' # like html class, e.g. 'archived unread'
created_at
updated_at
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

