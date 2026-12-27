chat

# purpose

companies create uncustomizable ux, vendor lock in, and quirky features from corp tech debts.
despite workarounds and possible changes, they are fundamentally bounded by laws and optimized for profits.
they can publish technically as foss and still dictate upstream the same way.



companies may contribute foss. it does not imply a healthy community for individual users.



foss are often less polished.



pi is not minimal.

---

opinionated for power users

flexible on functionality

foss, customizable, polished out of box.

cross platform, cloud first, synced

single tenant, multi trusted user, shared workspace.

# features and scope

<!-- italic means as (builtin) extension or separate downstream utility. -->



# ux

<!-- i want to... -->

i want to chat...

i want general and powerful extensions.

i want to polish before display.
works better than negative prompts.

i want to fuse.

i want to have commands like /answer.
just strip out tools for this turn.

# ia and ixd

<!-- what you see. what you see after some interactions. -->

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

extensible via mutative object references and decorators,
but not in terms of meta programming (swap any variable and hot inject any code), which is the limitation. code

two extension compatibility is out of scope.
