# plan

web(ixd): support jump to message

since there is no "line" here. you may just ctrl g (vscode jump to line) as to msg.

wo a separate "jump to symbol".

you can just show buttons on hover and you do not (yeah, you should not) solely rely on a linear tab seq for navigation for power users.

...

on web modal search, support jump to message, of `@` prefix. bind to both ctrl g and ctrl k.

---

maintain is_active state on web. when send or edit, before generate, set is active on current web client. on backend, broadcast set is active as well to all clients before generate. after finish, set to inactive.

support abort command, bind to ctrl z. on backend, finish all ongoing generation or tool calls w current already streamed or empty content, mark error aborted, and set inactive.

web search native tool calling. support tools on generate. make tool role first class rather than user msg on utility/thread build context, do not handle specifically. create source/extension/read, write, bash. tools have schema, such as optional default 60s timeout for bash, and `fn(options, append, finish)` (just like generate). no fourth param `stream?` for raw output for now. tools are expected to finish. append is optional (bash may append progressively, write may simply finish w `wrote some chars to somewhere`). create utility/file and utility/subprocess for these (rather than sync ones on lib). on generate action, keep generating, call tools sequentially, and generate again, until it outputs no tools, and make inactive. have an in memory `tools` on `backend/tools` and export load (override if existing same name), unload, call tool, list tools. load read write bash extensions directly for now. on web settings, show tools after model list, a multiselect.

<!-- web search native tool calling schema. stream tool calls like reasoning. on web, display between reasoning and content. on backend, after generation, whenever tool calls exist, parse tool calls and call them (append tool message, stream into such message like generation) and generate again. set inactive when done. have read write bash tool. create utility/file, utility/subprocess, which looks like generate, async, takes options, append, and finish (and stream? like generate, but leave it unused for now). append when possible, like bash. no need to call append for read write. add generate_mock_tool on utility/generate, which makes a few non mutative tool calls for message count less than 10 for example before done. -->

<!-- have backend/tools, an in memory tool reg. on web settings, show tools after models, a multiselect of current available tools, default empty. -->

<!-- have extension/tool/read, write, bash. they look like any extensions. they are just builtin and auto loaded via config file. -->

---

steer message.

# todo

m: unusable. s: inefficient/incomplete. c: unpolished. w: not right now.

## m

modern headless ui. mobile support.

explicit buttons by default.

zen mode, seamless keyboard navigation, gestures, can be opt in.

native features are preferred. field sizing content. scrollbar styling. it's a must to have them. it's nice to have to make them customizable to the extreme w js apis.

---

more comprehensive support of generation api

such as native tool calling, multi modal input/output (e.g. image attachment, img gen)

make common configurations obvious, such as model id, reasoning effort.

---

extensible archi. separate core and customization. think about common ones, such as citation, sidebar info block, ask about, gen ui, grammar check/ask how to ask.

research extension/customization archi

archi of pi agent

archi of deepseek harness

how do you write extensions for pi agent

how do you write extensions for deepseek harness

---

research features, do competitive ux analysis

https://github.com/lobehub/lobehub

https://github.com/felinics/Memoh

https://github.com/qqqqqf-q/Arkloop

pi web http://127.0.0.1:30141

t3.chat

> you dont have to review them manually. take them as an impl that _just_ works. clone them as ref for llms.

## s

find use cases:

https://themodernsoftware.dev/

---

manage threads: move, copy?, rename, archive/delete/trash

---

web/search: prioritize cwd

---

web/search: index titles, headings (user msgs), and content

---

web/modal search: polish ~~fix~~ search algorithm

fuzzysort doesnt work as expected. some valid results are omitted, idk.

---

utility/thread: decorate ~~generalize~~ build context for custom workflow

- support system prompt
- handle failed messages
- connect consecutive messages of the same role, serialize tool results as user
- reject invalid context?

---

implement basic tools, fs, web fetch.

use cache if available.

connect to have via cli, through json (e.g. action, payload). stdin maybe, or flag.

would be easy to escape and dump some string.

alternatively, you can leverage js ecosystem (await import).

---

implement tools like search, scrape as builtin extensions

---

support all message actions

- edit
- branch
- regenerate
- modify
- delete

---

import/export thread

## c

ux: settings

- model
- reasoning effort
- system prompt
  - tone
  - custom instruction
  - tools
  - ...

model

```
model ~~add~~ manage filter (fav first, popularity) search

select? fav? name (lab/model) provider? (if >= 2), popularity, $, lightning (latency/speed?), capabilities

---

hide non fav?

---

Providers (collapsed)

or >

- base url (select common ones name -> base)
- key (oauth?)

```

preset

