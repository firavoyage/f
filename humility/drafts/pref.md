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

color mode: 
```

# text and labels

sentence case

use `utility/text`.

no `:`.

# visual design

right align the values.



# web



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

