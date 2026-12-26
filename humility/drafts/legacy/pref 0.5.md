preferences

# purpose

have a preferences tab
for now only appearance

# features and scope

one preference on web global state shared across apps.

auto save and persisted on backend

in the future it can be synced

for now only one theme

# ux

i want to toggle common options to tailor the appearance for me
or swap a theme

# ia and ixd

like files,

display preferences like an article and toc (for now only appearance) aside.

```
Appearances

language: en # fixed, for now unused

color mode: system | light | dark = system
font size: sm | md | lg | xl = md
density: compact | comfortable = compact
reduce motion: system | on | off = system

theme: plain # fixed
code theme: solarized light # fixed
```

# text and labels

sentence case

use `utility/text`.

no `:` `|` `=`.

# visual design

right align the values (value controller component).

fixed: raw text

union: `TabGroup(value: id, set_value, options: {id: string, label: string | any react child}[])`.
render some buttons in a row. the current selected one receives `selected` attr and have low contrast bg.

# web

```
color-mode
font-size
density
reduce-motion
```

there are attr on `<html>`

the theme can take it. a specific theme might ignore it.

---

sync system value.

`web/sync_color_mode`

`web/sync_reduce_motion`

---

overhaul `plain.css`

current style should stay the same.

```
# primitive tokens
:root {
  generate a oklch grayscale color ramp from gray-50 to gray-950 by 50

  for now only colors here
}

# semantic tokens
:root, [color-mode=light] {

}
[color-mode=dark] {

}
font size ...

density ...

for now ignore reduce motion, since everything is instant on plain
```

for font size, size and leading should be paired. (tailwind)
different font size define different size and leading for each heading and normal text.
but the pairs are consistent. (leadings for a given size are identical)

---

on density, it will be extended as more elements come.

for now, a comfortable density gives more padding to nav, article, and toc.
it doesnt make list items (like files, toc headings) larger.

# backend

storage

```
config/preferences.yaml
```

flat key value pairs like vscode settings.

no separate file for defaults.

on `backend/action/preferences`,
declare the pref obj w default values,
init to storage if non existing,
read and overwrite the obj otherwise

---

action

```
read preferences

# patch: partial preferences
update preferences patch
```

update preferences broadcasts and does nothing.

on web, changing a pref doesnt apply it. it's applied when the broadcast is heard.

```
export let controls = {

}

controls = auto_rerender(controls)

export let broadcasts = {

}

broadcasts = auto_rerender(broadcasts)
```

controls and broadcasts are the two ways to mutate states.

on backend `backend/broadcast/preferences.ts`, when handling it, it applies to the in memory pref object (used by read) and persists.

on backend/websocket, it takes all reexported broadcast handlers on `backend/broadcast/index.ts`.

