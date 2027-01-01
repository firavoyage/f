# plan



# todo

m: usable. s: efficient/complete. c: polished. w: unopinionated.

## m

## s

## c

## w

## backlog

web/design/plain: form components

---

agent(ux): tool order.

when they output both tools and message,
it's always message before tools.
the tool request is for the next reply.

alternatively, if it feels awkward to prepend stuff,
you may hide tool requests until they finish.
what if they are streaming a write tool?

---

agent: multi answers.

search and wo search. simlutaneously automatically.

models.

---

agent: conversation, trajectory, log.

clearly you need observability, at least for debugging right now.
im a little bit confused whether they are instructed or just feel like to do sth.

it just says all chat specific data into jsonl, every request into log (maybe chat specific for efficiency, since really you never generate outside of sessions), and trajectory maybe.
index is a representation of all jsonl for fast query.

conversation renders. you may render a conversation, you may render a chess board, you may render only report from the manager agent, you may render how well each performs on bench, or you just render their word distribution when you bench ten models ten requests each.
trajectory are the events. system prompt doesnt render, and they impact the chat. useful to be clear. also, there are links. like paths or names of instructions, tool names. you may expand them.
log are the raw requests (everything except key) and responses. useful for usage and perf i think. you can inspect raw when abstraction leaks. you could log stream deltas, usually you dont need.

---

agent: tailor ux for use cases

files and coding agent can do everything.
but it may render specifically,
like chat w docs, inline revision notes, lots of ideas.

---

terminal

vscode has terminal history.
agents absolutely have them, but humans dont.
or sometimes only the inputs.

---

web/design: custom scrollbar

no chevron. that's it.

maybe no `.scroll` and apply everywhere.
sometimes it's scrollable wo scrollbar (commonly horizontal).

so, remove chevron on webkit, and have no both/horizontal/vertical scrollbar toggle.

---

preferences/keyboard shortcuts

"when" "options"

patches or list?

reset (all) default. duplicate. change. delete.

editing ux.

---

agent: handle network issues

retry. non retryable. force continue.

or like pi, just tree and resend it.
(idk, seems it prompts me to no summary/summarize branch/summarize w custom prompt)

---

generation: log every generation.

easier to derive perf and usage.

more stable than chats, which might just store what to display and what's needed for the future.
some workflows hide things. like group chat, title gen, translation ext, or any dynamic context builders in general.

---

files: have preferences, learn from desktop apps like gnome kde xfce android

also think about drive, in case it's overhauled.

---

ux: make all scrolling work after end

article. toc. lists. messages.

---

have a filled chevron for sidebar.
like on hacker news.
maybe neither hamburger menu (like md or adwaita) or sidebar icon (like code and many llm web apps). nor three dot.

though, it might not be as aesthetically pleasant having an icon sitting on (or before) the place of home, or logo.

you could have a filled circle there and replace on hover/focus. (gemini)

---

create a md theme of solarized.

like pi tui.

---

keyboard: unfocus anything on esc

---

keyboard: no focus outline on mouse click

after some specific handling of default quirks,
(browser doesnt preserve focus on toc navigation)
it always draws outline.

not always bad though.

ux is of tradeoffs and you could not really obsess.
it would be simply just more opinionated and specific eventually.

---

preferences: fix fouc

introduce a minor delay for pref to load

---

preferences: apply directly before action for ui states

such as color mode

---

preferences: group related options

---

aggregate benches

bundle them for out of box polish.
modular code are inherently customizable.

i wonder the intelligence of current open model compared w
prev sota ones
really

---

files/markdown (perf): memoize by content

---

utility/generation: richer output, such as finish reason, cached/reasoning tokens

---

utility/time: localizated timeago, polished by empirical ux

## use cases

export math paper, analyze, correct, and explain

---

create cp guide

write editorials for project euler

---

create uni advanced math guide and prac solutions

analyze uni advanced math ref ans issues

---

create maimai songs lyrics translation and interpretation (project float)

---

find and organize useful agent skills all over the internet

e.g. https://github.com/anthropics/claude-code/blob/main/plugins/frontend-design/skills/frontend-design/SKILL.md

---

document and create a (interactive) pre of art movements.

---

research llm vid transcription

nickle angel made some courses with ppt in her 20s.

https://space.bilibili.com/137863629

transcription? test.

(maybe i could fetch some more proven ones. but she is cute.)

<!-- upd: they are deleted before archival for some reason. anyway there are more relevant cp vids. and generally i can test anyway. im not specifically curious about their level. -->

---

generate dicts

i did not found good llms generated dicts on google.

(project leisure: dict)

---

organize berryberry fav

integrate w have maybe

---

convert a legacy docs repo to md

e.g. host gnome hig and kde hig on para

and apple hig maybe

---

research manus use cases

---

dl maimai dx songs.

touhou. vocaloid. etc.

---

create funshiki films index.

e.g. publish on project all, or as in have

