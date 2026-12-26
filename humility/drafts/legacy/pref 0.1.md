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



# visual design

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

no schema. though you can type it.
preferences just store values.
it doesnt care whether a boolean is rendered as checkbox or switch.
and if it's rendered as checkbox on frontend, it already implies boolean throughout mutations.

---

action

```
read preferences

# patch: partial preferences
update preferences patch
```

---

broadcast
