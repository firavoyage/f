intent

# features and ux

setup
run locally on laptop
or selfhost on vps/homelab and access everywhere through web
import/export, or sync data across backend instances

account
login (auto login as username admin password admin)
create account
change password (does not log out sessions)

preferences
connect providers, openrouter primarily
connect devices

chat


share 
export readonly snapshot

files


# out of scope

account
sec, encryption, password character requirement, etc.
manage sessions
alternative login methods or mfa

chat

per user access control, invitation, request/approval

teamspace
shared or controlled preferences, such as providers
granular feature access control or usage limit
sandboxed shell for non admin users

platform native apps

# purpose

foss, customizable, polished out of box.

cross platform, cloud first, synced

single tenant, multi user, shared workspace of admin ~~trusted~~ users

# ia

app

```
nav
  [toggle sidebar] chat files preferences account
```

chat



files


preferences



# visual design

themes are swappable.
for now only one builtin theme, plain.css.

plain
like hacker news or codeforces, w a few changes to make it easier to use like an app (e.g. sticky and overlay elements, css flex)
primarily text only. `[some icon]` brackets are icons. for now, map `icon_id` to literal text of `[icon id]` on icon component.

# text and labels

sentence case.

use `utility/text`.
for now no localization files.

# web archi

controls, broadcasts



routing


# backend archi



# extensions