- add
  - ~~add and edit raw~~
  - import
  - save current -> `[My Preset]`
  - save current as default for new threads -> `[My Preset]`
- list
  - foo `apply` `default?` `more`
    - ~~edit raw on web~~
    - open file containing folder
    - edit externally
- manage
  - `reorder` `multi select` foo `delete`

when current != last msg in this thread...

- ask
- current
- last msg

appearance

- color theme
- accent
- density
- motion

---

ux: attachments, or pasting long text on "keyboard zen mode"

- `how to do it [#1]`
  - how do you view attachments...
- `how to do it (attachment component below)`
  - might not be as easy to edit
- `how to do it [#1]` -> `how to do it (raw content)` when viewed
- `how to do it [#1], (button "#1" -> auto detect and show)`
- `how to do it (just paste directly)`

---

ux: terminal

save terminal history by thread. extensions are first class citizens. they can bind external id. they can integrate w export.

when you press cd, it may autocomplete and hint ls below

ref: fish

---

web/app: show response line by line w fade in animation

utility/generate: generate_mock_realistic, slower generate w more subtle steps

---

web/modal search: save history, put recent threads/commands first wo query

localstorage? sync?

---

utility/generate: support openrouter specific details, such as reasoning tokens and costs

w that, you may show sum of costs directly, wo guessing/calc (by model cost and tokens), wo checking the provider site

---

ux: reasoning/tool calling details

you may show nothing at all.

---

web: scrollbar transition

---

web: drag

- resize sidebar
- move threads

## w

lib/style: compile at build time to avoid full page reload

config vite to run a script whenever certain file changes.

<!-- deprecated in favor of tailwind css -->

---

lib/style: support all css capability

```
[raw selector]: | # e.g. css animation
  raw content (design tokens supported)
[raw selector]:
  prop: value
component:
  element: prop-[raw value] # resolution for raw value should be supported, wo guessing
  element: p-16px # px is automatically recognized
  element: [raw prop]-[raw value]
  element: [raw prop: raw value]
```

<!-- deprecated in favor of tailwind css -->

---

lib/style: support both css var and mixins.

e.g. `h2: mt-12 mb-6 text-2xl bold, ... text.h2`

you may consider it mixin if each (space separated) is valid util.

<!-- deprecated in favor of tailwind css -->

---

web/vimium: support mod key navigation

e.g. ctrl jkhl

dont quite know. maybe you should use alt jkhl instead. alt arrow keys have no effects (unlike ctrl or shift), and it's easier to press. same for vscode.

could be a bit difficult to mirror an element and measure visual wrapping for jk. not suppported in terminals.

typically, on vscode

- arrowkeys (alt jkhl): move
- ctrl alt hl: move by word <!-- currently alt hl works the same as ctrl alt. redundancy... -->
- ctrl alt jk: move viewport
- shift alt hjlk: select by char
- ctrl shift alt hjlk: select by word

wait... currently

- alt jk moves current line (same as alt up down, while alt left right has no effect)
- alt hl does the same as ctrl alt hl

---

action/list: support range

---

abstract websocket as lib

~~impl websocket lib.~~

every browser request should take response.

server broadcast doesnt have to.

it will work if you can display correct for a state, and update the state on event.

<!-- file structure doesnt matter. -->

---

abstract generate as lib ~~impl generation lib~~

stream payload, receive

<!-- file structure doesnt matter. -->

---

use case: analyze py intro pre issues

<!-- isnt to be judged tbh. -->

## backlog

have some abstractions to read and reference stuff

so you can chat w books such as literature, classics (e.g. sicp, man month), pdfs, academic papers

---

utility/scroll: know what methods you need, centralize them

like, scroll by, scroll into view, scroll to some element (e.g. make last user msg top of screen).

---

web: fix scroll component

currently it resets scrolltop on resize.

could be expected. better to be customizable at least.

(or do you resize, like ctrl shift i devtools, a lot?)

---

backend: save config

you may primarily work on the web page on localhost of the same port when dev.

and you would go cross platform soon. like cross browsers.

right now, dev server is slow. the build is fast. they are on different ports.

current model and pinned can be saved.

there should not be a default model by default in the config. it's quite opinionated and a hardcoded one would soon go obsolete.

---

web: customize (fix?) scroll to bottom

there are a few ways

- do nothing when they send new msg
- make the msg on top (ideally, default)
- scroll by incoming token

---

web: render richer markdown

gfm latex. oai styled latex.

<!-- support both. seems oai often uses its raw \(\) \[\] syntax, while gemma uses gfm dollar symbol. -->

mermaid and genui maybe. (later!)

---

web: support more settings

like the general baseline ones.

