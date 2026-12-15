ux

# ia and ixd



---

select should use relative positioning and expand on the right side depending on viewport, and have a max height.

modals should trap and restore focus after close.

---

for link navigation, it should use `<a>` tag and only handle as spa when wo modifier keys. never use `href=#`, use `<button>` instead.

---

no tooltip (or title attr). no alt text.

# visual design

`web/design/circular.css`

philosophy

flat. borderless shadowless.

use color to present hierarchy.

all elements are rounded, or stretches fully (w-full or h-full).

all icon buttons are rounded-full.

monochrome

---

variants

it should attach `color-mode=light | color-mode=dark` on `<html>`. when `color mode = system`, it should listen and sync.

```
primitives
  # spacing # use rem directly on 4px grid

  rounded
  rounded-full

  palette-gray-50..950
  palette-slate-50..950 # gray variant

  font-sans: 'Ubuntu Sans', sans-serif
  font-serif: 'EB Garamond', serif
  font-mono: 'Fira Code', monospace

semantics
  spacing 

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


