intent

# features and ux

<!-- italic means as (builtin) extension or separate downstream utility. -->

setup
run locally on laptop
or selfhost on vps/homelab and access everywhere through web
_import/export, or sync data across backend instances_

account
login (auto login as username admin password admin)
create account
change password (does not log out sessions)
manage users (list users, enable/disable/delete each or all, view/set username/password)
<!-- users have full access. disabled by default. -->

preferences
connect providers, openrouter primarily
connect devices

chat
share public/unlisted/private

share 
_export readonly snapshot_

files


# out of scope

account
sec, encryption, password character requirement, etc.
manage sessions
alternative login methods or mfa

chat
advanced share control, period, invitation, request/approval, etc.

teamspace
forced controlled preferences
granular access control or usage/rate limit
sandbox or isolation

---

platform native apps

# purpose

foss, customizable, polished out of box.

cross platform, cloud first, synced

single tenant, multi trusted user, shared workspace.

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



