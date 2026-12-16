ux

# ia and ixd

app

```
sidebar
  apps
    [message-circle] # chat
    [files] # files
    [settings] # preferences, at bottom
  nav
    (app specific)
main
```

sidebar is two column, of app icons and app specific navigation.

---

routing

```
/ -> default app = /chat
/chat
/chat/(thread id)
/files # show home wo redirection
/files path, machine id?
/preferences
```

it routes by app. the specific app parses subpath or params.

# keyboard shortcuts

todo

# gestures

swipe to right to open sidebar.

swipe to left to open "on this page".

autofocus is disabled on mobile.

# chat

nav

```
[plus] new chat
chats [dots-vertical]
  group by = none
    none
    folder
    date
  sort by = last activity
    name
    last activity
    date created
(folder) [chevron-down] # have whitespace below last children, no indentation
(title) [dots-vertical]
  [pin] pin / [pin-filled] unpin # "pinned" is always a folder at top, if any
  [pencil] rename
  [folder-arrow-right] move to folder
```

main

new chat

```
# on desktop, center field
# no fluff
```

conversation

```
# user msg rounded bg-surface-variant, rendered as plain text
# reply rended as md

prompt # for edit, render prompt exactly as field
[pencil] [dots-vertical] [chevron-left] 1/2 [chevron-right]
  [copy] copy

reply details # all reasoning and tool calls before any non empty content
[dots] # click to expand
thinking [chevron-down]
  (render as markdown)
read path [chevron-down] # tools define the text next to it (e.g. the primary arg, tool call -> string), text-on-surface-low
  (two plain code blocks, args in yaml and result in plain text, no label for now)

reply
[pencil] [dots-vertical] [chevron-left] 1/2 [chevron-right]
  [copy] copy
  [refresh] retry
  [arrow-forward] branch
```

field

```
# no placeholder

textarea
[plus] (whitespace) [arrow-up] / [circle-stop] # abort

[plus]
  add photo
  model # open model picker
  effort # reasoning effort
```

model picker

```
(search) # fuzzysort, index both id and name
[check] / [], model name, price, speed, [pin]/[pin-filled]

# model index from openrouter, sort by popularity initially
```

# files

nav

```
home
desktop
documents
downloads
music
pictures
videos
```

main

for folder

```
[chevron-left] (current path) # input

(list of children as plain text, no icon)
```

for file preview

readonly

```
render markdown

render code or plain text

anything else as filename
```

# preferences

nav

```
preferences

(icon, title of pages)
```

main

```
(groups)
```

preferences

```
[typography] appearance
  language

  color mode: system | light | dark
  font size: small | normal | large | extralarge
  density: comfortable | compact
  motion: fluid | reduced

  theme: circular # only circular.css for now, define everything in one css file for easy swapping
  code theme: solarized # support light dark in one css file the same as main theme
[message-circle] chat
  instructions # system prompt
  providers
    openrouter
      key
[files] files # todo
# machine id is generated on backend init, root password is none for now (assume local setup)
# when root password is none, any password ok
[devices] devices
  server: localhost:8192 # for now, maybe location.href in the future
  devices: # dedicated table
    machine a1b2 current server [pencil]
    machine c3d4 connected [pencil]
  [pencil] # popup
    name
    url
    root password
[keyboard] keyboard shortcuts # todo
[layout-grid-add] extensions # todo
```

it's derived by an extensible structure

```
pref: pages
page: icon, title, groups
group: options
option: type, props
type: switch | select | ... # incl. dedicated components like model picker
props: id, value, ... (component specific, most take a label)
```

all pref are persisted on backend and synced across devices.

# components

sidebar

push on desktop. overlay on mobile.

---

code block

hljs.

no line num. no copy button.

---

select

use relative positioning and expand on the right side

have max height scroll auto and max width nowrap ellipse.

---

modal

trap (shift) tab.

restore focus after close.

---

link

use `<a>` tag when mutates url. never use `href=#`, use `<button>` instead.

only handle as spa when wo modifier keys.

---

no tooltip (or title attr). no alt text.

# visual design

`web/design/circular.css`

philosophy

flat. borderless shadowless.

mobile friendly.

use color to present hierarchy.

all elements are rounded, or stretches fully (w-full or h-full).

all icon buttons are rounded-full.

monochrome for now

---

variants

it should attach `color-mode=light | color-mode=dark` on `<html>`. when `color mode = system`, it should listen and sync.

```
primitives
  rounded
  rounded-full

  palette-gray-50..950
  palette-slate-50..950 # gray variant

  font-sans: 'Ubuntu Sans', sans-serif
  font-serif: 'EB Garamond', serif
  font-mono: 'Fira Code', monospace

semantics
  spacing-(semantic meaning): rem

  h1-size
  h1-leading
  body-size
  body-leading

  color-surface-[lower/low/high/higher]?-[variant]?
  color-on-surface-[lower/low/high/higher]?
```

```
:root
  # primitives

[color-mode='light'], :root # default to light
  # semantics

[color-mode='dark']

[density=comfortable], :root

[density=compact]

...
```

---

utils

you use both semantic classes and util classes.

a button may have class like `.titlebar_toggle_sidebar .icon_button`

```
scroll: css scrollbar, no chevron

prose

button: focus hover click rounded

icon_button: button rounded-full

...
```

# text and labels

use sentence case everywhere.

all text are inside `localization/en.json`, referenced via `utility/text: text(text id)`.

only en for now.

# icons

use tabler from iconify.

on ia, `[icon]` means an icon of exact id. `[]` means whitespace (take space of an icon and render nothing).

# impl archi

single user, multi machine, local first

use only websocket everywhere. machines. backends. clients. browsers.

on websocket, there are request, response, and broadcast.

all requests should have response. request takes an id. when you perform action on web, it returns a promise, which will be resolved when a response of such id arrives or rejected when timeout.

responses are often nil and state changes are later broadcasted.

when a client needs some information, it subscribes (and unsub on cleanup). for example, a web client may subscribe a specific thread currently opened.

machines are synced and subscribe everything. when they first connect or reconnect, they perform full sync that merges all data and overwrite by updated at, regardless of conflicts.

proxy is a special action that takes machine id and action payload.

# notes

ground up.

not a rewrite or refactor. never read legacy or archives.
