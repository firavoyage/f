chat

# purpose

companies create uncustomizable ux and often impose limitations or impl unwanted features due to compliance, profits, or politics. sometimes quirky corp tech debt and stalled issues. they can publish as foss and dictate upstream the same way.

community foss apps are scattered and often unpolished.
not necessarily flawed, different opinions.

---

pi is a widely praised minimal coding agent. it's not minimal in terms of purity.
it focuses on tui, and thus all tui constraints apply. it creates an archi of many factories and complicated processes. it parallels instantaneous file calls and impl queueing, which could be over engineering.

---

sometimes it's easier to replace than to override.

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
