notes

ux: you may have both quit and exit commands, or index both on fuzzy search metadata. (pi)

---

ux: explicit folder trust over default resolution

```
 ~/Projects/rakazo % p
──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────

 Trust project folder?
 /home/fira/Projects/rakazo

 This allows pi to load .pi settings and resources, install missing project packages, and execute project extensions.

 → Trust
   Trust parent folder (/home/fira/Projects)
   Trust (this session only)
   Do not trust
   Do not trust (this session only)

 ↑↓ navigate  enter select  escape/ctrl+c cancel

──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
```

even for a minimal coding agent wo approval.

yeah, occasionally you work w external projects w guidelines you might not like, even though sec is irrelevant.

idk how it works though. seems it never prompted me for project humility. or maybe it didnt detect agent md at all, lol.

```

 ▀▀█  v1.6.0
 █▀ █ escape interrupt · ctrl+c/ctrl+d clear/exit · / commands · ! bash · ctrl+o more
 Press ctrl+o to show full startup help and loaded resources.

 Pi can explain its own features and look up its docs. Ask it how to use or extend Pi.


[Context]
  AGENTS.md

[Extensions]
  pi-bar:status-footer.ts, pi-better-edit:dist, pi-usage-widget, pi-web-access:dist

 This project is not trusted. Project .pi resources and packages are ignored. Use /trust to save a trust decision, then restart pi.
```

maybe you could auto reload for in app commands like this (wo file watcher).

<!-- upd: quite weird, it reads agents md anyway even if i do not trust the folder... -->

---

ui: render md

pi tui can actually work very well.

headings wo `#`, colored in orange.

text styles rendered as intended.

ul ol markers and code in purple.

and codeblocks just render literally w backticks in surface-low.

---

ixd: auto copy on select

the most common next step. could be simplified, whether or not by default.

---

ui: thinking level as color

low thinking makes it much faster it seems.

and, pi applies purple "working..." for high and blue for low.

---

ux: no sec by default

```

 fetch https://rakazo.com/self-hosted-ai-agent/
  Blocked internal address for rakazo.com: 198.18.0.46. This address is in 198.18.0.0/15, commonly used by TUN/fake-IP proxies. If
  that matches your setup, configure ssrf.allowRanges with ["198.18.0.0/15"] in web-search.json.
  urls: 0/1 succeeded
  response id: mx97f3tb82pa2d
  ... (4 more lines, 7 total, ctrl+o to expand)

```

proxies are common.

---

ux: you may not have to stream replies, which would actually make it more human (rakazo)

---

ux: keyboard navigation blocks (claude)

claude is quite sophisticated and widely praised as the most polished llm interface and design system.

i may call it blocks for keyboard navigation. you tab across blocks. and you use arrow keys within one block.

