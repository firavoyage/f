intent

# purpose

An elegant human machine interface for a more civilized age. 

---

Big companies create uncustomizable user experience and often impose limitations or implement unwanted features due to compliance, profits or politics. Sometimes quirky corporate tech debt and stalled issues. They may open source and dictate upstream the same way. 

Community open source apps are scattered and often unpolished. 
Not necessarily flawed. Different opinions and focuses. 

---

At its core, it might be an user experience experiment. Because you already have workarounds whatever you wanna do. 

Customization supports diversity. As you compare existing products. There are features, there are quirks, there are defaults. You find options. Often you feel you are capable of implementing all of them, all of the options. Maybe the classic KDE verse gnome debate is neither solvable nor unsolvable whether progressive disclosure in ia sounds simple. The exact taxonomy matters less. Functionality comes first. 

We all want to be minimal, extensible, orthogonal. Elegant at core. And unopinionated, yet all code is opinionated and all abstraction leaks. Maybe it will be opinionated for power users anyway. Because how it's built. 

The Unix philosophy dictates do one thing and do it well. Besides the vim verses emacs holy war, It's challenged by modern apps. vscode is the most popular ide. Many consumer chat interfaces integrate with library that is files, scheduled tasks that is cron job maybe, and remote access that is ssh.
conversely, many ppl prefer the best apps of each category over nextcloud, jack of all trades master of none. but maybe it's just nextcloud that is intentionally too focused on eu orgs.
Maybe it's just easier to extend than to compose on web, at least on the application layer. And web is the unique ubiquitous interface.

they say

- Enthusiasm matters!
  - It's much easier to work on things that are exciting to you
  - It might be easier to do big things than small things for this reason

Sometimes you wanna create something big, for example. You may want multi tenant features. You may want to support. An agent team. You want to integrate with Messenger apps. Maybe you want to implement some sandbox or desktop. These are valid explorations. There are real challenges though. For example, it can be hard to predict their workforce, humans are messy, for example. What they might want to control, what they want to share. And what they want to keep private. Like how granular. Agent team is definitely general rather than some extensions for specific needs. Whether it's useful, it still depends. And there are many context compression approaches. 
It is easy to implement anything nowadays and it's less about scope and more about. Focuses utilities, Or just exploration. 
And it's also trivial to keep them extensions. Extensions that can be turned off. Some simple architecture can do a lot. Such as user scripts, mutative references of registry objects, or decorators and hooks. 

# features and scope

There are infinite possibilities. And it's reasonable to add anything from Google workspace. Or desktop utilities such as calculators, calendars. Whatever. Though some might not be very useful practically. For example, you might expect opening a code editor when you click file. But on desktop you have IDE installed and you can just call some XDG open. On web. Then on mobile, often you won't leverage the full power of a Monaco editor if bundled. It might be somehow necessary when you work on some platforms without the code, such as some Android pads maybe. Really. 

Chat is the interface of this era and is primarily a chat app. Many widely praised chat apps don't primarily support web interface at all. And none of them can satisfy your every very obsession on ux.

About functionalities, multi devices is one of the core features. It's a classic problem for open source or commercial apps. Because hosting is cheap but not free. And commercial apps with at scale can handle it. Easily. There are hacky solutions and simple solutions. hacky ones include sycning via github, which is not we are gonna primarily support. And we will primarily support multi devices. Through a reliable Virtual Private server. 
syncing can be simple but we wanna do it the hard way.You can absolutely go for a cloud first approach. It's valid and maybe it works well. It imposes constraints and we don't like it. Could be wrong.For example. here is a weird idea.

```
sync.

correctness over perf. networking cost (e.g. payload size) is not a concern.
reliable connection is expected. otherwise, it could not work anyway, though you can branch or force continue.

the jsonl dictates everything. the sqlite is just a representation for fast indexing.
events are order independent. it's a tree. and when uncertain, timestamp will solve it.
every state is valid state. 
we do not obsess clean jsonl. everything can go into it. ofc you dont have to, if you want it to be ui state or separate config. dont expect it to be synced and persisted properly then.
you may batch broadcast.

all user actions can go into jsonl.

specifically, when you send a msg,
it can send directly and generate normally, branching/editing when desync.
it can send directly and generate on partial content.
it can send directly and generate when the last msg finishes, effectively steering.
it can listen for finish loop and then send and start loop, effectively queueing.

specifically,
when you send a msg, it appends the msg and create an empty reply.
it's fine whether or not you have the create reply on jsonl.
when you send a msg and your parent isnt finish loop,
(you could generate on partial content or effectively broken tool calls)
maybe you steer or queue.
when you steer, it's a real event rather than some in memory state, it broadcasts, and it listens for finish loop.
if the one actively in loop hears before finishing, after it update msg, it will send. or effectively, it's already sent, if it has parent of create msg. 
if the steered msg isnt consumed, i will send it, effectively queueing.
when you queue, you listen for finish loop and do it.

for example, when you send, you may attach a metadata that resolves the id of some steered or queued msgs.
```