such as color theme, accent, density?, animation.

---

web: integrate w icon lib.

you may prefer text, or text only somewhere.

and unicode doesnt make sense. icons are more predictable.

for "selected" and "pinned", a check or pin icon would be much clearer.

---

utility/model list: integrate w benches and translate useful metrics

---

web(perf): qa model settings

check whether it matches expected behavior.

initially, it should just the main model list. fetch changeable details like popularity speed bench progressively, and then send back the whole model list.

backend should read the model list in memory. so do web.

on ux, it should not show loading on the first half of a sec for example. just be blank.

---

web(ia): modal settings

translate to human familiar capabilities, like vision (instead of in img).

strip non standard capabilities.

---

backend: use async file op

would not be simply faster on small scale. rather reduce io (file/network) instead (e.g. in memory cache).

---

implement timeout on fetch, like on generate

idk why it does nothing when wifi is disabled

well seems it continues and works anyway

expected?

---

actions: make perform type safe.

better to use proxy action -> promise perform action, typed the same, than zod.

not simple operations though. the promise may reject on network failure for example.

---

implement modals for input, select, autocomplete

ref:

- chromium omnibox
- zsh autocomplete
- https://base-ui.com/react/components/autocomplete

---

research advanced workflows, i.e. meta programming

observable. traceable. replayable. resumable.

state machine of runtime.

---

create repo pre commit hook or script of `file_metadata: path -> ctime mtime ...`

on repo management, you may have a `file_metadata.yaml` on root

doesnt always matter. could be implied sometimes.

nice to have though.

---

handle ctrl enter on button links

currently it doesnt even fire onclick handler

## use cases

create cp guide

---

create uni advanced math guide and prac solutions

---

create maimai songs lyrics translation and interpretation (project float)

---

analyze uni advanced math ref ans issues

---

setup forgejo (or _repo_) via ssh, register free domain name on duckdns via browser automation (human may pick a name or handles a bit captcha stuff maybe), and binds

---

find and organize useful agent skills all over the internet

e.g. https://github.com/anthropics/claude-code/blob/main/plugins/frontend-design/skills/frontend-design/SKILL.md

---

research ideas in chinese textbook

Tags. Meta. Essence.

(project chinese)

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

write editorials for project euler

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

# misc

## archi, deps, integrations

research mcp to cli

e.g. playwright mcp as cli

---

build an abstraction to integrate w im platforms

e.g. write a tg bot for fun

---

telegram rev proxy cli.

(assume the desktop is working.)

x11 is really easy to automate. mouse. keyboard. screenshot.

all with one liner.

reg tg with android app and 5sim.

think: which method to use to get data. maybe web, though idk it has all the features i want. ocr is the last resort. official bot is often not enough.

i wanna research ppl, right? maybe i could export data (use the official feature for channel and group chats, use my impl for profiles).

upd:

telegram is one way to dht the internet. there might be appox. 100 people in each small groups, and they overlap aggressively. i suspect there are less than 1k active chinese devs.

disqus is another way. i already know diygod and mewx.

github issues based approaches... well... let me see.

https://www.mewx.org/blog/202603/website-v4-ai-powered-redesign/

the blogging era.

make readme personas clearer.

## ux, features

research and create some non interactive widgets

- math graph
- color
- trend
- weather
- stock / currency / polymarket

research types. (maybe py lib plus google sans)

<!-- though, i wish google ai mode could show the original code... upd: well, it does. (?) no, it does not. it's not the graph code. though it's quite simple. just a bit default styling (margin, font) and pyplotlib knowledge. it shows an animation on web, but i suppose it's just fetching data, not rendering in js. -->

---

prototype simple workflows

```yaml
name: research project (company)
- get company name as x
- x history
- x philosohpy
- all features of x
- all highly requested features of x
- all limitations of x
- situation of x
- future of x
- ...
```

it's easy to formalize.

just add some metadata, like the method to use.

- ask
- parallel or sequential

you can also research a person, or research an english word.

you should also add metadata about what it is (how to render it)

- prompt (yeah you could indicate by role specifically for this, but you do not have to)
- response
- parallel (you do not have to show like `< 1/5 >` like normal edit. you have options. but as it's automated, you could differ it, and then you could render as you like.)

all nodes can be referenced directly. you can copy its id.

---

integrate w terminal

what is "ghostty" about?

why is it complex, if any.

i would like to (auto) save history and export in md.

## market

research terminal bench

<!-- inadequate and incomprehensive tasks, seems -->

---

research dify and analyze ux

<!-- it has no moat. visual ui is nothing. unlike agents, mcp, skills, tool calls, extensions, hooks, quick unclear. -->

---
