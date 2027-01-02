changes

- web: + mvp, finalize scaffolding and libs
  - new thread
  - send
  - delete thread
- db/config: separate env from config

- web: - extensions, incl. emac like scrolling shortcuts, focus on (en) input

  - doesnt feel right to hardcode on app.ts
  - await import if needed

- log/thread: exclude non mutative thread history, such as sub, unsub
  - that's generally irrelevant

> 0.0 ~ 0.3 <!-- 2026-11-20 -->
>
> functional chat app

web/design: migrate to ~~tailwind css~~ native css

style lib does not abstract much informatically.

by trying to push dx, or just conciseness actually, to the extreme, it creates a very specific workflow and unconventional tweaks on util classes, w tons of dirty imperative code and an incomplete glossary.

clearly such abstraction leaks as you lose the full power of css.

> 0.4.1 <!-- 2026-11-22 -->

---

web/app: + `markdown` component, deprecate "dangerous html" prop

text is not considered dangerous and you can inject directly. lol. (i wonder why there is html for innerhtml but not innertext)

> 0.4.2 <!-- 2026-11-22 -->

web/app: document web libs on contributing, refactor codebase for coding agents

llms can really handle this, even a simple and fast one wo reasoning, as long as you document a bit if you go the unconventional way.

> 0.4.3 <!-- 2026-11-22 -->

web/utility/text: have localization

> 0.4.4 <!-- 2026-11-22 -->

<!-- utility/generate: generate_mock_realistic, slower generate w more subtle steps -->

<!-- web/app: show response line by line w fade in animation -->

that's not what you should do right now...

> 0.4 <!-- 2026-11-22 -->
>
> refactoring for coding agents, localization

---

implement tool calls

> 0.5 <!-- 2026-11-22 -->

refactor codebase

- find large files and separate
  - separate for the sake of separation, maybe not reused abstractions
  - generally better for current workflow, both for humans and agents
- web/utility? utility.

> 0.5.1 <!-- 2026-11-22 -->

---

web/modal: dismiss on outside click

> 0.6 <!-- 2026-11-22 -->

web/button: + component `button`

have global hover/active style for such button.

> 0.6.1 <!-- 2026-11-23 -->

web: + utilitarian component library, storybook

> 0.7.0 <!-- 2026-11-24 -->

refactor code.

> 0.8 <!-- 2026-11-25 -->

edit feature.

> 0.9 <!-- 2026-11-26 -->

for components wo hooks, you may define in closure and call directly.

~~every component should have some hooks.~~

<!-- what if you really reuse across components? -->

anyway. sure llms could read it.

> 0.9.2 <!-- 2026-11-26 -->

persist prompt drafts by thread id in browser

~~should disable prompt draft persistence.~~ just go the opinionated way.

> 0.9.3 <!-- 2026-11-27 -->

branch feature

~~modify feature~~

keyboard based editing.

~~copy on select~~

fix branching/editing state outsync quirks

> 0.10 <!-- 2026-11-28 -->

archive as a reference and prepare for base ui refactor

> 0.11 <!-- 2026-12-01 -->

> 0.12 (stripped down) <!-- 2026-12-01 -->

refactor to base ui and tsx

> 0.13 <!-- 2026-12-01 -->

make vimium a plugin, remove react ref injection in favor of dom api

> 0.14 <!-- 2026-12-01 -->

integrate w model catalog, provide useful metadata for model picker. show model picker on settings on web.

> 0.15 <!-- 2026-12-01 -->

web: use index instead of id as key to preserve focus when switching edits, normalize entering edit as blurring current edit prompt, use flag properly

> 0.15.2 <!-- 2026-12-01 -->

web: fix scroll to bottom

yet another flag prop issue.

> 0.15.3 <!-- 2026-12-01 -->

web: support gfm and oai styled latex rendering

use overflow clip instead of hidden. no more quirks!

> 0.15.4 <!-- 2026-12-02 -->

rename send to append_message on actions.

remove call tool action.

> 0.16 <!-- 2026-12-03 -->

web(ixd): support jump to message

since there is no "line" here. you may just ctrl g (vscode jump to line) as to msg.

wo a separate "jump to symbol".

you can just show buttons on hover and you do not (yeah, you should not) solely rely on a linear tab seq for navigation for power users.

...

on web modal search, support jump to message, of `@` prefix. bind to both ctrl g and ctrl k. fuzzy search all user messages on current thread. on select, focus its input. you may use dom query selector directly, like `#id .message_prose`.

> 0.16.1 <!-- 2026-12-03 -->

impl tool calling

maintain is_active state on web. when send or edit, before generate, set is active on current web client. on backend, broadcast set is active as well to all clients before generate. after finish, set to inactive.