pi is a widely praised minimal coding agent. it's tui first, which implies constraints. and they really build what they need, so it's subjective. for example, it's absolutely not minimal in terms of purity. It handles fender quirks, it tries to fix common mistakes. It aggressively parallels. File operations. With some queuing. But fire operations are practically instant. So it could be over engineering. About implementation, there are many nouns factories. wrappers.It might be reasonable, but it's definitely weird for me and clearly unnecessary. 

About road map. I think we'll have a CLI first. Maybe no commander or chalk. Maybe yargs or nodejs native. 
CLI without terminal UI that is viewstates. Could be. Copy. Awkward. I don't know. For example to. View different sessions on different terminal windows I guess it's solvable. For example, maybe you can export some. Variables. Only valid in this specific. 

And about the. Actual comments. Maybe like

```
humility chat list
humility chat send 'something' # new chat, streams output
set current chat...
--flags
```

Well, I feel a cli is not easy to use. You can just input a line of text. Maybe just a web. If you keep it plain. And you won't get into rabbit holes. Like some browser quirks like. ui Details. 

let's be practical and specific.

on pref, add chat.

```
chat
providers
openrouter >
  # use a hidden id instead of name
  name Openrouter
  base url .../api/v1
  key
  models
    [check] select all
    [check] model name
    [check] model name
  disable delete
add provider >
  provider: openrouter # a preset that fills some of the fields on change
  name
  type: openai completion
  base url
  key # password field, no view button
  models # fetch from openrouter models api, sorted by popularity
    [check] select all
    [check] model name
    [check] model name
```

`>` is summary details. you may have a custom component, and render via `<Icon>`. you may map such intent to a unicode filled triangle to the right or bottom.

chat

```
= # sidebar toggle chat files preferences
sidebar
  list all chats
```

well i feel weird. it's hard for me to do it.
first you will match feature parity.
and it's not hard. but im uncertain about my design.
i know what it should be but i dont know what it should really look like.
it feels im avoiding complexities. sometimes i like tab group. but likely it should be some select. yeah html native select is ugly though. and i really did not think much or properly on switch or checkbox. i thought it's non rounded visual design and non rounded switch is awkward and done. aside from these irrelevance details,
yeah search, browser has native ctrl f if you show them properly there could argue no fuzzysort, and besides sorting and filtering.
i mean it's not just minimal or feature parity when it's too plain. and if it's not plain it's much harder to decide the exact set.
like files of only list and view methods. no expandable folders in list view. no file/folder op.
list chats. some links. perhaps you can search show more to dedicated page, recents, progressive loading. you can sort by creation time last activity name. you can group by folder or project or date. maybe you can nest folders. maybe you map folders to some cwd on machines maybe remote. maybe you have a dedicate projects page for custom instructions etc., or just a config menu, or integrate w agentmd since you have simple fs access.
config chat. maybe via a menu. model. reasoning effort. toolset. context.
send. steer. queue. sophisticated.
edit. branch. copy. edit ui. there are approaches. in place. move to bottom field. and about images, they can be text file links or attachments esp for the commercial ones w no real fs ("library"). cas.
and you can do a lot more. you can modify some content in place wo resending its children. absolutely expressible via event sourcing. everything is expressible. just declare it, no need to think in tree or graph. undo modification or versions as well. you can also retry for each generation actually, in the agent loop.
some rich components in md.
view state. like switch prev edits. maybe it syncs so it's predictable when you open elsewhere then. and maybe it's more sophisticated that you keep the current view state on already open tabs.
there are web specific behaviors you will absolutely need.
like auto scrolling. many ways. off. make your msg on top (add 1dvh minh plus mb to make scrolling work maybe). make you msg on top, and then auto scroll as it streams until the reply scrolls to top, your msg exactly cutoff. always scroll to bottom, classic, creating some fatigue. auto scrolling to bottom until it's not at bottom if they intercepted a bit.
progressive disclosure of internals. for each user msg, you may consider everything before the last reply internals. you can hide it, collapse it, auto collapse only after finish, expand it. and you show a summary. could be three dots, worked for 10s, completed, or read 3 files and searched, or read foo bar searched query.
for each tool call, you pair the tool call request and tool result msg.
you can render it rich. and you have to render plainly like args and result for unknown tools. rich renderer might omit details, for example only q in search, but not the filters. you can use past or present tense.

well overwhelming.
often llms tend to make things more mediocre. sometimes i do specify things, if taken literally. and llms thought it's to be interpreted conventionally. the intent.
sometimes i realize it doesnt have to go that far that queer.

maybe llms would be better. like plan and revision.
some conventions can be generated and i dont just get them by being concise.
the way to know where to be general and where to be specific.

i will see.

# ux

i want to...

# ia and ixd

i see...

i can ... to see...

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

# text and labels

sentence case.

use `utility/text`.
for now no localization files.

# web

# cli

# tui

# backend

# extensions
