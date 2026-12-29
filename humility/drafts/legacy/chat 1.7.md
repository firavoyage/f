chat

# purpose

companies create uncustomizable ux and often impose limitations or impl unwanted features due to compliance, profits, or politics. sometimes quirky corp tech debt and stalled issues. they can publish as foss and dictate upstream the same way.

community foss apps are scattered and often unpolished.
not necessarily flawed, different opinions.

---

sometimes it's easier to replace than to override.

# features and scope

an agentic chatbot prototype.



new chat.
send.

---

message is text.
to reference stuff, you point somewhere, upload/sync if needed.
ofc on context they can be multimodal and on ui you can render freely.

---

on ux customization, there are many approaches.
for now, no options. either a hardcoded default, or do nothing at all.

for example,
on human centric ux,
you may design it like an im app, w message bubbles, reactions, and dates above messages.
or alternatively you may make it more utilitarian and show no decorations, or a datetime or timeago on the right of message actions (copy, edit, etc.).

on progressive disclosure,
you may hide internals
on auto scrolling, 
there are many ways on ux.
for scrolling, you may 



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