support abort command, bind to ctrl z. on backend, finish all ongoing generation or tool calls w current already streamed or empty content, mark error aborted, and set inactive.

web search native tool calling payload. support tools on generate. make tool role first class rather than user msg on utility/thread build context, do not handle specifically. create source/extension/read, write, bash. tools have schema, such as optional default 60s timeout for bash, and `fn(options, append, finish)` (just like generate). no fourth param `stream?` for raw output for now. tools are expected to finish. append is optional (bash may append progressively, write may simply finish w `wrote some chars to somewhere`). create utility/file and utility/subprocess for these (rather than sync ones on lib). on generate action, keep generating, call tools sequentially (append message of role tool, stream into it or finish just like generate), and generate again, until it outputs no tools, and make inactive. have an in memory `tools` on `backend/tools` and export load (override if existing same name), unload, call tool, list tools. load read write bash extensions directly for now. on web settings, show tools after model list, a multiselect.

<!-- web search native tool calling schema. stream tool calls like reasoning. on web, display between reasoning and content. on backend, after generation, whenever tool calls exist, parse tool calls and call them (append tool message, stream into such message like generation) and generate again. set inactive when done. have read write bash tool. create utility/file, utility/subprocess, which looks like generate, async, takes options, append, and finish (and stream? like generate, but leave it unused for now). append when possible, like bash. no need to call append for read write. add generate_mock_tool on utility/generate, which makes a few non mutative tool calls for message count less than 10 for example before done. -->

<!-- have backend/tools, an in memory tool reg. on web settings, show tools after models, a multiselect of current available tools, default empty. -->

<!-- have extension/tool/read, write, bash. they look like any extensions. they are just builtin and auto loaded via config file. -->

> 0.16.2 <!-- 2026-12-03 -->

polish tool calling and close the gaps w pi agent. fix quirks.

> 0.16.3 <!-- 2026-12-03 -->

web/component/scroll: fix scrolltop jumping on resize.

<!-- idk if it's still irrelevant. the hack. as you use native scrollbar. you may have it anyway. -->

web: fix scroll component

currently it resets scrolltop on resize.

could be expected. better to be customizable at least.

(or do you resize, like ctrl shift i devtools, a lot?)

<!-- upd: wait! it jumps on sidebar open. quite weird. -->

---

web(ux): polish tool calling display, merge tool calling request and actual stream

make ia human, rather a representation of the technical context.

> 0.16.4 <!-- 2026-12-03 -->

web: simplify scroll component (height hack), mindset?

check scroll component. is the height hack still relevant for native scrollbar.

what's the mindset when you include overflow clip to all elements on css reset or not. do not call tools.

<!-- no need to overthink it. just remove. that's it. the cleanest modern way will work. -->

<!-- force parent to have explicit height and flex. height full wont work. -->

<!-- use relative inset 0 instead. -->

you do not have to wrap at all. and it's tricky to make a child exact same size as its parent in sync.

> 0.16.5 <!-- 2026-12-04 -->

support move thread on backend. broadcast set thread index.

on localization/en.yaml, remove change_current_folder and folder. use the updated separate placeholders.

on ux, change behavior to, on new thread, just set folder, on existing thread, call move thread on backend if changed. no current working dir. on existing thread, folder is of this thread. on new chat, folder is arbitrary.

set folder is just a command.

manage threads: move, ~~copy?~~, ~~rename~~, ~~archive/delete/trash~~

no more op on sidebar for now.

support move

move command

if thread id is present, set cwd.

---

release the last version on 0. build.

> a simple chat app w models, tools, and folders

plan for a refactor, a more research based, intentional roadmap.

> 0.17 <!-- 2026-12-04 -->

foundation

> 1.0 <!-- 2026-12-11 -->

backend

> 1.1 <!-- 2026-12-11 -->

web (features 1.13)

> 1.2 <!-- 2026-12-11 -->

web w random fixes

> 1.2.1 <!-- 2026-12-11 -->

remove tests

> 1.2.2 <!-- 2026-12-13 -->

try to match spec (features) and impl.

an incomplete impl.

> 1.2.4 <!-- 2026-12-14 -->

> 1.2.5 <!-- 2026-12-14 -->

> 1.2.6 <!-- 2026-12-14 -->

> 1.3 <!-- 2026-12-14 -->

> a modern vibe coded chatbot

scaffolding

> 2.0 <!-- 2026-12-15 -->

impl websocket

> 2.2 <!-- 2026-12-21 -->

impl web state like mithriljs

even more implicit, and way more explicit

> 2.3 <!-- 2026-12-21 -->

> 2.4 <!-- 2026-12-21 10:47 -->

utility/file, utility/generation

> 2.5 <!-- 2026-12-21 22:44 -->

