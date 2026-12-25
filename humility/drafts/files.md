intent

# purpose

i dont like vscode markdown preview.
it shows on full width instead of max w prose.
it doesnt take keyboard shortcuts like vimium.
it's not customizable. no toc. no theming.
extensions have their own tradeoffs.

# scope

just run on this machine

# ux

i want to view markdown files on web.
for now just markdown.

i want to have it inside a digital workspace app.
i.e. modular and self contained, action names prefixed w "files"

# ia and ixd

app

```
nav
  files (more apps in the future)
main
  render the specific app
```

files

```
page
  .. # always
  a list of links for folder
  render markdown, have toc aside
  filename for non supported files
```

use flex two column for md and toc.
indent nested heading on toc.
attach id to headings.

# visual design

for now just one theme, web/design/plain.css

like hacker news or codeforces.

text only.

for now light mode only.
all colors grayscale oklch.

by default, no bg, border, or shadow.
only text, text color, and compact spacing.

no rounded. no inset or gap between elements.

on hover, click, show bg.
on focus, show inset outline via box shadow.

nav low contrast. toc semilow contrast. prose normal contrast.

---

have some normal styling for html tags inside `.prose`

# text and labels

sentence case.

use `utility/text`.
for now no localization files.

# web archi

states, controls, broadcasts

states are normal variables.

state only change on control or broadcast.
and they will auto rerender. async works well.

never call rerender.

no broadcast in files app.

---

routing

```
/ # for now render nothing but nav
/files # iff path=(home)
/files?path=/home/user/somewhere
```

`web/routing.ts`

```
parse url: url -> path params hash

push url
  ignore identical url or only hash changed
  push url

intercept navigation (navigate)
  when non hash link triggered wo modifier keys,
  call navigate
  # it will set states, and the specific app would push url
  otherwise doesnt intercept
```

`App.tsx`

```
controls
  # url -> states
  navigate (url = current page)
    parse url, assign states

controls = auto rerender controls

# init states on load
controls.navigate()

intercept nav navigate

App
  ...
```

`Files.tsx`

the specific app take states and construct url

```
Files
  # states -> url
  use effect
    push url
```

---

markdown component

render gfm, latex (remark katex), and code (hljs).

for now use solarized light code theme.

---

for now hardcode vimium.

support jkdu, (shift) space.

make space same height of du.

use discrete instant scrolling.

# backend archi

```
backend
  action
    files.ts
      list folder
      read file
    index.ts
      re export everything
  websocket.ts
    take action index
```

remove the counter and ping pong hello world example.

# extensions

no extensions