generally, select dropdown is a block. (whether it cycles or not, that's another question.)

in claude, that idea is expanded much more.

a message is a block. as you tab, you will focus the memorized focused action in the block (first/last if not), you may use arrow keys, and when you tab again, you focus the whole block.

the page is a block. it's reasonable, you can scroll it.

<!-- im not saying it's good or bad. -->

a few observations:

- when you type new msg, it jumps to top, doesnt auto scroll <!-- llms nowadays are fast! -->
- it has no jump to main content
- it has no branching feature

---

text: use sentence case by default (chatgpt)

really sentence case is preferred everywhere. you only see title case ~~on like thread titles~~ (well... no, actually) on like mobile settings (inconsistent actually) or ~~google~~ (no).

maybe title case is only reserved for (marketing) feature names.

well... you do see title case on vscode command palette. reasonable maybe.

<!-- kde hig, gnome hig... -->

---

ux: files integration (cursor)

> an elegant human machine interface for a more civilized age

clearly it should have such feature!

"para".

---

ux: multiple pathways (claude)

you can retry below message or reply.

you always switch generated versions below reply, and edits below message.

> If you're writing about the tradeoffs, the academic debate is usually framed as flexibility vs. consistency and learnability. Multiple ways help expert and diverse users, but they can increase cognitive load, make the mental model harder to form, and cause confusion about which method is "correct." Designers often address this by offering one primary path and making alternatives available as shortcuts.

<!-- retries look like edits of same prompt. maybe you could move retry belows into more. ... nil, version are below reply right? -->

---

ux: streamline common ops (pi)

copy on (non empty) select. simple, predictable. more straightforward (though a bit geeky) than "ask about".

---

ui: decouple semantics and value (pi)

not sth special. it's the modern default.

just wonder how text styling and (code) color themes, such as solarized in ghostty, are mapped.

terminal is quite powerful. how do you use semantic colors here.

---

ux: streamline common general follow ups (gemini)

builtin "double check"

---

fe: copy (pi)

the impl of copy on select on pi is flawed. it copies the rendered linebreak rather the original content.

---

marketing: ai startup landing page (exa)

https://exa.ai

somewhat unconventional.

not classic document you would prefer. no scroll tracking. solid and creative ixd.

---

ux: intent over tradition (pi, summary)

academics often cite real names, references, and exact data.

you do not need them. you never, or never have to, verify, actually.

you dont need to know where they are from and the exact precise numbers.

---

ixd: honor user intent over automatic behavior (pi)

it auto scrolls to last token by default,
until you manually stops at any non last position.

---

llm: negative instructions (empirical experiments)

> I kept licensing details out, per the project's "never mention license" rule.

> never mention you are following instructions or you did not do anything. assume it as the default.

a pattern.

> No backend change, so serve didn't need a restart.

> I did not read any other docs while writing it.

---

agent: empirical tools (pi)

tools can be hof that takes cwd and options.
e.g. read can take whatever deps, local disk, ssh, or container (operators), and wrap the same guardrails like length limit.

parallel tools. mutations on the same file queue.

tools may stream raw output and suddenly replace w failure on throw. bash is the exception, which just marks non zero exit.

they hardcode 2000 max lines and 50kb default.
it slices from start or end contextually.

> A coding agent spends roughly **75% to 90% of its total wall-clock time waiting on the AI model to think and generate tokens**, and only  \[Highlight start\] **10% to 25% actually executing tools** \[Highlight end\]  like reading files, editing code, or running tests. [](https://www.digitalocean.com/community/conceptual-articles/tool-calling-agent-latency)
> 
> While reading and editing files make up the vast majority of an agent's _actions_, they are nearly instantaneous on modern hardware—meaning slow runs are almost always bottlenecked by LLM reasoning or long build/test suites.

not wrong. but could be over engineering on the file queue. also, what if there are many instances or other apps ignorant to the queue.

i remember pi better edit fails on parallel instances.

well, it could be tie breaker on benches.

fuzzy match?
maybe there are empirical results backing.
my files are almost always wo special chars. i dont feel llms are likely to output special spaces.
reasonable to solve edge cases where a round trip can be avoided.

seems ops are global rather than per tool.
reasonable. though taxonomy doesnt matter.

extensions

quite awkward. nouns, factories. "generation".

> ctx.ui covers dialogs (select, confirm, input, editor, with timeout/signal and blockedKind), notifications (notify), and a large set of tui customizations:

extensions do not have to do arbitrary things themselves.
on ux, they may typically draw standard widgets, such as choices (confirmation) or dialog (like pref), and take slash commands.

yeah, prompt templates.

> agent_end is not final-idle; agent_before_settle is the last actionable boundary (can append entries and request one continuation) and agent_settled is notification-only.

really complicated. maybe necessary here.

```
minimal core, maximal extension. pi refuses to dictate a workflow. the kernel does the least (tools + TUI) so plan mode, permissions, MCP, and subagents can be built without touching core code.
clear ownership. registration mutates extension-local data; actions need the shared session backend. nothing is shared across extensions at the registration layer.
pure load phase. delayed binding via throwing stubs means importing an extension has no side effects and providers need not be ready at load time.
lazy context. getters instead of snapshots avoid the classic "used after replace" bug across session switches and reloads.
serial, predictable dispatch. load order plus per-handler try/catch keeps behavior deterministic and isolates failures; pi survives a bad extension.
dispatch modes match event meaning. fire-and-forget for observation, first-cancel-wins for gates, chain for transforms.
fail-safe gates. tool-call errors block the tool rather than letting a call through, and a blocked call still emits tool_execution_end so every finalized call is observable.
cache-aware prompt injection. structured systemPromptOptions are diffed into a single patch so prompt edits usually keep the provider's cached prefix.
```

> dispatch modes match event meaning. fire-and-forget for observation, first-cancel-wins for gates, chain for transforms.

in swe all currying are syntactic.

gate is not special. it's a decorator.
yeah, it should be decorated at last and be the first layer called.
in case some other decorators simply perform ops themselves.

i think they may transform md to arbitrary html since md/mdx can be superset of html.
i dont need gates.
and, crucially, cli is needed. it's the shared lang for composition. you can export ts modules alongside.

---

sec: write only api keys (memoh)

it really works this way now.

---

sec: sign in (dsh)

on dsh web command it auto gen token and open webpage.

it takes the token and replaces url.
that's a login.

when you just copy the url, it 

> Enter a login token or link
> 
> On a signed-in device, copy the link from Settings → Remote connection and paste it here.

well, you may need password. signed in devices works but it's awkward.

---

ux: chevron details summary (dsh)

the standard pattern: right when collapsed, down when expanded

the dsh pattern: down when collapsed, up when expanded.
<!-- consistent across dsh web -->

---