utility/time

utility/text

web/routing

backend/chat_storage

chat

utility/chat

utility/generate mock

> 2.6 <!-- 2026-12-23 00:34 -->

sakura css, random fixes

> 2.7 <!-- 2026-12-23 00:41 -->

revert to 2.5.

utility/time

utility/text

web/render

---

separate controls and broadcasts.
both auto rerender.
generally, it's either user action or server broadcast.
for requests, it's async user action.
broadcasts take a single obj param of payload.

> 2.8 <!-- 2026-12-25 15:22 -->

files prototype

markdown preview

web/routing

web/focus

web/vimium

---

define plain design prototype

nav: toggle sidebar, chat, files, terminal, preferences, account
just render as is. ideas are, make sidebar toggle a flex column and apps wrap within another, (customizable) more apps progressive disclosure, icons.

main
the specific app may take is sidebar open global state.

search may belong to sidebar, if relevant.

> 2.9 <!-- 2026-12-26 01:51 -->

handle (shift) space as intended as du.
use discrete scrolling.
maybe prevent default issue.

center page (prose + toc) inside main.

make toc sticky.
limit its max width height, overflow auto.

remove .prose pre outline.

on routing, handle alt left right as well, same as links. handle the event instead of the specific keys.

respect `.hidden` and dotfiles. hide them by default.
for now offer no toggle to show.

> 2.10 <!-- 2026-12-26 02:19 -->

> 2.11 <!-- 2026-12-26 02:43 -->

preserve focus after you click a link or focus a link and enter.

> 2.12 <!-- 2026-12-26 03:06 -->

plain.css: support comprehensive gfm html tags in prose.

> 2.13 <!-- 2026-12-26 17:40 -->

plain.css: polish colors and spacing.

files/markdown: generalize toc hash (headings id), fix edge cases like special characters (e.g. "amp" on html id, but not hash.), empty, or duplicates.

> 2.14 <!-- 2026-12-26 18:08 -->

preferences

```
Appearances

language: en # fixed, for now unused

color mode: system | light | dark = system
font size: sm | md | lg | xl = md
density: compact | comfortable = compact
reduce motion = off

theme: plain # fixed
code theme: solarized light # fixed
```

web/sync_color_mode

web/sync_reduce_motion

> 2.15 <!-- 2026-12-26 22:41 -->

> 2.16 <!-- 2026-12-27 02:31 -->

chat prototype

> 2.17 <!-- 2026-12-29 21:38 -->

fix

nav: home before chat

ia: new chat to /chat. show the same, not "pick a chat". no empty chats.
it should be reset chat id on navigate. make it a control to read chat so it should auto rerender.

tools: default cwd to home at least.

tools: render result in a plain text code block. reasoning in md prose. render reasoning like a tool "Thinking".

pref/providers: persist model catalog. create `<Icon>` component. map check to unicode check character. render each in catalog as `.button`, a check if selected, and (un)select all button.

> 2.18 <!-- 2026-12-29 22:41 -->

web: simplify routing.
after intercepting navigation, push_url directly. remove push_url use effect elsewhere. there is no use case of constructing url from state or replacing url currently.

> routing can be intercepted as spa state change. the specific app should construct url by state and push url in use effect.

it's a little prone.

url -> states can be sufficient.
when intercepted, it may push url normally.

states -> url via useeffect only when you change state programmatically.
it's common. it might not be relevant here.

> 2.19 <!-- 2026-12-30 13:29 -->

web/keyboard

write `web/keyboard.ts`. it maintains commands and keyboard shortcuts.
commands are dynamic and auto rerender. keyboard shortcuts are append only.
a keyboard shortcut declares command, key, optional when, and optional options. when is a bool function, when given, it only runs when true. options include like prevent default stop propagation. options default to true.
commands are dynamic. for example, when you open some global search (like vscode ctrl p) or select component, they may define their list up list down. and you may bind to arrow keys or vimium. when a shortcut triggers, it tries to fire all binded commands, though they might not have intended effect in all scenarios.
specifically, currently, vimium declares a few commands to scroll, and bind to their keys when not typing. it also binds i to focus input when not typing and esc to blur. and on chat it can really focus the prompt, where on a markdown preview i has no effect.

> 2.20 <!-- 2026-12-30 14:08 -->

drive prototype.

> 2.21 <!-- 2026-12-31 01:05 -->

revert to 2.20.

drive prototype. a more thoughtful one.

fix page stuck when navigating folders

> 2.22 <!-- 2027-01-02 02:29 -->

drive/crawl: store both initial html and rendered dom and store assets separately no base64 inlining. follow draft.

learn from the approach. do not dep on the mjs browser setup.

> 2.23 <!-- 2027-01-02 02:46 -->


