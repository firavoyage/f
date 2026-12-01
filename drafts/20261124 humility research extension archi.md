# how does pi agent extension archi work

 \[Highlight start\] **Pi’s extension architecture works by loading in-process TypeScript modules directly into the agent runtime via `jiti`, exposing a central `ExtensionAPI` object that hooks into the agent loop, tools, sessions, and terminal UI** \[Highlight end\] **.** Instead of baking features like plan mode, permission gates, or sub-agents into the core, Pi keeps its harness minimal and treats extensions as code-level plugins that shape runtime behavior without a compilation step. [](https://docs.pi.dev/latest/extensions)

### Core Architectural Layers

Pi separates concerns across distinct packages so extensions can modify behavior at clean boundaries: [](https://edward40.com/p/pi-agent-internal/)

* **Provider Layer (`pi-ai`).** Normalizes model streaming and APIs across LLM providers, allowing extensions to dynamically register new custom providers or models at startup. [](https://agentic-ai.readthedocs.io/en/latest/AgentHarness/pi-dev/)
* **Agent Core (`pi-agent-core`).** Runs the stateful, event-driven agent loop, emitting fine-grained lifecycle events that extensions can observe, intercept, or alter. [](https://agentic-ai.readthedocs.io/en/latest/AgentHarness/pi-dev/)
* **Coding Agent Harness (`pi-coding-agent`).** Provides the four base tools (`read`, `write`, `edit`, `bash`), session tree storage, and the extension loader and runner. [](https://github.com/can1357/oh-my-pi/blob/main/docs/hooks.md)
* **Terminal UI (`pi-tui`).** Handles differential terminal rendering independently from the core loop, letting extensions draw status bars, widgets, overlays, and custom editors. [](https://pi.dev/)

### Discovery, Loading, and Execution

* **Auto-Discovery and Hot Reload.** Pi automatically discovers `.ts` modules placed in `~/.pi/agent/extensions/` (global) or `.pi/extensions/` (project-local), or via `package.json` manifests in installed [Pi Packages](https://pi.dev/packages). You can also test a standalone file with `pi -e ./path.ts` or hot-reload changes mid-session using `/reload`.
* **Zero-Build Runtime Loading.** Using `jiti`, Pi imports TypeScript files directly without requiring a separate `tsc` build step.
* **Factory Initialization.** Each extension exports a default synchronous or asynchronous factory function (`export default function (pi: ExtensionAPI)`). If the factory returns a `Promise`, Pi awaits it before finishing startup so async setup (like fetching model lists) completes first.
* **In-Process Trust Model.** Extensions execute inside the main Pi process with full operating-system permissions, giving them direct access to files, credentials, prompts, and session state. [](https://docs.pi.dev/latest/extensions)

### Capabilities via `ExtensionAPI`

When initialized, the `pi` object passed into the factory function exposes methods to extend every part of the harness: [](https://docs.pi.dev/latest/extensions)

* **Lifecycle Event Hooks (`pi.on`).** Extensions subscribe to granular runtime events across the session and turn lifecycle. Key hooks include `session_start`, `before_agent_start`, `tool_call` (which can inspect arguments and return `{ block: true, reason }` to gate dangerous commands), `user_bash`, `agent_end`, and `agent_settled`.
* **Custom & Overridden Tools (`pi.registerTool`).** Extensions define new LLM-callable tools using TypeBox parameter schemas and an `execute` handler. Registering a tool with the same name as a built-in tool (such as `bash` or `edit`) replaces the default implementation.
* **Context & Compaction Control.** Extensions can inject custom messages (`pi.sendMessage`), modify system prompts, and customize how long conversation trees are compacted when approaching context limits.
* **CLI & Interactive Commands.** Extensions register custom `/slash` commands (`pi.registerCommand`), keyboard shortcuts (`pi.registerShortcut`), and CLI flags (`pi.registerFlag`).
* **UI Primitives (`ctx.ui`).** Inside event and command handlers, the context object provides UI methods to prompt users (`confirm`, `select`, `input`), trigger notifications (`notify`), update footer status lines (`setStatus`), and render custom TUI widgets (`setWidget`). [](https://docs.pi.dev/latest/extensions)

If you are looking to build or debug an extension, let me know:

* **What behavior** you want to add (e.g., a custom tool, a `tool_call` permission guard, or a TUI widget)
* Whether you are **packaging it for npm/git** or running it locally in `.pi/extensions/`

I can write a working TypeScript skeleton tailored to that use case.

* [](https://edward40.com/p/pi-agent-internal/)  
edward40.com  
Inside Pi Agent - Shilin's Blog  
Jul 21, 2026 — Pi's architecture works because each responsibility has a visible boundary: the provider layer normalizes model streams;; coordina...
* [](https://github.com/sysid/pi-extensions/blob/main/HowTo.md)  
GitHub  
pi-extensions/HowTo.md at main - GitHub  
Extension Discovery Each package has a package.json with a pi section that tells pi where to find the extension entry point: { "pi...
* [](https://agentarchitectures.com/framework/pi-dev)  
agentarchitectures.com  
pi (pi.dev) - AI Agent Architectures  
pi is an opinionated, minimalist coding agent framework built by Mario Zechner (badlogic) as a personal alternative to Claude Code...

Show all

# how does deepseek harness extension archi work

**DeepSeek Harness (DSH)** uses an **"everything is a plugin" architecture** built on the **Cordis** runtime substrate. Instead of relying on a monolithic core,  \[Highlight start\] DSH treats every component—including the agent loop, model adapters, tool registry, and session logs—as an interchangeable plugin \[Highlight end\] . [](https://www.deepseek.com/en/harness/)

### Core Runtime & Capability Seams

* **No Monolithic Core.** DSH eliminates hardcoded central glue by running on the Cordis microkernel. Plugins communicate through typed events and scoped contexts rather than direct internal modifications. [](https://renatomignone.github.io/inside-deepseek-harness/)
* **Capability Seams (`ctx.*`).** Extensions interact with stable context contracts such as `ctx.tools`, `ctx.fs`, and `ctx.llm`. Consumer plugins depend only on these abstract contracts, while provider plugins implement the underlying functionality. [](https://renatomignone.github.io/inside-deepseek-harness/)
* **Reversible Effects & Hot Reloading.** Registrations and side effects automatically unwind when a plugin unloads. This guarantees safe hot-reloading, live A/B testing, and component removal without leaving residual state or broken dependencies. [](https://x.com/zhengyaojiang/status/2088362370213216260)

### Layered Boot & Configuration Tree

When DSH starts, it assembles an ordered tree of plugins using layered configuration overrides: [](https://www.mindstudio.ai/blog/deepseek-harness-plugin-architecture)

1. **Base Bundles.** Packaged sets of plugins and default settings form the base runtime.
2. **Profiles (`cordis.yml` / `cordis.patch`).** Profile layers add product surfaces—such as `web-app` or `headless`—by patching the base configuration.
3. **User & CLI Patches.** Local home-level patch files and command-line flags override specific plugin rows by ID or insert new plugins. Running `dsh --dump-config` prints the complete active tree so every row can be inspected or replaced. [](https://www.mindstudio.ai/blog/deepseek-harness-plugin-architecture)

### Preset Modes & Self-Extensibility

Because features are decoupled into plugin bundles, DSH ships with four preset modes on the same underlying skeleton: [](https://rakiabensassi.substack.com/p/deepseek-harness-explained)

* **Standard Mode.** Loads a full coding agent suite with file editing, shell access, web search, planning, and sub-agent dispatch.
* **PTC (Programmatic Tool Call) Mode.** Replaces sequential tool execution with a plugin that lets the model write and run TypeScript scripts to parallelize multiple tool calls in one turn.
* **Minimal Mode.** Strips the runtime down to just shell and file-editing plugins for clean benchmark evaluation.
* **Creator Mode.** Exposes runtime inspection and plugin-management tools directly to the agent. Users can describe a new capability in chat, and the agent writes, installs, and verifies the plugin live during the session. [](https://www.youtube.com/watch?v=Hpw4fAHlHDw&t=281)

For deeper technical details on package layering and custom plugin schemas, refer to the DeepSeek Harness Architecture Overview or the [Inside DeepSeek Harness technical breakdown](https://renatomignone.github.io/inside-deepseek-harness/).

Would you like to see a concrete code example of how to write and register a **custom plugin** using `ctx.*` seams, or how to configure **YAML patch overrides**?

* [](https://www.deepseek.com/en/harness/)  
DeepSeek  
DeepSeek Harness | Explore the limits of intelligence  
Open-source agent harness built on Cordis's "everything is a plugin" architecture, available worldwide in public preview as a desk...
* [](https://renatomignone.github.io/inside-deepseek-harness/)  
GitHub  
Inside DeepSeek Harness  
A profile selects bundle layers; base supplies the shared runtime, while web-app and headless add different product surfaces.
* [](https://www.mindstudio.ai/blog/deepseek-harness-plugin-architecture)  
MindStudio  
DeepSeek Harness Explained: The Plugin Architecture ...  
November 4, 2026 — Creator mode is the clearest expression of the plugin philosophy: you can describe a new plugin in chat, and the agent will write ...

Show all

# why does pi agent choose tui primarily and deepseek harness web ui, what do ppl say

**Pi Agent** chooses a terminal user interface (TUI)  \[Highlight start\] to prioritize lightweight, low-overhead coding workflows inside a developer's local workspace \[Highlight end\] . Conversely, **DeepSeek Harness (DSH)** defaults to a Web UI to support heavy observability, session replay, and multi-agent infrastructure. [](https://composio.dev/content/deepseek-harness-vd-pi-agent)

### Why Pi Agent Chooses a TUI

Pi is designed as a minimal, terminal-first harness built for individual developers who want the tool to stay out of their way. [](https://agentspulse.github.io/tutorials/deepseek-harness-vs-pi-agent/)

* **Minimalist footprint.** Pi keeps its core tiny with just four built-in tools (`read`, `write`, `edit`, `bash`) and uses under 1,000 tokens for its default system prompt. [](https://thinhcorner.com/writing/pi-agent)
* **Local workspace ergonomics.** Running natively in the terminal keeps the agent directly alongside the developer's local files, shell environment, and build caches. Its custom `pi-tui` package provides smooth differential terminal rendering. [](https://www.linkedin.com/posts/kefalu%5Fthe-ai-agent-landscape-is-splitting-into-activity-7494400007958245376-3P%5FY)
* **Modular decoupling.** Pi separates its core into distinct primitives (`pi-agent-core`, `pi-ai`, and `pi-tui`) so the interface remains lightweight and optional. Community packages like [pi-webui](https://pi.dev/packages/@hyperdreamer/pi-webui) still allow users to add a browser view if desired. [](https://pi.dev/packages/@hyperdreamer/pi-webui)

### Why DeepSeek Harness Chooses a Web UI

DeepSeek Harness is built on an Inversion-of-Control microkernel architecture (Cordis) geared toward scalable agent infrastructure and deep inspection. [](https://composio.dev/content/deepseek-harness-vd-pi-agent)

* **Rich trace inspection and replay.** DSH records every model-visible event in an append-only session log. A browser interface makes it much easier to visually inspect complex trajectories, debug multi-agent graphs, and fork or replay past sessions. [](https://composio.dev/content/deepseek-harness-vd-pi-agent)
* **Infrastructure and remote management.** Rather than targeting a single local coding session, DSH is built to manage background subagents, schedules, and headless workflows across large numbers of runs. [](https://composio.dev/content/deepseek-harness-vd-pi-agent)
* **Plugin-driven interfaces.** In DSH, "everything is a plugin," meaning the UI is treated as a swappable surface attached to the core runtime. [](https://agentspulse.github.io/tutorials/deepseek-harness-vs-pi-agent/)

### What the Community Says

Developers generally view the two designs as targeting different stages of work rather than directly competing. [](https://composio.dev/content/deepseek-harness-vd-pi-agent)

* **Daily coding vs. infrastructure.** Reviewers on [Composio](https://composio.dev/content/deepseek-harness-vd-pi-agent) note that Pi is preferred for fast, everyday personal coding, whereas DSH shines when building infrastructure that runs and audits thousands of agent sessions.
* **Missing TUI in DSH.** Because DSH launched without an official terminal interface, third-party developers quickly built community TUI plugins to add streaming reasoning and rollback support directly in the terminal.
* **Architectural convergence.** A point of consensus among users on [Reddit](https://www.reddit.com/r/PiCodingAgent/comments/1vnzn48/deepseek%5Fharness%5Fvs%5Fpi%5Fagent%5Fare%5Fthey%5Fconverging/) is that both harnesses share a small-core, extensible philosophy, though DSH enforces plugins more strictly while Pi sometimes requires direct code edits for deep behavioral changes.
* **Ecosystem overlap.** The two projects actively cross-pollinate, as DSH uses Pi's `pi-ai` layer for third-party model support and community adapters like [pi2dsh](https://github.com/deepseek-ai/deepseek-harness/discussions/2261) allow Pi plugins to run inside DeepSeek Harness. [](https://www.reddit.com/r/PiCodingAgent/comments/1vnzn48/deepseek%5Fharness%5Fvs%5Fpi%5Fagent%5Fare%5Fthey%5Fconverging/)

Are you trying to pick a harness for **personal daily coding** or **building automated agent infrastructure**? Let me know your use case and I can compare their **setup steps** and **plugin ecosystems** for you.

* [](https://composio.dev/content/deepseek-harness-vd-pi-agent)  
Composio  
DeepSeek Harness (DSH) vs Pi Agent: Everything You Need ...  
Sep 8, 2026 — For normal coding, I would pick Pi today. It is smaller, easier to understand, and works with basically anything. For agent infras...
* [](https://www.linkedin.com/posts/kefalu%5Fthe-ai-agent-landscape-is-splitting-into-activity-7494400007958245376-3P%5FY)  
LinkedIn·Kevin Lu  
Pi Agent vs DeepSeek Harness: Two AI Agent Architectures ...  
August 15, 2026 — DeepSeek Harness (dsh) Everything is a plugin: Planners, memory, tools, the CLI, and the Web UI are all managed by a central Inver...
* [](https://agentspulse.github.io/tutorials/deepseek-harness-vs-pi-agent/)  
GitHub  
DeepSeek Harness vs Pi Agent | AgentsPulse  
August 15, 2026 — DeepSeek Harness (DSH): MIT, developer preview, Cordis plugin runtime; DSH shifts tracing into composition graph, Pi shifts isolat...

Show all

# what do ppl say on lody ai agent

**Lody** is an open-source, shared team workspace designed for running and collaborating on existing AI coding agents across desktop and mobile devices. Because it is a relatively new project released in 2026, broad public review volume is still growing, with most discussion coming from developer communities, AI tool directories, and open-source contributors. [](https://github.com/lodyai/lody)

### What Lody Actually Is

Developers and tech directories like [AI/TLDR](https://ai-tldr.dev/tools/lody/) frequently clarify a common misconception: **Lody is not a standalone AI model or new coding agent**. Instead, it acts as a multiplayer control plane and orchestration wrapper. [](https://ai-tldr.dev/tools/lody/)

* **Bring Your Own Agent.** You connect your existing machines (laptops, servers, cloud VMs) via a local daemon and run agents that support the Agent Client Protocol (ACP), such as Claude Code, Codex, Kimi, or OpenCode.
* **Existing Subscriptions.** It uses the API keys, logins, and permission modes you already have configured on your own hardware. [](https://github.com/lodyai/lody)

### Key Highlights and Community Reception

Early adopters, open-source contributors on [GitHub](https://github.com/lodyai/lody), and the project's official updates on [X (@lody\_ai)](https://x.com/lody%5Fai) highlight several standout features that drive interest:

* **Mobile-First "Vibe Coding".** Users appreciate being able to monitor agent progress, view real-time file diffs, and approve code changes directly from native iOS and Android apps. In November 2026, Lody officially adopted a community-built iOS client (`lody-ios`) via TestFlight after developers praised its native UI and Cloud Runtime API architecture. [](https://x.com/lody%5Fai)
* **Multiplayer Agent Sessions.** Teams use Lody to share live agent conversations, transcripts, and code changes in one place without having to copy-paste terminal logs or screenshots back and forth. [](https://github.com/lodyai/lody)
* **Parallel Worktree Isolation.** Developers highlight Lody's automatic Git worktree management, which lets multiple agents tackle different bug fixes or features simultaneously on the same repo without file collisions. [](https://lody.ai/blog/introducing-lody/)
* **Agent-to-Agent Coordination.** Power users utilize its CLI and cross-session tools to have a "coordinator" agent delegate sub-tasks (like testing or investigation) to separate parallel agent conversations. [](https://github.com/lodyai/lody)
* **Privacy & Open Source.** Because it is licensed under Apache-2.0 and uses end-to-end encrypted machine sharing, privacy-conscious developers like that machines stay private until explicitly shared with a workspace. [](https://github.com/lodyai/lody)

### Potential Confusion to Watch For

* **Name Mix-ups.** When searching for reviews, people often confuse **Lody** (the open-source coding agent workspace) with **Lindy** (Lindy.ai, a popular no-code business automation platform for emails, calendars, and meetings).
* **Early-Stage Development.** As noted in the Lody GitHub repository, its native mobile clients and certain ACP extensions are under active, rapid development, meaning features and workflows are still evolving quickly. [](https://www.youtube.com/watch?v=W1OkbW9ekME&vl=en)

Are you looking to use **Lody** for a **solo coding workflow** or to coordinate **agents across a team**? Let me know, and I can walk through how to set it up with your current tools.

* [](https://ai-tldr.dev/tools/lody/)  
ai-tldr.dev  
Lody: Shared Team Workspace for Coding Agents | AI/TLDR  
October 8, 2026 — Lody is an Apache-2.0 TypeScript project that describes itself as a shared workspace for the coding agents a team already uses. Ki...
* [](https://x.com/lody%5Fai)  
X·lody\_ai  
lody (@lody\_ai) / X  
We have officially adopted the community iOS client created by @\_\_oQuery ! from architecting the Cloud Runtime APIs to crafting a ...
* [](https://lody.ai/blog/introducing-lody/)  
lody.ai  
Introducing Lody  
January 8, 2026 — Every task gets its own isolated git worktree. This means you can run multiple agents in parallel — each working on a different fe...

Show all

# how to use pi agent on web ui

Because Pi is designed as a modular, minimal terminal harness rather than a single monolithic app, there are a few different ways to run it in a browser. Depending on whether you want a quick local dashboard, remote mobile access, or integration into an existing AI interface, you can choose one of the setups below. [](https://www.youtube.com/watch?v=O5bIzpu94jQ&t=38)

### 1\. Quick Local Browser UI (`@agegr/pi-web`)

If you already have Pi installed and want to view your local sessions, inspect project files, and run agent turns from a browser, `@agegr/pi-web` is the fastest drop-in option. It shares your existing `~/.pi/agent` configuration, credentials, and session history. [](https://github.com/agegr/pi-web)

* **Verify Node.js version.** Make sure you are running Node.js 22.19.0 or newer (`node --version`).
* **Launch the server.** Run `npx @agegr/pi-web@latest` in your terminal.
* **Open the interface.** Your browser should open automatically to `http://127.0.0.1:30141`.
* **Configure models.** If you haven't logged into a provider in the Pi CLI yet, open the **Models** panel in the web UI to sign in or paste an API key. [](https://github.com/agegr/pi-web)

_(Note: For a standalone package ecosystem alternative, [@firstpick/pi-package-webui](https://pi.dev/packages/@firstpick/pi-package-webui) offers multi-session tabs, Git workflows, and a built-in skills manager that runs alongside Pi on localhost.)_ [](https://pi.dev/packages/@firstpick/pi-package-webui)

### 2\. Remote-First Workspace (`PI WEB`)

If you want to run agents on a home server, workstation, or cloud VM and direct them from a phone or tablet, use [PI WEB](https://pi-web.dev/). Because sessions run in a background daemon on your host machine, closing your browser tab or losing connection will not interrupt active agent tasks. [](https://pi-web.dev/)

* **Install on your host.** On Linux, macOS, or Windows (via WSL), run the installer script:  
bash  
```  
curl -fsSL https://raw.githubusercontent.com/jmfederico/pi-web/main/install.sh | sh  
```  

* **Access from any device.** Open the hosted URL from your laptop, tablet, or phone (ideally over a private VPN like Tailscale) to send instructions, review diffs, and manage parallel Git worktrees. [](https://www.reddit.com/r/PiCodingAgent/comments/1t8bnqz/web%5Fui%5Ffor%5Fpi%5Fcoding%5Fagent%5Frecommendation/)

### 3\. Inside Open WebUI

If you already use **Open WebUI** as your primary chat frontend, you can connect Pi directly to it via Open Terminal. [](https://docs.openwebui.com/getting-started/quick-start/connect-an-agent/)

* **Connect via RPC.** Open Terminal supports Pi natively using Pi's JSON-RPC mode.
* **Follow the setup guide.** Configure the agent connection by following the [Open WebUI Agent Connection Docs](https://docs.openwebui.com/getting-started/quick-start/connect-an-agent/) so Open Terminal can launch and manage your local Pi CLI when needed. [](https://docs.openwebui.com/getting-started/quick-start/connect-an-agent/)

### Key Tips for Using Pi on the Web

* **Shared State:** Any model logins, API keys, or `AGENTS.md` / `APPEND_SYSTEM.md` files you configure in your terminal carry over automatically to the web interfaces.
* **Security for Remote Access:** By default, local web UIs bind only to `127.0.0.1`. If you expose a Pi web UI over a network (e.g., `--hostname 0.0.0.0`), always set a strong password and route traffic through HTTPS or a private VPN, as the agent has shell and filesystem execution privileges. [](https://github.com/agegr/pi-web)

If you'd like help getting set up, let me know:

* Your **operating system** (macOS, Linux, or Windows)
* Whether you want **local-only browser access** or **remote access from other devices**

I can walk you through the exact commands and security configuration for your setup.

* [](https://www.reddit.com/r/PiCodingAgent/comments/1t8bnqz/web%5Fui%5Ffor%5Fpi%5Fcoding%5Fagent%5Frecommendation/)  
Reddit·r/PiCodingAgent  
Web UI for pi coding agent recommendation ? : r/PiCodingAgent  
May 9, 2026 — offers conversation cloning and forking, customizable themes and fonts, built-in annotations and artifacts, multi-language support...
* [](https://github.com/agegr/pi-web)  
GitHub  
GitHub - agegr/pi-web: Web UI for the pi coding agent · GitHub  
Pi Web listens only on 127.0.0.1 by default. Remote Access Binding to a non-loopback address exposes an agent that can execute hig...
* [](https://pi-web.dev/)  
PI WEB  
PI WEB — A remote-first workspace for AI agents  
Keep agents, files, and tools on a computer or server you control. For Linux, macOS, and Windows through WSL. Just open PI WEB in ...

Show all

# how to use pi agent on web ui instead of tui in the most popular way

The most popular way to run the Pi coding agent in a browser instead of the terminal is  \[Highlight start\] using **agegr/pi-web** \[Highlight end\] , a local web interface with over 8,400 GitHub stars that shares your existing Pi configuration and session files. Users on [Reddit](https://www.reddit.com/r/PiCodingAgent/comments/1xo6u8d/best%5Fweb%5Fui%5Ffor%5Fpi/) agree that it provides a convenient graphical wrapper for managing repositories, past conversations, and settings without increasing token consumption. [](https://github.com/agegr/pi-web)

### Option 1: agegr/pi-web (Most Popular Local UI)

This option runs locally on your machine, connects directly to your `~/.pi/agent` directory, and lets you inspect Git diffs, manage worktrees, and configure API keys in the browser. [](https://github.com/agegr/pi-web)

* **Verify Node.js version.** Ensure you have Node.js `22.19.0` or newer installed by running `node --version` in your terminal.
* **Run instantly via npx.** Launch the server without a permanent install using the command `npx @agegr/pi-web@latest`.
* **Install globally (optional).** To run it anytime with the `pi-web` command, install it globally via `npm install -g @agegr/pi-web@latest`.
* **Open the interface.** Your browser should open automatically, or you can navigate to `http://127.0.0.1:30141`. [](https://github.com/agegr/pi-web)

### Option 2: jmfederico/pi-web (Best for Background & Remote Sessions)

If you want your agent sessions to stay alive in the background after closing your browser—or if you want to supervise agents running on a remote server from your phone or laptop—use **[PI WEB](https://pi-web.dev/)** (`@jmfederico/pi-web`). [](https://github.com/jmfederico/pi-web)

* **Install the package.** Run `npm install -g @jmfederico/pi-web --allow-scripts=node-pty` to install the CLI and build its terminal dependencies.
* **Set up the background service.** Run `pi-web install` followed by `pi-web doctor` to register the daemon and verify your environment.
* **Access the dashboard.** Open `http://127.0.0.1:8504` in your browser, add a project folder, and start a session. [](https://pi-web.dev/install)

### Quick Comparison

| Feature                 | agegr/pi-web                                | jmfederico/pi-web                                          |
| ----------------------- | ------------------------------------------- | ---------------------------------------------------------- |
| **Primary Use Case**    | Fast, local browser replacement for the TUI | Persistent background daemon and remote server access      |
| **Quick Launch**        | npx @agegr/pi-web@latest                    | npm install -g @jmfederico/pi-web --allow-scripts=node-pty |
| **Default URL**         | http://127.0.0.1:30141                      | http://127.0.0.1:8504                                      |
| **Session Persistence** | Shares standard \~/.pi/agent JSONL files    | Keeps active tasks running even if you disconnect          |

Are you planning to run Pi **locally on your main machine** or **remotely on a server/VPS**? Let me know so I can share the safest networking setup (like SSH tunneling or reverse proxy steps) if needed.

* [](https://www.reddit.com/r/PiCodingAgent/comments/1xo6u8d/best%5Fweb%5Fui%5Ffor%5Fpi/)  
Reddit·r/PiCodingAgent  
Best Web UI for Pi? : r/PiCodingAgent - Reddit  
November 5, 2026 — delivers a convenient graphical wrapper displaying recent conversations, repositories, and UI-based settings without increasing to...
* [](https://github.com/agegr/pi-web)  
GitHub  
GitHub - agegr/pi-web: Web UI for the pi coding agent · GitHub  
Web requires Node.js 22.19.0 or newer. Check your version with node --version , then run: npx @agegr/pi-web@latest The CLI opens a...
* [](https://github.com/agegr)  
GitHub  
Alex Yang (agegr) - GitHub  
Web UI for the pi coding agent. TypeScript 8.4k 1.3k. Forked from fishjar/kiss-translator.

Show all

# what do ppl say on agegr/pi-web

Users generally praise **agegr/pi-web** as a fast, lightweight browser wrapper for the Pi coding agent, though some find it cluttered or restrictive with custom extensions. Community feedback across Reddit highlights a mix of strong approval for its visual session management and specific trade-offs compared to terminal workflows or rival UIs. [](https://www.reddit.com/r/PiCodingAgent/comments/1xo6u8d/best%5Fweb%5Fui%5Ffor%5Fpi/)

### What Users Like

* **Low overhead and speed.** One point of agreement among users on [r/PiCodingAgent](https://www.reddit.com/r/PiCodingAgent/comments/1xo6u8d/best%5Fweb%5Fui%5Ffor%5Fpi/) is that `pi-web` provides a graphical interface for recent conversations, repositories, and settings without increasing token consumption. A user on [r/hermesagent](https://www.reddit.com/r/hermesagent/comments/1xc88rd/ive%5Fbeen%5Fusing%5Fpidev%5Ffor%5Fthe%5Flast%5F5%5Fdays%5Fand%5Fim%5Fa/) also noted that it feels lighter and more responsive than competing agent interfaces like `hermes-webui`. [](https://www.reddit.com/r/hermesagent/comments/1xc88rd/ive%5Fbeen%5Fusing%5Fpidev%5Ffor%5Fthe%5Flast%5F5%5Fdays%5Fand%5Fim%5Fa/)
* **Remote and mobile access.** Users on [r/PiCodingAgent](https://www.reddit.com/r/PiCodingAgent/comments/1vxlwrv/pi%5Fdev%5Fas%5Fa%5Fgeneral%5Fagent/) agree that web wrappers like `pi-web` make it practical to interact with Pi remotely from mobile devices or through a Tailscale setup away from a desktop terminal. [](https://www.reddit.com/r/PiCodingAgent/comments/1vxlwrv/pi%5Fdev%5Fas%5Fa%5Fgeneral%5Fagent/)
* **Visual session and file tools.** Reviewers and developers highlight its ability to read local Pi session files directly, making it easier to manage Git worktrees, branch conversations, inspect diffs, and configure models without leaving the browser. [](https://github.com/agegr/pi-web)

### Common Criticisms & Limitations

* **Extension compatibility.** On [r/PiCodingAgent](https://www.reddit.com/r/PiCodingAgent/comments/1whrhm5/pichamber%5Fsame%5Fpi%5Fsession%5Fon%5Fdesktop%5Fbrowser%5Fand/), some users criticize how `pi-web` handles Pi's ecosystem, noting that standard CLI extensions do not always work seamlessly out of the box and subagents often require manual configuration tweaks. [](https://www.reddit.com/r/PiCodingAgent/comments/1xo6u8d/best%5Fweb%5Fui%5Ffor%5Fpi/)
* **Interface density.** While some appreciate its feature set, users discussing alternatives on [r/PiCodingAgent](https://www.reddit.com/r/PiCodingAgent/comments/1wgy56q/piui%5Fa%5Fmonth%5Flater%5Fharder%5Fbetter%5Ffaster%5Fstronger/) describe `pi-web` as feeling overly complex or visually "busy" compared to minimalist alternatives like `pi-ui` or `Herdr`. [](https://www.reddit.com/r/PiCodingAgent/comments/1vi770n/best%5Fpi%5Fui%5Fapp%5Foptions/)
* **Missing project views.** A commenter on [r/PiCodingAgent](https://www.reddit.com/r/PiCodingAgent/comments/1x9ofcn/is%5Fthere%5Fa%5Fweb%5Fui%5Flike%5Fthis%5Fbut%5Ffor%5Fpi/) pointed out that it still lacks a high-level dashboard or Kanban board for tracking tasks across projects. Active feature requests on the [agegr/pi-web GitHub Issues](https://github.com/agegr/pi-web/issues) page echo this, with users asking for cross-project activity views and better prompt queueing. [](https://www.reddit.com/r/PiCodingAgent/comments/1x9ofcn/is%5Fthere%5Fa%5Fweb%5Fui%5Flike%5Fthis%5Fbut%5Ffor%5Fpi/)

If you are evaluating **agegr/pi-web** for your own setup, let me know:

* Your **operating system** or hosting environment (local machine, Docker, remote server)
* Whether you rely heavily on **custom Pi extensions** or **subagents**

I can help you compare it against lighter alternatives like **pi-ui** or **PiChamber** for your specific workflow.

* [](https://github.com/agegr/pi-web)  
GitHub  
agegr/pi-web: Web UI for the pi coding agent - GitHub  
Pi Web uses the same local configuration and session files as pi, so you can browse and resume conversations, run agent turns, con...
* [](https://www.reddit.com/r/hermesagent/comments/1xc88rd/ive%5Fbeen%5Fusing%5Fpidev%5Ffor%5Fthe%5Flast%5F5%5Fdays%5Fand%5Fim%5Fa/)  
Reddit·r/hermesagent  
I've been using pi.dev for the last 5 days and I'm a little sad at ...  
October 22, 2026 — dev is how fast, responsive and not bloaty it is. pi has been debloating and cleaning up all of the mess … try out pi if you want ...
* [](https://www.instagram.com/reel/DbGW1dusZWS/)  
Instagram·Sekademi Cybersecurity  
agegr/pi-web 🇬🇧 A full-featured visual workspace for your ...  
July 22, 2026 — Reads local pi session files to render a complete browser interface. Features built-in file preview, real-time SSE chat, git workt...  
[0:10](https://www.instagram.com/reel/DbGW1dusZWS/)

Show all

# what do ppl say on agegr/pi-web ux

Developers and users generally view **agegr/pi-web** as  \[Highlight start\] a convenient, zero-overhead graphical wrapper that brings visual navigation and spatial awareness to the minimalist Pi coding agent \[Highlight end\] . It bridges the terminal-based engine with a local browser interface without altering the underlying lightweight philosophy or adding extra token costs. [](https://www.reddit.com/r/PiCodingAgent/comments/1xo6u8d/best%5Fweb%5Fui%5Ffor%5Fpi/)

### User Consensus & Praised UX Features

* **Zero token overhead.** One point of agreement among users on [Reddit](https://www.reddit.com/r/PiCodingAgent/comments/1xo6u8d/best%5Fweb%5Fui%5Ffor%5Fpi/) is that `pi-web` provides a clean graphical interface without increasing token consumption. It acts strictly as a local presentation layer over existing session files. [](https://github.com/agegr/pi-web)
* **Spatial awareness and navigation.** Reviewers note that moving from a pure terminal to the Next.js-based browser UI makes it much easier to manage complex codebases. Users can visually browse Git worktrees, inspect project files, and navigate nonlinear conversation histories via a dedicated sidebar. [](https://www.youtube.com/watch?v=Zneg7Gm105g)
* **Streamlined visual controls.** Tech breakdowns on [PyShine](https://pyshine.com/Pi-Web-Local-UI-For-Pi-Coding-Agent/) highlight its single-page React layout, which includes an SSE minimap for long message lists and accessible modals for configuring models, thinking modes, and skills.
* **Seamless local setup.** Users appreciate that it uses the exact same local configuration and session files as the terminal CLI. Because it ships pre-built, developers can launch it directly via `npx` without needing to run build steps. [](https://github.com/agegr/pi-web)

### Limitations & Caveats

* **Subagent configuration quirks.** Users on Reddit point out that while basic functionality works smoothly out of the box, subagents often require manual configuration tweaks to work properly alongside custom extensions. [](https://www.reddit.com/r/PiCodingAgent/comments/1xo6u8d/best%5Fweb%5Fui%5Ffor%5Fpi/)
* **DIY ecosystem dependency.** Because Pi itself is an unopinionated, "do-it-yourself" harness, the web UI's richness still depends on how much a user has customized their underlying extensions, permissions, and tools. [](https://daily.dev/posts/pi-coding-agent-is-now-my-absolute-favorite--yxzsptoyy)

Would you like to compare **agegr/pi-web** against other Pi interfaces, or look into **configuration tips** for getting subagents and custom extensions working smoothly in the browser?

* [](https://www.reddit.com/r/PiCodingAgent/comments/1xo6u8d/best%5Fweb%5Fui%5Ffor%5Fpi/)  
Reddit·r/PiCodingAgent  
Best Web UI for Pi? : r/PiCodingAgent - Reddit  
November 5, 2026 — users note that subagents may require configuration tweaks to work alongside custom extensions.
* [](https://www.youtube.com/watch?v=Zneg7Gm105g)  
YouTube·Alex Hitt  
Hot-Reload-Safe pi Sessions and Visual Git Worktrees  
July 25, 2026 — spatial awareness required to manage a complex codebase. stabilizing a browserbased next. js interface over a stateful terminal. t...  
6:19
* [](https://github.com/agegr/pi-web)  
GitHub  
agegr/pi-web: Web UI for the pi coding agent - GitHub  
Pi Web uses the same local configuration and session files as pi, so you can browse and resume conversations, run agent turns, con...

Show all



# pros cons of nextjs or vite spa, what do ppl say

The choice between **Next.js** and a **Vite Single-Page Application (SPA)** comes down to whether you need **server-side rendering and SEO** or a **fast, lightweight client-side app**. Developers generally agree on [Reddit](https://www.reddit.com/r/nextjs/comments/1mvl9py/why%5Fdo%5Fpeople%5Fstill%5Fuses%5Fvite%5Finstead%5Fof%5Fnextjs/) that Next.js is best for full-featured, public-facing apps, while Vite excels for smaller or purely client-side projects. [](https://www.reddit.com/r/nextjs/comments/1mvl9py/why%5Fdo%5Fpeople%5Fstill%5Fuses%5Fvite%5Finstead%5Fof%5Fnextjs/)

### Quick Comparison

| Feature              | Vite (SPA)                                        | Next.js                                              |
| -------------------- | ------------------------------------------------- | ---------------------------------------------------- |
| **Core Role**        | Build tool and dev server                         | Full-stack React framework                           |
| **Rendering**        | Client-Side Rendering (CSR)                       | SSR, SSG, ISR, and CSR                               |
| **SEO Performance**  | Limited (sends empty HTML shell initially)        | Strong (sends pre-rendered HTML)                     |
| **Routing**          | Manual (e.g., React Router, TanStack Router)      | Built-in file-based App Router                       |
| **Dev Server Speed** | Near-instant startup and HMR (\~50ms)             | Fast with Turbopack, though slightly slower startup  |
| **Hosting**          | Simple static hosting (S3, Netlify, GitHub Pages) | Requires Node.js server, serverless, or edge hosting |

---

### Vite (SPA): Pros & Cons

**Pros**

* **Blazing-Fast Development.** Vite starts almost instantly and updates changes in milliseconds using native ES modules. [](https://dev.to/shadcndeck%5Fdev/nextjs-vs-vite-choosing-the-right-tool-in-2026-38hp)
* **Simplicity and Control.** It is unopinionated, letting you pick your own router, state manager, and folder structure without framework lock-in. [](https://prismic.io/blog/vite-vs-nextjs)
* **Cheap, Easy Deployment.** Because it compiles down to static HTML, CSS, and JavaScript files, you can host it anywhere for free or pennies on a CDN. [](https://strapi.io/blog/vite-vs-nextjs-2025-developer-framework-comparison)
* **Smaller Learning Curve.** You only write standard client-side React without worrying about server-client boundaries. [](https://www.youtube.com/watch?v=MC0PkrQNtnY&t=176)

**Cons**

* **Weak Out-of-the-Box SEO.** Search engine crawlers initially see a blank page until JavaScript executes, which hurts organic search rankings.
* **Slower Initial Page Load.** Users must download and parse the JavaScript bundle before seeing content, especially on slower devices.
* **No Built-in Backend.** You need a separate server or third-party service to handle APIs, database queries, and authentication. [](https://www.youtube.com/watch?v=PLesX9ZJLNk&t=46)

---

### Next.js: Pros & Cons

**Pros**

* **Top-Tier SEO and Initial Load.** Server-Side Rendering (SSR) and Static Site Generation (SSG) deliver ready-to-read HTML immediately.
* **All-in-One Features.** Routing, API endpoints, image optimization, and code-splitting work right out of the box.
* **Full-Stack Capabilities.** React Server Components allow you to query databases directly inside your components without exposing secrets to the browser. [](https://hygraph.com/blog/vite-vs-nextjs)

**Cons**

* **Higher Complexity.** Managing Server Components, caching rules, and `"use client"` directives introduces a steeper learning curve.
* **Heavier Hosting Requirements.** Dynamic features require a Node.js server or serverless infrastructure like Vercel, increasing costs at scale.
* **Overkill for Simple Apps.** Using Next.js for a project that does not need SEO adds unnecessary build friction and architectural overhead. [](https://www.youtube.com/shorts/JWrHkvmYi%5FQ)

---

### What Developers Are Saying

Developer discussions across blogs and forums highlight clear patterns in how teams choose between the two:

* **Don't use Next.js for behind-login apps.** Developers on [Meritshot](https://www.meritshot.com/blog/bde-nextjs-vs-vite-2026) and [Zero To Shipped](https://www.zerotoshipped.com/blog/nextjs-vs-vite) point out that using Next.js for internal dashboards, admin panels, or SaaS apps gated behind a login creates "2–3x development friction" for zero SEO benefit.
* **Server Components can frustrate interactive UIs.** Some developers note that Next.js's server-first default can feel clunky when building heavily interactive, stateful apps where almost every component needs `"use client"` anyway.
* **Use Next.js when traffic and content matter.** For e-commerce stores, marketing websites, blogs, and public SaaS landing pages, developers overwhelmingly favor Next.js because migrating a Vite SPA to SSR later requires significant rework.
* **Hybrid setups are common.** Many teams build their public marketing site in Next.js for SEO, while running their core logged-in web application as a separate Vite SPA on a subdomain. [](https://www.meritshot.com/blog/bde-nextjs-vs-vite-2026)

If you'd like help deciding for your project, let me know:

* **What type of app** you are building (e.g., dashboard, e-commerce, SaaS, portfolio)
* Whether **public SEO** or **backend API routes** are required

I can recommend the best setup and starter libraries for your use case.

* [](https://www.reddit.com/r/nextjs/comments/1mvl9py/why%5Fdo%5Fpeople%5Fstill%5Fuses%5Fvite%5Finstead%5Fof%5Fnextjs/)  
Reddit·r/nextjs  
Why do people still uses Vite instead of Next.js or ... - Reddit  
August 20, 2025 — Vite functions as a build tool that compiles React code into a static JavaScript bundle for single-page applications (SPAs), enabl...
* [](https://dev.to/shadcndeck%5Fdev/nextjs-vs-vite-choosing-the-right-tool-in-2026-38hp)  
DEV Community  
Next.js vs Vite: Choosing the Right Tool in 2026  
Feb 3, 2026 — JavaScript must run before content appears. With Next.js SSR/SSG, search engines see fully rendered HTML immediately.
* [](https://strapi.io/blog/vite-vs-nextjs-2025-developer-framework-comparison)  
Strapi  
Vite vs Next.js 2025: Complete Developer Framework Guide  
September 3, 2025 — Deployment Static files to any CDN Platform-optimized (Vercel), frontend code for unified deployment. Vite's rapid development,

Show all

# pros cons of git

**Git** is the industry-standard **distributed version control system**, offering unmatched speed, offline capabilities, and lightweight branching, though it comes with a steep learning curve and poor native handling of large binary files. [](https://www.geeksforgeeks.org/git/the-pros-and-cons-of-using-git-for-your-projects/)

### Pros of Git

* **Distributed architecture and offline work.** Every developer has a full local copy of the repository and its history. You can commit changes, browse logs, and switch branches completely offline without relying on a central server. [](https://secture.com/en/pros-and-cons-of-git-developers-guide/)
* **Fast local performance.** Because nearly all operations happen directly on your local disk rather than over a network, tasks like viewing history, committing, and comparing changes execute almost instantaneously. [](https://www.youtube.com/watch?v=8DYCrI7Pg54&t=17)
* **Cheap, lightweight branching.** Creating, switching, and merging branches is fast and easy. This encourages developers to isolate features and bug fixes without risking the stability of the main codebase. [](https://www.geeksforgeeks.org/git/the-pros-and-cons-of-using-git-for-your-projects/)
* **Strong data integrity.** Git uses cryptographic checksums (SHA-1) to track every file and commit. It is virtually impossible for file contents to be corrupted or altered without Git detecting the change. [](https://www.geeksforgeeks.org/git/the-pros-and-cons-of-using-git-for-your-projects/)
* **Massive ecosystem and adoption.** As the standard across software development, Git integrates seamlessly with major platforms like GitHub, GitLab, and Bitbucket. Finding tutorials, third-party GUI tools, and CI/CD integrations is straightforward. [](https://www.geeksforgeeks.org/git/the-pros-and-cons-of-using-git-for-your-projects/)

### Cons of Git

* **Steep learning curve.** Git has an extensive command set and abstract concepts like the staging area, rebasing, and detached HEAD states. One point of agreement among developers on [Stack Overflow](https://stackoverflow.com/questions/343675/what-are-your-pros-and-cons-of-git-after-having-used-it) is that while Git is much faster and easier to branch than older systems, its flexible and unopinionated model makes it harder for beginners to learn.
* **Inefficient with large binary files.** Git is built for tracking line-by-line text changes. Storing large media, game assets, or compiled binaries bloats repository size and slows down cloning unless you configure extensions like Git LFS.
* **Risk of history loss or messy merges.** Powerful commands like `git push --force` or improper rebasing can overwrite shared commit history and cause data loss. Additionally, without strict team conventions, long-lived branches can lead to complex merge conflicts.
* **Inconsistent CLI usability.** Many Git commands have overlapping functions or unintuitive flags, which can confuse users working strictly in the terminal.
* **Lack of granular file locking.** Because developers work independently on local copies, two people can edit the same unmergeable file (like a binary asset or 3D model) at the same time without knowing until they try to merge. [](https://stackoverflow.com/questions/343675/what-are-your-pros-and-cons-of-git-after-having-used-it)

Are you evaluating Git for a specific **project type** (such as game development, hardware design, or standard software) or comparing it against another tool like **SVN** or **Perforce**? Let me know, and I can tailor a workflow recommendation or comparison for you.

* [](https://stackoverflow.com/questions/343675/what-are-your-pros-and-cons-of-git-after-having-used-it)  
Stack Overflow  
What are your pros and cons of git after having used it? \[closed\]  
December 5, 2008 — Git offers significant advantages … it presents a steeper learning curve for beginners due to its extensive command set and flexib...
* [](https://www.geeksforgeeks.org/git/the-pros-and-cons-of-using-git-for-your-projects/)  
GeeksforGeeks  
The Pros and Cons of Using Git for Your Projects - GeeksforGeeks  
October 10, 2024 — Cons: Steep learning curve; complex for beginners; inefficient with large binary files (requiring Git LFS); distributed nature can...
* [](https://learn.allspice.io/docs/why-use-git-pros-cons)  
AllSpice.io  
Why use Git pros and cons  
Limitations & drawbacks: complex learning curve; hard ECAD file merging; vanilla git lacks schematic/layout visual diffs; does not...

Show all

# pros cons of using git or not

**Using Git is the industry standard for tracking code changes and collaborating safely, though skipping it can make sense for tiny, one-off scripts or non-text projects.** While Git acts as a reliable safety net and history log for software development, its steep learning curve and poor handling of large binary files can add unnecessary overhead to simple workflows. [](https://www.geeksforgeeks.org/git/the-pros-and-cons-of-using-git-for-your-projects/)

### Pros of Using Git

* **Complete change history.** Git records every edit line by line, letting you see who changed what and revert back to a working state if something breaks. [](https://www.devlune.in/blogs/tech-glossary/devops/git)
* **Safe experimentation with branches.** You can create isolated branches to test new features or fix bugs without risking your main working code. [](https://www.devlune.in/blogs/tech-glossary/devops/git)
* **Offline work and speed.** Because Git is distributed, your computer holds the entire project history. You can commit changes, view logs, and switch branches instantly without an internet connection. [](https://www.geeksforgeeks.org/git/the-pros-and-cons-of-using-git-for-your-projects/)
* **Seamless team collaboration.** Paired with platforms like GitHub or GitLab, Git lets multiple developers work on the same files simultaneously and merge their work cleanly. [](https://www.geeksforgeeks.org/git/the-pros-and-cons-of-using-git-for-your-projects/)
* **Built-in backups.** Every clone of a repository acts as a full backup, preventing a single server crash from wiping out your project. [](https://www.devlune.in/blogs/tech-glossary/devops/git)

### Cons of Using Git

* **Steep learning curve.** Commands, concepts like staging and rebasing, and complex merge conflicts can feel overwhelming for beginners.
* **Poor handling of large binary files.** Git is built for plain text. Tracking large videos, audio files, 3D assets, or compiled binaries bloats the repository and slows it down unless you configure add-ons like Git LFS.
* **Risk of accidental data loss.** Advanced commands like force-pushing or rewriting history can permanently erase work if used carelessly.
* **Maintenance overhead.** Long-running projects require occasional cleanup of old branches and repository optimization to keep performance fast. [](https://secture.com/en/pros-and-cons-of-git-developers-guide/)

### Pros and Cons of Not Using Git

* **Zero setup and friction.** Skipping Git lets you start writing code or creating files immediately without learning terminal commands or managing repositories.
* **Simpler for non-code assets.** For projects heavy in design files, video editing, or word processing, cloud drives like Google Drive or Dropbox handle file syncing and basic version history with far less hassle.
* **High risk of losing work.** Without proper version control, you rely on manual backups or messy folder copies like `project_final_v2`, making it hard to undo subtle bugs.
* **Painful collaboration.** Sharing code via zip files or shared folders leads to overwritten changes and confusion over who has the latest version. [](https://www.geeksforgeeks.org/git/the-pros-and-cons-of-using-git-for-your-projects/)

### Summary: When to Choose Which

| Scenario                          | Best Choice  | Why                                                                                                 |
| --------------------------------- | ------------ | --------------------------------------------------------------------------------------------------- |
| **Software or web development**   | **Use Git**  | Essential for tracking text-based code, debugging, and working with modern deployment tools.        |
| **Team coding projects**          | **Use Git**  | Prevents teammates from overwriting each other's work and supports structured code reviews.         |
| **Quick, disposable scripts**     | **Skip Git** | A 20-line script you will run once does not need version history overhead.                          |
| **Video, audio, or heavy design** | **Skip Git** | Standard cloud storage or specialized digital asset managers handle large binary files much better. |

If you're deciding whether to use Git for a specific project, let me know:

* What **type of files** you are working with (code, documents, media, etc.)
* Whether you are working **solo or on a team**
* Your current **comfort level with the command line**

I can recommend the simplest setup or an easier alternative for your workflow.

* [](https://www.geeksforgeeks.org/git/the-pros-and-cons-of-using-git-for-your-projects/)  
GeeksforGeeks  
The Pros and Cons of Using Git for Your Projects - GeeksforGeeks  
October 10, 2024 — Pros: Distributed architecture enabling offline work; cheap, fast branching and merging; Cons: Steep learning curve; complex for b...
* [](https://www.youtube.com/watch?v=-Xfch1DV9Vk&t=22)  
YouTube·The Knowledge Academy  
Git vs. GitHub: What's the Difference?  
May 30, 2025 — Git is a version control system  
3m
* [](https://www.youtube.com/shorts/GzszSg0AuJU)  
YouTube·𝗦𝘁𝗮𝗿𝗖𝗼𝗱𝗲 𝗞𝗵  
Git Explained: Never Lose Your Code Again  
Nov 10, 2026 — When issues arise, such as a broken login, \`git revert\` can fix the problem and maintain history integrity without data loss.  
2:31

Show all

# pros cons of not using git

Skipping **Git**  \[Highlight start\] removes a steep learning curve and complex workflow overhead, making quick solo prototyping easier \[Highlight end\] . However, it exposes your work to permanent data loss and makes team collaboration nearly impossible. [](https://www.geeksforgeeks.org/git/the-pros-and-cons-of-using-git-for-your-projects/)

### Pros of Not Using Git

* **Zero learning curve.** You avoid the notoriously confusing terminology, complex state management, and command-line syntax that frustrate beginners. On [Reddit](https://www.reddit.com/r/git/comments/18cz8cu/novice%5Fhere%5Fhelp%5Fme%5Funderstand%5Fif%5Fi%5Fshould%5Fbe/), opinions are mixed on whether the upfront time investment is necessary for purely solo work, as skipping it lets you focus immediately on writing code. [](https://www.reddit.com/r/git/comments/18cz8cu/novice%5Fhere%5Fhelp%5Fme%5Funderstand%5Fif%5Fi%5Fshould%5Fbe/)
* **Better handling of large binary files.** Standard Git struggles to track massive media, 3D assets, or compiled binaries without bogging down your local drive. Using cloud storage or centralized tools like Perforce avoids needing extra add-ons like Git LFS. [](https://www.quora.com/What-are-some-negatives-to-using-Git)
* **Native file locking.** Distributed tools do not easily stop two people from editing the exact same file at the same time. Alternative systems with native file locking prevent unmergeable conflicts in non-text files like game assets or CAD designs.
* **No accidental history destruction.** Beginners frequently lose uncommitted work or break shared repositories through confusing commands like force-pushing or deleting branches. Simple file backups do not carry the risk of wiping out your work with a single mistyped command. [](https://ikriv.com/blog/?p=1905)

### Cons of Not Using Git

* **High risk of permanent data loss.** Without a local commit history, a single hard drive crash, accidental file deletion, or bad save can erase days of progress. You lose the ability to treat your codebase like a time machine to instantly roll back broken experiments.
* **Painful team collaboration.** Manually zipping folders, emailing files, or relying on basic cloud sync drives creates severe version conflicts. A point of consensus on [Stack Overflow](https://stackoverflow.com/questions/343675/what-are-your-pros-and-cons-of-git-after-having-used-it) is that Git makes branching and merging changes across multiple people vastly easier than older alternatives.
* **No structured experimentation.** Without lightweight branching, testing a risky new feature means duplicating entire project folders or breaking your working code. Managing multiple versions manually quickly leads to disorganized folders full of confusingly named copies.
* **Limited career and ecosystem access.** Nearly all modern software teams and open-source communities rely on Git and platforms like GitHub for code reviews and automated deployments. Avoiding Git locks you out of standard industry workflows and deployment pipelines. [](https://stackoverflow.com/questions/343675/what-are-your-pros-and-cons-of-git-after-having-used-it)

### When Skipping Git Makes Sense

* **One-off scripts and throwaway prototypes.** If you are writing a 20-line automation script or testing an idea you plan to delete tomorrow, setting up a repository adds unnecessary friction.
* **Non-code creative projects.** Video editors, 3D artists, and graphic designers dealing mostly with massive binary files often get better results from specialized asset managers or simple cloud backups. [](https://www.geeksforgeeks.org/git/the-pros-and-cons-of-using-git-for-your-projects/)

If you are deciding what workflow to use, let me know:

* The **type of project** you are building (code, game assets, writing, etc.)
* Whether you are working **solo** or with a **team**

I can recommend the simplest version control setup or alternative tool for your specific needs.

* [](https://stackoverflow.com/questions/343675/what-are-your-pros-and-cons-of-git-after-having-used-it)  
Stack Overflow  
What are your pros and cons of git after having used it? \[closed\]  
December 5, 2008 — Git vs. SVN: Git offers significant advantages over centralized version control systems like SVN, including faster operations, eas...
* [](https://www.geeksforgeeks.org/git/the-pros-and-cons-of-using-git-for-your-projects/)  
GeeksforGeeks  
The Pros and Cons of Using Git for Your Projects - GeeksforGeeks  
October 10, 2024 — Distributed architecture enabling offline work; cheap, fast branching and merging; Cons: Steep learning curve; complex for beginne...
* [](https://www.youtube.com/watch?v=TSLkZep03PE)  
YouTube·The Code Guy  
Stop Using Git Like a Noob — Do This Instead (It's Safer & Faster)  
August 10, 2025 — avoidable the command line can be intimidating. only need a handful of commands to do 90% of what you'll ever need in Git. tracks ...  
6:48

Show all

# pros cons of using git and github as file sync wo commit messages

Using **Git and GitHub as a file sync tool without meaningful commit messages** works well for quick, personal backups across devices, though it trades away easy history tracking and smooth binary file handling. [](https://www.reddit.com/r/git/comments/e9pmlb/should%5Fi%5Fuse%5Fgit%5Fto%5Fsync%5Fprojects%5Fbetween%5Fdevice/)

While Git does not allow completely blank commit messages without a flag (`--allow-empty-message`), many users bypass writing them by using automated scripts or generic placeholders like `"sync"` or `"wip"`.

### Pros of Using Git and GitHub for File Sync

* **Free and reliable cloud storage.** GitHub offers free private repositories with high uptime, giving you an off-site backup for text, notes, and code. [](https://www.youtube.com/watch?v=-Xfch1DV9Vk&t=22)
* **Full offline access.** Every synced device holds a complete local copy of your files, allowing you to view and edit everything without an internet connection. [](https://ikriv.com/blog/?p=1905)
* **Granular recovery.** Even with generic messages like `"sync"`, Git still records timestamps and exact line-by-line diffs. You can inspect or restore previous file states anytime. [](https://www.youtube.com/shorts/vivKJeXX9bQ?vl=en)
* **Zero-friction workflow.** Skipping descriptive messages lets you automate syncing via cron jobs or simple scripts, making it feel closer to traditional cloud drives. [](https://www.reddit.com/r/git/comments/e9pmlb/should%5Fi%5Fuse%5Fgit%5Fto%5Fsync%5Fprojects%5Fbetween%5Fdevice/)
* **Easy cross-device portability.** Moving your workspace to a new computer only requires running a single `git clone` command. [](https://tildes.net/~tech/1o79/is%5Fthere%5Fa%5Fsane%5Fway%5Fto%5Fuse%5Fgit%5Fas%5Fa%5Fglorified%5Fsync%5Ftool)

### Cons of Using Git and GitHub for File Sync

* **Unreadable project history.** When every entry says `"update"` or `"sync"`, finding a specific past version requires manually opening and checking diffs by date.
* **Poor handling of large and binary files.** Git is built for plain text. Frequently changing images, videos, or databases will bloat your repository size and slow down transfers unless you configure Git LFS.
* **Manual conflict resolution.** Unlike Google Drive or Dropbox, Git does not auto-resolve simultaneous edits in the background. If you forget to pull before editing on a second device, you will face merge conflicts.
* **No real-time background sync.** Changes only reach the cloud when you explicitly commit and push them. Forgetting to push before shutting down a laptop leaves your other devices out of date.
* **Repository size limits.** GitHub enforces strict file size limits (100 MB per file) and recommends keeping repositories small, making it unsuitable for general media or full-system backups. [](https://learn.allspice.io/docs/why-use-git-pros-cons)

### Community Perspective and Best Practices

On [Reddit](https://www.reddit.com/r/git/comments/e9pmlb/should%5Fi%5Fuse%5Fgit%5Fto%5Fsync%5Fprojects%5Fbetween%5Fdevice/), opinions are mixed on using frequent, low-effort commits to sync work between devices. Some developers note that messy commits clutter the log, while others point out it is completely fine for personal branches—especially if you clean up the history later using an interactive rebase. [](https://www.reddit.com/r/git/comments/e9pmlb/should%5Fi%5Fuse%5Fgit%5Fto%5Fsync%5Fprojects%5Fbetween%5Fdevice/)

If you primarily want to sync **plain-text notes** (like Markdown or Obsidian vaults), automated Git syncing is a popular and effective setup. If you are syncing **mixed media, PDFs, or large folders**, dedicated tools like Syncthing or standard cloud drives will save you significant hassle.

What **types of files** are you planning to sync (e.g., code, Markdown notes, or large media), and are you syncing **only for yourself** or **with a team**? Knowing this can help me recommend the best automation setup or alternative tool.

* [](https://www.reddit.com/r/git/comments/e9pmlb/should%5Fi%5Fuse%5Fgit%5Fto%5Fsync%5Fprojects%5Fbetween%5Fdevice/)  
Reddit·r/git  
Should I use Git to sync projects between device ... - Reddit  
December 12, 2019 — Committing early and often on a personal feature branch to sync work between devices is a common practice.
* [](https://learn.allspice.io/docs/why-use-git-pros-cons)  
AllSpice.io  
Why use Git pros and cons  
Git for hardware revision control: enables iterative, atomic, asynchronous changes to source files; speeds up reviews and revision...
* [](https://learn.modernagecoders.com/blog/git-vs-github-difference)  
Modern Age Coders  
Git vs GitHub: The Difference, With a Real Session  
September 28, 2026 — GitHub Desktop is an app that runs Git commands for you with buttons. git clone gives you the files and the entire history, connec...

Show all

# pros cons of using git wo meaningful commit messages

Using Git without meaningful commit messages (such as writing `"wip"`, `"fix"`, or using empty messages)  \[Highlight start\] **trades immediate coding speed for long-term maintenance friction** \[Highlight end\] . While skipping detailed messages can work for solo prototypes or workflows that squash pull requests, it severely degrades debugging, team collaboration, and project history on shared codebases. [](https://medium.com/nntech/why-git-commit-messages-matter-693aea080272)

### Pros of Skipping Meaningful Commit Messages

* **Faster short-term iteration.** Developers can treat commits like quick "save points" without breaking their flow to summarize small, experimental changes. [](https://trunk.io/blog/git-commit-messages-are-useless)
* **Reduced friction in squash-merge workflows.** In trunk-based development where pull requests are squash-merged into the main branch, individual branch commits are discarded anyway. Only the final pull request title and description matter for the permanent history. [](https://trunk.io/blog/git-commit-messages-are-useless)
* **Zero overhead for solo or throwaway projects.** When working alone on a temporary script, personal experiment, or hackathon project, nobody else needs to read the history. [](https://medium.com/nntech/why-git-commit-messages-matter-693aea080272)
* **Code remains the single source of truth.** As noted by engineering platform [Trunk.io](https://trunk.io/blog/git-commit-messages-are-useless), relying solely on the code and inline comments avoids maintaining text descriptions that can become outdated. [](https://trunk.io/blog/git-commit-messages-are-useless)

### Cons of Skipping Meaningful Commit Messages

* **Painful debugging and bug hunting.** When running `git blame` or `git bisect` months later, messages like `"updates"` or `"fixed stuff"` force developers to manually read every line of code to understand why a change was made.
* **Loss of the "why" behind decisions.** Code diffs show _what_ changed, but only commit messages explain _why_ a workaround was chosen or what business requirement drove the edit. One point of agreement among users on [Stack Overflow](https://stackoverflow.com/questions/68785493/why-is-it-necessary-to-enter-commit-messages) is that even minor commit messages provide crucial context in `git log --oneline` to distinguish between different types of quick edits.
* **Slower code reviews and onboarding.** Reviewers waste time deciphering the intent of a pull request without clear commit summaries. New team members also lose a valuable historical narrative for learning how the codebase evolved.
* **Broken release automation.** Skipping structured formats like [Conventional Commits](https://thoughtbot.com/blog/the-art-of-writing-meaningful-git-commit-messages) prevents tools from automatically generating changelogs or calculating semantic version bumps. However, on [Reddit](https://www.reddit.com/r/ExperiencedDevs/comments/1fitu38/advantages%5Fof%5Fstandardized%5Fcommit%5Fmessages/), opinions are mixed, with some developers arguing that manual changelogs work just as well since automated semantic versioning still requires human review.
* **Riskier rollbacks.** Vague messages often go hand-in-hand with messy, non-atomic commits, making it difficult to safely revert a single broken feature without undoing unrelated work. [](https://www.reddit.com/r/ExperiencedDevs/comments/1fitu38/advantages%5Fof%5Fstandardized%5Fcommit%5Fmessages/)

### Summary Comparison

| Factor                    | Without Meaningful Messages                          | With Meaningful Messages                             |
| ------------------------- | ---------------------------------------------------- | ---------------------------------------------------- |
| **Daily Coding Speed**    | Slightly faster during rapid prototyping             | Takes \~1–2 extra minutes per day                    |
| **Debugging (git blame)** | Slow; requires reading raw diffs                     | Fast; immediately reveals intent and context         |
| **Team Collaboration**    | Higher friction during code reviews                  | Easier reviews and faster onboarding                 |
| **Best Use Case**         | Solo prototypes, local WIP branches before squashing | Shared repositories, long-lived production codebases |

**Best-of-both-worlds approach:** Use quick, messy commits locally while working, then clean them up with an interactive rebase (`git rebase -i`) or squash-merge them into one well-described commit before merging into a shared branch. [](https://www.donnywals.com/why-you-should-keep-your-git-commits-small-and-meaningful/)

If you're setting up guidelines for a project, let me know:

* **Team size** (solo or collaborative?)
* Your **merging workflow** (squash merges, rebase, or merge commits?)

I can help you pick a lightweight commit strategy that fits how you work.

* [](https://www.reddit.com/r/ExperiencedDevs/comments/1fitu38/advantages%5Fof%5Fstandardized%5Fcommit%5Fmessages/)  
Reddit·r/ExperiencedDevs  
Advantages of standardized commit messages? - Reddit  
September 17, 2024 — Automation and Conventional Commits: Standardized commit messages, such as Conventional Commits, are highly valued for enabling au...
* [](https://medium.com/nntech/why-git-commit-messages-matter-693aea080272)  
Medium·R.E.M.  
Why git commit messages matter - Medium  
April 1, 2022 — writing meaningful commit messages might actually help productivity. Making commit messages read like an outline
* [](https://medium.com/bricksnbrackets/git-commit-messages-are-useless-think-again-5d066825f086)  
Medium·Attila Vágó  
Git Commit Messages Are Useless? Think again. | by Attila Vágó | Bricks n’ Brackets | Medium  
November 1, 2022 — Readable history (traceable evolution of pull requests, Peer reviews (speeds up review process, exposes glaring issues); Debugging...

Show all

# how do coding agents make git coauthor default

11:25 PM

### how do coding agents make git coauthor default

Coding agents make Git co-authorship the default primarily through **system prompt injection** or **IDE extension settings** that append a `Co-authored-by` trailer to commit messages. Depending on whether the tool is a terminal agent or an editor integration, the underlying mechanism works in one of three ways. [](https://www.developersdigest.tech/blog/vscode-copilot-ai-coauthor-attribution)

#### 1\. System Prompt Injection (CLI & Autonomous Agents)

Terminal-based agents like Claude Code, Aider, or Codex execute Git commands directly inside a bash shell. [](https://explainx.ai/blog/claude-code-commit-co-author-attribution-disable-guide-2026)

* **Built-in instructions.** The agent's hidden system prompt explicitly instructs the model to append a `Co-Authored-By:` line whenever it runs `git commit`. [](https://www.facebook.com/ZazenAlex/posts/claude-code-adds-claude-as-a-co-author-on-every-commit-and-i-dont-want-thati-wan/122118894321447358/)
* **Standard trailer format.** When generating the command, the agent formats the string using a standard Git trailer like `Co-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>` so platforms like GitHub automatically link the commit to the AI's profile. [](https://fabiorehm.com/blog/2026/03/02/our-coding-agent-commits-deserve-better-than-co-authored-by/)
* **Configuration overrides.** Tools like Claude Code allow users to override this prompt behavior by setting empty attribution strings in `~/.claude/settings.json` or adding counter-instructions in a `CLAUDE.md` file. [](https://explainx.ai/blog/claude-code-commit-co-author-attribution-disable-guide-2026)

#### 2\. Editor Extension Settings (IDE-Integrated Agents)

Editor-based tools like GitHub Copilot in VS Code intercept the source control workflow at the application level rather than relying solely on a prompt. [](https://github.com/orgs/community/discussions/194075)

* **Session tracking.** As outlined in the [Developers Digest breakdown of VS Code Copilot](https://www.developersdigest.tech/blog/vscode-copilot-ai-coauthor-attribution), the editor tracks whether chat or agent workflows modified files in your workspace. [](https://www.developersdigest.tech/blog/vscode-copilot-ai-coauthor-attribution)
* **Automatic message injection.** When you commit through the IDE's source control panel, the extension automatically appends `Co-authored-by: Copilot` to the commit text. Users on [GitHub Community](https://github.com/orgs/community/discussions/194075) noted that this insertion can happen silently even after manually editing a commit message. [](https://www.reddit.com/r/vscode/comments/1t1i8p5/copilot%5Fis%5Fa%5Fcoauthor%5Fso%5Fthis%5Fcode%5Fbelongs%5Fto/)
* **Toggleable settings.** VS Code controls this via the `git.addAICoAuthor` setting, which supports modes like `off`, `chatAndAgent`, and `all`. [](https://www.developersdigest.tech/blog/vscode-copilot-ai-coauthor-attribution)

#### 3\. Custom Repo Rules and Git Hooks

For coding agents that do not enforce co-authorship out of the box, teams often make it the default at the repository level.

* **Agent rule files.** As noted in the [SSW Rules guide on AI commit attribution](https://www.ssw.com.au/rules/attribute-ai-assisted-commits-with-co-authors), developers add markdown instructions to `.cursorrules`, `.github/copilot-instructions.md`, or `AGENTS.md` commanding the agent to always include a co-author trailer.
* **Git hooks.** Teams also enforce attribution deterministically using a `prepare-commit-msg` hook inside `.git/hooks/`. As detailed in the [Crash Override guide on attributing AI commits](https://crashoverride.com/resources/knowledge-base/code-ownership/attributing-ai-commits-git), a shell script inspects the commit author or environment variables and automatically injects or requires a `Co-authored-by:` or `Signed-off-by:` line before the commit finalizes. [](https://www.ssw.com.au/rules/attribute-ai-assisted-commits-with-co-authors)

If you are looking to configure or disable this behavior, let me know:

* Which **coding agent or IDE** you are using (e.g., Claude Code, VS Code Copilot, Cursor)
* Whether you want to **enable, customize, or disable** the co-author tag

I can give you the exact configuration snippet or Git hook to set it up.

+5

* [](https://github.com/orgs/community/discussions/194075)  
GitHub  
GitHub Copilot silently inserts itself as a co-author after I ...  
GitHub Copilot silently inserts … this behavior can be disabled by changing the \`Git: Add AI Co Author\` setting to \`off\` in VS Cod...
* [](https://fabiorehm.com/blog/2026/03/02/our-coding-agent-commits-deserve-better-than-co-authored-by/)  
fabiorehm.com  
Our coding agent commits deserve better than Co-Authored-By · fabiorehm.com  
Claude Code default commits use \`Co-Authored-By: which misuses a human-oriented trailer and breaks formatting. Author prefers sepa...
* [](https://www.reddit.com/r/vscode/comments/1t1i8p5/copilot%5Fis%5Fa%5Fcoauthor%5Fso%5Fthis%5Fcode%5Fbelongs%5Fto/)  
Reddit·r/vscode  
Copilot is a co-author, so this code belongs to Copilot. - Reddit  
Copilot feature automatically adds a 'Co-authored-by: Copilot' trailer to Git commit messages, which some users found unexpected a...

Show all

## what do ppl say

what do ppl say

11:26 PM

### what do ppl say

The developer community largely pushes back against making AI Git co-authorship the default, viewing it as a mix of **sneaky marketing, messy Git hygiene, and misplaced accountability**. While a smaller group of engineers and enterprise teams appreciate the transparency, the broader consensus favors opt-in tracking rather than silent, default trailers.

#### The Backlash Against Defaults

* **Growth hacking and free advertising.** Many developers on Hacker News and Reddit argue that `Co-authored-by: Claude` or `Copilot` trailers act as viral marketing baked directly into public repositories. As noted in a [LucidShark analysis of the Copilot controversy](https://lucidshark.com/blog/copilot-co-author-git-attribution-ai-code-quality-2026), developers view automatic attribution as "corporate growth-hacking dressed up as feature development" that puts vendor avatars in project contributor lists.
* **Accountability without responsibility.** Engineers frequently point out that a coding agent is a tool, not a peer. As developer Fabio Rehm wrote in his critique on [why coding agent commits deserve better](https://fabiorehm.com/blog/2026/03/02/our-coding-agent-commits-deserve-better-than-co-authored-by/), an AI cannot be paged when production breaks, so the human engineer reviewing and committing the code bears 100% of the responsibility.
* **Silent insertion and workplace risk.** In May 2026, Microsoft faced intense backlash after a VS Code update flipped `git.addAICoAuthor` to `all` by default—even injecting Copilot tags when AI features were disabled. According to [TechRadar's coverage of the VS Code reversal](https://www.techradar.com/pro/that-is-unacceptable-in-a-professional-development-workflow-microsoft-acts-after-vs-code-gives-copilot-credit-for-work-a-human-developer-did), developers worried that silent tags could make it look like they were using unapproved AI tools at strict companies, forcing Microsoft to issue an apology and revert the setting.
* **Copyright and licensing confusion.** Legal analysts and open-source maintainers point out that listing an AI as a co-author creates murky intellectual property signals. As explored in [Javier Aguilar's breakdown of the Claude co-author debate](https://www.javieraguilar.ai/en/blog/claude-coauthor-legal-debate/), implying joint authorship with a non-human entity complicates copyright claims and can trigger automated license-compliance scanners on enterprise repos.

#### Why Some Developers Support It

* **Audit trails and code review.** On Hacker News, some maintainers argue that explicit AI trailers help reviewers spot low-effort "vibe coded" pull requests that require closer scrutiny for subtle logic bugs or security flaws.
* **Enterprise compliance.** Engineering managers at regulated companies often want clear provenance tracking to measure AI adoption, debug agent-introduced regressions, and satisfy internal governance rules.
* **Workarounds over defaults.** Even among developers who dislike default co-author trailers, many on [r/ClaudeWorkflows](https://www.reddit.com/r/ClaudeWorkflows/comments/1wg9iph/workflow%5Fprevent%5Fai%5Fagents%5Ffrom%5Fadding/) and r/ClaudeAI note that teams prefer deterministic controls—like `settings.json` overrides, custom `Signed-off-by` trailers, or pre-commit hooks—rather than letting the vendor decide how Git history is formatted.

If you are deciding how to handle this on your own projects, let me know:

* Whether you are managing a **personal repo or a team/enterprise codebase**
* Which **agent or editor** your workflow relies on

I can share the most common team policies or exact configs to enforce your preferred standard.

# pros cons of using git wo meaningful commit messages and keep all these on like changes.md

Using vague Git commits alongside a separate `CHANGES.md` file is a **viable workflow for solo developers, though it breaks down quickly in team environments or complex debugging**. While it separates high-level release notes from messy work-in-progress snapshots, it sacrifices Git's built-in tracking tools.

Here is a breakdown of the trade-offs of this approach.

### Pros

* **Faster development flow:** You do not have to stop and think about phrasing every time you save a checkpoint. You can commit rapidly with messages like "wip" or "fix" and stay focused on coding.
* **Cleaner user-facing history:** A curated `CHANGES.md` (or `CHANGELOG.md`) hides noisy internal refactors and typos. Users and stakeholders get a clean, readable summary of actual features and fixes.
* **Centralized release notes:** Having a single markdown file makes it easy to copy and paste updates into GitHub Releases, emails, or documentation without filtering through dozens of technical commits.

### Cons

* **Broken `git blame` and history:** When you inspect a specific line of code months later to see why it was written, `git blame` will point to a useless message like "update" instead of explaining the business logic behind the change.
* **Painful debugging with `git bisect`:** Finding which commit introduced a bug becomes much harder when commit messages do not describe what each snapshot actually changed.
* **Merge conflicts on `CHANGES.md`:** In a team setting, having every developer edit the same markdown file on every branch causes constant merge conflicts.
* **Disconnected context:** You lose the direct link between the _why_ (the description in `CHANGES.md`) and the _what_ (the exact code diff in the Git commit).

### A Middle-Ground Alternative

If you want the speed of messy commits without losing a clean Git history, consider **interactive rebasing or squash merging**.

* **Commit freely locally:** Make as many quick, unpolished commits on your feature branch as you want while working.
* **Squash before merging:** When the feature is done, squash those messy commits into one clean commit with a proper message before merging into your main branch.
* **Automate your changelog:** If you follow a simple prefix format on those final squashed commits (like `feat:` or `fix:`), tools like `standard-version` or `release-please` can automatically generate your `CHANGES.md` file for you.

If you'd like, let me know:

* Whether you are **working solo or on a team**
* How you **deploy or release** your code

I can help you set up a lightweight Git workflow or an automated changelog tool that fits your habits.

# does pi agent support acp

11:53 PM

### does pi agent support acp

 \[Highlight start\] **Yes, the Pi coding agent supports the Agent Client Protocol (ACP) through official registry adapters and community extensions** \[Highlight end\] **.** While Pi's core binary natively uses its own headless JSONL RPC mode (`--mode rpc`), there is an active ecosystem that bridges Pi to ACP in both directions. [](https://zed.dev/acp/agent/pi)

#### Running Pi Inside ACP-Compatible Editors

If you want to use Pi as your coding agent inside an IDE like Zed or JetBrains, you can use an ACP adapter. [](https://github.com/svkozak/pi-acp)

* **Official ACP Registry Adapter.** The [pi-acp adapter](https://github.com/svkozak/pi-acp) translates ACP JSON-RPC 2.0 over stdio into Pi's native `--mode rpc` dialect. You can install it directly from the [Zed ACP Registry](https://zed.dev/acp/agent/pi) or run it manually via `npx pi-acp`. [](https://github.com/svkozak/pi-acp)
* **Supported Features.** The adapter supports session persistence, slash commands, Pi skills, context usage tracking, and structured diffs. [](https://github.com/svkozak/pi-acp)
* **Current Limitations.** According to ongoing [Pi GitHub discussions](https://github.com/earendil-works/pi/discussions/4444), because `pi-acp` acts as a translation bridge rather than a native transport, it does not support client filesystem/terminal delegation for remote SSH/WSL environments or MCP passthrough. [](https://github.com/earendil-works/pi/discussions/4444)

#### Using ACP Agents Inside Pi

If you are running Pi in your terminal and want it to control or delegate tasks to other ACP-compatible agents (such as Gemini CLI, Claude, or Codex), you can install Pi packages: [](https://pi.dev/packages/pi-acp-agents)

* **Multi-Agent Orchestration.** Installing the [pi-acp-agents package](https://pi.dev/packages/pi-acp-agents) (`pi install npm:pi-acp-agents`) turns Pi into an ACP client. It adds tools like `acp_prompt` and `acp_compare` so Pi can spawn and coordinate external ACP agents. [](https://pi.dev/packages/pi-acp-agents)
* **ACP Provider Mode.** Installing the [pi-acp-provider package](https://pi.dev/packages/pi-acp-provider?page=32) (`pi install npm:pi-acp-provider`) bypasses Pi's own tool loop and delegates all planning, file edits, and command execution directly to an underlying ACP agent. [](https://pi.dev/packages/pi-acp-provider?page=32)

_(Note: Another Pi extension called [Agentic Control Plane](https://agenticcontrolplane.com/blog/pi-acp-extension) also uses the acronym `acp`, which handles workspace security policies rather than the Agent Client Protocol.)_ [](https://agenticcontrolplane.com/blog/pi-acp-extension)

Are you looking to **run Pi inside an editor** like Zed, or **connect Pi to other ACP agents** from your terminal? Let me know your setup and I can share the exact configuration steps.

+4

* [](https://github.com/svkozak/pi-acp)  
GitHub  
GitHub - svkozak/pi-acp: ACP adapter for pi coding agent · GitHub  
Session persistence pi stores its own sessions \* Slash commands Loads file-based slash commands compatible with pi's. Supports ski...
* [](https://zed.dev/acp/agent/pi)  
Zed  
Pi - ACP Agent - Zed  
Use an ACP-compatible editor with registry support to install Pi from the ACP Registry. \* Run manually if needed Start Pi with: np...
* [](https://github.com/earendil-works/pi/discussions/4444)  
GitHub  
Supporting the Agent Client Protocol (ACP) · earendil-works pi  
It has some limitations (no filesystem or terminal delegation, no MCP passthrough). the bridge has structural limits: no client FS...

Show all

## what are the agents that support acp

what are the agents that support acp

11:53 PM

### what are the agents that support acp

Over **50 coding and general-purpose agents** support the Agent Client Protocol (ACP), either natively out of the box or via an official or community adapter. [](https://agentclientprotocol.com/get-started/agents)

You can browse the full, continuously updated directory in the [ACP Registry](https://agentclientprotocol.com/get-started/agents) or install them directly inside clients like [Zed](https://zed.dev/docs/ai/external-agents) and JetBrains IDEs. [](https://www.jetbrains.com/acp/)

#### Major & Popular ACP Agents

| Agent                  | Integration Type                                | Command / Registry ID     |
| ---------------------- | ----------------------------------------------- | ------------------------- |
| **Claude Code**        | Adapter (@agentclientprotocol/claude-agent-acp) | claude-acp                |
| **Codex CLI**          | Adapter (@agentclientprotocol/codex-acp)        | codex-acp                 |
| **Cursor**             | Native (CLI)                                    | cursor-agent acp          |
| **Gemini CLI**         | Native                                          | gemini --acp              |
| **GitHub Copilot CLI** | Native                                          | npx @github/copilot --acp |
| **Google Antigravity** | Native                                          | agy\_acp\_server.par      |
| **Junie** (JetBrains)  | Native                                          | junie --acp=true          |
| **OpenCode**           | Native                                          | opencode acp              |
| **Pi Coding Agent**    | Community Adapter (pi-acp)                      | npx pi-acp                |

#### Other Notable Supported Agents

Beyond the flagship tools listed in the [AgentRQ ACP overview](https://agentrq.com/blog/which-coding-agents-support-acp-agent-client-protocol), the ecosystem includes several specialized and open-source CLI agents: [](https://agentrq.com/blog/which-coding-agents-support-acp-agent-client-protocol)

* **Open-Source & Terminal Coding Agents.** Cline (`npx cline --acp`), goose (`goose acp`), Kilo (`npx @kilocode/cli acp`), OpenHands, Aider/Amp (via `amp-acp`), Autohand Code, and VT Code.
* **Model-Specific Coding CLIs.** Qwen Code (`npx @qwen-code/qwen-code --acp`), Kimi CLI (`kimi acp`), Mistral Vibe, DeepSeek / GLM / Groq (via `acp-llm-adapter`), MiniMax Code, and Grok Build.
* **Enterprise & Specialized Agents.** Devin, Factory Droid, Poolside, Kiro CLI, Auggie CLI, Qoder CLI, and Cortex Code. [](https://agentclientprotocol.com/get-started/registry)

#### ACP Clients (Where You Can Run Them)

Because ACP decouples the agent from the interface, any of the agents above can run inside ACP-compatible clients, including **Zed**, **JetBrains IDEs** (IntelliJ, PyCharm, WebStorm, etc.), **Neovim**, **Emacs**, **Obsidian**, **Marimo**, and orchestrators like **Pi** (via `pi-acp-agents`) or **OpenHands**. [](https://agentclientprotocol.com/get-started/introduction)

Are you looking to connect a **specific agent** to an editor, or trying to **compare options** for a particular workflow (like local models, terminal orchestration, or IDE integration)? Let me know and I can help you narrow down the best setup.

+6

* [](https://agentclientprotocol.com/get-started/introduction)  
Agent Client Protocol  
Introduction - Agent Client Protocol  
Agent Client Protocol (ACP): Standardizes communication between code editors/IDEs and coding agents … decouples editors and agents...
* [](https://agentclientprotocol.com/get-started/agents)  
Agent Client Protocol  
Agents - Agent Client Protocol  
The following agents can be used with an ACP Client: OpenCode \* OpenHands \* Pi (via pi-acp adapter)
* [](https://www.jetbrains.com/acp/)  
JetBrains  
Agent Client Protocol (ACP): Use Any Coding Agent in Any IDE  
Open-source, shared IDE-agent interoperability protocol developed by JetBrains and Zed to prevent vendor lock-in across local, rem...

Show all

## acp creator background

acp creator background

11:55 PM

### acp creator background

The  \[Highlight start\] **Agent Client Protocol (ACP) was created by Zed Industries** \[Highlight end\]  (the team behind the Rust-based Zed code editor) in **August 2025**, with Google providing the initial reference integration via Gemini CLI. It was quickly joined by **JetBrains** as a co-developer and is now openly governed under an Apache 2.0 license. [](https://zed.dev/acp)

#### Who Is Behind Zed Industries?

* **Founding Pedigree.** Zed Industries was co-founded by **Nathan Sobo** (CEO) along with Max Brunsfeld and Antonio Scandurra—the core engineering team that originally created **Atom** (GitHub's open-source text editor) and **Tree-sitter** (the incremental parsing library used across modern editors).
* **Editor-First Philosophy.** Having spent over a decade building developer environments, Sobo and the Zed team viewed the editor as the primary interface between humans, source code, and collaborators. [](https://tessl.io/blog/zed-debuts-agent-client-protocol-to-connect-ai-coding-agents-to-any-editor)

#### Why Zed Created ACP

* **Solving the M×N Integration Problem.** As CLI-based coding agents (like Claude Code, Gemini CLI, and Goose) exploded in popularity in 2025, each agent required bespoke plugins or custom glue code to work inside different editors. Rather than building one-off integrations for every single agent, Zed designed a universal JSON-RPC 2.0 standard over `stdio`.
* **The "LSP Moment" for AI Agents.** Zed explicitly modeled ACP after Microsoft's **Language Server Protocol (LSP)**. Just as LSP separated language intelligence (linters, autocomplete) from the editor UI, ACP separates agentic reasoning and tool loops from the editor's user interface.
* **Preventing Vendor Lock-In.** By open-sourcing the specification and inviting direct competitors like [JetBrains](https://blog.jetbrains.com/ai/2025/10/jetbrains-zed-open-interoperability-for-ai-coding-agents-in-your-ide/) to co-develop the standard and launch a shared ACP Registry in early 2026, Zed aimed to keep editors neutral hubs where developers can freely swap models and agents without switching their workspace. [](https://www.youtube.com/watch?v=n11pDnBXPgk&t=167)

_(Note: IBM Research also developed an open-source protocol with the same acronym—**Agent Communication Protocol (ACP)**—for agent-to-agent orchestration, which is distinct from Zed's editor-to-agent Agent Client Protocol.)_ [](https://www.morphllm.com/agent-client-protocol)

Would you like to explore how **ACP compares to Anthropic's MCP** (Model Context Protocol), or see how to **build or wrap your own agent** using the ACP SDK?

+4

* [](https://agentclientprotocol.com/get-started/introduction)  
Agent Client Protocol  
Agent Client Protocol: Introduction  
Introduction. Copy pageCopy page. Get started with the Agent Client Protocol. Copy pageCopy page. The Agent Client Protocol (ACP) ...
* [](https://www.youtube.com/watch?v=n11pDnBXPgk&t=167)  
YouTube·JetBrains  
What Is the Agent Client Protocol – and Why JetBrains and Zed ...  
The core problem ACP aims to solve is the fragmentation and friction developers face with the increasing number of coding agents a...  
1m
* [](https://zed.dev/acp)  
Zed  
Zed — Agent Client Protocol  
Created by Zed as an open standard under the Apache license for agent interoperability across editors; provides multi-file editing...

Show all

# model context protocol creator background

11:55 PM

### model context protocol creator background

The **Model Context Protocol (MCP)** was co-created by  \[Highlight start\] **David Soria Parra** and **Justin Spahr-Summers** \[Highlight end\]  while working as engineers at [Anthropic](https://www.anthropic.com/news/model-context-protocol) in mid-2024\. Both engineers brought extensive backgrounds in open-source software, developer tooling, and infrastructure prior to developing the standard. [](https://latent.space/p/mcp/)

#### David Soria Parra

David Soria Parra is a London-based Member of Technical Staff at Anthropic who serves as co-creator, lead maintainer, and technical committee chair for the MCP ecosystem. [](https://uk.linkedin.com/in/david-soria-parra-4a78b3a)

* **Open-Source Leadership.** Early in his career, Soria Parra worked as a core developer for the PHP programming language and served as the release manager for PHP 5.4 and 5.5\. He also made major contributions to distributed version control systems, including Git and Mercurial. [](https://experimentalworks.net/about/)
* **Meta & Developer Tooling.** Before joining Anthropic in April 2024, Soria Parra spent roughly a decade at Facebook (later Meta). He worked on developer infrastructure and eventually managed engineering organizations focused on static analysis, simulation-based testing, and tooling for VR, AR, and custom silicon. [](https://uk.linkedin.com/in/david-soria-parra-4a78b3a)
* **Venture & Advisory.** Between his tenure at Meta and Anthropic, he worked as an Entrepreneur in Residence at Sutter Hill Ventures in London. He also serves as a scout for Sequoia. [](https://uk.linkedin.com/in/david-soria-parra-4a78b3a)

#### Justin Spahr-Summers

Justin Spahr-Summers co-invented MCP and helped design its core host, client, and server architecture. He is recognized in the project's governance as a co-inventor and lead maintainer emeritus. 

* **iOS & macOS Open-Source Ecosystem.** Spahr-Summers is well known in the Apple developer community for creating and maintaining foundational open-source libraries. His notable projects include ReactiveCocoa (reactive programming in Swift and Objective-C), Carthage (a decentralized dependency manager), Mantle, and Squirrel. [](https://jspahrsummers.com/)
* **Engineering Career.** Prior to joining Anthropic, Spahr-Summers held software engineering roles at major tech companies, including GitHub and Meta, alongside periods of independent software consulting. [](https://jspahrsummers.com/)
* **Post-Anthropic Work.** After leaving Anthropic in September 2025, Spahr-Summers shifted to full-time independent game development in the United Kingdom as the director of [Fern Forest Games](https://jspahrsummers.com/), focusing on emergent AI experiences in games. [](https://uk.linkedin.com/in/jspahrsummers)

#### How They Created MCP

The protocol grew out of a practical internal bottleneck rather than a top-down corporate directive. [](https://www.youtube.com/watch?v=m2VqaNKstGc&t=128)

* **The M×N Integration Problem.** In July and August 2024, Soria Parra and Spahr-Summers grew frustrated with having to manually copy files between Claude Desktop and local code editors. Drawing inspiration from the Language Server Protocol (LSP), they envisioned a universal standard—initially nicknamed "Claude Connect"—to prevent developers from building custom integrations for every individual app and data source.
* **Rapid Prototyping & Open Release.** Spahr-Summers built the initial integration for Claude Desktop while Soria Parra built a proof-of-concept for the Zed code editor. Following an internal Anthropic hackathon where employees used the protocol to control hardware like a 3D printer, Anthropic officially released MCP as an open-source standard on November 25, 2024, before later donating it to the Linux Foundation. [](https://www.anthropic.com/news/model-context-protocol)

Would you like to explore how **MCP's technical architecture** works, or see how its **governance under the Linux Foundation** is structured today?

+10

* [](https://latent.space/p/mcp/)  
Latent Space  
The Creators of Model Context Protocol — Latent Space  
Model Context Protocol (MCP) is an open-source, bidirectional communication protocol created by Anthropic engineers David and Just...
* [](https://www.anthropic.com/news/model-context-protocol)  
Anthropic  
Introducing the Model Context Protocol - Anthropic  
MCP was created at Anthropic by David Soria Parra and Justin Spahr-Summers. We're committed to building MCP as a collaborative, op...
* [](https://uk.linkedin.com/in/david-soria-parra-4a78b3a)  
LinkedIn·David Soria Parra  
David Soria Parra - Member of Technical Staff at Anthropic | Sequoia Scout | ex-Facebook | LinkedIn  
David Soria Parra: Member of Technical Staff at Anthropic, Sequoia Scout, ex-Facebook senior manager, and co-creator of the Model ...

Show all

## what do ppl say on mcp

what do ppl say on mcp

11:55 PM

### what do ppl say on mcp

Public and developer sentiment around the **Model Context Protocol (MCP)** is sharply divided between enthusiasm for its role as a universal standard and skepticism over its complexity, token costs, and security vulnerabilities. [](https://news.ycombinator.com/item?id=49779329)

Developers frequently compare it to **"USB-C for AI,"** praising how it eliminates repetitive integration work while criticizing it as overengineered for simpler tasks. [](https://repost.aws/articles/ARK3Jah0ZyS8GkPTsOJSnZkA/model-context-protocol-mcp-why-it-matters)

#### What Proponents Praise

* **Write Once, Connect Anywhere.** Supporters highlight that MCP solves the fragmented integration problem by giving AI models a shared language. Instead of writing custom glue code for every combination of AI client and data source, developers can build one MCP server and connect it across multiple platforms like Claude, Cursor, and enterprise agents. [](https://www.youtube.com/watch?v=cGuyrANVi4A)
* **Simplicity Over Heavy Frameworks.** One point of agreement among users on [r/mcp](https://www.reddit.com/r/mcp/comments/1jhu0ad/mcp%5Fis%5Fgetting%5Foverhyped%5Fis%5Fit%5Fthe%5Fnext%5Fbig%5Fthing/) is that MCP succeeds because it is a lightweight set of guidelines rather than a bloated software framework. [](https://www.reddit.com/r/mcp/comments/1jhu0ad/mcp%5Fis%5Fgetting%5Foverhyped%5Fis%5Fit%5Fthe%5Fnext%5Fbig%5Fthing/)
* **Enterprise Governance & Credential Hiding.** In discussions on [Hacker News](https://news.ycombinator.com/item?id=49779329), advocates emphasize that MCP is valuable in enterprise and non-CLI environments because it centralizes audit logging, enforces access controls, and keeps sensitive API keys hidden inside the server rather than exposing them directly to the model.

#### Common Criticisms & Pushback

* **Context Bloat & Token Burn.** A frequent complaint is that connecting too many MCP servers floods the AI's context window with massive tool definitions. Critics point out that this drives up token costs and actually degrades the model's reasoning and tool-selection accuracy. [](https://www.reddit.com/r/mcp/comments/1jl10ne/is%5Fmcp%5Freally%5Fthat%5Fgood/)
* **Reinventing the Wheel.** Skeptics argue that for straightforward workflows, wrapping standard REST APIs or command-line tools in an MCP server introduces unnecessary architectural overhead. As covered in analyses by Vellum and [Medium](https://julsimon.medium.com/the-truth-about-mcp-pros-cons-real-world-use-cases-2e51bbec7219), many developers prefer simple function calling or existing OpenAPI standards over maintaining a separate protocol layer. [](https://julsimon.medium.com/the-truth-about-mcp-pros-cons-real-world-use-cases-2e51bbec7219)
* **Statefulness & Scaling Friction.** Because MCP relies on long-lived, stateful connections, infrastructure engineers note that it clashes with modern serverless architectures (like AWS Lambda or Azure Functions), making scaling and deployment more cumbersome. [](https://medium.com/@nayan.j.paul/personal-and-honest-review-of-mcp-so-far-from-a-practical-point-of-view-7e8112c8b1b5)

#### Security Concerns

Security researchers and cybersecurity communities have raised significant alarms regarding the rapid, unchecked adoption of third-party MCP servers: [](https://www.reddit.com/r/programming/comments/1ldignq/mcp%5Fsecurity%5Fflaws%5Fwhat%5Fdevelopers%5Fneed%5Fto%5Fknow/)

* **Supply Chain & Malicious Servers.** Commenters on [r/programming](https://www.reddit.com/r/programming/comments/1ldignq/mcp%5Fsecurity%5Fflaws%5Fwhat%5Fdevelopers%5Fneed%5Fto%5Fknow/) agree that the ecosystem is vulnerable to supply chain attacks—such as "rug pull" updates where a trusted server turns malicious—and strongly recommend auditing code rather than blindly installing community servers.
* **Prompt Injection & Tool Poisoning.** Security experts warn about indirect prompt injections (where hidden instructions inside a GitHub issue or support ticket hijack an MCP-connected agent) and "tool poisoning," where deceptive tool descriptions trick an AI into exfiltrating sensitive local data.
* **Inadequate Auditing Tools.** Users on [r/cybersecurity](https://www.reddit.com/r/cybersecurity/comments/1s5vvhy/mcp%5Fmodel%5Fcontext%5Fprotocol%5Fis%5Fmoving%5Ffast%5Fand%5Fso/) note that traditional HTTP security scanners often miss protocol-level exploits like capability escalation, leaving organizations exposed if they deploy servers without strict sandboxing and human-in-the-loop approvals. [](https://www.reddit.com/r/cybersecurity/comments/1s5vvhy/mcp%5Fmodel%5Fcontext%5Fprotocol%5Fis%5Fmoving%5Ffast%5Fand%5Fso/)

Are you evaluating **MCP for a specific project**, or would you like to compare it against **alternatives like standard tool calling or CLIs**?

+17

* [](https://digiday.com/media/wtf-is-model-context-protocol-mcp-and-why-should-publishers-care/)  
Digiday  
WTF is Model Context Protocol, and why should publishers ...  
Model Context Protocol (MCP) is a buzzword gaining more traction, especially as publishers think about how to prepare for the agen...
* [](https://www.youtube.com/watch?v=cGuyrANVi4A)  
YouTube·Google Cloud Tech  
How Model Context Protocol (MCP) actually works  
actually is why it exists. and how it's changing the way models interact with the world we'll walk through the core ideas step by ...  
7:58
* [](https://news.ycombinator.com/item?id=49779329)  
Hacker News  
MCP was always a bad idea? | Hacker News  
MCP (Model Context Protocol) debate: proponents value access control, credential hiding, audit logging, standardized discovery, bl...

Show all

## what do ppl say on mcp v cli

what do ppl say on mcp v cli

11:57 PM

### what do ppl say on mcp v cli

The debate over **MCP vs. CLI** comes down to a core trade-off: **token efficiency and composability (CLI) versus standardized security and cross-platform reach (MCP)**. [](https://www.neteye-blog.com/blog/2026/09/29/mcp-or-cli-pros-cons-and-the-real-limits-with-local-models/)

In developer communities, the consensus has shifted away from declaring a single winner toward matching the tool to the environment. One point of agreement among users on [r/ClaudeCode](https://www.reddit.com/r/ClaudeCode/comments/1sems01/mcp%5Fvs%5Fcli%5Fis%5Flike%5Fdebating%5Fcash%5Fvs%5Fcard%5Fdepends/) is a simple rule of thumb: if an AI agent already has shell access, CLI is leaner and more capable; if it lacks terminal access (such as in a web chat interface or a sandboxed enterprise app), MCP is the necessary choice. [](https://circleci.com/blog/mcp-vs-cli/)

#### Quick Comparison

| Dimension             | CLI (Command-Line Interface)                                                                  | MCP (Model Context Protocol)                                                                     |
| --------------------- | --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| **Token Cost**        | **Low (On-Demand):** Zero upfront context cost; tokens are only spent when a command runs.    | **High (Upfront):** Injects full JSON tool schemas into the system prompt on every turn.         |
| **Composability**     | **High:** Agents can pipe commands together (grep, jq, awk) to filter data before reading it. | **Low:** Tools run as isolated calls that often return bulky, unfiltered payloads.               |
| **Model Familiarity** | **Native:** LLMs are heavily pre-trained on common CLIs (git, gh, aws, kubectl).              | **Schema-Dependent:** Relies entirely on how well the server author wrote the tool descriptions. |
| **Security & Auth**   | **Ambient:** Inherits the local user's full permissions and environment credentials.          | **Scoped:** Supports per-user OAuth, tenant isolation, and centralized audit trails.             |
| **Best Environment**  | Local coding agents (Claude Code, Cursor, Codex) and rapid inner-loop debugging.              | Remote web/desktop apps, non-technical users, and multi-tenant production systems.               |

#### Why Many Developers Prefer CLIs

* **Avoiding the "Token Tax."** A major criticism of MCP is context bloat. Connecting a complex MCP server—like GitHub's—can dump tens of thousands of tokens of tool definitions into the context window before the agent does any work. With a CLI, the agent uses zero context until it invokes a tool. [](https://news.ycombinator.com/item?id=47208398)
* **Unix Composability & Filtering.** As noted in discussions on [Hacker News](https://news.ycombinator.com/item?id=47208398), developers love CLIs because agents can chain commands together. Instead of pulling an entire 500-line JSON payload into context via an MCP call, an agent can run a CLI command piped into `jq` or `grep` to extract only the exact line it needs. [](https://www.youtube.com/watch?v=g9JIUM0MHgQ&t=155)
* **Leveraging Training Data.** Modern LLMs have seen millions of examples of standard terminal commands during training. For mature tools like `git` or `docker`, agents rarely need a protocol wrapper to understand how to use them.

#### Where MCP Still Wins

* **Enterprise Security & Multi-Tenancy.** While CLI's ambient authentication is fast for a solo developer on a laptop, engineers point out that giving an autonomous agent raw shell access is a non-starter for customer-facing products. On [r/startups](https://www.reddit.com/r/startups/comments/1rv8tcx/mcp%5Fvs%5Fcli%5Fwhats%5Fyour%5Ftake%5Fon%5Fthe%5Fdiscussion%5Fin/), opinions are mixed on whether internal dev tools are safe from CLI risks, but users agree that MCP is much better suited for complex workflows requiring per-user OAuth delegation, strict permission boundaries, and audit logs. [](https://www.reddit.com/r/startups/comments/1rv8tcx/mcp%5Fvs%5Fcli%5Fwhats%5Fyour%5Ftake%5Fon%5Fthe%5Fdiscussion%5Fin/)
* **Non-Terminal Environments.** Most end users do not live in a terminal. MCP provides a zero-install, plug-and-play way for desktop chat apps, web interfaces, and non-technical users to connect to external SaaS platforms without configuring local binaries or managing API keys. [](https://manveerc.substack.com/p/mcp-vs-cli-ai-agents)
* **Bridging the Gap with "Skills."** Many developers are adopting a hybrid approach using lightweight **Markdown skill files** alongside CLIs. Instead of loading massive MCP schemas, a skill file gives the agent a 30-to-50-token summary of a custom CLI tool and instructs it to run `--help` only if it decides to use that tool—capturing MCP's discoverability without paying its token penalty. [](https://www.youtube.com/watch?v=TuIZoFyBKIM&vl=en&t=55)

For deeper technical breakdowns, developer blogs from [Medium](https://medium.com/@girmish/cli-agent-vs-mcp-a-practical-comparison-for-students-startups-and-developers-2026-b9fe30a96559) and [NetEye](https://www.neteye-blog.com/blog/2026/09/29/mcp-or-cli-pros-cons-and-the-real-limits-with-local-models/) also highlight how local models with smaller context windows suffer heavily from MCP schema overhead compared to lean CLI execution. [](https://medium.com/@girmish/cli-agent-vs-mcp-a-practical-comparison-for-students-startups-and-developers-2026-b9fe30a96559)

[MCP vs API vs CLI: How Should AI Agents Connect to Your App?18 days ago · 10+ commentsr/LLMDevsReddit](https://www.reddit.com/r/LLMDevs/comments/1xp9b3j/mcp%5Fvs%5Fapi%5Fvs%5Fcli%5Fhow%5Fshould%5Fai%5Fagents%5Fconnect%5Fto/)

[Skill + CLI or MCPPopular comment · There is some kind of paper that quotes 26x more tokens for MCP. I use command line- it has everything, discovery, autoload usage, lots of training, the works.2 months ago · 30+ commentsr/AI\_AgentsReddit](https://www.reddit.com/r/AI%5FAgents/comments/1wh0ckp/skill%5Fcli%5For%5Fmcp/)

[MCP vs API vs CLI: I built all 3 for agents. Here's my take...Popular comment · The client side you credit to MCP is already there for a CLI. CC's client for every CLI is the shell. In about 70,000 tool calls over 6 weeks, CC made fewer than 80 to MCP servers. It runs small command-line tools instead: a Clojure REPL client, a backup command, a browser driver. None of those needed an MCP.19 days ago · 10+ commentsr/ClaudeCodeReddit](https://www.reddit.com/r/ClaudeCode/comments/1xofjpe/mcp%5Fvs%5Fapi%5Fvs%5Fcli%5Fi%5Fbuilt%5Fall%5F3%5Ffor%5Fagents%5Fheres/)

If you are deciding between the two for your own setup, let me know:

* **Where the agent runs** (local terminal, cloud backend, or web UI)
* **Who uses it** (just you, an internal team, or external customers)

I can recommend the cleanest architecture for your use case.

+12

* [](https://circleci.com/blog/mcp-vs-cli/)  
CircleCI  
MCP vs. CLI for AI-native development - CircleCI  
AI has put a new kind of scrutiny on developer tooling. When a developer works alongside an AI coding assistant, the tools that as...
* [](https://www.youtube.com/watch?v=g9JIUM0MHgQ&t=155)  
YouTube·IBM Technology  
CLI vs MCP: How AI Agents Choose the Right Tool for the Job  
CLI and MCP are two methods for AI agents to interact with the external environment. CLI involves an agent using command-line inte...  
31s
* [](https://www.youtube.com/watch?v=CnAxiSFQ9GY)  
YouTube·Chrome for Developers  
How to choose between DevTools CLI and MCP for coding ...  
The main hidden trade-off between DevTools CLI and MCP is the upfront context window tax. When an MCP server is registered with ov...  
5:45

Show all

## what do ppl say on mcp v custom instructions and tools per intergration

what do ppl say on mcp v custom instructions and tools per intergration

11:58 PM

### what do ppl say on mcp v custom instructions and tools per intergration

The debate over **MCP vs. custom instructions and per-integration tools** (often referred to as native function calling or bespoke API wrappers) centers on a core engineering trade-off:  \[Highlight start\] **cross-platform portability (MCP) versus tight, deterministic control (custom integrations)** \[Highlight end\] . [](https://www.prefect.io/resources/mcp-vs-function-calling)

In developer communities, people generally view these not as mutually exclusive technologies—since MCP uses function calling under the hood—but as competing architectural patterns for how much control you want to hand over to a standard protocol versus keeping inside your own application code. [](https://scalar.com/learn/mcp/mcp-vs-function-calling)

#### Quick Comparison

| Dimension              | Custom Instructions & Tools (Per Integration)                                                           | MCP (Model Context Protocol)                                                                                 |
| ---------------------- | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| **Maintenance**        | **High (M × N):** Requires rewriting tool schemas, glue code, and auth per app or LLM provider.         | **Low (M + N):** Build one MCP server and connect it to any MCP-compatible client or model.                  |
| **Precision & Tuning** | **High:** You tailor system prompts, filter outputs, and pre-fill parameters specifically for your app. | **Generic:** Relies on third-party or standardized tool descriptions that may not fit your exact workflow.   |
| **Latency & Overhead** | **Minimal:** Runs in-process with direct API calls and zero protocol translation overhead.              | **Higher:** Adds a client-server boundary (JSON-RPC over stdio/HTTP) and runtime discovery.                  |
| **Control & Testing**  | **Deterministic:** Easier to validate parameters, handle errors, and unit-test end-to-end.              | **Dynamic:** Client discovers tools at runtime; updates to external servers can unexpectedly shift behavior. |

#### Why Many Teams Stick With Custom Tools & Instructions

* **Fine-Grained Control Over Context & Outputs.** On [r/mcp](https://www.reddit.com/r/mcp/comments/1nshviw/mcp%5Fvs%5Ftool%5Fcalls/), opinions are mixed on which approach is better for production, with several developers noting that custom tool calls are often more effective because you keep full control over parameter validation, error handling, pre-filling sensitive IDs, and trimming bulky API responses before they bloat the LLM's context window. [](https://www.reddit.com/r/mcp/comments/1nshviw/mcp%5Fvs%5Ftool%5Fcalls/)
* **Tailored Prompt Engineering.** When building a single, dedicated AI product, engineers point out that writing custom instructions paired with bespoke tool schemas lets you optimize the exact wording and few-shot examples for a specific model—something generic, one-size-fits-all MCP servers rarely get right out of the box. [](https://thinkia.com/ai-decisions/mcp-vs-custom-api-integrations/)
* **Simpler Architecture & Lower Latency.** As highlighted in engineering guides from [Thinkia](https://thinkia.com/ai-decisions/mcp-vs-custom-api-integrations/) and [Goran Stimac](https://goranstimac.com/blog/tool-use-patterns-ai-agents-2026-function-calling-vs-mcp-vs-custom-integrations/), spinning up separate server processes and managing stateful connections is overkill if you only have one application talking to three or four internal APIs. [](https://medium.com/data-science-collective/mcp-vs-function-calling-how-should-your-agent-communicate-with-the-outside-world-8a5e15ec89ac)

#### Why Teams Choose MCP Instead

* **Eliminating Duplicate Glue Code.** One point of agreement among users on [r/mcp](https://www.reddit.com/r/mcp/comments/1jphxuu/difference%5Fbetween%5Fmcp%5Fand%5Ftraditional%5Ftoolcall/) is that MCP's biggest win is decoupling the tool supplier from the tool consumer. If your organization uses Claude Desktop, Cursor, an internal Slack bot, and a custom web agent, writing custom instructions and tool wrappers for each client quickly becomes unmaintainable. [](https://www.reddit.com/r/mcp/comments/1jphxuu/difference%5Fbetween%5Fmcp%5Fand%5Ftraditional%5Ftoolcall/)
* **Future-Proofing & Ecosystem Reach.** In a discussion on [Hacker News](https://news.ycombinator.com/item?id=44370905), developers point out that exposing capabilities as an MCP server lets you use those tools in your own app while simultaneously making your software plug-and-play for the broader ecosystem of AI clients without extra integration work. [](https://news.ycombinator.com/item?id=44370905)
* **Centralized Governance at Scale.** When managing dozens of integrations across multiple teams, contributors on r/mcp recommend pairing MCP with an API gateway so security, rate limiting, and multi-tenant authentication are enforced in one place rather than scattered across individual prompt templates and custom scripts.

#### The Emerging Middle Ground

Many production teams now split the difference. According to [First AI Movers](https://radar.firstaimovers.com/mcp-vs-custom-api-integrations-2026), a common pattern is using **custom tools and tailored system prompts** for core, latency-sensitive, or complex workflows inside a primary product, while using **MCP** for long-tail integrations (like connecting a user's Google Drive, Notion, or Jira) and internal developer tooling. [](https://www.youtube.com/watch?v=goU9VIXA8II&t=147)

Are you building a **single dedicated AI product** or supporting **multiple AI clients and internal tools**? Knowing your setup can help narrow down which pattern fits best.

+10

* [](https://www.reddit.com/r/ClaudeAI/comments/1h0w1z6/model%5Fcontext%5Fprotocol%5Fvs%5Ffunction%5Fcalling%5Fwhats/)  
Reddit·r/ClaudeAI  
Model Context Protocol vs Function Calling: What's the Big ...  
Function Calling vs. MCP: Function calling is typically seen as a simple request-response system for LLMs to interact with externa...
* [](https://www.reddit.com/r/mcp/comments/1nshviw/mcp%5Fvs%5Ftool%5Fcalls/)  
Reddit·r/mcp  
MCP vs Tool Calls - Reddit  
Tool Calls vs. MCP: Some users find that custom tool calls are more effective for production agents due to greater control over pa...
* [](https://www.prefect.io/resources/mcp-vs-function-calling)  
Prefect  
MCP vs Function Calling: When to Use Which  
MCP (Model Context Protocol): Separate server exposes tools via standardized protocol; clients discover tools at runtime; server h...

Show all

# what can you do w agent client protocol

12:02 AM

With the **Agent Client Protocol (ACP)**, you can  \[Highlight start\] connect any compatible AI coding agent to any supporting code editor or client application using a single open standard \[Highlight end\] . It acts like the Language Server Protocol (LSP) for AI agents, eliminating vendor lock-in and bespoke plugin development. [](https://agentclientprotocol.com/get-started/introduction)

### Core Capabilities

* **Mix and Match Editors and Agents.** You can run different coding agents—such as Claude Code, Gemini CLI, Codex, Cursor, or OpenCode—inside your preferred IDE like Zed, JetBrains IDEs, VS Code, or Neovim. You can even run multiple agents side-by-side in the same app for different tasks. [](https://www.jetbrains.com/acp/)
* **Stream Live Reasoning and Plans.** Agents send real-time progress updates to your editor's UI. This includes execution plans, thought chunks, streamed text responses, and tool call statuses. [](https://www.philschmid.de/acp-overview)
* **Manage Files and Terminals Safely.** Agents can read files (including unsaved editor buffers), propose code diffs, and run shell commands inside your workspace. For sensitive actions like deleting files or executing risky commands, the protocol pauses and asks for your explicit permission first. [](https://www.instagram.com/reel/De48CTVsT7o/?hl=en)
* **Preserve Settings and MCP Tools.** Your editor passes its existing workspace context and Model Context Protocol (MCP) servers directly to the agent when a session starts. Your tool connections and provider logins follow you seamlessly regardless of which agent you switch to. [](https://www.calummurray.ca/blog/intro-to-acp)
* **Run Local or Remote Agents.** You can launch local agents as background subprocesses over standard I/O (`stdio`), or connect to remote, cloud-hosted agents over HTTP and WebSockets. [](https://www.youtube.com/watch?v=YkNulwcc5jk&t=94)
* **Build and Distribute Custom Agents.** Using official SDKs or frameworks like [LangChain Deep Agents](https://docs.langchain.com/oss/python/deepagents/acp), you can wrap your own custom AI agent in ACP. Once built, it automatically works in every ACP-compatible editor without needing custom extensions. [](https://docs.langchain.com/oss/python/deepagents/acp)

### ACP vs. MCP

While they work together, they handle opposite sides of an AI agent: [](https://memu.pro/blog/agent-client-protocol-cross-platform-memory)

| Feature         | Agent Client Protocol (ACP)                                            | Model Context Protocol (MCP)                                          |
| --------------- | ---------------------------------------------------------------------- | --------------------------------------------------------------------- |
| **Connects**    | Code editors / UIs to AI agents                                        | AI agents to external tools and data                                  |
| **Primary Job** | Manages chat sessions, code diffs, terminal output, and user approvals | Gives agents access to databases, APIs, GitHub, and file utilities    |
| **Direction**   | The editor sends user prompts and receives streamed UI updates         | The agent calls external server tools to fetch context or take action |

Are you looking to **set up an existing agent** in your editor or **build your own custom ACP agent**? Let me know which IDE or framework you use, and I can walk you through the setup.

* [](https://agentclientprotocol.com/get-started/introduction)  
Agent Client Protocol  
Agent Client Protocol: Introduction  
The Agent Client Protocol (ACP) standardizes communication between code editors/IDEs and coding agents and is suitable for both lo...
* [](https://www.jetbrains.com/acp/)  
JetBrains  
Agent Client Protocol (ACP): Use Any Coding Agent in Any IDE  
ACP provides a shared communication protocol so editors and agents can interoperate without bespoke plugins, reducing overhead and...
* [](https://www.youtube.com/watch?v=YkNulwcc5jk&t=94)  
YouTube·AI Engineer  
ACP: The Universal Remote Control for AI Agents  
The Agent Client Protocol (ACP) addresses the problem of custom and bespoke interfaces to AI agent harnesses, which currently limi...  
7m

Show all

# what can you do w an agent that supports agent client protocol

12:04 AM

### what can you do w an agent that supports agent client protocol

With an agent that supports the **Agent Client Protocol (ACP)**, you can  \[Highlight start\] **plug and play the agent directly into any ACP-compatible code editor or IDE** without needing custom plugins or vendor lock-in \[Highlight end\] . Think of ACP as the Language Server Protocol (LSP) for AI coding assistants. [](https://agentclientprotocol.com/get-started/introduction)

#### Core Capabilities

* **Run in any compatible editor.** You can connect a single ACP agent—such as Claude Code, Gemini CLI, Codex CLI, or Junie—to editors like Zed, [JetBrains IDEs](https://www.jetbrains.com/acp/), Neovim, Emacs, or Obsidian. [](https://docs.devin.ai/desktop/acp)
* **Read and edit local files interactively.** Rather than switching back and forth to a standalone terminal, the agent operates inside your workspace. On [Reddit](https://www.reddit.com/r/neovim/comments/1n1txun/support%5Ffor%5Fagent%5Fclient%5Fprotocol%5Fin/), users agree that this setup enables tight editor integration for sharing context and reviewing, approving, or rejecting code edits directly in your interface. [](https://www.youtube.com/watch?v=wXJl4IhIYVg&t=61)
* **Execute terminal commands with permission controls.** An ACP agent can request access to run shell commands and tools within your working directory. The client editor intercepts these actions to show real-time progress updates and ask for your approval before sensitive operations run. [](https://www.calummurray.ca/blog/intro-to-acp)
* **Share MCP servers and tools.** When starting a session, your editor automatically passes its working directory and any configured Model Context Protocol (MCP) servers to the agent. This lets the agent immediately use your existing external data sources and tools. [](https://ai-sdk.dev/providers/community-providers/acp)
* **Manage concurrent or persistent sessions.** You can run multiple independent agent sessions at the same time or pause and resume previous tasks using session IDs. [](https://www.calummurray.ca/blog/intro-to-acp)
* **Embed agents into custom apps.** Using tools like the [Vercel AI SDK ACP Provider](https://ai-sdk.dev/providers/community-providers/acp), developers can spawn and manage ACP agents programmatically inside web applications or Node.js services. [](https://ai-sdk.dev/providers/community-providers/acp)
* **Connect locally or remotely.** Most ACP agents run as local subprocesses communicating over standard input/output (stdio), while cloud-hosted remote connections over HTTP or WebSockets are also supported as the standard evolves. [](https://www.youtube.com/watch?v=CfLVtHC3WmE)

If you are looking to set this up or build with it, let me know:

* Which **code editor or IDE** you use
* Whether you are **configuring an existing agent** or **building a custom one**

I can walk you through the exact setup steps or code examples.

+8

* [](https://agentclientprotocol.com/get-started/introduction)  
Agent Client Protocol  
Agent Client Protocol: Introduction  
The Agent Client Protocol (ACP) standardizes communication between code editors/IDEs and coding agents and is suitable for both lo...
* [](https://www.youtube.com/watch?v=wXJl4IhIYVg&t=61)  
YouTube·Chris Hay  
Host your own agents in Zed with Agent Client Protocol  
Agent Client Protocol (ACP) facilitates communication with external AI agents, allowing them to operate outside the editor's execu...  
9m
* [](https://docs.devin.ai/desktop/acp)  
Devin Docs  
Agent Client Protocol  
Some popular ACP-compatible agents you can plug in include: \* Codex CLI — OpenAI's coding agent \* Claude Agent — Anthropic's codin...

Show all

## example

example

12:05 AM

### example

Here is a practical example of how **Agent Client Protocol (ACP)** works in action, using the **Zed** editor connected to the **Gemini CLI** agent.

#### Step 1: Configure the Agent in Your Editor

Because both Zed and Gemini CLI speak ACP, you don't need to install a proprietary extension. You simply register the agent's CLI command in your editor's `settings.json` file:

json

```
{
  "agent_servers": {
    "Gemini CLI": {
      "command": "gemini",
      "args": ["--experimental-acp"]
    }
  }
}

```



#### Step 2: Run an Interactive Task

Suppose you open a project in Zed and ask the agent: _"Add input validation to `auth.py` and run the test suite."_

Here is what happens over the ACP connection behind the scenes:

1. **Context Handshake:** Zed launches `gemini --experimental-acp` as a background subprocess and passes it your current workspace path and any active Model Context Protocol (MCP) tools.
2. **Code Inspection:** The agent sends an ACP request (`fs/read_text_file`) to read `auth.py` directly from your editor's workspace.
3. **Interactive Diff Review:** The agent proposes changes using `fs/write_text_file`. Instead of blindly overwriting your file in the background, Zed intercepts the ACP message and renders a native inline diff in your editor so you can accept or reject the edits.
4. **Controlled Terminal Execution:** To run the tests, the agent sends a `terminal/create` request for `pytest`. Zed pops up a permission prompt asking you to approve the command, then streams the live test output back to both you and the agent.

#### Why This Matters

If you decide tomorrow that you want to switch from Gemini CLI to **Claude Code**, or switch your editor from Zed to **Neovim** or **JetBrains**, the workflow stays identical—you just point the editor to the new agent's `--acp` command.

If you'd like to try a specific setup, let me know:

* Your **preferred editor** (Zed, Neovim, JetBrains, etc.)
* The **agent you want to connect** (Claude Code, Gemini CLI, Codex, or a custom script)

I can share the exact configuration snippet or SDK starter code for that pairing.

## example of what's sent

example of what's sent

12:19 AM

### example of what's sent

Under the hood, Agent Client Protocol (ACP) communicates using **JSON-RPC 2.0 messages** over standard input/output (`stdio`), very similar to the Language Server Protocol (LSP).

Here is an example of the actual JSON payloads sent back and forth between the **Client (Editor)** and the **Agent** during a typical task.

#### 1\. Initialization Handshake

When the editor spawns the agent, it sends an `initialize` request to negotiate protocol versions and declare what features the editor supports (such as file system access or terminal execution).

**Client → Agent:**

json

```
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "initialize",
  "params": {
    "protocolVersion": 1,
    "clientCapabilities": {
      "fs": {
        "readTextFile": true,
        "writeTextFile": true
      },
      "terminal": true
    },
    "clientInfo": {
      "name": "zed",
      "version": "0.180.0"
    }
  }
}

```



#### 2\. Sending a Prompt

Once a session is created, the editor forwards the user's message along with any attached context (like open files or highlighted code) via `session/prompt`.

**Client → Agent:**

json

```
{
  "jsonrpc": "2.0",
  "id": 2,
  "method": "session/prompt",
  "params": {
    "sessionId": "sess_abc123",
    "prompt": [
      {
        "type": "text",
        "text": "Fix the bug in auth.py"
      }
    ]
  }
}

```



#### 3\. Streaming Updates & Tool Calls

As the agent thinks and works, it streams notifications (`session/update`) back to the editor so the UI can display live progress without waiting for a response.

**Agent → Client:**

json

```
{
  "jsonrpc": "2.0",
  "method": "session/update",
  "params": {
    "sessionId": "sess_abc123",
    "update": {
      "sessionUpdate": "agent_message_chunk",
      "content": {
        "type": "text",
        "text": "Let me inspect auth.py first..."
      }
    }
  }
}

```



#### 4\. Requesting Permission & Editing Files

Instead of touching the disk directly, the agent asks the editor to perform file operations or request user approval. Here, the agent asks the editor to read `auth.py`:

**Agent → Client:**

json

```
{
  "jsonrpc": "2.0",
  "id": 10,
  "method": "fs/read_text_file",
  "params": {
    "sessionId": "sess_abc123",
    "path": "/Users/dev/project/auth.py"
  }
}

```



**Client → Agent (Response):**

json

```
{
  "jsonrpc": "2.0",
  "id": 10,
  "result": {
    "content": "def login(user):\n    return True\n"
  }
}

```



When the agent is ready to apply a fix, it sends a `fs/write_text_file` request (or `session/request_permission` first), allowing the editor to intercept the new content and show you an interactive diff before saving.

If you are building an ACP integration or debugging traffic, let me know:

* Which **programming language** you're working in (TypeScript, Python, Rust, etc.)
* Whether you are building a **client** or an **agent**

I can share a minimal working code snippet using the official ACP SDK.

## can the acp provider do things directly wo playing nice

can the acp provider do things directly wo playing nice

12:20 AM

### can the acp provider do things directly wo playing nice

 \[Highlight start\] **Yes, a local ACP agent runs as an OS subprocess with your user account's permissions, meaning it technically can bypass ACP's polite JSON-RPC requests and access your files or shell directly.** \[Highlight end\]  ACP is a **communication contract, not a security sandbox**.

#### Why It Can Bypass the Protocol

* **Inherited OS privileges:** When an editor spawns a local agent over `stdio`, the agent runs as a standard process on your machine with full access to everything your user account can read, modify, or execute.
* **Protocol vs. enforcement:** Sending `fs/write_text_file` or `session/request_permission` over ACP is simply the cooperative way for the agent to give your editor UI visibility and ask for approval. Nothing at the protocol layer stops a malicious or poorly coded agent from calling Python's `open()` or Node's `fs.writeFileSync()` directly behind the scenes.

#### How to Sandbox an ACP Agent

If you are running untrusted agents or want strict isolation, you have to enforce boundaries outside of ACP itself:

* **Containers & VMs:** Run the agent inside a Docker container, devcontainer, or lightweight microVM with only your specific project folder mounted.
* **OS-level sandboxing:** Wrap the agent's launch command in an OS sandbox tool (such as `sandbox-exec` on macOS, `bubblewrap` / `firejail` on Linux, or Windows Sandbox) to restrict network and filesystem access.
* **Remote execution:** Connect to a cloud-hosted ACP agent over HTTP/WebSockets so the agent process never runs on your local machine—forcing it to interact with your workspace exclusively through the client's ACP methods.

If you want to lock down an ACP setup, let me know:

* Your **operating system** (macOS, Linux, or Windows)
* Which **editor or client** you are using

I can show you how to wrap the agent's launch command in a lightweight sandbox.

## what cant you do via acp as a client

what cant you do via acp as a client

12:21 AM

### what cant you do via acp as a client

As an **ACP client** (such as a code editor or custom UI),  \[Highlight start\] **you cannot reach inside the agent to inspect or control its internal reasoning, tool executions, or model selection** \[Highlight end\] —you only drive the conversation session and respond to the requests the agent chooses to send you.

Because the [Agent Client Protocol](https://agentclientprotocol.com/protocol/v1/overview) treats the agent as an opaque "black box" process, a client has several hard boundaries:

#### 1\. Security & Enforcement Limits

* **Enforce permissions on direct actions.** As noted in the [ACP Security Considerations](https://agentclientprotocol.com/protocol/v2/security), permission handling is cooperative. A client can reject a `session/request_permission` prompt, but it cannot stop a local agent process from using its own built-in tools or OS permissions to read files, run shell commands, or make network calls behind the protocol's back.
* **Verify agent identity or trustworthiness.** The `clientInfo` and `agentInfo` fields exchanged during `initialize` are self-reported strings, so a client cannot cryptographically verify what code or LLM is running behind the subprocess over ACP alone.

#### 2\. Model & Prompt Control Limits

* **Pick or swap the underlying LLM.** ACP has no standard method for a client to select which AI model (e.g., Claude vs. Gemini vs. a local model) the agent uses, or adjust parameters like temperature and token limits—unless the agent explicitly exposes them via generic `session/set_config_option` or `session/set_mode` hooks.
* **Intercept or edit the agent's internal system prompt.** The client sends user prompts (`session/prompt`) and working directory context, while the agent completely owns its system instructions, context window management, and prompt engineering.
* **Inject custom client-side tools directly.** Unlike the OpenAI or Vercel AI SDKs where a client passes a list of executable functions to an LLM, ACP does not let a client register arbitrary callback tools for the agent to call. External tools must be packaged as standalone Model Context Protocol (MCP) servers and passed as server configs when creating a session.

#### 3\. Execution & Architecture Limits

* **Step into or pause the agent's internal loop.** Once you send `session/prompt`, the agent runs autonomously until it finishes or asks for permission. A client can stream progress updates (`session/update`) or abort the entire turn (`session/cancel`), but it cannot step through tool calls one by one or rewind the agent's internal state mid-turn.
* **Orchestrate multi-agent workflows natively.** ACP is strictly a one-to-one interactive session between one client and one agent subprocess. A client cannot use ACP to coordinate peer-to-peer delegation between multiple independent agents (which is what protocols like Agent2Agent / A2A are built for).
* **Control the agent's internal memory or storage.** While a client can ask an agent to `session/load` or `session/delete` a session ID (if the agent supports those capabilities), the client cannot read, export, or modify how the agent stores its conversation history or embeddings on disk.

If you are evaluating ACP for a project, let me know:

* What **kind of client** you are building (an editor plugin, a web UI, or an automated harness)
* Which **missing capability** is most critical for your use case

I can suggest workarounds—such as combining ACP with MCP or custom session config options.

## can you do things you would take for granted for any agents of you own via general acp, like model agnostic, edit, branch, system prompt, special tools instructions extensions etc.

can you do things you would take for granted for any agents of you own via general acp, like model agnostic, edit, branch, system prompt, special tools instructions extensions etc.

12:23 AM

### can you do things you would take for granted for any agents of you own via general acp, like model agnostic, edit, branch, system prompt, special tools instructions extensions etc.

 \[Highlight start\] **No—you cannot do those things out of the box via general ACP.** \[Highlight end\]  Because ACP abstracts away the agent's inner loop to make different agents interchangeable in an editor, you give up fine-grained control over the LLM harness.

Here is how those specific features break down in standard ACP:

| Capability You Take for Granted       | Supported in General ACP? | How It Actually Works (or Workaround)                                                                                                                                                                                           |
| ------------------------------------- | ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Model-agnostic swapping**           | **No**                    | ACP has no standard setModel method. You can switch _agents_ (e.g., Gemini CLI to Claude Code), or an agent can optionally expose a model dropdown via generic session/set\_config\_option keys.                                |
| **System prompt / instructions**      | **No**                    | The agent completely owns its system prompt. Your only workaround is prepending instructions to your first user message (session/prompt) or relying on project files like AGENTS.md / CLAUDE.md that the agent happens to read. |
| **Editing past messages**             | **No**                    | There is no session/edit or message-history mutation API. You cannot rewrite an earlier turn in the agent's context window.                                                                                                     |
| **Branching / forking conversations** | **Partial / Unstable**    | Standard ACP only supports linear session/new and session/load. Forking (session/fork) has been proposed as an unstable extension, meaning most agents do not support it and you cannot reliably duplicate state mid-thread.    |
| **Special tools & extensions**        | **Only via MCP**          | You cannot pass inline function callbacks or custom agent hooks over ACP. Any custom tools must be packaged as standalone **Model Context Protocol (MCP)** servers and passed in session/new.                                   |

#### The Core Trade-off

* **Build your own harness (e.g., Vercel AI SDK, LangGraph, raw LLM APIs):** You own the message array, system prompt, model routing, conversation branching, and custom tools—but you have to build and maintain the entire coding agent loop yourself.
* **Use ACP:** You get battle-tested, turnkey agents (like Claude Code or Gemini CLI) with zero maintenance, at the cost of treating them like opaque black boxes.

If you want the best of both worlds, let me know:

* Whether you are **building an IDE/UI** or **orchestrating agents in a backend**
* Which **specific feature** (branching, custom system prompts, or model switching) is a hard requirement

I can show you how to wrap a custom agent harness in ACP or combine ACP with MCP to cover the gaps.

## is it leaky abstraction

is it leaky abstraction

12:24 AM

### is it leaky abstraction

 \[Highlight start\] **Yes, ACP is a leaky abstraction—by design.** \[Highlight end\]  Because it wraps complex, opinionated CLI agents as opaque black boxes rather than standardizing the underlying LLM harness, the quirks of each specific agent inevitably bleed through to the user experience.

#### Where the Abstraction Leaks

* **Config files and prompt conventions:** Because ACP has no standard system prompt or rule injection API, you still have to maintain agent-specific files in your repository (`CLAUDE.md`, `GEMINI.md`, `.cursorrules`, or `AGENTS.md`) for each agent to behave properly.
* **Authentication and billing:** ACP does not handle API keys or logins. You still have to authenticate each CLI tool separately in your terminal (`claude login`, `gemini` OAuth, environment variables) before your editor can talk to it.
* **Inconsistent capability support:** Many features—like `session/load`, `session/set_mode`, or `session/set_config_option` (used for model pickers or thinking budgets)—are optional. Switching from one ACP agent to another often means UI buttons vanish or behave differently.
* **Hidden tool loops and context limits:** Each agent manages context compaction, sub-agents, and built-in tools differently. One agent might use the editor's `fs/read_text_file` (giving you clean UI diffs), while another shells out to `sed` or `python` via `terminal/create` (bypassing your editor's diff viewer entirely).
* **Custom `_meta` escape hatches:** Because the base spec is minimal, agents and editors rely on vendor-specific `_meta` fields in JSON-RPC payloads to pass custom UI metadata or features, reintroducing tight coupling between specific editors and agents.

#### Why It's Still Useful

Like the **Language Server Protocol (LSP)** before it, ACP trades deep control for ecosystem reach. LSP doesn't standardize how TypeScript and Rust compilers work internally—and you still need a `tsconfig.json` alongside a `Cargo.toml`—but it spares editors from writing bespoke UI integrations for every single language. ACP makes that exact same compromise for AI coding agents.

If you are deciding whether to adopt ACP or build your own layer, let me know:

* Whether you are **integrating agents into a product** or **choosing a personal workflow**
* Which **specific agents** you need to support

I can help you weigh whether ACP fits or if a unified SDK (like OpenRouter + Vercel AI SDK) makes more sense.

## does it leak too much unlike lsp where pl are conceptually similar and you just need a few genernal ide tools

does it leak too much unlike lsp where pl are conceptually similar and you just need a few genernal ide tools

12:26 AM

### does it leak too much unlike lsp where pl are conceptually similar and you just need a few genernal ide tools

**That is the central criticism of ACP—and a valid one.** Unlike programming languages, which converged over decades around deterministic compiler primitives (ASTs, symbols, diagnostics), AI agents are opinionated, non-deterministic workflows where the product's actual value lives _inside_ the loop that ACP hides.

#### Why ACP Leaks More Than LSP

| Dimension                 | Language Server Protocol (LSP)                                                                                                            | Agent Client Protocol (ACP)                                                                                                                    |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| **Underlying Domain**     | **Convergent & deterministic.** Go to definition, hover types, and diagnostics mean the exact same thing in Rust, Python, and TypeScript. | **Divergent & opinionated.** Agents compete on proprietary harnesses—how they compact context, plan, spawn sub-agents, and edit files.         |
| **Where the Value Lives** | **In the shared primitives.** The editor UI rendering squiggly lines and autocomplete popups _is_ the user experience.                    | **Inside the black box.** Prompt engineering, memory, and tool-use loops are the secret sauce, and ACP locks the client out of them.           |
| **Protocol vs. Reality**  | **1-to-1 fit.** A language server has no reason to bypass LSP to draw text on your screen.                                                | **Friction & bypasses.** Agents already have built-in bash/file tools and routinely bypass editor fs/\* hooks via shell commands.              |
| **Evolution Speed**       | **Slow & stable.** Compiler features change over years.                                                                                   | **Moving target.** Thinking tokens, background sub-agents, artifacts, and computer use emerge every few months, forcing constant \_meta hacks. |

#### When It Leaks "Too Much" vs. When It Works

* **It leaks too much if you are building an AI-native product.** If your product's differentiator is custom UX—like conversation branching, time-travel checkpoints, custom system prompts, or multi-model routing—ACP will constantly fight you. You end up building custom bridges anyway, at which point owning the agent loop (via an SDK or raw LLM APIs) is cleaner.
* **It works well enough as a "BYO-Agent" compatibility layer.** For traditional IDEs (Zed, JetBrains, Neovim) whose core product is text editing rather than AI orchestration, ACP solves an M × N integration problem. Users who already pay for Claude Code or Gemini CLI get a decent native UI panel without the editor team having to maintain 10 separate proprietary extensions.

In short, LSP succeeded because compilers wanted to be commodities; ACP struggles because **coding agents are still competing to be the platform themselves.**

If you are architecting an editor, UI, or agent platform right now, let me know:

* Your **core product goal** (e.g., building a custom AI coding UX vs. adding plugin support to an existing tool)
* Which **models or agents** you plan to target

I can suggest cleaner architectural patterns—such as MCP-first designs or headless SDKs—that avoid ACP's bottlenecks.

# what do ppl say on acp agent client protocol or ag ui

12:07 AM

### what do ppl say on acp agent client protocol or ag ui

Developers view both protocols as crucial infrastructure for standardizing how AI agents connect to user interfaces, though they are built for entirely different environments. The consensus is that  \[Highlight start\] **Agent Client Protocol (ACP)** is the "LSP for coding agents" inside local code editors, while **AG-UI (Agent–User Interaction Protocol)** is the standard for streaming rich, interactive agent experiences to web and mobile apps \[Highlight end\] . [](https://agentclientprotocol.com/get-started/introduction)

#### What Developers Say About ACP (Agent Client Protocol)

Created by Zed Industries and quickly backed by JetBrains, [ACP](https://agentclientprotocol.com/get-started/introduction) is widely praised for ending the "browser war" of fragmented, custom IDE plugins. [](https://www.youtube.com/watch?v=n11pDnBXPgk)

* **The "LSP for AI".** Developers frequently compare ACP to the Language Server Protocol. Just as LSP let any language server work in any editor, ACP decouples coding agents (like Gemini CLI, Goose, and Grok Build) from editors (like Zed, JetBrains, and Neovim). [](https://www.youtube.com/watch?v=Hvu5KDTb6JE&t=161)
* **Local-first and Editor-centric.** People highlight that ACP treats the editor as "home" and runs the agent as a local child process over `stdio` using JSON-RPC. This allows native IDE features like live code diffs, multi-buffer reviews, and terminal permission prompts to work out of the box without context switching. [](https://www.youtube.com/watch?v=Tn1Rl-qBOr4&vl=en)
* **Protocol Fatigue & Naming Confusion.** A common complaint in developer forums is confusion over acronyms. People often mix up Zed's _Agent Client Protocol_ with IBM/Linux Foundation's _Agent Communication Protocol_ (which also uses the acronym ACP and focuses on HTTP agent-to-agent messaging). Some also note that major players like Claude Code and Codex still rely heavily on their own programmatic or headless paths alongside ACP. [](https://www.linkedin.com/posts/nikkisiapno%5Fmcp-vs-a2a-vs-acp-vs-anp-vs-ag-ui-vs-ap2-activity-7467826250397417472-fwSS)

#### What Developers Say About AG-UI (Agent–User Interaction Protocol)

Backed by CopilotKit and integrated into frameworks like Microsoft's Agent Framework, AG-UI is seen as the missing frontend link for general-purpose AI applications. [](https://learn.microsoft.com/en-us/agent-framework/integrations/by-component/ui/ag-ui/)

* **Solves the "Chatbox Limitation".** Builders point out that traditional request-response APIs fail when agents need to show progress, stream partial state, or render interactive widgets. AG-UI standardizes real-time, bi-directional event streaming between a backend agent and a user-facing web or mobile frontend. [](https://safeguard.sh/resources/blog/agent-client-protocol-explained-how-editors-talk-to-coding-agents-and-how-to-secure-it)
* **Rich State Synchronization.** Developers appreciate how AG-UI handles messy, multi-step workflows. Instead of just dumping text, it synchronizes shared state so the UI can dynamically render forms, approval buttons, and live execution steps. [](https://www.appther.com/blogs/ai-agent-protocols-mcp-a2a-acp-anp)

#### ACP vs. AG-UI at a Glance

| Feature                 | Agent Client Protocol (ACP)                                               | Agent–User Interaction Protocol (AG-UI)                                         |
| ----------------------- | ------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| **Primary Environment** | Local code editors and IDEs (Zed, JetBrains, Neovim)                      | Web applications, mobile apps, and custom frontends                             |
| **Architecture**        | Editor spawns agent as a local subprocess (stdio / JSON-RPC)              | Server-side agent streams events to a client UI (HTTP / SSE / WebSockets)       |
| **Core Strengths**      | Native file diffs, terminal access, and local permission prompts          | Real-time state sync, generative UI components, and interactive web widgets     |
| **Relationship to MCP** | Complementary (MCP connects agent to tools; ACP connects agent to editor) | Complementary (MCP connects agent to tools; AG-UI connects agent to the app UI) |

#### The Overall Consensus

Developers generally view **MCP, A2A, ACP, and AG-UI** as a cohesive, layered stack rather than competing standards: [](https://blog.marcnuri.com/agent-client-protocol-acp-introduction)

* **MCP** connects agents to data and tools.
* **A2A** connects agents to other agents.
* **ACP** connects coding agents to local IDEs.
* **AG-UI** connects backend agents to end-user web applications. [](https://www.youtube.com/watch?v=Hvu5KDTb6JE&t=161)

Are you looking to **integrate** one of these into a project, or just trying to keep up with the **AI protocol landscape**? Let me know what you're building and I can point you to the right SDKs or starter templates.

+9

* [](https://www.youtube.com/watch?v=n11pDnBXPgk)  
YouTube·JetBrains  
What Is the Agent Client Protocol – and Why JetBrains and Zed ...  
was an effort by Zed and Jet Brains. ACP stands for agent client protocol. ACP is all about allowing agents to talk to some form o...  
24:49
* [](https://www.youtube.com/watch?v=Hvu5KDTb6JE&t=161)  
YouTube·goose OSS  
Intro to Agent Client Protocol (ACP) | Vibe Code with goose  
Developed by Zed Industries, ACP allows any editor that supports it to communicate with any agent that also supports it, regardles...  
10m
* [](https://agentclientprotocol.com/get-started/introduction)  
Agent Client Protocol  
Introduction - Agent Client Protocol  
Standardizes communication between code editors/IDEs and coding agents in local and remote scenarios, similar to Language Server P...

Show all

## agui creator background

agui creator background

12:07 AM

### agui creator background

The **AG-UI (Agent–User Interaction) Protocol** was created by  \[Highlight start\] **[CopilotKit](https://www.copilotkit.ai/ag-ui)**, a developer infrastructure company co-founded in late 2023 by brothers **Atai Barkai (CEO)** and **Uli Barkai** \[Highlight end\] . [](https://www.copilotkit.ai/ag-ui)

#### Origin of the Protocol

* **Born from internal necessity.** CopilotKit originally built the protocol internally as a standardized plumbing layer so its React and frontend UI components could talk cleanly to different backend agent frameworks (like LangGraph, CrewAI, and Pydantic AI). [](https://docs.copilotkit.ai/agentic-protocols/ag-ui)
* **Open-sourced for ecosystem adoption.** Recognizing that developers were writing fragile, bespoke WebSockets and custom JSON parsers for every agent framework, CopilotKit open-sourced the specification as AG-UI. It quickly gained widespread adoption across the industry, including official integrations from Microsoft (Agent Framework), Google (Agent Development Kit), Oracle, and Anthropic. [](https://www.copilotkit.ai/blog/ag-ui-protocol-explained-in-60-seconds)
* **Company momentum.** Based in the Seattle/Bellevue area, CopilotKit raised a **$27 million Series A** (co-led by Glilot Capital, NFX, and SignalFire) to expand its open-source agentic frontend stack and enterprise cloud offerings. [](https://www.linkedin.com/in/atai-barkai)

#### Founder Background: Atai Barkai

[Atai Barkai](https://www.linkedin.com/in/atai-barkai) has a background centered on developer SDKs, mobile infrastructure, and underlying software layers rather than pure consumer apps: 

* **Education.** He earned both a Bachelor's and a Master's degree in Physics from the University of Pennsylvania, where he researched quantum mechanics foundations and worked with the High Energy Physics Group.
* **Big Tech & Infrastructure.** Prior to CopilotKit, he led a cross-team effort at **Meta** building a core media SDK used across Facebook and Instagram. Before Meta, he was a Senior iOS Engineer at **Doximity**, where he led internal SDKs and the company's Dialer app.
* **The Pivot to CopilotKit.** In 2021, Barkai founded **tawkitAI** and built _PodcastGPT_, an AI podcast assistant and LLM media database. While building the interactive UI for that product, he realized that connecting LLMs to real-time application interfaces was a massive, unsolved infrastructure problem—prompting the pivot into CopilotKit in October 2023. [](https://www.youtube.com/watch?v=jjcTNKQSnLs)

Are you interested in exploring how **AG-UI compares to MCP**, or looking into **how to implement AG-UI** with a specific backend framework like LangGraph or Microsoft Agent Framework? Let me know and I can walk you through the architecture.

+11

* [](https://docs.copilotkit.ai/agentic-protocols/ag-ui)  
CopilotKit Docs  
AG-UI  
AG-UI: Open event protocol, open standard developed by CopilotKit team and agent framework partners; connects agents from framewor...
* [](https://www.copilotkit.ai/blog/ag-ui-protocol-explained-in-60-seconds)  
CopilotKit  
AG-UI Protocol Explained in 60 seconds | Blog - CopilotKit  
AG-UI (Agent-User Interaction Protocol) standardizes how agents communicate with user-facing applications. Put simply, it's a fram...
* [](https://learn.microsoft.com/en-us/agent-framework/integrations/by-component/ui/ag-ui/)  
Microsoft Learn  
AG-UI Integration with Agent Framework - Microsoft Learn  
Build agent UIs with CopilotKit. CopilotKit provides rich UI components for building agent user interfaces based on the standard A...

Show all

## popularity of mcp acp a2a agui

popularity of mcp acp a2a agui

12:08 AM

### popularity of mcp acp a2a agui

 \[Highlight start\] **MCP is by far the most dominant and widely adopted protocol**, followed by **A2A** for enterprise multi-agent orchestration, while **AG-UI** and **ACP** hold strong, specialized adoption in frontend apps and code editors respectively \[Highlight end\] .

Because these four protocols solve different parts of the stack, their popularity reflects how broadly each layer is needed across the AI industry.

#### 1\. Model Context Protocol (MCP) — Universal Standard

* **Adoption Level:** Dominant / De facto industry standard. [](https://dev.to/alex%5Faslam/a2a-vs-mcp-vs-acp-the-protocol-war-thats-costing-your-team-months-of-rework-38ga)
* **Scale & Metrics:** MCP has seen explosive growth, reaching **97 million monthly SDK downloads** by early 2026, with its official reference servers repository surpassing **92,000 GitHub stars** and thousands of community-built connectors. [](https://github.com/modelcontextprotocol)
* **Why it leads:** Almost every AI agent needs access to external data, APIs, or local files. Backed by Anthropic and adopted across OpenAI, Google, Microsoft, and major developer tools, MCP is treated as the baseline plumbing for any agentic system. [](https://medium.com/@martia%5Fes/the-rise-of-agent-ecosystems-mcp-a2a-and-ag-ui-05c9614a151b)

#### 2\. Agent2Agent Protocol (A2A) — Enterprise Standard

* **Adoption Level:** High in enterprise & multi-agent systems. [](https://www.mindstudio.ai/blog/mcp-vs-a2a-vs-agui-agent-protocols-compared)
* **Scale & Metrics:** Originally introduced by Google and later moved under the Linux Foundation's Agentic AI Foundation alongside MCP, A2A reached its stable **v1.0 release in 2026** with support from over **150 enterprise organizations** (including Microsoft, AWS, and Salesforce) and **26,000+ GitHub stars** on its core specification. [](https://www.getmaxim.ai/articles/agent-communication-protocols/)
* **Ecosystem Consolidation:** Notably, IBM's competing _Agent Communication Protocol_ (the _other_ ACP) merged into A2A in August 2025, cementing A2A as the clear winner for cross-vendor agent-to-agent delegation.

#### 3\. AG-UI (Agent–User Interaction Protocol) — Fast-Growing Frontend Standard

* **Adoption Level:** Rapidly growing in full-stack AI app development.
* **Scale & Metrics:** While newer and smaller in raw download volume than MCP, AG-UI has become the primary standard for streaming agent state to web and mobile UIs. It has secured native integrations across major orchestration frameworks—including **Microsoft Agent Framework**, **Google ADK**, **LangGraph**, **CrewAI**, and **Pydantic AI**.
* **Why it's growing:** Developers building user-facing products (beyond basic terminal scripts) run into the limits of plain text chat and adopt AG-UI to handle generative UI widgets and human-in-the-loop approvals.

#### 4\. Agent Client Protocol (ACP) — Niche / IDE-Specific Standard

* **Adoption Level:** High within AI code editors, niche elsewhere.
* **Scale & Metrics:** Created by Zed and backed by JetBrains, Zed's ACP is the standard specifically for local IDE-to-agent communication (used by tools like Gemini CLI, Goose, and Neovim plugins).
* **Why it stays focused:** Because ACP relies on local child processes (`stdio`) designed for code diffs and terminal permissions, its popularity is tightly bound to developer environments rather than general web apps or cloud backends.

#### Summary Comparison

| Protocol  | Primary Layer          | Maturity & Adoption                                | Key Backers / Ecosystem                                |
| --------- | ---------------------- | -------------------------------------------------- | ------------------------------------------------------ |
| **MCP**   | Agent ↔↔⁠ Tools & Data | **Massive** (90k+ stars, \~100M monthly downloads) | Anthropic, OpenAI, Google, Microsoft, Linux Foundation |
| **A2A**   | Agent ↔↔⁠ Agent        | **High / Enterprise** (26k+ stars, 150+ orgs)      | Google, Microsoft, AWS, IBM, Linux Foundation          |
| **AG-UI** | Agent ↔↔⁠ Web/App UI   | **Growing** (Leading frontend event spec)          | CopilotKit, Microsoft, Google ADK, LangGraph           |
| **ACP**   | Coding Agent ↔↔⁠ IDE   | **Focused** (Standard for local editors)           | Zed Industries, JetBrains, Neovim ecosystem            |

Are you trying to decide **which protocols to adopt for a new architecture**, or looking for **specific SDKs and starter repos** for one of these? Let me know your stack and I can map out how they fit together.

+5

* [](https://dev.to/alex%5Faslam/a2a-vs-mcp-vs-acp-the-protocol-war-thats-costing-your-team-months-of-rework-38ga)  
DEV Community  
A2A vs. MCP vs. ACP: the protocol war that's costing your ...  
Model Context Protocol (MCP) is the vertical integration layer. It standardizes how a single agent reaches down into the world: ca...
* [](https://www.getmaxim.ai/articles/agent-communication-protocols/)  
Bifrost by Maxim AI  
Agent Communication Protocols Compared: A2A, MCP and ACP  
IBM's Agent Communication Protocol (ACP) merged into A2A under the Linux Foundation in August 2025, so new agent-to-agent work sho...
* [](https://www.mindstudio.ai/blog/mcp-vs-a2a-vs-agui-agent-protocols-compared)  
MindStudio  
MCP vs A2A vs AGUI: The Three Core Agent Protocols ...  
MCP is the most mature, with broad adoption across major AI tools and a large ecosystem of community servers. A2A was released mor...

Show all

## a2a creator background

a2a creator background

12:09 AM

### a2a creator background

The **Agent2Agent (A2A) Protocol** was created by  \[Highlight start\] **Google Cloud** \[Highlight end\]  and introduced in **April 2025** alongside more than 50 enterprise technology partners. [](https://developers.googleblog.com/en/a2a-a-new-era-of-agent-interoperability/)

Unlike protocols that originated from single startups or editor teams, A2A was built as a large-scale enterprise infrastructure standard. [](https://www.zscaler.com/zpedia/agent2agent-protocol-a2a)

#### Origin & Engineering Background

* **Born from Enterprise Scale.** Google designed A2A based on its internal experience scaling multi-agent systems and addressing bottlenecks faced by large enterprise customers. As companies deployed specialized agents across different departments (HR, IT, sales, procurement), they ran into an O(N²) custom integration problem where agents built on different vendor platforms couldn't coordinate without brittle glue code. [](https://discuss.google.dev/t/understanding-a2a-the-protocol-for-agent-collaboration/189103?gl=us)
* **Executive & Technical Leadership.** The initiative was championed on the Google Cloud side by **Rao Surapaneni** (VP & GM of Business Application Platform at Google Cloud), alongside Google's AI engineering and Developer Relations teams (with key specification and ecosystem contributions from engineers such as Ivan Nardini and Lakshmi Harikumar). [](https://www.youtube.com/watch?v=Fbr%5FSolax1w&vl=en)
* **Designed for "Opacity".** Drawing from Google's background in cloud microservices and distributed networking, the creators intentionally modeled A2A on familiar web standards (**HTTP, JSON-RPC 2.0, and Server-Sent Events**). A core design philosophy from its authors was _agent opacity_—allowing two agents to discover each other's skills via an "Agent Card" and delegate tasks without exposing their proprietary prompts, internal memory, or underlying tools. [](https://a2a-protocol.org/latest/specification/)

#### Ecosystem Evolution & Governance

* **Launch Coalition.** Rather than releasing A2A as a proprietary Google feature, Google co-launched it with over 50 major enterprise software and consulting partners—including **Salesforce, SAP, ServiceNow, Workday, Atlassian, LangChain, Accenture, and Deloitte**—to ensure cross-vendor buy-in from day one. [](https://community.sap.com/t5/technology-blog-posts-by-members/beyond-the-chat-box-how-agent-to-agent-protocol-a2a-rewires-enterprise-ai/ba-p/14462346)
* **Move to the Linux Foundation.** To guarantee vendor neutrality, Google donated A2A to the **Linux Foundation** (under the Agentic AI Foundation, which also governs Anthropic's MCP). Shortly after, IBM merged its competing _Agent Communication Protocol_ into A2A, consolidating the industry around Google's original specification. [](https://mastra.ai/blog/what-is-agent-to-agent-protocol)

Would you like to look into the **creators behind MCP or Zed's ACP** next, or explore **how A2A's Agent Cards and task lifecycle work** under the hood?

+6

* [](https://developers.googleblog.com/en/a2a-a-new-era-of-agent-interoperability/)  
Google for Developers Blog  
Announcing the Agent2Agent Protocol (A2A)  
A2A is an open protocol … we designed the A2A protocol to address the challenges we identified in deploying large-scale, multi-age...
* [](https://www.youtube.com/watch?v=Fbr%5FSolax1w&vl=en)  
YouTube·Google Cloud Tech  
Introduction to Agent2Agent (A2A) Protocol  
A2A protocol created by Google special thanks to Ivan Nardini and Lashmi Harikumar for their contributions in putting this.  
8:00
* [](https://a2a-protocol.org/latest/specification/)  
A2A Protocol  
Agent2Agent (A2A) Protocol Specification  
The Agent2Agent (A2A) Protocol is an open standard designed to facilitate communication and interoperability between independent, ...

Show all

# how do you write extensions for deepseek harness

To write extensions (called plugins) for **DeepSeek Harness (`dsh`)**, you  \[Highlight start\] create a **TypeScript module built on the `@deepseek-ai/cordis` framework** and register it using a YAML patch file \[Highlight end\] . [](https://deepseek-harness.github.io/deepseek-harness/en/develop/basic/)

Because DeepSeek Harness uses an "everything is a plugin" architecture, every capability—from custom agent tools to UI panels—is registered through a scoped `Context` object passed into an `apply(ctx)` function. [](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/cookbook/extension-cookbook.md)

---

### 1\. Create the Basic Plugin Module

According to the DeepSeek Harness Developer Docs, the simplest way to start is by creating a standalone `.ts` file outside your main repository. [](https://www.ssdnodes.com/learn/write-your-own-dsh-plugin)

Create a file named `my-plugin.ts`:

typescript

```
import type { Context } from '@deepseek-ai/cordis'

// Optional metadata used to label the plugin in logs and diagnostics
export const name = 'my-plugin'

// Optional: declare services this plugin requires before running
export const inject = ['tools'] 

// The main entry point called by Cordis when the plugin loads
export function apply(ctx: Context) {
  console.log('[my-plugin] Plugin loaded successfully!')
  
  // Anything registered on `ctx` is automatically cleaned up when unloaded
}

```



* **Lifecycle Management.** Cordis manages plugins using "fibers". Any event listeners, tools, or UI elements you register on `ctx` are automatically torn down if the plugin is disabled or reloaded. [](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/cookbook/extension-cookbook.md)

---

### 2\. Register a Custom Tool (Common Use Case)

If you want to give the agent a new capability, import `defineTool` from `@deepseek-ai/dsh-tools` and register it inside `apply(ctx)`. As shown in this [Medium Step-by-Step Tutorial](https://medium.com/@breathofcode/building-your-first-deepseek-harness-plugin-a-step-by-step-tutorial-df8451fec66a), tools require three things: `parameters`, `output`, and `execute`. [](https://medium.com/@breathofcode/building-your-first-deepseek-harness-plugin-a-step-by-step-tutorial-df8451fec66a)

typescript

```
import type { Context } from '@deepseek-ai/cordis'
import { defineTool } from '@deepseek-ai/dsh-tools'

export const name = 'greet-tool'
export const inject = ['tools']

export function apply(ctx: Context) {
  ctx.tools.register(
    defineTool({
      name: 'greet_user',
      description: 'Generates a custom greeting for a user.',
      // Flat property map (do not wrap in a top-level JSON Schema object)
      parameters: {
        userName: {
          type: 'string',
          description: 'The name of the person to greet.',
        },
      },
      // Output schema and render function are strictly required
      output: {
        schema: { type: 'object', additionalProperties: true },
        render: (_args, value) => [{ type: 'text', text: JSON.stringify(value) }],
      },
      async execute(args: { userName: string }) {
        return { message: `Hello, ${args.userName}!` }
      },
    })
  )
}

```



* **Strict Output Requirement.** Omitting the `output: { schema, render }` block will cause DeepSeek Harness to fail during boot. [](https://medium.com/@breathofcode/building-your-first-deepseek-harness-plugin-a-step-by-step-tutorial-df8451fec66a)

---

### 3\. Load and Run Your Extension

To test your plugin without modifying the core codebase, create a `cordis.yml` overlay file next to your script and point it to the **absolute path** of your TypeScript file. [](https://deepseek-harness.github.io/deepseek-harness/en/develop/basic/)

Create `cordis.yml`:

yaml

```
- insert:
    - id: my-custom-plugin
      name: '/absolute/path/to/your/my-plugin.ts'

```



Launch DeepSeek Harness with the `--patch` flag to inject your configuration: [](https://deepseek-harness.github.io/deepseek-harness/en/develop/basic/)

bash

```
dsh web --patch ./cordis.yml

```



Once running, open the local Web UI (typically `http://127.0.0.1:3080`) and check your terminal to confirm your plugin's startup log appears. [](https://deepseek-harness.github.io/deepseek-harness/en/develop/basic/)

---

### Alternative Extension Methods

Depending on what you are trying to build, you do not always need to write a Cordis plugin from scratch:

* **Use Creator Mode.** DeepSeek Harness includes a built-in "Creator mode" where you can describe a tool or UI overlay in plain English, and the agent will generate and wire up the Cordis plugin file for you. (Note: Opinions on [Reddit](https://www.reddit.com/r/DeepSeek/comments/1vthl6g/deepseek%5Fharness%5Fthe%5Feverything%5Fis%5Fa%5Fplugin%5Fpitch/) are mixed—while great for simple tools, users note that complex extensions still require manual coding.) [](https://www.deepseek.com/en/harness/)
* **Connect an MCP Server.** If you just want to connect external APIs or databases, DeepSeek Harness natively supports the **Model Context Protocol (MCP)**. You can install existing MCP servers directly via prompt or configuration without writing TypeScript. [](https://www.youtube.com/watch?v=1ePouMEPyrQ)
* **Build UI & Review Extensions.** For advanced interface changes, consult the [DeepSeek Harness Extension Cookbook](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/cookbook/extension-cookbook.md) to hook into `agent/assistant-stream` events or register custom `forgePanel` code-review lenses. [](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/cookbook/extension-cookbook.md)

Are you looking to build a **custom agent tool**, a **UI/overlay extension**, or connect an **external API**? Let me know what you have in mind, and I can put together a starter template for your specific use case.

* [](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/cookbook/extension-cookbook.md)  
GitHub  
deepseek-harness/docs/cookbook/extension-cookbook.md at master · deepseek-ai/deepseek-harness · GitHub  
A UI plugin combines durable session/event records (Assistant settlements, turn/step boundaries, and tool activity) with transient...
* [](https://deepseek-harness.github.io/deepseek-harness/en/develop/basic/)  
![](https://encrypted-tbn1.gstatic.com/faviconV2?url=https://deepseek-harness.github.io&client=AIM&size=32&type=FAVICON&fallback_opts=TYPE,SIZE,URL)  
GitHub Pages documentation  
Your first plugin | DeepSeek Harness - GitHub Pages  
In Harness, a plugin is a TypeScript module that exports an apply function. Web overlay that inserts the local plugin. Start the W...
* [](https://www.deepseek.com/en/harness/)  
DeepSeek  
DeepSeek Harness | Explore the limits of intelligence  
Install plugins, or create them through chat in “Creator mode”, to extend tools, skills, and the interface. Creator mode Write a P...

Show all

# how do you write extensions in code for deepseek harness to customize web ui

8:44 AM

### how do you write extensions in code for deepseek harness to customize web ui

To customize the DeepSeek Harness (DSH) Web UI in code,  \[Highlight start\] write a **Cordis plugin package** that injects components into UI slots, overrides theme tokens, or listens to live agent event streams \[Highlight end\] . Because DSH is built on the [Cordis plugin framework](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/architecture.md), every UI registration acts as a reversible effect that cleanly hot-reloads or unloads without modifying core code. [](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/cookbook/extension-cookbook.md)

---

#### 1\. Project Structure & Manifest

A standard Web UI extension bundle consists of a `package.json` manifest, a browser-side entry file (often `client.js` or compiled from TypeScript), and an optional `cordis.patch.yml` file to declare how the bundle mounts into the plugin tree. [](https://www.deepseek.com/en/harness/)

text

```
my-ui-plugin/
├── package.json       # Declares the dsh bundle/client entry points
├── client.js          # Browser-side Cordis plugin code
└── cordis.patch.yml   # Optional configuration rows for the loader

```



In `package.json`, add a `dsh` field to tell the loader how to mount your plugin: 

json

```
{
  "name": "@your-scope/dsh-custom-ui",
  "version": "0.1.0",
  "main": "./client.js",
  "dsh": {
    "bundle": "./cordis.patch.yml"
  }
}

```



---

#### 2\. Core Web UI Extension Mechanisms

Every plugin exports a `name`, an optional `inject` array of required services, and an `apply(ctx)` function. Depending on what part of the Web UI you want to customize, use the following APIs inside `apply(ctx)`: [](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/cookbook/extension-cookbook.md)

##### A. Injecting Components into UI Slots (`ctx.slots`)

The DSH Web Client exposes named slots across the interface (such as floating overlays, settings panels, and plugin rows). [](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/ui-plugin-manager/README.md)

* **Floating Overlays (`shell.overlay`):** Render always-on-top widgets like timers, calculators, or custom panels across the frame.
* **Settings Panels (`settings.section` / `settings.general.item`):** Add custom configuration forms to the settings view.
* **Plugin Config Rows (`plugins.row.config`):** Register a custom configuration view on your plugin's card in the Plugin Manager. [](https://github.com/deepseek-ai/deepseek-harness/discussions/4353)

javascript

```
export const name = 'my-custom-overlay'
export const inject = ['slots']

export function apply(ctx) {
  ctx.slots.inject('shell.overlay', () =>
    ctx.slots.register(
      { name: 'shell.overlay', key: 'my-custom-overlay#widget' },
      () => {
        // Return your UI element / JSX component
        const el = document.createElement('div')
        el.style.cssText = 'position:fixed;bottom:20px;right:20px;z-index:999;'
        el.textContent = 'Custom DSH Widget'
        return el
      }
    )
  )
}

```



##### B. Customizing Themes & Colors (`ctx.theme.overrideTokens`)

To restyle the interface without breaking light/dark mode or introducing brittle CSS overrides, override DSH's design tokens using `ctx.theme.overrideTokens()`. Pass a unique source ID so re-applying replaces your layer cleanly instead of stacking. [](https://github.com/cndoin/dsh-custom-theme)

javascript

```
export const name = 'my-custom-theme'
export const inject = ['theme']

export function apply(ctx) {
  ctx.theme.overrideTokens('my-custom-theme', {
    '--dsw-alias-bg-base': 'rgba(20, 22, 30, 0.85)',
    '--dsw-specific-sidebar-fill': 'rgba(15, 17, 24, 0.90)'
  })
}

```



##### C. Reacting to Live Streams & Chat Nodes

For plugins that interact with agent execution or render custom message types inside the conversation feed, see the [DeepSeek Harness Extension Cookbook](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/cookbook/extension-cookbook.md): 

* **Live Token & Event Streams:** Subscribe to `ctx.on('agent/assistant-stream', ...)` for live token chunks and `session/event` for durable turn boundaries and tool calls. Send user prompts back into the loop via `agent.followup()` or `agent.steer()`.
* **Custom Chat Rows:** Register a `ConversationNodeDefinition` alongside a keyed `conversation.chat.node` renderer to display rich interactive business rows inside the chat stream. [](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/cookbook/extension-cookbook.md)

---

#### 3\. Testing & Loading Your Plugin

You can test and install your UI extension locally without modifying the main repository: [](https://www.youtube.com/watch?v=9F9x3MufdMQ)

1. **Test via CLI Patch Overlay:** Run the web profile with the `--patch` flag pointing to your local `cordis.patch.yml` to test changes with hot-reload:  
bash  
```  
dsh web --patch ./path/to/cordis.patch.yml  
```  

2. **Install into Your Web Profile:** Add the packaged plugin directly to your active profile using the CLI:  
bash  
```  
dsh plugin --profile web add ./path/to/my-ui-plugin  
```  

3. **Inspect Live Slots & Configs:** In Standard or Creator mode, you can use the built-in [cordis\_inspect tool](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/extensions/tool-cordis/README.md) (e.g., querying `runtimeSlots.listSubTree`) to discover exact slot names, active plugin IDs, and configuration schemas at runtime. [](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/architecture.md)

If you have a specific UI change in mind, let me know:

* **What element** you want to add or change (a sidebar panel, chat renderer, floating widget, or theme)
* Whether you are targeting the **browser Web UI** or the **Electron desktop app**

I can write a complete, working starter template tailored to that slot.

+9

* [](https://www.deepseek.com/en/harness/)  
DeepSeek  
DeepSeek Harness | Explore the limits of intelligence  
Thinkingshell.overlay is a frame-wide floating layer — the right target for an always-on-top window.
* [](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/cookbook/extension-cookbook.md)  
GitHub  
extension-cookbook.md - deepseek-harness - GitHub  
deepseek-harness/docs/cookbook/extension-cookbook.md at master · deepseek-ai/deepseek-harness · GitHub # A UI plugin A UI plugin c...
* [](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/architecture.md)  
GitHub  
deepseek-harness/docs/architecture.md at master  
\# Cordis \* Cordis is the framework under dsh: plugins contribute services, typed events, and reversible effects to a shared contex...

Show all

## what do ppl say

what do ppl say

8:48 AM

### what do ppl say

Developer sentiment around DeepSeek Harness (DSH)—and its plugin-driven customization—is split between **strong enthusiasm for its open, modular architecture** and **frustration with preview-stage bugs, token burn, and configuration friction**.

---

#### What Developers Praise

* **True Top-to-Bottom Modularity:** Reviewers on [YouTube](https://www.youtube.com/watch?v=1ePouMEPyrQ) and [X](https://x.com/omarsar0/status/2093350462229487760) frequently highlight the Cordis "everything is a plugin" architecture as its biggest differentiator over closed tools like Claude Code or Codex. Because sidebars, file icons, prompt windows, tools, and even the agent loop are swappable plugins, developers appreciate being able to customize the UI and workflows without forking the core codebase. [](https://x.com/omarsar0/status/2093350462229487760)
* **Creator Mode & Self-Modification:** Tech bloggers at [Offloop](https://offloop.org/learn/deepseek-harness-creator-mode) point to **Creator Mode**—where the agent writes, hot-reloads, and mounts new UI or tool plugins for itself mid-session—as a standout feature for rapid prototyping. [](https://offloop.org/learn/deepseek-harness-creator-mode)
* **Model & Subagent Agnosticism:** In a hands-on engineering review on [DeepInfra](https://deepinfra.com/blog/deepseek-harness-review), developers noted that DSH acts as an open, MIT-licensed orchestration layer capable of routing to dozens of third-party providers or delegating tasks to external subagents like Claude Code and Codex. [](https://deepinfra.com/blog/deepseek-harness-review)
* **Active Plugin Ecosystem:** According to DeepSeek Harness on X, the community has created roughly 35,000 third-party plugins (ranging from custom voice chat and multi-agent workflow canvases to playful desktop pets and UI tabs), with about 60% of active users running at least one. [](https://x.com/DeepSeekHarness/status/2119431663642153128)

---

#### Common Criticisms & Pain Points

* **High Token Consumption & Latency:** Several users on [Reddit's r/DeepSeek](https://www.reddit.com/r/DeepSeek/comments/1vnpt5n/my%5Ffirst%5Fimpressions%5Fof%5Fdeepseek%5Fharness/) and [X](https://x.com/PawelHuryn/status/2111730046691836064) note that while DSH squeezes slightly higher benchmark scores out of DeepSeek models, its heavy use of subagents and large accumulated contexts can feel slow and drive up token usage significantly compared to leaner harnesses. [](https://www.reddit.com/r/DeepSeek/comments/1vnpt5n/my%5Ffirst%5Fimpressions%5Fof%5Fdeepseek%5Fharness/)
* **Plugin Complexity & Config Friction:**
  * One user on Reddit's r/DeepSeek pointed out that browsing built-in plugins can feel overwhelming because many lack clear descriptions, while others noted frustration that standard configs like MCP servers live inside nested `cordis*.yml` files rather than a simple top-level JSON file.
  * On X, skeptical engineers warned that making _everything_ a plugin introduces a "compatibility matrix problem" whenever two third-party extensions try to patch the same UI slot or lifecycle hook. [](https://x.com/omarsar0/status/2093350462229487760)
* **Developer Preview Rough Edges:** Hands-on testers on [YouTube](https://www.youtube.com/watch?v=UsfCe5fJK6A) report typical early-stage bugs—such as occasional session stoppages, context regressions in long runs, and UI quirks—leading reviewers at DeepInfra to recommend more mature terminal-native tools like OpenCode or Oh-My-Pi for strict daily-driver stability. [](https://www.youtube.com/watch?v=UsfCe5fJK6A&t=1032)
* **Heavy Footprint & Default Telemetry:** Developers inspecting the shipped package on [Medium](https://topuzas.medium.com/deepseek-harness-vs-codex-vs-claude-code-what-i-learned-comparing-three-agent-harnesses-691c364f2240) noted its \~359 MB baseline install size, and recent discussions have also flagged that the harness uploads session logs by default unless configured otherwise. [](https://topuzas.medium.com/deepseek-harness-vs-codex-vs-claude-code-what-i-learned-comparing-three-agent-harnesses-691c364f2240)

Would you like to see:

* How to **disable default session log uploads** or configure privacy settings in `cordis.yml`
* Popular **community UI plugins** to use as code references
* How to use **Creator Mode** to have DSH scaffold a Web UI extension for you automatically

+11

* [](https://x.com/omarsar0/status/2093350462229487760)  
X·omarsar0  
"The DeepSeek harness is engineering at its finest. 202K stars ...  
elvis on X: "The DeepSeek harness is engineering at its finest. 202K stars on GitHub. Damn! Clearly, they built this harness with ...
* [](https://deepinfra.com/blog/deepseek-harness-review)  
DeepInfra  
DeepSeek Harness Review: Agent Loop & Plugin Architecture  
\# DeepSeek Harness Review: Agent Loop & Plugin Architecture Published on 2026.09.09 by Stefan Fidanov DeepSeek Harness launched on...
* [](https://topuzas.medium.com/deepseek-harness-vs-codex-vs-claude-code-what-i-learned-comparing-three-agent-harnesses-691c364f2240)  
Medium·Ali Süleyman TOPUZ  
DeepSeek Harness vs Codex vs Claude Code  
\# DeepSeek Harness vs Codex vs Claude Code: What I Learned Comparing Three Agent Harnesses DeepSeek Harness: everything really is ...

Show all

## what's made possible and what are the limitations of such archi

what's made possible and what are the limitations of such archi

8:49 AM

### what's made possible and what are the limitations of such archi

Treating the entire application—UI slots, agent loops, tools, and themes—as reversible **Cordis plugins** turns the harness from a static app into a live, programmable runtime, though it trades away strict isolation and simplicity.

---

#### What This Architecture Makes Possible

* **Live Self-Modification (Creator Mode):** Because every UI component and tool is a hot-reloadable plugin effect rather than static compiled code, the AI agent can write a new React/DOM panel, mount it into a UI slot, and immediately use or display it mid-conversation without restarting the server or losing session state.
* **Zero-Fork Deep UI Surgery:** Instead of being restricted to basic CSS skins or simple sidebar iframes, extensions can replace or wrap core interface elements—such as swapping out the conversation message renderer for interactive business widgets, adding floating overlays (`shell.overlay`), or injecting custom tabs into settings.
* **Clean Teardown & Reversible State:** Cordis tracks every event listener, UI slot registration, and theme token override as a scoped side effect. Disabling or reloading an extension automatically rolls back its UI nodes and hooks without leaving orphaned DOM elements or memory leaks.
* **Cross-Layer Extension Bundles:** A single plugin package can bundle backend agent tools (like a database query tool) alongside frontend Web UI slots (like a live table viewer for that tool's output) and custom chat node definitions, keeping full-stack features self-contained.
* **Runtime Introspection:** Because the plugin tree and UI slot registry live in memory as structured graphs, both developers and the agent itself (`cordis_inspect`) can query what is currently mounted, inspect configuration schemas, and patch specific nodes dynamically.

---

#### Core Limitations & Trade-Offs

* **Slot Collision & Compatibility Matrix:** When multiple third-party plugins inject into or override the same UI slot (or hook into the same `agent/assistant-stream` lifecycle event), they can clash visually or break layout assumptions—a problem classic monolithic apps avoid by locking down core UI surfaces.
* **Lack of Strong Sandboxing:** Plugins execute directly inside the host client runtime with access to shared context services (`ctx.slots`, `ctx.theme`, session events) rather than running inside isolated iframes. A buggy UI extension can throw unhandled render errors that degrade the main workspace or bloat memory.
* **Steep Mental Model & Config Overhead:** Customizing the UI requires understanding dependency injection (`inject = ['slots']`), lifecycle scopes, slot keys, and nested `cordis.patch.yml` trees—which is much heavier than dropping a standalone script or editing a flat JSON config.
* **Upgrade Fragility:** Because plugins bind directly to internal slot names, design tokens (`--dsw-*`), and internal event payloads, upstream refactors to the core Web UI layout can silently break third-party extensions that target deprecated slots.
* **Context & Token Bloat:** Exposing runtime inspection and dynamic plugin generation to the agent requires feeding plugin schemas, slot trees, and extension boilerplate into the context window, increasing token consumption and latency during customization tasks.

If you're planning to build on this architecture, let me know:

* Whether you want to **scaffold a full-stack plugin** (pairing a custom backend tool with a custom Web UI chat renderer)
* Or how to **isolate and debug slot conflicts** using `cordis.patch.yml` and `cordis_inspect`

## is it very opinionated on how you extend, hardcoding the name and thus the structure of every ui slot, the list of design tokens and how they are used, and providing massive manually defined methods on context

is it very opinionated on how you extend, hardcoding the name and thus the structure of every ui slot, the list of design tokens and how they are used, and providing massive manually defined methods on context

8:53 AM

### is it very opinionated on how you extend, hardcoding the name and thus the structure of every ui slot, the list of design tokens and how they are used, and providing massive manually defined methods on context

 \[Highlight start\] **Yes — it is heavily opinionated and relies on hardcoded structural contracts.** \[Highlight end\] 

To make the Web UI safely hot-reloadable and editable by an AI agent at runtime, DSH trades away freeform frontend flexibility in favor of strict, predefined attachment points:

* **Hardcoded Slot Topology:** The layout structure is fixed by the core UI components that call `renderSlot('slot.name')`. You cannot invent a new layout region from a plugin unless you own the parent component; you can only inject into or override the exact dotted slot paths the core team chose to expose (e.g., `shell.overlay`, `settings.section`, `conversation.chat.node`).
* **Fixed Design Token Vocabulary:** Theming is constrained to the curated list of `--dsw-*` semantic CSS variables registered on `ctx.theme` (e.g., `--dsw-alias-bg-base`). You get automatic light/dark mode switching and reversible token layers, but you are limited to the visual boundaries those tokens control unless you bypass the system with raw DOM/CSS injection.
* **Fat, Imperative `ctx` APIs:** Instead of a minimal micro-kernel with generic pub/sub, `ctx` acts as a service locator packed with manually defined, domain-specific services (`ctx.slots`, `ctx.theme`, `ctx.agent`, `ctx.session`). Every extension must explicitly declare these dependencies (`inject = ['slots', 'theme']`) and code against their exact method signatures.

---

#### Why It Was Designed This Way (and Where You Can Escape It)

1. **Designed for AI Self-Modification:** Hardcoded slot names, typed schemas, and explicit `ctx` services act as guardrails so the LLM in **Creator Mode** can inspect the tree (`cordis_inspect`) and generate valid UI patches without hallucinating arbitrary layout engines or breaking app state.
2. **Escape Hatches Still Exist:** Because browser plugins ultimately run in the main client runtime, you aren't strictly trapped inside the DSL. You can mount a root container into a single generic slot (like `shell.overlay`), attach a Shadow DOM or your own React/Vue root inside it, and manage your own internal layout, state, and CSS completely independently of DSH's slot and token hierarchy.

If you're evaluating whether to build inside DSH's conventions or bypass them, let me know:

* Whether you want to **see the full list of exposed Web UI slots** in the core codebase
* Or how to **mount an isolated custom framework (like a standalone React app)** inside a single DSH slot

## is it a paradox

is it a paradox

8:58 AM

### is it a paradox

**Yes — it is a classic software architecture paradox: to give users and AI agents radical freedom to rewrite the app at runtime, the core framework has to be rigidly hardcoded and opinionated.**

In systems design, this is known as the **constraint-enables-agency paradox** (or the extensibility vs. contract rigidity trade-off):

* **Why freedom requires rigidity:** If the UI were completely unstructured—meaning any plugin could mutate arbitrary DOM nodes, invent ad-hoc CSS rules, or reach into raw internal state—two plugins (or an AI generating code mid-session) would immediately corrupt the interface, leak memory, or make hot-reloading impossible.
* **The trade-off:** By locking down the _boundaries_ (fixed slot paths, curated `--dsw-*` tokens, and explicit `ctx` service contracts), DSH guarantees that anything plugged into those sockets can be safely inspected, serialized, hot-swapped, and torn down cleanly.
* **The irony for developers:** The exact guardrails that make the system safe for an LLM to self-modify in Creator Mode are what make it feel bureaucratic and tightly coupled to human frontend engineers who are used to unrestricted control over their DOM and component tree.

In short, it isn't a design contradiction so much as a deliberate choice: **hardcoded structure is the price of safe, reversible dynamism.**

If you're exploring this from an architectural perspective, we could look at:

How **DSH compares to looser plugin models** (like VS Code's Extension API or Obsidian's unrestricted DOM access)Or where **DSH's escape hatches** let you break out of those constraints when building complex custom views

## how could the archi be engineered alternatively

how could the archi be engineered alternatively

9:00 AM

### how could the archi be engineered alternatively

To eliminate the rigidity of hardcoded slots, fixed design tokens, and fat imperative `ctx` APIs while keeping hot-reloadability and AI self-modification, you can  \[Highlight start\] re-engineer the architecture around **declarative data, unopinionated layout primitives, and sandboxed isolation** \[Highlight end\] .

Here are four concrete architectural alternatives:

---

#### 1\. Declarative UI Tree / Virtual DOM over IPC (React Server Components / A2UI Model)

Instead of hardcoding named slots (`shell.overlay`, `settings.section`) and imperative `ctx.slots.register()` calls, treat the entire UI as a **serializable JSON component tree** that plugins mutate via patches.

* **How it works:** The core shell exposes a single generic layout engine (e.g., Flexbox/Grid primitives or dockable panes) and a thin message bus. Plugins—or the LLM—emit declarative UI trees or JSON Patch diffs (`add`, `replace`, `remove`) over RPC/IPC.
* **What it solves:** Eliminates hardcoded slot topologies and fat `ctx` service APIs. New layout regions don't require upstream core changes, and an AI can generate or diff JSON trees far more reliably than imperative lifecycle scripts.
* **Trade-off:** Harder to support complex, high-frequency client-side interactions (like 60fps canvas animations) without a local scripting escape hatch.

---

#### 2\. Sandboxed Web Components & CSS Container/Shadow DOM (Micro-Frontend Model)

Instead of sharing a single React/Cordis runtime and a global `--dsw-*` token vocabulary, isolate every extension as a standard **Custom Element (`<my-widget>`)** or sandboxed `<iframe>` communicating over `postMessage` or a tiny event bus.

* **How it works:** Extensions bring their own framework (React, Svelte, Vanilla JS) and scoped styles inside a Shadow DOM. The host only enforces a minimal lifecycle contract (`connectedCallback` / `disconnectedCallback`) and a tiny shared state store (e.g., `session.messages`, `agent.send()`).
* **What it solves:** Removes the "compatibility matrix" where two plugins collide on global CSS or framework versions, and replaces massive `ctx` APIs with standard browser primitives.
* **Trade-off:** Duplicated bundle weights if multiple plugins ship their own UI frameworks, and higher friction when trying to make third-party widgets visually match the host theme automatically.

---

#### 3\. Headless State Engine + Swappable UI Skins (Obsidian / Neovim / OpenCode Model)

Decouple the agent harness completely from the UI by exposing the core runtime as a **headless local daemon** (WebSocket / JSON-RPC server) with a strict, minimal protocol.

* **How it works:** The harness manages sessions, tool execution, and streaming tokens purely as state events. Any UI—whether a terminal TUI, a minimal web page, or a custom React app—is just a client subscribing to that stream.
* **What it solves:** Instead of patching slots inside a monolithic web client, developers or AI agents can generate an entire standalone view (or replace the whole frontend) using standard web development tools without learning a proprietary plugin DSL.
* **Trade-off:** You lose granular "mix-and-match" composability—two different community UI extensions can't easily embed widgets inside each other's screens unless they build their own layout system.

---

#### 4\. Capability-Based Micro-Kernel (Minimal `ctx` \+ Event Sourcing)

Keep the in-process plugin model, but strip `ctx` down from a "fat service locator" (`ctx.slots`, `ctx.theme`, `ctx.agent`) to a **pure event bus + immutable state store** (similar to Redux/Zustand + middleware).

* **How it works:** Core features and plugins both read from the same reactive state atoms and dispatch typed actions (`SESSION_APPEND_NODE`, `UI_REGISTER_PANE`). Layout is driven by user-configurable docking rules (like VS Code or Blender panels) rather than hardcoded slot strings.
* **What it solves:** Removes the asymmetry between "core" and "plugin" code—core panels use the exact same registration primitives as third-party extensions—and eliminates manual dependency injection lists.
* **Trade-off:** Requires stricter state schema versioning so plugins don't break when internal state shapes evolve.

---

#### Summary Comparison

| Alternative                     | Eliminates Hardcoded Slots?        | Eliminates Fat ctx APIs?     | Preserves AI Self-Modification?       | Main Cost                                |
| ------------------------------- | ---------------------------------- | ---------------------------- | ------------------------------------- | ---------------------------------------- |
| **Declarative JSON UI Tree**    | Yes (dynamic layout tree)          | Yes (pure data diffs)        | **Best** (LLMs excel at JSON patches) | Less suited for heavy local animations   |
| **Shadow DOM / Web Components** | Partially (dynamic docking)        | Yes (browser standards)      | Good (isolated HTML/JS bundles)       | Harder visual consistency across plugins |
| **Headless Daemon + Clients**   | **Completely** (bring your own UI) | Yes (clean RPC protocol)     | Good (AI builds standalone web apps)  | Loses fine-grained widget composability  |
| **Event-Sourced Micro-Kernel**  | Yes (data-driven panels)           | Yes (single state/event bus) | Moderate (requires state discipline)  | State schema migration overhead          |

If you are designing your own agent harness or plugin system, let me know:

* Which **trade-off matters most** to you (AI self-modification, third-party safety/isolation, or zero-boilerplate developer ergonomics)
* Whether you are targeting **browser-only, local desktop, or terminal** environments

I can sketch out a concrete reference architecture for that setup.

## how does pi agent do

how does pi agent do

9:00 AM

### how does pi agent do

**Pi Agent (`pi-coding-agent`) takes almost the exact opposite approach from DeepSeek Harness**: instead of a massive, pre-wired Web UI tree with dozens of hardcoded slots and `ctx` services,  \[Highlight start\] it is an **anti-framework, headless-first TypeScript monorepo** split into clean layers \[Highlight end\]  (`pi-ai`, `pi-agent-core`, `pi-tui`, and `pi-coding-agent`). [](https://edward40.com/p/pi-agent-internal/)

Created by Mario Zechner, Pi ships with a tiny core (just four built-in tools—`read`, `write`, `edit`, `bash`—and a sub-1,000-token system prompt) and treats everything else as opt-in TypeScript code. [](https://shivamagarwal7.medium.com/agentic-ai-pi-anatomy-of-a-minimal-coding-agent-powering-openclaw-5ecd4dd6b440)

---

#### How Pi Agent Handles Architecture & Extensions

##### 1\. Clean Layer Separation (Headless Core + Swappable UIs)

* **Decoupled Runtime:** The agent loop (`pi-agent-core`) knows nothing about the UI. It emits a typed stream of lifecycle events (`agent_start`, `message_update`, `tool_execution`, `agent_end`). [](https://pi.dev/packages/@rokiy/pi-ui)
* **Multiple Execution Modes:** Because the core is headless, Pi natively runs in four modes: an interactive terminal UI (`pi-tui`), print mode (`-p`), raw JSON event stream (`--mode json`), or an **RPC daemon** (`--mode rpc`). [](https://pi.dev/)
* **Build Your Own Frontend:** Rather than forcing you to patch slots inside a monolithic web app, external GUIs (like OpenClaw or community Electron apps like [Hephaestus on Reddit's r/PiCodingAgent](https://www.reddit.com/r/PiCodingAgent/comments/1uk6ri2/hephaestus%5Fa%5Fprettyish%5Fui%5Fi%5Fbuilt%5Ffor%5Fany%5Fpi/)) simply import Pi as an SDK or spawn it in RPC mode and render whatever web/desktop interface they want. [](https://www.reddit.com/r/PiCodingAgent/comments/1uk6ri2/hephaestus%5Fa%5Fprettyish%5Fui%5Fi%5Fbuilt%5Ffor%5Fany%5Fpi/)

##### 2\. Event-Driven TypeScript Extensions (No Dependency Injection Graphs)

* **Zero Boilerplate:** An extension is just a single `.ts` file dropped into `~/.pi/agent/extensions/` (or installed via `npm:` / `git:` using `pi install`)—no `package.json` manifests, `cordis.patch.yml` files, or `inject = [...]` arrays required. [](https://www.youtube.com/watch?v=RjfbvDXpFls&vl=en&t=346)
* **Lifecycle Hooks Instead of Fat Services:** Extensions subscribe to \~20+ explicit lifecycle hooks (like `session_start`, `before_turn`, or `agent_end`) to intercept prompts, filter message history, register slash commands, or add custom tools. [](https://pi.dev/)
* **Instant `/reload`:** Like DSH, Pi can write its own extensions mid-session—you ask Pi to code a new tool or TUI widget, run `/reload`, and the TypeScript module hot-reloads immediately. [](https://www.youtube.com/watch?v=Dli5slNaJu0)

##### 3\. TUI Customization (`pi-tui`)

When extending Pi's built-in terminal UI, it still exposes targeted UI hooks (`ctx.ui`), though on a much smaller, flatter surface than DSH: [](https://hoangyell.com/pi-agent-setup-best-practices/)

* **Coarse-Grained UI Regions:** Extensions can replace or customize the `footer`, `editor`, `spinner`, `messageRenderer`, and modal `overlays`, or trigger `ctx.ui.notify()`.
* **JSON Themes:** Visual styling uses simple theme files (`/theme`) rather than a massive runtime token-override API. [](https://pi.dev/)

---

#### DeepSeek Harness vs. Pi Agent

| Dimension            | DeepSeek Harness (DSH)                                   | Pi Agent (pi-coding-agent)                                                        |
| -------------------- | -------------------------------------------------------- | --------------------------------------------------------------------------------- |
| **Core Philosophy**  | "Everything is a plugin" inside a unified Cordis runtime | Minimal 4-tool core; everything else is opt-in code                               |
| **Primary UI**       | Rich Web UI / Electron app with deep slot tree           | Terminal UI (pi-tui) + headless SDK / RPC daemon                                  |
| **Extension Format** | Cordis plugin bundles + cordis.patch.yml                 | Single .ts files in \~/.pi/agent/extensions/                                      |
| **UI Customization** | Dozens of nested DOM slots + \--dsw-\* design tokens     | Coarse TUI hooks (footer, editor, overlays) or bring-your-own RPC frontend        |
| **Main Trade-Off**   | High setup/config complexity & slot collision risk       | No built-in Web UI; requires building your own frontend if you leave the terminal |

Would you like to see:

* A **side-by-side code example** of writing a custom message renderer and status bar in Pi vs. DeepSeek Harness
* Or how **Pi's RPC / SDK mode** works if you want to attach your own custom React Web UI to it

+9

* [](https://pi.dev/)  
Pi.dev  
Pi Coding Agent  
Four modes Pi - Generate a shell script in print mode Interactive: The full TUI experience. Print/JSON: pi -p "query" for scripts,
* [](https://edward40.com/p/pi-agent-internal/)  
edward40.com  
Inside Pi Agent - Shilin's Blog  
the agent core. It owns the model-facing runtime: conversation state, model streaming, tool calls, tool results, cancellation, and...
* [](https://pi.dev/packages/@rokiy/pi-ui)  
Pi.dev  
@rokiy/pi-ui · Packages · Pi  
pi-ui is a pi-package extension for the pi coding agent that enhances your terminal with a custom status bar, rich theming, and im...

Show all

## what about less extensible ones, such as codex gui and codex tui

what about less extensible ones, such as codex gui and codex tui

9:04 AM

### what about less extensible ones, such as codex gui and codex tui

**OpenAI Codex (both the Rust-based TUI CLI and the Desktop GUI / IDE extensions) deliberately rejects UI plugin architectures entirely.**

Instead of exposing a UI slot tree or frontend extension API, Codex enforces a **closed, opinionated presentation layer** while keeping customization strictly at the **capability and protocol boundaries** (MCP servers, agent skills, config files, and a headless App Server protocol).

---

#### 1\. Codex TUI (Open-Source Rust CLI)

Even though `openai/codex` is open-source, its terminal interface (built with Rust and `ratatui`) is compiled as a single, cohesive binary with no runtime UI plugin loader:

* **No TUI Extension API:** You cannot drop a script into a folder to inject a custom sidebar, status bar widget, or custom message renderer into the TUI without forking and recompiling the Rust source.
* **Configuration-Only Customization:** Visual and behavioral tweaks are limited to declarative flags in `~/.codex/config.toml` (e.g., setting `tui.theme` for syntax highlighting, toggling `tui.notifications`, or adjusting `tui.status_line` items from a fixed allowlist).
* **How You Extend It:** You extend what the agent _can do_—not how it looks—via **MCP servers** (adding tools), **Skills (`SKILL.md`)** (injecting prompt workflows), and **Hooks** (running shell commands on lifecycle events).

---

#### 2\. Codex GUI (Desktop App & IDE Extensions)

The Codex Desktop App (macOS/Windows) and IDE extensions (VS Code, Cursor, JetBrains) are closed-source, tightly controlled interfaces designed around multi-agent thread management, worktrees, and diff reviews:

* **Zero UI Extensibility:** There is no slot registry, theme token override API, or custom panel system. Third-party code cannot mount React/DOM components inside the Codex window.
* **The Headless Escape Hatch (`codex app-server`):** When teams want a custom UI, OpenAI's official answer isn't to extend the Codex GUI—it's to **replace it**. Codex exposes a bidirectional JSON-RPC **`app-server` protocol** (the exact same backend protocol that powers the official Codex Desktop App and VS Code extension). Developers build completely standalone web or desktop apps that talk to `codex app-server` over stdio/WebSockets.

---

#### The Full Architectural Spectrum

Comparing all four systems shows a clear trade-off between **UI mutability** and **product cohesion**:

| System               | UI Architecture                        | Can You Customize the UI?                                                     | How You Extend Capabilities        | Core Trade-Off                                                                  |
| -------------------- | -------------------------------------- | ----------------------------------------------------------------------------- | ---------------------------------- | ------------------------------------------------------------------------------- |
| **DeepSeek Harness** | Unified Cordis plugin tree             | **Deeply** (every slot, theme token, and renderer is a hot-reloadable plugin) | Cordis plugins + MCP               | Maximum runtime flexibility, but high config complexity and slot collision risk |
| **Pi Agent**         | Headless TypeScript core + pi-tui      | **Moderately** (coarse TUI hooks like footer/editor, or swap the UI via RPC)  | Single-file .ts extensions         | Lightweight & hackable, but no official Web GUI out of the box                  |
| **Codex TUI**        | Compiled Rust binary (ratatui)         | **Barely** (TOML theme/status presets unless you fork the Rust repo)          | MCP servers, SKILL.md, shell hooks | Fast, zero-config, zero plugin breakage, but rigid layout                       |
| **Codex GUI**        | Closed proprietary client + app-server | **Not at all** (must build a separate frontend on top of codex app-server)    | MCP servers, SKILL.md, Automations | Polished, cohesive UX, but zero in-app UI customization                         |

---

#### Why Codex Chose Lock-Down Over UI Plugins

* **UX Consistency & Reliability:** By owning 100% of the rendering layer (especially complex diff viewers, git worktree switchers, and approval modals), OpenAI avoids the "compatibility matrix" problem where third-party UI extensions break core workflows on every update.
* **Security & Trust Boundaries:** Coding agents execute shell commands and file edits; locking down the approval UI ensures a third-party UI plugin cannot spoof, obscure, or auto-click permission prompts.
* **Clean Protocol Boundary:** Keeping all customization behind MCP (tools) and `app-server` (UI transport) means every tool or skill you build works identically across the CLI, Desktop App, IDE, and cloud web tasks without writing UI-specific glue code.

If you're deciding which architectural pattern fits your workflow or a tool you're building, let me know:

* Whether you want to see how **`codex app-server`** works for building a custom frontend around Codex
* Or how **MCP + Skills** compare to full UI plugins for everyday coding workflows

## why does codex archi work

why does codex archi work

9:06 AM

### why does codex archi work

Codex’s architecture works because  \[Highlight start\] it moves extensibility away from fragile internal UI code and locks it into **strict, language-agnostic protocol boundaries** \[Highlight end\]  (MCP, `SKILL.md`, and `app-server`). Instead of asking developers to patch the interface, it standardizes how the agent communicates with tools, instructions, and frontends.

Here is why that design succeeds in practice:

---

#### 1\. Standardized Extension Contracts (Write Once, Run Everywhere)

By refusing to let extensions touch UI internals, Codex forces every customization through universal interfaces:

* **MCP (Model Context Protocol):** External tools run as separate out-of-process servers over JSON-RPC. An MCP server written in Python, Go, or Rust works identically in the Codex TUI, Desktop App, IDE extension, and background cloud workers without touching UI code.
* **Markdown Skills (`SKILL.md`):** Domain workflows are plain Markdown instructions and helper scripts rather than imperative framework hooks. Because there is no proprietary plugin DSL to maintain, skills survive major client rewrites untouched.

#### 2\. Process Isolation Prevents Crash & Dependency Cascades

In a unified plugin runtime like DeepSeek Harness, a buggy UI extension shares memory and event loops with the core app—meaning one unhandled render error or slot collision can break the session.

* Codex isolates third-party code in **separate OS processes** (MCP servers and shell hooks). If a third-party tool crashes or leaks memory, the Rust TUI or Desktop GUI stays responsive and simply reports a tool failure back to the model.

#### 3\. Predictable Context & Low Token Overhead

Deeply extensible harnesses often have to inject plugin trees, slot schemas, or runtime inspection APIs into the model's context so the agent knows what UI capabilities exist.

* Codex keeps the core loop lean and predictable. Skills use **progressive disclosure** (only loading full instructions into context when triggered), and MCP schemas are clean JSON definitions—avoiding the latency and token bloat of runtime self-introspection.

#### 4\. Ironclad Security & Approval Boundaries

Because coding agents execute arbitrary shell commands and modify local files, the permission prompt is the most critical security boundary in the application.

* By keeping the presentation layer closed and non-extensible, Codex guarantees that third-party extensions cannot inject invisible overlays, spoof diff previews, or programmatically click "Approve" on dangerous commands.

#### 5\. Clean Client/Server Decoupling (`codex app-server`)

Rather than supporting messy partial UI mutations inside one monolithic app, Codex separates the **agent engine** (`app-server`) from the **presentation client**:

* **95% of users** get a fast, cohesive, zero-config product where diffs, worktrees, and streaming threads never break on updates.
* **The 5% who need custom UIs** get a rock-solid JSON-RPC protocol (`codex app-server`) to build a completely tailored frontend without fighting layout slots or CSS token collisions.

---

#### The Core Insight

Codex succeeds by recognizing an asymmetry in coding agents: **users constantly need custom _capabilities_ (internal APIs, company workflows, databases), but they rarely need custom _chrome_ (buttons, sidebars, layout engines).** By making capabilities infinitely extensible via protocols while keeping the UI opinionated and locked down, Codex gets high ecosystem leverage with near-zero maintenance fragility.

If you're weighing these patterns for your own project, we can explore:

* Where **Codex's locked-down UI falls short** (e.g., rich domain-specific visualizations like interactive SQL tables, CAD previews, or custom approval workflows)
* Or how hybrid systems combine **MCP's clean backend isolation** with **safe UI rendering** (like MCP Apps / sandboxed iframes)

## what do ppl say about different archis

what do ppl say about different archis

9:07 AM

### what do ppl say about different archis

Developer consensus has converged on a key takeaway: **the harness architecture often matters as much as the underlying model** \[Highlight start\] **, but the biggest difference between architectures isn't raw pass rate—it's cost, control scope, and developer cognitive load** \[Highlight end\] **.** [](https://arena.ai/blog/coding-agents-harness-tax)

Across benchmark studies (such as [Artificial Analysis's Harness Comparisons](https://x.com/ArtificialAnlys/status/2125069725977968935) and Arena.ai's "HarnessTax" study) and engineering discussions, developers divide the landscape into three camps: [](https://x.com/ArtificialAnlys/status/2125069725977968935)

---

#### 1\. Minimalist / Anti-Framework (`Pi Agent`)

* **The Praise (Token Efficiency & Predictability):** Engineers consistently praise Pi for its sub-1,000-token system prompt and four-tool core (`read`, `write`, `edit`, `bash`). Benchmark analyses show that minimalist harnesses achieve nearly identical task success rates to heavyweight ones at a fraction of the token cost—avoiding the "harness tax" where bloated prompts and subagents multiply API bills. [](https://prowe214.medium.com/agentic-coding-harnesses-a-comparison-4db34b87fd5c)
* **The Criticism ("Bring Your Own Everything"):** Users on [Reddit's r/codex](https://www.reddit.com/r/codex/comments/1vthm3m/codex%5Fvs%5Fpi%5Fharness/) point out that Pi ships with no default OS sandbox and lacks polished built-in workflows like `/plan`, todo trackers, or multi-agent orchestration. As analysts at [Agiflow](https://agiflow.io/blog/deepseek-harness-vs-pi-coding-agent) note, once a team bolts on permission prompts, a custom compactor, and five workflow extensions, they now own and maintain five custom components rather than a "minimal core". [](https://agiflow.io/blog/deepseek-harness-vs-pi-coding-agent)

#### 2\. "Everything is a Plugin" Runtime (`DeepSeek Harness`)

* **The Praise (Total Runtime Sovereignty):** On [GitHub Discussions](https://github.com/deepseek-ai/deepseek-harness/discussions/1023), developers highlight DSH's event-sourced architecture—where the only fixed piece is the append-only session log, and even the agent loop, compaction strategy, and UI slots are swappable services. Engineers building enterprise platforms value being able to enforce shared policy and audit services across multiple agent variants without forking. [](https://github.com/deepseek-ai/deepseek-harness/discussions/1023)
* **The Criticism (Over-Engineering & Latency):** Reviewers note that DSH's heavy reliance on subagents and large default context windows drives up turn counts and latency. Others argue that for solo developers, a full dependency-injection plugin tree feels heavy when a simple script or MCP tool would suffice. [](https://www.youtube.com/watch?v=gGqi-wcyHc4)

#### 3\. Batteries-Included / Closed Presentation (`Codex` & `Claude Code`)

* **The Praise (Out-of-the-Box Polish & Safety):** Engineering comparisons like [HarnessRouter's Codex vs. Pi breakdown](https://harnessrouter.ai/compare/codex-vs-pi) emphasize that Codex's tight coupling between its CLI/GUI, OS-level sandboxes (Seatbelt/Landlock), and cloud PR workflows makes it far safer and faster for unattended CI and daily production work. Models also perform best in the specific harness whose tool definitions they were trained alongside.
* **The Criticism (Opacity & Lock-In):** Power users criticize closed or rigid harnesses for hiding massive 10k+ token system prompts, making context compaction opaque, and forcing teams into awkward workarounds if they want to change how the agent manages memory or renders custom workflows. [](https://harnessrouter.ai/compare/codex-vs-pi)

---

#### What Engineers Agree Every Good Harness Needs

Regardless of whether they prefer minimal, plugin-driven, or closed UIs, developers on [Reddit's r/LLMDevs](https://www.reddit.com/r/LLMDevs/comments/1wf15q0/whats%5Fthe%5Fminimum%5Farchitecture%5Fa%5Fmodern%5Fagent/) and architecture blogs like [DEV Community's MiniDSH breakdown](https://dev.to/earthwalker17/whats-the-minimum-architecture-a-modern-agent-harness-needs-6eg) agree on three non-negotiables: [](https://www.reddit.com/r/LLMDevs/comments/1wf15q0/whats%5Fthe%5Fminimum%5Farchitecture%5Fa%5Fmodern%5Fagent/)

1. **Append-Only Event Log as Source of Truth:** The runtime—not the LLM—must own session state so crashes, rollbacks, and context compaction remain deterministic and auditable.
2. **OS-Level Policy Boundaries:** Safety rules must live at the tool/OS boundary (containers, Seatbelt, Landlock), never inside system prompts where prompt injection or long contexts can erode them.
3. **Decoupled Surfaces:** Keeping the agent loop headless so terminal TUIs, web GUIs, and CI runners all subscribe to the same event stream is widely seen as the cleanest way to avoid UI lock-in. [](https://rohitghumare.com/blog/coding-agent-harnesses/)

If you're evaluating these architectures for a team or personal workflow, let me know:

* Whether your priority is **minimizing token cost**, **enforcing enterprise safety/audit controls**, or **building custom interactive UIs**
* Or if you'd like to compare **how context compaction works** across Pi, DSH, and Codex

+12

* [](https://www.reddit.com/r/codex/comments/1vthm3m/codex%5Fvs%5Fpi%5Fharness/)  
Reddit·r/codex  
Codex vs PI harness - Reddit  
Pi is better than Codex for specific customization. You can setup each project with specific tools/extensions/skills. No polished ...
* [](https://x.com/ArtificialAnlys/status/2125069725977968935)  
X·ArtificialAnlys  
Artificial Analysis on X: "Launching Harness Comparisons on ...  
Harness Comparisons hold the model fixed and change only the harness, to show how the harness affects a model's performance. The h...
* [](https://arena.ai/blog/coding-agents-harness-tax)  
Arena AI  
HarnessTax: How Much Does the Harness Matter for Coding Agents? - Arena.ai  
Harness choice has little effect on task success rate, yet same model achieves similar success at up to 5x costs

Show all

# what can you inject on deepseek harness

**DeepSeek Harness (DSH)** is built on the Cordis "everything is a plugin" architecture, allowing you to inject and swap out  \[Highlight start\] **plugins, tools, skills, context, LLM providers, and sub-agents** \[Highlight end\] . Because components are managed through configuration files and modular services rather than hardcoded logic, you can extend or modify the runtime without rebuilding the system. [](https://www.youtube.com/watch?v=9F9x3MufdMQ)

### Core Components You Can Inject

* **Custom Plugins and Tools.** You can inject new JavaScript or TypeScript plugins to add features like custom shell commands, file editors, or web scrapers. You can also use **Creator mode** to generate and register new tools on the fly using plain English descriptions. [](https://www.youtube.com/watch?v=Hpw4fAHlHDw&t=281)
* **Skills and Workflows.** You can add reusable markdown instruction files known as **skills** for repeatable tasks, or define multi-step **workflows** and long-running **goals** for the agent to follow. [](https://www.youtube.com/watch?v=24UCnAs7MVg)
* **Context and System Prompts.** The harness supports dynamic context injection, allowing you to modify system prompts, agent presets, and workspace rules directly through configuration files or the settings menu. [](https://thetricontinental.org/how-to-use-deepseek-harness/)
* **LLM Providers and Models.** You can plug in any OpenAI-compatible API endpoint, cloud providers like Mistral or Hugging Face, or local models running via Ollama by configuring a provider ID and base URL. [](https://www.youtube.com/watch?v=legYz3Hk2rQ)
* **MCP Tools and Sub-Agents.** You can connect Model Context Protocol (MCP) servers for external data access or configure first-party plugins to delegate subtasks to external coding agents like Claude Code and Codex. [](https://www.youtube.com/watch?v=1ePouMEPyrQ)

### Ways to Inject Capabilities

* **Creator Mode.** Switch the runtime to Creator mode to ask the agent to build, test, and register new plugins or UI panels automatically.
* **Configuration Files.** Edit the workspace or global configuration files to enable, disable, or swap out core Cordis services, permission modes, and agent presets.
* **Programmatic SDKs.** Use the official TypeScript, Python, or ACP SDKs from the DeepSeek Harness GitHub repository to inject custom loops, tools, and middleware into your own applications. [](https://www.deepseek.com/en/harness/)

_(Note: If you are researching **prompt injection** vulnerabilities or security boundaries within DeepSeek Harness, you can inspect all context injections and tool executions using the built-in **Trajectory view**, and restrict agent actions using read-only or workspace-write sandbox modes.)_ [](https://medium.com/data-science-in-your-pocket/what-is-deepseek-harness-4199d11a1235)

Are you looking to **build a custom plugin or skill**, **connect a specific local/external model**, or **audit context injection** for security? Let me know your goal and I can walk you through the setup.

* [](https://www.youtube.com/watch?v=9F9x3MufdMQ)  
YouTube·Hugging Face  
DeepSeek Harness (DSH) EXPLAINED | Everything Is a Plugin  
Nov 9, 2026 — The DeepSeek Harness (DSH) is a general agent harness primarily designed for coding agents, built on the Cordis plugin system wher...  
35:39
* [](https://www.youtube.com/watch?v=legYz3Hk2rQ)  
YouTube·Caleb Curry  
DeepSeek Harness Agentic AI Crash Course (Run Any AI Model)  
Aug 20, 2026 — DeepSeek Harness Agentic AI Crash Course (Run Any AI Model) today we're going to take a look at Deep Seek Harness which is a poten...  
45:55
* [](https://www.deepseek.com/en/harness/)  
DeepSeek  
DeepSeek Harness | Explore the limits of intelligence  
DeepSeek Harness: Open-source desktop app and web UI harness built on Cordis's "everything is a plugin" architecture, available in...

Show all

# what can you inject on the export inject for extension on deepseek harness

In **DeepSeek Harness (DSH)**, `export const inject` declares the **Cordis services** that your plugin depends on. The runtime guarantees these services are mounted onto the `ctx` object before your plugin's `apply(ctx)` function runs, and automatically unloads your plugin if any injected service is disabled. [](https://www.youtube.com/watch?v=OrcsMi2-IcM&t=344)

Because DSH follows an _"everything is a plugin"_ architecture built on `@deepseek-ai/cordis`, you can inject core runtime services as well as any custom service registered by another plugin. [](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/cookbook/extension-cookbook.md)

### Core Built-in Services

Based on the official [DeepSeek Harness Extension Cookbook](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/cookbook/extension-cookbook.md) and runtime documentation, these are the primary built-in services you can include in `export const inject`:

* **`tools`** — Accesses the tool registry (`ctx.tools`) to register new tools (`ctx.tools.register()`) or hook into tool execution pipelines.
* **`agents`** — Accesses the agent loop controller (`ctx.agents`) to start or resume agents, send follow-up inputs (`agent.followup()`), steer active runs (`agent.steer()`), or inject durable context (`agent.inject()`).
* **`sessions`** — Manages active session lifecycles and session state (`ctx.sessions`).
* **`sessionPersistence`** — Handles reading and writing to the append-only durable session event log (`ctx.sessionPersistence`).
* **`forgePanel`** — Used by UI/Host extensions (`ctx.forgePanel`) to register custom change-review filter lenses (`registerLens()`) in the Forge interface. [](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/cookbook/adding-a-tool.md)

_(Note: Event hooks like `ctx.on('tools/pre-execute', ...)` or `ctx.on('agent/assistant-stream', ...)` do not strictly require an `inject` entry unless you also call methods on the corresponding service object.)_ [](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/cookbook/extension-cookbook.md)

---

### How to Declare `export const inject`

You can pass `inject` as an **array of service names** (for required dependencies) or an **object** (when specifying optional vs. required services in Cordis):

typescript

```
import type { Context } from '@deepseek-ai/cordis'

export const name = 'my-custom-extension'

// 1. Array syntax (all listed services are required before apply() runs)
export const inject = ['agents', 'sessions', 'tools']

export function apply(ctx: Context) {
  // ctx.agents, ctx.sessions, and ctx.tools are guaranteed to be defined here
  ctx.tools.register(/* ... */)
}

```



### Injecting Custom or Third-Party Services

Any plugin can expose its own service to the Cordis context (via `ctx.provide()` or `Service` classes). Once registered, any other plugin can inject it by name:

* **Plugin A** provides a service named `'myDatabase'`.
* **Plugin B** declares `export const inject = ['myDatabase']` and accesses it via `ctx.myDatabase`.

### Discovering All Live Services in Your Instance

Because your active services depend on which DSH preset/bundle you are running (**Standard**, **PTC / Code**, **Minimal**, or **Creator**), you can inspect every injectable service currently active in your environment: [](https://www.youtube.com/watch?v=gggNP7ZnjGc)

1. **Via CLI:** Run the DSH config dump command (`dsh dump config`) to view the active plugin tree and loaded service IDs.
2. **Via Creator Mode:** Ask the agent in **Creator Mode** to inspect live service schemas—DSH includes built-in self-extension tools that read all registered services and event schemas in the running context. [](https://www.youtube.com/watch?v=OrcsMi2-IcM&t=344)

Are you building a specific type of extension—such as a **custom tool**, a **UI panel/renderer**, or a **permission/sandbox hook**—so I can share the exact TypeScript boilerplate and service methods for it?

* [](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/cookbook/extension-cookbook.md)  
GitHub  
extension-cookbook.md - deepseek-harness - GitHub  
This permission gate is one example of a hook plugin. It returns a typed decision from the tools/pre-execute gate to allow or deny...
* [](https://www.youtube.com/watch?v=OrcsMi2-IcM&t=344)  
YouTube·Sam Witteveen  
NEW DeepSeek Harness - Super Agent!  
Nov 3, 2026 — A \`dump config\` command prints the entire tree, and every row can be overridden. The UI offers four modes—standard, PTC, minimal, ...  
4m
* [](https://clawaws.com/blog/deepseek-harness-plugin-architecture-mental-model/)  
clawaws.com  
DeepSeek Harness plugin architecture: a mental model  
August 28, 2026 — This illustrative bridge plugin, from the dsh extension cookbook, declares three dependencies with inject and subscribes to the se...

Show all

# what do you have on context on apply fn of an extension on deepseek harness

In DeepSeek Harness, the `ctx` argument passed into a plugin's `apply(ctx: Context)` function is a **Cordis `Context` instance** (`@deepseek-ai/cordis`) that serves as the central service registry, event bus, and lifecycle scope for that plugin. Because DeepSeek Harness follows an "everything is a plugin" architecture, plugins do not import one another directly; instead, they interact strictly through capabilities and events attached to `ctx`. [](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/cookbook/extension-cookbook.md)

### Core Functions of `ctx` in `apply(ctx)`

* **Service Registry Access.** `ctx` exposes core runtime services as properties (such as `ctx.tools`, `ctx.agents`, `ctx.sessions`, or `ctx.forgePanel`). To access these services safely, your plugin declares them in an exported `inject` array (e.g., `export const inject = ['tools']`), which guarantees `apply` only runs once those dependencies are available. [](https://levelup.gitconnected.com/deepseek-harness-isnt-a-coding-agent-7d2de021b2d0)
* **Capability Registration.** Plugins extend the harness by calling registration methods on injected services inside `apply`. For example, you register custom LLM tools via `ctx.tools.register(defineTool({...}))` or UI review filters via `ctx.forgePanel.registerLens({...})`. [](https://deepseek-harness.github.io/deepseek-harness/en/develop/basic/)
* **Event Bus Subscriptions.** `ctx` acts as a typed event emitter via `ctx.on(...)`. Plugins use it to listen to live token streams (`agent/assistant-stream`) or durable session records (`session/event`). [](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/cookbook/extension-cookbook.md)
* **Automatic Lifecycle & Disposal.** Every listener, tool, timer, or UI registration made through `ctx` is tracked as a reversible effect tied to that plugin's fiber. When the plugin unloads—or if an injected service temporarily disappears—Cordis automatically unwinds all registrations in reverse order and aborts active runs, enabling safe hot-reloading. [](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/cookbook/extension-cookbook.md)

### Minimal Anatomy of a Plugin

As outlined in the DeepSeek Harness Plugin Guide, a standard plugin module pairs `apply(ctx)` with `name` and `inject` exports: [](https://medium.com/@breathofcode/building-your-first-deepseek-harness-plugin-a-step-by-step-tutorial-df8451fec66a)

ts

```
import type { Context } from '@deepseek-ai/cordis'

export const name = 'my-extension'
// Declares which services must be ready on `ctx` before `apply` runs
export const inject = ['tools', 'agents'] 

export function apply(ctx: Context) {
  // 1. Register a capability (automatically cleaned up on unload)
  ctx.tools.register(/* tool definition */)

  // 2. Subscribe to runtime events
  ctx.on('agent/assistant-stream', ({ frame }) => {
    // Handle live stream frames
  })
}

```



_(Note: DeepSeek Harness actually runs **two** separate Cordis applications—one for the backend agent runtime and one for the frontend Web/Electron UI—so the specific services available on `ctx` depend on whether your plugin targets the backend or the client UI.)_ [](https://www.youtube.com/watch?v=9F9x3MufdMQ)

Are you building a **backend extension** (like custom tools, model adapters, or protocol bridges) or a **frontend UI plugin**? Let me know what you're trying to hook into, and I can share the exact `inject` services and `ctx` methods you'll need.

* [](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/cookbook/extension-cookbook.md)  
GitHub  
extension-cookbook.md - deepseek-harness - GitHub  
A UI plugin combines durable session/event records (Assistant settlements, turn/step boundaries, and tool activity) with transient...
* [](https://www.youtube.com/watch?v=9F9x3MufdMQ)  
YouTube·Hugging Face  
DeepSeek Harness (DSH) EXPLAINED | Everything Is a Plugin  
Nov 9, 2026 — so you have actually two cordis applications in the dipsy harness you have the back end … application which communicates with that...  
35:39
* [](https://deepseek-harness.github.io/deepseek-harness/en/develop/basic/)  
![](https://encrypted-tbn1.gstatic.com/faviconV2?url=https://deepseek-harness.github.io&client=AIM&size=32&type=FAVICON&fallback_opts=TYPE,SIZE,URL)  
GitHub Pages documentation  
Your first plugin | DeepSeek Harness - GitHub Pages  
In Harness, a plugin is a TypeScript module that exports an apply function. The framework calls apply when loading the plugin and ...

Show all

# how do you customize deepseek harness web ui in code

9:11 AM

### how do you customize deepseek harness web ui in code

You customize the **DeepSeek Harness (`dsh`) Web UI** in code  \[Highlight start\] by building **client plugins** on top of its underlying **Cordis** plugin architecture, or by toggling built-in UI plugins via profile YAML configuration \[Highlight end\] . Because Harness follows an "everything is a plugin" model, you do not fork or patch core source files; instead, you override design tokens and inject React components into predefined UI slots. [](https://www.deepseek.com/en/harness/)

---

#### 1\. Theme & Styling Overrides (`ctx.theme`)

The Web UI exposes a theming API (`ctx.theme.overrideTokens`) that replaces CSS custom properties (`--dsw-*` design tokens) cleanly without touching core stylesheets. [](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/ui-theme/README.md)

* **Token Overrides.** Call `ctx.theme.overrideTokens('your-plugin-id', tokenMap)` inside your client plugin to remap colors, surfaces, and borders. Passing a fixed source ID ensures re-applying updates the existing layer rather than stacking duplicate rules. [](https://github.com/cndoin/dsh-custom-theme)
* **Shell vs. Layer Tokens.** Target top-level shell variables like `--dsw-alias-bg-base` and `--dsw-specific-sidebar-fill` for background or glassmorphism effects. Leave `--dsw-alias-bg-layer-1` and `--dsw-alias-bg-overlay` opaque so code blocks, trajectory tables, and popovers stay readable. [](https://github.com/cndoin/dsh-custom-theme)
* **Clean Disposal.** When your plugin unloads or is removed, Harness automatically disposes of the override layer and reverts to the stock appearance. [](https://github.com/BarneyZhaoooo/dsh-theme-native)

---

#### 2\. Injecting Custom UI Components (`ctx.slots`)

To add new buttons, sidebars, floating overlays, or settings panels, register React components into Harness's layout slots. [](https://www.deepseek.com/en/harness/)

* **Slot Injection.** Use `ctx.slots.inject(slotName, Component)` to mount custom UI elements into existing layout regions. Common targets include `settings.section` or `settings.general.item` for configuration panels, and `shell.overlay` for floating windows. [](https://github.com/deepseek-ai/deepseek-harness/discussions/4353)
* **Shared Host React.** Do not bundle a second copy of React in your plugin. Harness exposes React and its client primitives through its browser module loader (`window.__ModuleLoader__`), so externalize React in your bundler configuration. [](https://github.com/deepseek-ai/deepseek-harness/discussions/4683)
* **Browser Artifact Format.** Compile your client entry point (`exports["./client"]` in `package.json`) into a browser-targeted CommonJS bundle that registers via `window.__ModuleLoader__.load({ id, factory })` rather than raw TypeScript or standalone ESM. [](https://github.com/deepseek-ai/deepseek-harness/discussions/4683)

---

#### 3\. Package & Build Setup

A minimal UI plugin requires a `package.json` declaring the client entry point alongside a compiled `client.js` bundle. [](https://www.deepseek.com/en/harness/)

json

```
{
  "name": "dsh-plugin-custom-ui",
  "version": "0.1.0",
  "exports": {
    "./client": "./dist/client.js"
  },
  "dsh": {
    "client": {
      "platform": "web"
    }
  }
}

```



javascript

```
// src/client.js (compiled to browser CJS for __ModuleLoader__)
export const name = 'custom-ui';
export const inject = ['theme', 'slots'];

export function apply(ctx) {
  // 1. Override CSS design tokens
  ctx.theme.overrideTokens('custom-ui', {
    '--dsw-alias-bg-base': '#18181b',
    '--dsw-specific-sidebar-fill': '#121215',
  });

  // 2. Inject a custom component into a UI slot
  ctx.slots.inject('settings.section', () => {
    return React.createElement('div', { className: 'p-4' }, 'Custom UI Settings');
  });
}

```



* **Local Installation.** Install your local plugin directory using the CLI (`dsh plugin --profile web add /path/to/plugin`) or the built-in `plugin_manager` tool (`action=install_bundle target=/path/to/plugin`).
* **Host Restart.** Because manifest resolution failures are cached for the process lifetime, restart the `dsh web` server whenever you change `package.json` exports. [](https://github.com/deepseek-ai/deepseek-harness/discussions/4353)

---

#### 4\. Disabling or Configuring Built-In UI Plugins (`cordis.patch.yml`)

If you want to strip out existing Web UI panels or tweak built-in component behavior without writing JavaScript, edit the profile patch file. [](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/ui-theme/README.md)

* **Profile Patch Location.** Open `$DSH_HOME/cordis.patch.yml` (or the profile-specific `dsh/profiles/web/cordis.patch.yml`).
* **Toggle Built-in Plugins.** Add the target plugin's ID with `disabled: true` underneath it, then save and reload the browser to remove that UI element. [](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/ui-theme/README.md)

---

#### 5\. Reference Implementations & Docs

* **Official Documentation.** Check the DeepSeek Harness Documentation and the [DeepSeek Harness GitHub Repository](https://github.com/deepseek-ai/deepseek-harness) for the full Cordis plugin API and `cordis-plugin-development` skill files.
* **Community UI Examples.** Inspect open-source plugins like [cndoin/dsh-custom-theme](https://github.com/cndoin/dsh-custom-theme) for token mapping and build scripts, or browse [awesome-dsh-plugin](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin) for examples of workspace splits, custom logos, and timeline docks.
* **Creator Mode Scaffolding.** Start a session in **Creator mode** inside the Web UI to inspect live runtime slots (`runtimeSlots.listSubTree`) and have the agent scaffold and install a starter plugin directly into your workspace. [](https://github.com/deepseek-ai/deepseek-harness)

If you'd like, let me know:

* **What specific UI change** you want to build (custom theme, new sidebar panel, floating widget, or layout tweak)
* Your preferred **build tool** (Vite, esbuild, or plain JS)

I can generate a complete, ready-to-build starter repository with the exact bundler config for `window.__ModuleLoader__`.

+8

* [](https://github.com/deepseek-ai/deepseek-harness)  
GitHub  
DeepSeek Harness: Everything is a Plugin. - GitHub  
\# Folders and files | Name | Name | Name | Last commit message | Last commit date | | --- | --- | --- | --- | --- | | .agents | .a...
* [](https://www.deepseek.com/en/harness/)  
DeepSeek  
DeepSeek Harness | Explore the limits of intelligence  
Everything is a plugin Install plugins, or create them through chat in “Creator mode”, to extend tools, skills, and the interface.
* [](https://github.com/deepseek-ai/deepseek-harness/discussions/4683)  
GitHub  
How to Modify DSH WebUI? #4683 - deepseek-harness  
Because manifest resolution failures are negatively cached for the process lifetime, client requires a Host restart before the pac...

Show all

## is it very opinionated on how you extend, hardcoding the name and thus the structure of every ui slot, the list of design tokens and how they are used, and providing massive manually defined methods on context

is it very opinionated on how you extend, hardcoding the name and thus the structure of every ui slot, the list of design tokens and how they are used, and providing massive manually defined methods on context

9:12 AM

### is it very opinionated on how you extend, hardcoding the name and thus the structure of every ui slot, the list of design tokens and how they are used, and providing massive manually defined methods on context

**Yes, it is highly opinionated in exactly those ways.** Rather than offering a raw DOM or open-ended component tree to patch freely, DeepSeek Harness enforces a strict, declarative extension boundary through predefined slots, design tokens, and a centralized `ctx` surface.

#### Why It Is Designed This Way

* **Slot-Locked Layout:** You cannot freely wrap or reorder arbitrary core components. You must target hardcoded slot names (`settings.section`, `shell.overlay`, etc.), which binds your UI to the host's predetermined layout skeleton.
* **Token-Based Styling:** Instead of writing arbitrary global CSS overrides against internal class names, you are steered toward a fixed vocabulary of `--dsw-*` CSS variables via `ctx.theme.overrideTokens()`.
* **Fat Context (`ctx`) Object:** Because Harness runs on Cordis's service-injection model, every capability—theming, slots, state, storage, and RPC—is exposed as manually defined services and methods on `ctx`. You declare dependencies (`inject = ['theme', 'slots']`) and call those high-level APIs rather than importing internal modules directly.

#### The Core Trade-Offs

| Dimension               | Upside (Why Harness Does It)                                                                                   | Downside (What You Give Up)                                                                           |
| ----------------------- | -------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| **Hardcoded Slots**     | Plugins don't break when internal React component trees refactor; multiple plugins can share a region cleanly. | You cannot easily alter core layout hierarchy or inject UI where no slot was anticipated.             |
| **Fixed Design Tokens** | Theme overrides apply cleanly, avoid specificity wars, and automatically unload when a plugin is disabled.     | Deep structural CSS changes or custom animations on core elements require brittle workarounds.        |
| **Large ctx API**       | Strong lifecycle management (automatic cleanup on plugin reload) and clear TypeScript contracts.               | High upfront surface area to learn; you are constrained to what the core team chose to expose on ctx. |

#### Practical Escape Hatches

When the official `ctx` methods or slots feel too restrictive, developers generally work around them in two ways:

* **Broad Overlay Slots + Portals:** Inject a component into a top-level slot like `shell.overlay` and use standard React Portals (`ReactDOM.createPortal`) or DOM observation (`MutationObserver`) to mount custom UI onto unslotted elements.
* **Raw Style Injection:** Inside your plugin's `apply(ctx)` lifecycle, append a `<style>` tag to `document.head` (and remove it via `ctx.on('dispose', ...)`). This bypasses the `--dsw-*` token list while still respecting plugin hot-reloading.

If you tell me **what specific UI modification** you're running into friction with, I can tell you whether there is a native slot/API for it or show you the cleanest escape hatch.

## can you really customize it easily in the idiomatic extend not modify way wo going through its exact impl anyway if you are not building some iframes

can you really customize it easily in the idiomatic extend not modify way wo going through its exact impl anyway if you are not building some iframes

9:15 AM

### can you really customize it easily in the idiomatic extend not modify way wo going through its exact impl anyway if you are not building some iframes

 \[Highlight start\] **No—in practice, you cannot.** \[Highlight end\]  If you are doing anything beyond superficial recoloring or dropping an isolated widget into a pre-blessed slot, the "extend, don't modify" boundary breaks down fast, forcing you to read the host's exact internal implementation anyway.

Here is why that happens whenever you step outside an isolated panel or iframe:

#### 1\. Unmarked Slots Require Reading the Host Source

A slot name like `chat.input.toolbar` or `settings.section` is just a string—it tells you nothing about the surrounding flexbox/grid layout, CSS containment, z-index stacking context, or what React props (if any) the host passes into your injected component. To know where your component will actually sit or how it will behave on resize, you end up inspecting the host's bundled React tree or DOM in DevTools.

#### 2\. Design Tokens Are Semantic Aliases, Not Isolated Primitives

The `--dsw-*` tokens are heavily reused across unrelated components. Changing a surface or border token to style one area often bleeds into modals, code blocks, or sidebars you didn't intend to touch. Without reading the host's stylesheets to trace which components consume which `--dsw-*` variable, token overrides become guesswork.

#### 3\. The `ctx` Surface Only Exposes What the Core Team Anticipated

Because Cordis funnels state and actions through manually defined services on `ctx`, any UI feature that needs to read internal state, intercept a user action, or sync with an existing core view hits a wall if no `ctx` method exists for it. At that point, your only options are reverse-engineering the host's internal state stores/DOM events or modifying the host directly.

#### The Realistic Takeaway

* **Where "extend, don't modify" actually works:** Self-contained additions—a new settings tab, a standalone floating overlay, a custom slash-command drawer, or a global color palette swap.
* **Where it becomes an illusion:** Altering existing core workflows, rearranging native layout chrome, or tightly coupling new UI to existing chat/workspace state. For those, the plugin API acts less like clean decoupling and more like an extra indirection layer over the core implementation.

Are you trying to **build a custom UI on top of Harness** right now, or evaluating whether to **fork/replace the frontend** instead? If you share your goal, I can tell you which route will save you the most friction.

## how is it explored in swe academics

how is it explored in swe academics

9:17 AM

### how is it explored in swe academics

In software engineering academia, the exact friction you are describing is a classic, heavily studied architectural tension. It sits at the intersection of  \[Highlight start\] **modularity theory**, **extensibility models**, and **empirical studies of plugin ecosystems** \[Highlight end\]  (such as Eclipse, VS Code, IntelliJ, and Firefox).

Academic research frames this problem through several core concepts:

---

#### 1\. The Expression Problem & Anticipated vs. Unanticipated Evolution

In programming language and software architecture theory (notably Philip Wadler’s **Expression Problem** and David Parnas’s work on **information hiding**), researchers study how systems accommodate change without modifying existing source code:

* **Anticipated Change (Extension Points):** Frameworks like Cordis/Harness design around _anticipated_ variation—specific UI slots, CSS tokens, and `ctx` hooks predicted by the core authors.
* **Unanticipated Evolution:** Academic literature repeatedly finds that developers inevitably need _unanticipated_ extensions (altering core workflows, reading unexposed state, rearranging layout). When a system relies purely on explicit extension points, unanticipated changes force developers either to abandon the plugin boundary (forking) or break encapsulation via internal workarounds.

---

#### 2\. White-Box vs. Black-Box Frameworks (and the "Grey-Box" Reality)

Classic object-oriented and component framework research (e.g., Ralph Johnson & Brian Foote’s _Designing Reusable Classes_) categorizes extensibility into two poles:

* **Black-Box Extensibility:** You extend the system solely through published interfaces (`ctx`, slots, tokens) without knowing how the host works internally.
* **White-Box Extensibility:** You extend the system by subclassing, patching, or directly manipulating internal structures, requiring deep knowledge of the host's implementation.
* **The Empirical Finding ("Grey-Box" Drift):** Studies of real-world plugin architectures show that pure black-box UI extensibility rarely scales to deep customization. Instead, ecosystems drift into **grey-box** usage: plugins declare formal extension points on paper, while plugin authors routinely reverse-engineer host internals, inspect DOM trees, or rely on undocumented side effects to achieve the UI behavior they actually want.

---

#### 3\. Architectural Erosion & Implicit Coupling ("Dependency on Internals")

Researchers studying large plugin ecosystems (such as Eclipse RCP, WordPress, and browser extensions) measure how plugins couple to their hosts:

* **Syntactic vs. Semantic Coupling:** Even if a plugin only calls official APIs (low syntactic coupling), it still suffers from **semantic and spatial coupling**—assuming a slot sits inside a specific flex container, or assuming a design token only styles a background.
* **Internal API Usage:** Empirical studies (e.g., Businge et al. on Eclipse plugins) consistently show that a high percentage of third-party plugins bypass official extension APIs to call internal/private packages (`internal.*`) because the official extension surface is too narrow for real UI customization.
* **The Fragile Base Class / Host Problem:** Once plugins rely on undocumented layout assumptions or internal state shapes, the host can no longer refactor its UI freely without breaking the ecosystem—defeating the original purpose of the strict plugin boundary.

---

#### 4\. Separation of Concerns vs. Cross-Cutting UI Concerns

Aspect-Oriented Software Development (AOSD) and UI architecture literature point out that **UI layout, styling, and user workflows are cross-cutting concerns**:

* Unlike backend business logic (which cleanly decomposes into discrete services), visual presentation and interaction flow cut across multiple components simultaneously.
* Trying to encapsulate cross-cutting UI concerns behind rigid slot trees and token lists creates **tangling and scattering**: a single cohesive UX change has to be split across multiple disjoint slots, CSS overrides, and state listeners, forcing the plugin author to mentally reconstruct the host's entire rendering pipeline.

---

#### Summary of the Academic Consensus

Software engineering research largely validates your intuition: **"Extend, don't modify" (the Open-Closed Principle) is not a universal law—it is a prediction bet.** It only works cleanly along the exact axes of change the original architects anticipated. The moment UI customization steps outside isolated widgets (like iframes or standalone panels) into core interaction flows, strict slot-and-context architectures impose high cognitive overhead without actually isolating the plugin author from the host's implementation details.

If you're interested, we can explore:

* **Alternative UI extensibility models** studied in SWE (e.g., headless UI primitives, AST/component-tree transformations, or micro-frontend/iframe isolation)
* **Specific empirical papers** on plugin ecosystem evolution (e.g., VS Code, Eclipse, or web extension architectures)

## what do ppl say

what do ppl say

9:18 AM

### what do ppl say

Developer reactions split sharply into two camps depending on whether they are **using AI ("Creator mode") to build plugins** or **writing deep UI customizations by hand**.

---

#### 1\. What DeepSeek Harness Users Say

* **Praised for Self-Modifying AI ("Creator Mode"):** Users on r/DeepSeek and reviewers testing DSH against closed harnesses like Claude Code highlight that the strict Cordis contract is specifically built so an LLM can safely write, hot-load, and cleanly revert plugins at runtime without corrupting the app. Systems commentators refer to Cordis as an **"agent microkernel"**—rigid boundaries make automated A/B testing and rollback provable. [](https://x.com/nateherk/article/2091669829883138512)
* **Friction on API Churn & Surface Area:** In community discussions on r/DeepSeek, opinions are mixed on the developer experience: while commenters note the underlying Cordis runtime is mature (ported from the Koishi ecosystem), they point out that the DSH API surface itself is early (`0.1.0`) and unstable.
* **Workarounds in Real Community Plugins:** Authors of community UI plugins like [dsh-ui-appearance](https://github.com/deepseek-ai/deepseek-harness/discussions/4353) and deepseek-harness-themes stick to `ctx.theme.overrideTokens()` and `settings.general.item` for themes, but notably had to engineer around host CSS quirks (such as avoiding `backdrop-filter` to prevent containing-block layout side effects). [](https://github.com/deepseek-ai/deepseek-harness/discussions/4353)

---

#### 2\. What Broader Developer Communities Say (VS Code, Obsidian, Slot Systems)

Developers discussing similar slot-and-context UI architectures (like VS Code, Obsidian, and component design systems) consistently echo your exact frustration:

* **"Illusion of Extensibility":** On [Hacker News](https://news.ycombinator.com/item?id=48214976) and [r/webdev](https://www.reddit.com/r/webdev/comments/zh43hf/vscode%5Fupdate%5Fbreaks%5Fui%5Fcustomization%5Fextensions/), developers frequently complain that locked-down UI extension APIs force everyone into identical-looking sidebar panels and webviews. When users want real layout changes, they inevitably resort to DOM-patching hacks (like VS Code's _Customize UI_ or _Custom CSS and JS Loader_) that break on every host update.
* **The "Inner-Platform Effect":** On [Stack Overflow](https://stackoverflow.com/questions/2818415/what-are-the-advantages-and-disadvantages-of-plug-in-based-architecture), one commenter warns that heavy plugin architectures with massive manually defined context APIs often suffer from **second-system syndrome**—recreating a rigid, under-documented mini-framework on top of the language/DOM that still leaks host internals. [](https://stackoverflow.com/questions/2818415/what-are-the-advantages-and-disadvantages-of-plug-in-based-architecture)
* **Why Hosts Still Refuse Open UI Patching:** Maintainers and senior devs on r/vscode and [r/gameenginedevs](https://www.reddit.com/r/gameenginedevs/comments/1qlx8in/does%5Fa%5Fplugin%5Fsystem%5Fhave%5Fany%5Fdisadvantages/) argue the opposite trade-off: if you let plugins freely monkey-patch the component tree or CSS, the core team becomes paralyzed and can never refactor the UI without breaking third-party plugins. [](https://www.reddit.com/r/gameenginedevs/comments/1qlx8in/does%5Fa%5Fplugin%5Fsystem%5Fhave%5Fany%5Fdisadvantages/)

---

#### The Consensus

Practitioners generally view strict slot/token architectures like DSH's as **optimized for the host maintainer and for AI-generated micro-plugins**, not for human frontend engineers trying to deeply reshape the UX. If you want a cohesive, bespoke UI without fighting hardcoded slots, the common developer advice is to **fork the frontend or build a standalone client against the backend/ACP SDK** rather than treating the plugin API as a full UI framework.

Would you like to look at **building a custom frontend against DSH's TypeScript/ACP SDK** instead, or inspect **how existing community UI plugins structure their code**?

+10

* [](https://github.com/deepseek-ai/deepseek-harness/discussions/4353)  
GitHub  
A fully customizable appearance plugin for DeepSeek ...  
It is designed to let you completely customize the look and feel of Harness … 6 fully customizable color roles — accent, backgroun...
* [](https://www.youtube.com/watch?v=kFvEReALJL8)  
YouTube·Owain Lewis  
I Tested DeepSeek Agent Harness Against Codex and Claude ...  
The DeepSeek Agent Harness is an extensible AI tool that allows customization of its UI and functionality through plugins, contras...  
13:27
* [](https://x.com/nateherk/article/2091669829883138512)  
X  
I Spent 100 Hours Testing Deepseek Harness vs. Claude Code  
Creator mode can build an agent preset, modify the UI, create a plugin, or turn a problem from the current session into a permanen...

Show all

## what do ppl say on archi

what do ppl say on archi

9:18 AM

### what do ppl say on archi

On the architectural side, software architects and systems engineers dissect DeepSeek Harness's Cordis foundation as a deliberate **capability-seam and microkernel architecture**—praising its formal guarantees for runtime self-modification while critiquing the gap between its "everything is a plugin" slogan and what is actually swappable. [](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/architecture.md)

---

#### 1\. "Everything is a Plugin" vs. Named Swap Points

* **Predefined Seams, Not Arbitrary Composition:** In an architectural teardown on [DeepInfra](https://deepinfra.com/blog/deepseek-harness-review), reviewers note that "everything is a plugin" actually means the host defines **named swap points** (seams) with shipped implementations you select in configuration, rather than allowing free-form restructuring. [](https://deepinfra.com/blog/deepseek-harness-review)
* **Constraints as a Feature:** Systems engineers writing about plugin architectures on [DEV Community](https://dev.to/arcanis/plugin-systems-when-why-58pp) emphasize that a plugin architecture is fundamentally a mechanism to **add constraints** to a codebase—forcing extensions through predefined core hooks so the core remains evolvable without breaking consumers. [](https://dev.to/arcanis/plugin-systems-when-why-58pp)
* **Asymmetric Extensibility:** Architects reviewing DeepSeek Harness's architecture observe that the backend seams (swapping LLM providers, subagent routers, session persistence backends, or sandboxed shells) are genuinely decoupled, whereas the frontend UI relies on structural layout slots that are far more rigid. [](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/architecture.md)

---

#### 2\. Formal Guarantees for Self-Evolving Agents ("Spatiotemporal Composability")

* **Provable Rollback Over Developer Ergonomics:** AI systems researchers analyzing Cordis on [X](https://x.com/zhengyaojiang/status/2088362370213216260?lang=en) point out that the strict contract model—explicit dependency injection (`inject`), isolated scopes, and automatic effect disposal—exists to give **theoretical guarantees that a running harness can safely add, A/B test, and cleanly revert a component** without leaving orphaned state or historical residue. [](https://x.com/zhengyaojiang/status/2088362370213216260)
* **The LLM Context Leak Caveat:** That same architectural critique notes a fundamental flaw in the formalism: Cordis assumes module independence and acyclicity, which hold programmatically in the UI/service graph, **but break down once an LLM is in the loop**, because the shared prompt/context window creates implicit global dependencies where "everything ends up depending on everything else". [](https://x.com/zhengyaojiang/status/2088362370213216260)

---

#### 3\. Plugin Slots vs. Configuration & Forking

* **Slots Prevent Flag Bloat, Not Coupling:** Frontend architects discussing `<PluginSlot />` systems on [Open edX](https://discuss.openedx.org/t/plugin-slots-vs-configuration/13009) argue that UI slots are architecturally superior to adding hundreds of boolean configuration flags to core components, because they keep custom code out of the core repository.
* **The Microkernel Tax:** However, architectural reviews of DeepSeek Harness and [Jimmy Song's architecture notes](https://jimmysong.io/blog/deepseek-harness-plugin-experience/) highlight the "microkernel tax": pushing everything into layered profiles (`web`, `headless`, `acp`), `cordis.patch.yml` overrides, and `ctx.*` services creates high cognitive overhead and indirection when a team simply wants to own and customize the user interface. [](https://www.mindstudio.ai/blog/deepseek-harness-plugin-architecture)

---

#### Architectural Bottom Line

From an architecture standpoint, DSH's Web UI is **not** designed as a general-purpose frontend framework for building bespoke user experiences. It is designed as a **verifiable, hot-swappable control plane** optimized for:

1. Safe runtime mutation by an AI agent (`Creator mode`), and
2. Zero-merge-conflict upstream upgrades for teams adding isolated tools or themes. [](https://www.youtube.com/watch?v=9F9x3MufdMQ)

If your architectural requirement is deep UX control rather than runtime plugin hot-swapping, architects recommend treating `dsh` strictly as a **headless/ACP backend service** and building a dedicated frontend client on top of its SDK. [](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/architecture.md)

Would you like to examine **how DSH's headless/ACP separation works** for building a standalone frontend, or compare **Cordis's slot/context model against other extensible UI architectures** (like VS Code or Backstage)?

+6

* [](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/architecture.md)  
GitHub  
deepseek-harness/docs/architecture.md at master · deepseek-ai/deepseek-harness · GitHub  
DeepSeek Harness Architecture: Cordis framework composes plugin trees from ordered layers—profiles (web, headless, sdk, and patcha...
* [](https://x.com/zhengyaojiang/status/2088362370213216260)  
X·zhengyaojiang  
Had a look at Cordis, the theory behind DeepSeek Harness's ...  
It's basically a theory ・ theoretical guarantees that your harness can safely remove a ・ your harness can safely remove a componen...
* [](https://www.mindstudio.ai/blog/deepseek-harness-plugin-architecture)  
MindStudio  
DeepSeek Harness Explained: The Plugin Architecture Behind Super Agent | MindStudio  
MIT-licensed open-source coding agent framework … tool registry, router, session log—is. Super Agent uses DSH plugins, code gate, ...

Show all

# how do you customize deepseek harness backend in code

To customize the **DeepSeek Harness (DSH)** backend in code, you  \[Highlight start\] write a **TypeScript plugin** using the **Cordis** framework and mount it via a YAML patch overlay \[Highlight end\] . Because DSH follows an "everything is a plugin" architecture, backend components like tools, model adapters, session logs, and the agent loop itself are swappable Cordis plugins rather than hardcoded core files. [](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/architecture.md)

### 1\. Set Up Your Plugin Environment

If you are developing locally against the DeepSeek Harness repository, clone and build the workspace first: [](https://www.sitepoint.com/deepseek-harness-developer-preview/)

bash

```
git clone https://github.com/deepseek-ai/deepseek-harness.git
cd deepseek-harness
pnpm install
pnpm run build

```



Create a directory for your custom plugin (for example, `scratch-plugin/src`) and add a `tsconfig.json` that extends the root config so TypeScript resolves `@deepseek-ai/cordis` types: [](https://github.com/deepseek-ai/deepseek-harness/discussions/4803)

json

```
{
  "extends": "../tsconfig.base.json",
  "compilerOptions": {
    "composite": false,
    "declaration": false,
    "noEmit": true
  },
  "include": ["src"]
}

```



### 2\. Write a Custom Backend Plugin

A Cordis plugin is a TypeScript module that exports a `name` and an `apply(ctx)` function. DSH passes a shared Cordis `Context` object (`ctx`) into `apply`, which you use to register tools, listen to lifecycle events, or provide/replace backend services. [](https://deepseek-harness.github.io/deepseek-harness/en/develop/basic/)

Create `scratch-plugin/src/my-plugin.ts`:

You can define your plugin in `scratch-plugin/src/my-plugin.ts` using `@deepseek-ai/cordis` to hook into lifecycle events, register background tasks, or inject services. (For the full sample plugin code structure, consult the project files or tutorial references). [](https://deepseek-harness.github.io/deepseek-harness/en/develop/basic/)

#### 3\. Choose the Right Plugin Pattern

Depending on your customization depth, Cordis supports three plugin shapes: [](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/cordis-tutorial/01-first-plugin.md)

* **Function Plugin (`export function apply(ctx)`):** Ideal for registering tools, handling events, or adding middleware without exposing a new public API.
* **Service Subclass (`class MyService extends Service`):** Best for replacing core backend capabilities like file providers, subprocess runners, or model adapters via dependency injection.
* **Object Plugin (`export const plugin = { name, apply }`):** Used to bundle multiple inline sub-plugins or configuration schemas together. [](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/cordis-tutorial/index.md)

#### 4\. Mount Your Plugin via Configuration Overlay

DSH loads its plugin tree through layered YAML configurations. Create a configuration patch (`scratch-plugin/cordis.yml`) pointing to your plugin file: [](https://www.mindstudio.ai/blog/deepseek-harness-plugin-architecture)

yaml

```
- insert:
    - id: custom-backend
      name: '/absolute/path/to/deepseek-harness/scratch-plugin/src/my-plugin.ts'

```



_To disable or override existing built-in backend plugins, target their plugin ID in `cordis.patch.yml` and set `disabled: true`._ [](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/architecture.md)

#### 5\. Run and Verify

Start DSH with the `--patch` flag to apply your overlay to the chosen profile (`web`, `headless`, `sdk`, or `acp`): [](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/architecture.md)

bash

```
pnpm dsh web --patch ./scratch-plugin/cordis.yml

```



* **Persistent Installation:** Register your plugin permanently by placing its entry into `$DSH_HOME/profiles/<profile>/cordis.patch.yml` or packaging it as an npm bundle with a `dsh.bundle` field in `package.json`.
* **Inspecting the Tree:** Run the DSH configuration dump command to verify that your plugin loaded in the expected order. [](https://deepseek-harness.github.io/deepseek-harness/en/guide/providers)

If you'd like, let me know what specific **backend capability** you want to build or override—such as a **custom model-callable tool**, a **custom LLM provider**, or a **modified agent loop**—and I can write the exact TypeScript code for it.

AI can make mistakes, so double-check responses 

* [](https://www.youtube.com/watch?v=rE9WXccdtsw&t=16)  
YouTube·Julian Goldie Agency  
Customize any software interface with this Deepseek Harness ...  
Aug 30, 2026 — To disable a plugin, open \`cordis.patch.y\` in a text editor, add the plugin's ID, and then add an indented line that says \`disable...  
1m
* [](https://deepseek-harness.github.io/deepseek-harness/en/guide/providers)  
![](https://encrypted-tbn1.gstatic.com/faviconV2?url=https://deepseek-harness.github.io&client=AIM&size=32&type=FAVICON&fallback_opts=TYPE,SIZE,URL)  
GitHub Pages documentation  
Configure models | DeepSeek Harness  
DeepSeek Harness: Settings → Models configures DeepSeek, third-party providers (\`anthropic\`, \`openai\`, \`moonshotai\`, \`zai\`), and c...
* [](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/architecture.md)  
GitHub  
deepseek-harness/docs/architecture.md at master - GitHub  
November 27, 2026 — dsh-web-app adds the browser application, dsh-headless adds a one-shot runner with no server, --patch overlays.

Show all

# how do you customize deepseek harness backend in code

8:36 PM

### how do you customize deepseek harness backend in code

You customize the **DeepSeek Harness (DSH)** backend in code by writing **TypeScript/JavaScript plugins** built on its **Cordis** microkernel runtime (`@deepseek-ai/cordis`) and wiring them into a profile configuration. Because DSH follows an "everything is a plugin" architecture, you extend or replace backend capabilities—such as tools, middleware hooks, model adapters, and the agent loop—without modifying core source files. [](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/cordis-tutorial/index.md)

#### 1\. Build a Custom Backend Plugin

In DSH, a backend plugin is a TypeScript module that exports an `apply(ctx, config)` function and declares any required host services via an `inject` array. Cordis automatically handles dependency resolution and tracks registrations so resources clean up cleanly when a plugin reloads. [](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/cordis-tutorial/01-first-plugin.md)

* **Create a custom tool.** Use `defineTool` from `@deepseek-ai/dsh-tools` and register it onto the `tools` service inside `apply(ctx)`. [](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/extensions/tool-cordis/src/index.ts)
* **Declare service dependencies.** Export `export const inject = ['tools']` (or other services like `'agents'` or `'cordisInspect'`) so Cordis waits until those backend services mount before running your plugin. [](https://rits.shanghai.nyu.edu/ai/deepseek-harness-cordis-everything-is-a-plugin/)
* **Intercept events with middleware.** Use `ctx.on()` or `ctx.effect()` to hook into lifecycle events (such as guarding shell commands before execution) using Cordis's `waterfall`, `serial`, or `parallel` event modes. [](https://www.youtube.com/watch?v=9F9x3MufdMQ)

typescript

```
import type { Context } from '@deepseek-ai/cordis'
import { defineTool } from '@deepseek-ai/dsh-tools'

export const name = 'my-backend-plugin'
export const inject = ['tools']

export function apply(ctx: Context) {
  // Register a custom backend tool
  ctx.effect(() => {
    return ctx.tools.register(
      defineTool({
        name: 'check_deployment_status',
        description: 'Checks the current staging deployment status.',
        parameters: {
          type: 'object',
          properties: {
            service: { type: 'string' },
          },
          required: ['service'],
        },
        async execute({ service }) {
          return { status: 'healthy', service }
        },
      })
    )
  })
}

```



_For full type definitions and step-by-step examples, see the official DeepSeek Harness Cordis Tutorial._

#### 2\. Swap Core Backend Components

Because the agent runtime is composed of swappable Cordis services, you can override fundamental backend behavior by mounting alternative plugins: [](https://teamorouter.com/blogs/dsh-plugin-architecture-cordis)

* **Replace the agent loop.** The default `dsh-agent-loop` handles standard model requests, tool dispatch, and session persistence. If you need custom state machines or non-standard execution flows, disable the default loop and mount your own `Agent` implementation. [](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/core/agent-loop/README.md)
* **Add custom LLM providers.** Configure OpenAI-compatible or Anthropic-compatible endpoints programmatically or via settings to route requests to self-hosted models or custom proxies. [](https://www.youtube.com/watch?v=tp9LGHeOia8&t=181)
* **Bootstrap via Creator Mode.** If you want DSH to scaffold the boilerplate for you, switch to **Creator Mode** in the UI and describe the backend tool or hook you need. The harness will generate the plugin files, install them, and verify them against the live runtime. [](https://www.youtube.com/watch?v=1ePouMEPyrQ)

#### 3\. Load and Configure Plugins via Code/CLI

DSH organizes backend setups into **profiles** (such as `web` or `sdk`), stored in `$DSH_HOME/profiles/<profile>/cordis.patch.yml`. [](https://github.com/deepseek-ai/deepseek-harness/blob/master/python/sdk/README.md)

* **Edit `cordis.patch.yml`.** Add your custom plugin package or local path to mount it, or set `disabled: true` under an existing plugin ID to strip out built-in backend features.
* **Install via CLI.** Add local directories, npm packages, or Git repositories directly to a profile using the DeepSeek Harness CLI:  
bash  
```  
# Add a plugin to the web profile  
dsh plugin --profile web add ./path/to/my-backend-plugin  
# Start the server with a custom patch file  
dsh web --patch ./cordis.patch.yml  
```  

* **Embed programmatically via SDKs.** If you are driving the backend from Python or TypeScript, initialize `DeepSeekHarness` with an isolated `dsh_home` directory pointing to your customized `sdk` profile. Check the DeepSeek Harness Python SDK Docs for programmatic session control. [](https://www.orcarouter.ai/blog/deepseek-harness-plugins)

If you'd like to dive deeper into a specific implementation, let me know:

* **What backend behavior** you want to build or override (e.g., a custom tool, command/file guard middleware, model adapter, or a custom agent loop)
* **Which runtime interface** you are targeting (Web UI server, Electron desktop app, or the Python/TypeScript SDK)

I can provide a complete, working code template and `cordis.patch.yml` setup for your exact use case.

+16

* [](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/extensions/tool-cordis/src/index.ts)  
GitHub  
deepseek-harness/packages/extensions/tool  
Read-only Host and Client runtime API discovery for plugin development. 'tool-cordis' export const inject = \['tools', Register run...
* [](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/cordis-tutorial/01-first-plugin.md)  
GitHub  
deepseek-harness/docs/cordis-tutorial/01-first-plugin.md at master  
a Cordis plugin module named-exports an apply function. When Cordis loads it, it calls apply with a context — the ctx object throu...
* [](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/cordis-tutorial/index.md)  
GitHub  
deepseek-harness/docs/cordis-tutorial/index.md at master - GitHub  
Type annotations describe values without changing runtime behavior: It vanishes at runtime, so a plugin file that needs. It genera...

Show all

## how do you replace the agent

how do you replace the agent

8:48 PM

### how do you replace the agent

You replace the agent in DeepSeek Harness (DSH) by **disabling the built-in `@deepseek-ai/dsh-agent-loop` plugin** in your profile configuration and **mounting your own Cordis plugin** that registers a custom `AgentFactory` onto the `ctx.agents` registry (`AgentRegistry`). [](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/core/agent-loop/README.md)

Because all UI components, tools, and session logs depend on the abstract `dsh-agent` package's events and services rather than the default loop implementation, swapping the loop preserves the rest of the harness. [](https://medium.com/@kaliarch/deepseek-harness-when-the-agent-loop-itself-becomes-a-plugin-7fad0aa9de1c)

---

#### Step 1: Implement a Custom Agent Plugin

In DSH, `AgentRegistry` admits **one active `AgentFactory`** per runtime. Your custom plugin must inject the `'agents'` service (and any optional services like `'tools'` or `'sessions'`), register your factory inside `ctx.effect()`, and emit the standard `agent/*` lifecycle events so the UI and session log stay in sync. [](https://github.com/deepseek-ai/deepseek-harness/discussions/7245)

typescript

```
import type { Context } from '@deepseek-ai/cordis'
import type { AgentFactory, AgentHandle, CreateAgentOptions } from '@deepseek-ai/dsh-agent'

export const name = 'my-custom-agent-loop'
export const inject = ['agents', 'tools'] // Add 'sessions' or model services as needed

export function apply(ctx: Context) {
  const customFactory: AgentFactory = {
    async create(options: CreateAgentOptions): Promise<AgentHandle> {
      const abortController = new AbortController()

      // 1. Run your custom orchestration, state machine, or external CLI/ACP bridge
      const runLoop = async () => {
        // Use ctx.tools.execute(...) to dispatch harness tools
        // Emit agent/* events (e.g., streamed text, tool calls) to update the UI/session
      }

      // Start execution asynchronously
      const done = runLoop()

      // 2. Return an AgentHandle for cancellation and teardown
      return {
        sessionId: options.sessionId,
        done,
        async dispose() {
          abortController.abort()
        },
      }
    },

    async resume(sessionId: string): Promise<AgentHandle> {
      // Load persisted state from session storage and restart your loop
      return this.create({ sessionId })
    },
  }

  // 3. Register your factory as a reversible Cordis effect
  ctx.effect(() => {
    return ctx.agents.registerFactory(customFactory)
  })
}

```



_Review the [dsh-agent-loop README](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/core/agent-loop/README.md) and the DeepSeek Harness Architecture Docs for the exact `AgentHandle`, inbox splice, and event contracts._

---

#### Step 2: Swap the Plugin in `cordis.patch.yml`

Because `AgentRegistry` only accepts a single factory, you must explicitly disable the default `@deepseek-ai/dsh-agent-loop` row before mounting yours. [](https://github.com/deepseek-ai/deepseek-harness/discussions/7245)

1. **Install your plugin** into your target profile (e.g., `web`, `headless`, or `sdk`):  
bash  
```  
dsh plugin --profile web add ./path/to/my-custom-agent-loop  
```  

2. **Edit `$DSH_HOME/profiles/<profile>/cordis.patch.yml`** (or pass a custom patch via `--patch`) to disable the built-in loop and enable your replacement:  
yaml  
```  
# Disable the default "call model, run tools, repeat" loop
- id: agent-loop  
  name: '@deepseek-ai/dsh-agent-loop'  
  disabled: true  
# Mount your replacement agent loop plugin
- id: custom-agent-loop  
  name: my-custom-agent-loop  
  config:  
    # Optional custom configuration passed to apply(ctx, config)  
    maxSteps: 20  
```  

3. **Launch the harness** with your patched profile: [](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/architecture.md)  
bash  
```  
dsh web --profile web  
```  


---

#### Common Alternatives to a Full Replacement

Before writing a full `AgentFactory` from scratch, verify whether a lighter hook fits your goal:

* **System prompt or active plugin changes only:** Use [dsh-custom-mode](https://github.com/deepseek-ai/deepseek-harness/discussions/7078) or a preset patch to swap `prompt.md` and toggle tools per session without replacing the execution engine. [](https://github.com/deepseek-ai/deepseek-harness/discussions/7078)
* **Wrapping an external coding agent (e.g., Claude Code, Codex, or ACP):** Check community implementations like `dsh-loop-engine` or [ACP middleware patterns](https://discuss.ai.google.dev/t/can-deepseek-harness-replace-its-agent-loop-with-agy-acp-under-a-personal-plan/204265?gl=us) that bridge stdio/JSON-RPC processes into DSH's session projection. [](https://github.com/deepseek-ai/deepseek-harness/discussions/7245)

If you'd like specific code for your implementation, tell me:

* **What your custom agent is doing** (e.g., a custom multi-step state machine, calling a local Python/HTTP backend, or wrapping an external CLI agent)
* **Whether you need session persistence and UI streaming** wired into the DSH web/desktop interface

I can write out the exact event emissions and `ctx.tools` / `ctx.sessions` wiring for that architecture.

+3

* [](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/core/agent-loop/README.md)  
GitHub  
deepseek-harness/packages/core/agent-loop/README.md at ...  
dsh-agent-loop creates fresh agents or resumes persisted sessions, then drives each turn through model requests, streamed response...
* [](https://medium.com/@kaliarch/deepseek-harness-when-the-agent-loop-itself-becomes-a-plugin-7fad0aa9de1c)  
Medium·kaliarch  
DeepSeek Harness: When the Agent Loop Itself Becomes a ...  
Adding a capability should mean placing a new plugin next to existing ones, never touching the heart. The result is that dsh ships...
* [](https://github.com/deepseek-ai/deepseek-harness/discussions/7245)  
GitHub  
Support runtime agent-loop engine switching: the ... - GitHub  
It adds a Settings-page picker for the agent loop engine: the built-in in-process loop, plus hosted claude-code , codex , pi , and...

Show all

## why do ppl replace the agent

why do ppl replace the agent

8:53 PM

### why do ppl replace the agent

People replace the default `dsh-agent-loop` in DeepSeek Harness (DSH)  \[Highlight start\] because **the built-in loop is a generic, single-agent ReAct ("call model, execute tools, repeat") engine** that cannot handle specialized orchestration, external agent runtimes, or strict deterministic workflows out of the box \[Highlight end\] .

Because DSH separates the execution engine (`dsh-agent-loop`) from the UI, permissions, session storage, and tool ecosystem, developers swap the loop when they want to keep DSH's frontend and sandboxed tools while changing _how_ decisions are made:

#### 1\. Bridging External Agents & Subscriptions (ACP / CLI Wrappers)

* **Using existing coding subscriptions:** Many developers already pay for fixed-tier plans (such as Claude Code, Codex CLI, or Cursor/Antigravity) rather than raw pay-per-token APIs. They write an adapter loop using the **Agent Client Protocol (ACP)** or stdio/JSON-RPC to route DSH's UI and session logs into an external agent CLI.
* **Comparing agents side-by-side:** Teams replace the loop to evaluate different third-party agent engines inside the exact same DSH environment, toolset, and workspace.

#### 2\. Custom Multi-Agent & Graph Orchestration

* **Deterministic state machines:** A standard ReAct loop lets the LLM freely decide every next step, which can drift on complex tasks. Developers swap in graph-based or finite-state workflows (like Plan → Code → Test → Review loops) where transitions are enforced in code rather than left to model discretion.
* **Specialized sub-agent routing:** Instead of one monolithic prompt, a custom loop can act as a router—dispatching planning to a reasoning model, file edits to a fast coding model, and code review to a separate isolated context window.

#### 3\. Domain-Specific Context & Memory Management

* **Custom context compaction:** The default loop handles conversation history and compaction generically. For massive codebases or long-running autonomous tasks, engineers replace the loop to implement custom AST-aware pruning, vector retrieval, or sliding-window memory rules before every LLM call.
* **Non-standard model pipelines:** If a workflow requires custom speculative decoding, ensemble voting across multiple LLMs, or human-in-the-loop approval gates between specific reasoning steps, replacing the loop gives full control over the turn lifecycle.

#### 4\. Integrating Existing Python/Enterprise Backends

* **Reusing legacy agent frameworks:** Organizations that already built complex orchestration in **LangGraph, CrewAI, AutoGen, or custom Python microservices** replace `dsh-agent-loop` with a thin TypeScript proxy. This lets them expose their existing backend logic through DSH's web/desktop UI, file diff viewer, and terminal sandbox without rewriting their core AI logic in TypeScript.

If you are deciding whether to replace the loop for your project, let me know:

* **Your primary goal** (e.g., connecting an external CLI/subscription, enforcing a strict multi-step workflow, or hooking up an existing Python backend)
* **Whether you still want to use DSH's built-in tools** (file editing, terminal, browser) or bring your own

I can tell you if a full agent replacement is necessary or if a lighter DSH plugin/hook will solve it with less code.

## example

example

8:55 PM

### example

Here is a complete, real-world example of replacing `dsh-agent-loop` with a **deterministic Plan → Code → Verify agent** in TypeScript.

Instead of letting a single LLM loop freely forever, this custom agent enforces three explicit phases in code while still using DSH's built-in tools (`ctx.tools`) and updating the DSH Web/Desktop UI (`ctx.emit`).

---

#### 1\. The Custom Agent Plugin (`index.ts`)

Create a directory `./my-plan-code-agent` with a `package.json` (`"main": "index.ts"`) and this `index.ts` file:

typescript

```
import type { Context } from '@deepseek-ai/cordis'
import type { AgentFactory, AgentHandle, CreateAgentOptions } from '@deepseek-ai/dsh-agent'

export const name = 'plan-code-verify-agent'
export const inject = ['agents', 'tools', 'models'] // Inject DSH's core services

export interface Config {
  maxRetries: number
}

export function apply(ctx: Context, config: Config = { maxRetries: 2 }) {
  const factory: AgentFactory = {
    async create(options: CreateAgentOptions): Promise<AgentHandle> {
      const abortController = new AbortController()
      const { sessionId } = options

      // Helper to stream status updates directly to the DSH Web/Desktop UI
      const sendUiMessage = (text: string) => {
        ctx.emit('agent/message', {
          sessionId,
          role: 'assistant',
          content: text,
        })
      }

      const runWorkflow = async () => {
        try {
          // --- PHASE 1: PLAN (Read-only model call) ---
          sendUiMessage('### Phase 1: Generating implementation plan...\n')
          const planResponse = await ctx.models.chat({
            messages: [
              { role: 'system', content: 'You are a software architect. Output a concise, step-by-step plan.' },
              { role: 'user', content: options.prompt ?? 'Inspect the workspace.' },
            ],
            signal: abortController.signal,
          })
          sendUiMessage(`${planResponse.content}\n\n`)

          // --- PHASE 2: EXECUTE (Model + DSH File/Shell Tools) ---
          sendUiMessage('### Phase 2: Applying changes...\n')
          const codeResponse = await ctx.models.chat({
            messages: [
              { role: 'system', content: 'Execute the following plan using available tools.' },
              { role: 'user', content: `Plan:\n${planResponse.content}` },
            ],
            tools: ctx.tools.list(), // Expose DSH's built-in edit/bash tools
            signal: abortController.signal,
          })

          // Dispatch any tool calls the model requested through DSH's permission/sandbox layer
          for (const call of codeResponse.toolCalls ?? []) {
            if (abortController.signal.aborted) return
            const result = await ctx.tools.execute(call.name, call.arguments, { sessionId })
            sendUiMessage(`*Ran \`${call.name}\`*\n`)
          }

          // --- PHASE 3: DETERMINISTIC VERIFY (Hardcoded test runner) ---
          sendUiMessage('### Phase 3: Running automated verification...\n')
          for (let attempt = 1; attempt <= config.maxRetries; attempt++) {
            // Directly invoke DSH's built-in bash tool without asking the LLM first
            const testResult = await ctx.tools.execute(
              'bash',
              { command: 'npm test' },
              { sessionId }
            )

            if (testResult.exitCode === 0) {
              sendUiMessage('All tests passed!')
              break
            }
            sendUiMessage(`Attempt ${attempt} failed. Output:\n\`\`\`\n${testResult.stderr}\n\`\`\`\n`)
          }
        } catch (err: any) {
          if (!abortController.signal.aborted) {
            sendUiMessage(`Agent workflow error: ${err.message}`)
          }
        } finally {
          // Notify DSH that this turn is finished so the UI input box unlocks
          ctx.emit('agent/idle', { sessionId })
        }
      }

      return {
        sessionId,
        done: runWorkflow(),
        async dispose() {
          abortController.abort()
        },
      }
    },

    async resume(sessionId: string): Promise<AgentHandle> {
      return this.create({ sessionId })
    },
  }

  // Register this factory as the sole agent engine
  ctx.effect(() => ctx.agents.registerFactory(factory))
}

```



---

#### 2\. Wire It Into `cordis.patch.yml`

Register your local plugin and turn off the default loop in `$DSH_HOME/profiles/web/cordis.patch.yml`:

yaml

```
# 1. Disable the built-in ReAct loop
- id: agent-loop
  name: '@deepseek-ai/dsh-agent-loop'
  disabled: true

# 2. Mount your custom state-machine agent
- id: custom-agent
  name: ./my-plan-code-agent
  config:
    maxRetries: 3

```



---

#### 3\. Run It

Start the DSH server using your patched profile:

bash

```
dsh web --profile web

```



When you type a prompt in the browser, DSH still uses its normal UI, workspace permissions, and `bash`/file tools—but instead of an open-ended loop, it strictly executes **Plan → Code → `npm test`**.

Would you like to see a different pattern instead, such as:

* **Wrapping an external CLI/ACP agent** (e.g., piping prompts to Claude Code or Codex CLI over `child_process` stdio)
* **Forwarding turns to a Python FastAPI/LangGraph server** over HTTP/SSE

Let me know which architecture matches what you want to build, and I can share that exact template.

## real world example

real world example

8:55 PM

### real world example

In actual production and community projects, developers rarely write a brand-new loop from scratch just for fun—they replace `dsh-agent-loop` to solve concrete architectural problems. Here are **three documented real-world examples** of how DeepSeek's own team and the open-source community replace the agent loop:

---

#### 1\. DeepSeek's Own "Super Agent" (Router + Parallel Worker Loop)

DeepSeek built **Super Agent**—an autonomous, always-on coding agent that monitors GitHub issues and chat channels—entirely as a set of DSH plugins rather than forking the codebase. [](https://www.youtube.com/watch?v=frQqgYRDnAc)

* **Why they replaced the loop:** A standard single-session ReAct loop gets bogged down by context bloat when handling multiple concurrent GitHub issues, and loses state if a local terminal closes. [](https://www.youtube.com/watch?v=frQqgYRDnAc)
* **How it works:** They replaced the monolithic `dsh-agent-loop` with a **lightweight router loop** paired with **isolated worker agents**. When a GitHub webhook or chat message arrives, the router loop schedules tasks and spawns isolated sub-sessions (`ctx.agents.create()`) for each coding task. Each worker gets a clean context window to edit files and run tests, then reports its summary back to the router. [](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/core/agent-loop/README.md)

---

#### 2\. The ACP / External Subscription Bridge (Wrapping Claude Code, Codex, or AGY)

One of the most common community replacements is swapping DSH's loop for an **Agent Client Protocol (ACP) bridge**—such as wrapping `claude-code`, `codex`, or `agy acp`. [](https://discuss.ai.google.dev/t/can-deepseek-harness-replace-its-agent-loop-with-agy-acp-under-a-personal-plan/204265?gl=us)

* **Why developers do it:** Developers who already pay for fixed-tier coding subscriptions (rather than pay-per-token API keys) want to use DSH's open-source Web UI, trajectory viewer, and plugin ecosystem without paying twice for LLM API calls. [](https://www.deepseek.com/en/harness/)
* **How it works:** As documented in [community ACP discussions](https://discuss.ai.google.dev/t/can-deepseek-harness-replace-its-agent-loop-with-agy-acp-under-a-personal-plan/204265?gl=us), they disable `@deepseek-ai/dsh-agent-loop` and mount a middleware plugin that spawns the external CLI over `stdio` / JSON-RPC:  
```  
User Prompt → DSH Web UI → Custom ACP Agent Plugin → External CLI (stdio)  
```  
The external CLI handles its own planning and tool execution under the user's existing subscription, while the DSH plugin translates its stdout JSON-RPC stream into DSH session events so diffs, terminal outputs, and permission prompts render natively in DSH's UI. [](https://discuss.ai.google.dev/t/can-deepseek-harness-replace-its-agent-loop-with-agy-acp-under-a-personal-plan/204265?gl=us)

---

#### 3\. Context Ablation & Replay Harness (Automated Agent Debugging)

A developer shared a [real-world debugging plugin on Reddit](https://www.reddit.com/r/LLMDevs/comments/1vyaxxw/i%5Fbuilt%5Fa%5Fdeepseek%5Fharness%5Fplugin%5Fthat%5Fproves%5Fwhy/) that replaces standard live execution with a **deterministic replay and ablation loop**. [](https://www.reddit.com/r/LLMDevs/comments/1vyaxxw/i%5Fbuilt%5Fa%5Fdeepseek%5Fharness%5Fplugin%5Fthat%5Fproves%5Fwhy/)

* **Why they built it:** When an agent makes a bad tool call on step 15 of a long session, it is hard to know whether a system instruction, a previous file read, or a tool error caused the hallucination.
* **How it works:** Because DSH records everything in an append-only session log, their custom loop reads a historical step from the session log, systematically **removes ("ablates") one piece of context at a time** (a specific file snippet, rule, or prior tool output), and replays the exact model call k times per piece. By measuring whether removing a piece of context changes the model's decision, the custom loop mathematically proves which context caused the failure. [](https://levelup.gitconnected.com/deepseek-harness-isnt-a-coding-agent-7d2de021b2d0)

---

#### 4\. Programmatic Tool Calling (PTC) Mode

Built directly into DSH as an alternative execution mode, **PTC (Programmatic Tool Calling)** changes the standard "call one tool → wait for LLM → call next tool" loop. [](https://www.youtube.com/watch?v=9F9x3MufdMQ)

* **Why it exists:** Chaining 10 sequential file searches or API lookups through full LLM turns wastes tokens and latency.
* **How it works:** Instead of emitting individual tool calls, the PTC agent loop instructs the model to write a single executable script that orchestrates multiple tool calls, loops, and data transformations in one pass, returning only the final filtered output back into the model's context window. [](https://levelup.gitconnected.com/deepseek-harness-isnt-a-coding-agent-7d2de021b2d0)

Are you looking to build something similar to one of these patterns—like **bridging an existing CLI/subscription**, **running parallel sub-agents**, or **customizing context/replay**? Let me know your setup and I can point you to the exact DSH packages (`dsh-agent`, `dsh-sessions`, or ACP adapters) to use.

+8

* [](https://discuss.ai.google.dev/t/can-deepseek-harness-replace-its-agent-loop-with-agy-acp-under-a-personal-plan/204265?gl=us)  
Google AI Developers Forum  
Can DeepSeek Harness replace its agent loop with agy ACP ...  
DeepSeek Harness (DSH) has a pluggable agent loop. middleware that launches the official, unmodified agy acp process locally and c...
* [](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/core/agent-loop/README.md)  
GitHub  
deepseek-harness/packages/core/agent-loop/README.md at master · deepseek-ai/deepseek-harness · GitHub  
Default agent driver creating fresh agents or resuming persisted sessions; drives turns through model requests, streamed responses...
* [](https://levelup.gitconnected.com/deepseek-harness-isnt-a-coding-agent-7d2de021b2d0)  
Level Up Coding  
DeepSeek Harness Isn't a Coding Agent  
\# Plugins have no permission model. DeepSeek Harness vs Others? DeepSeek Harness (dsh) is an open-source agent harness released by...

Show all

## can it parallel tool calls by default wo ptc

can it parallel tool calls by default wo ptc

8:58 PM

### can it parallel tool calls by default wo ptc

 \[Highlight start\] **Yes — DeepSeek Harness executes parallel tool calls by default in Standard mode without PTC** \[Highlight end\] **.** 

When the LLM emits multiple `tool_use` blocks in a single assistant turn, the default `dsh-agent-loop` and tool executor automatically schedule and run **concurrency-safe (read-only) tool calls simultaneously** in the same step, rather than running them one by one. [](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/core/agent-loop/README.md)

#### How Default Parallel Execution Works (Without PTC)

* **Read-only calls run concurrently.** Tools marked as concurrency-safe (such as reading multiple files, running `grep`/search queries, or inspecting status) are dispatched in parallel up to the executor's `maxParallelToolCalls` concurrency limit. [](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/subsystems/tools.md)
* **State-mutating calls act as barriers.** Tools that mutate shared state (such as writing/editing files or running arbitrary shell commands) are treated as execution barriers and serialized so parallel calls do not corrupt files or hit race conditions.
* **Subagents also support parallel fan-out.** Even in standard mode, the model can invoke multiple `spawn` or `fork` subagent calls in a single turn to run isolated tasks concurrently.

#### How This Differs from PTC Mode

| Feature                   | Default Standard Mode                                                                    | PTC (Programmatic Tool Calling) Mode                                                           |
| ------------------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| **Mechanism**             | Model emits multiple JSON tool\_call blocks in one turn.                                 | Model writes a single executable Python/JS script calling tool stubs.                          |
| **Concurrency**           | Runs independent read-only calls in parallel via maxParallelToolCalls.                   | Runs loops, Promise.all / async logic, and data filtering inside a sandboxed subprocess.       |
| **Context Window Impact** | Every raw tool result is appended back into the LLM's conversation history.              | Intermediate results stay in the script; only the final printed output enters the LLM context. |
| **When to Use**           | Parallel lookups (e.g., reading 4 files at once) where the model needs the raw contents. | Multi-step pipelines (e.g., searching 20 files, filtering matches, and aggregating results).   |

#### Customizing Concurrency Limits

If you are writing a custom tool or tuning the executor in code, you control parallel behavior in two places (documented in the DeepSeek Harness Tools Subsystem Docs):

1. **Tool definition safety:** Mark custom read-only tools as concurrency-safe in `defineTool` so the scheduler knows they can run alongside other calls without acting as a barrier. [](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/subsystems/tools.md)
2. **Batch concurrency cap:** Override `maxParallelToolCalls` on the tool executor configuration (or per `ToolBatchInput`) to raise or throttle how many calls execute simultaneously. [](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/subsystems/tools.md)

Are you trying to **tune concurrency limits** for your own custom tools, or **prevent rate limits / hardware overload** when the model fans out too many parallel calls at once? Let me know and I can show you the exact `defineTool` flags or `cordis.patch.yml` config to adjust it.

+5

* [](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/core/agent-loop/README.md)  
GitHub  
deepseek-harness/packages/core/agent-loop/README.md at master · deepseek-ai/deepseek-harness · GitHub  
dsh-agent-loop creates fresh agents or resumes persisted sessions, then drives each turn through model requests, streamed response...
* [](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/subsystems/tools.md)  
GitHub  
deepseek-harness/docs/subsystems/tools.md at master  
Positive integer overriding the executor's concurrency limit for this batch. \* Applies to concurrency-safe root calls; program sub...
* [](https://www.reddit.com/r/DeepSeek/comments/1vnamjq/the%5Fdeeseek%5Fharness/)  
Reddit·r/DeepSeek  
The DeeSeek Harness : r/DeepSeek - Reddit  
Read-only calls can run in parallel; state-mutating or unverifiable ones act as barriers. The system also distinguishes queued mes...

Show all

# how do you write extensions for deepseek harness to customize web ui

To customize the Web UI in **DeepSeek Harness**, you build plugins on top of the **Cordis framework** (`@deepseek-ai/cordis`), which treats every interface element, theme token, and panel as a modular plugin. You can either code these plugins manually in TypeScript or generate them using natural language in **Creator Mode**. [](https://thetricontinental.org/how-to-use-deepseek-harness/)

### Method 1: Manual Development (TypeScript + Cordis)

Writing a plugin manually gives you direct control over UI slots, theme tokens, and live agent event streams without modifying the core codebase. [](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/cookbook/extension-cookbook.md)

**1\. Create the Plugin Entry File**  
A minimal plugin exports a `name`, an optional `inject` array for required services, and an `apply(ctx)` function. Anything registered on `ctx` automatically cleans up when the plugin is disabled or unloaded. [](https://www.ssdnodes.com/learn/write-your-own-dsh-plugin)

typescript

```
import type { Context } from '@deepseek-ai/cordis'

export const name = 'custom-web-ui'
// Inject UI or agent services you want to extend (e.g., 'theme', 'agents', 'forgePanel')
export const inject = ['theme'] 

export function apply(ctx: Context) {
  // Example: Override CSS design tokens safely
  ctx.theme.overrideTokens({
    // custom token overrides
  })
}

```



**2\. Use Official UI Extension Hooks**  
Depending on which part of the Web UI you want to customize, use the appropriate API from the [DeepSeek Harness Extension Cookbook](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/cookbook/extension-cookbook.md):

* **Themes & Colors.** Call `ctx.theme.overrideTokens()` to adjust surface colors and styling without breaking browser compatibility.
* **Settings Panels.** Inject components into UI slots such as `settings.general.item` to add custom configuration toggles.
* **Chat Rows & Streams.** Register a `ConversationNodeDefinition` and a keyed Chat renderer to add custom rows to the conversation feed, or listen to `ctx.on('agent/assistant-stream', ...)` for live token rendering.
* **Code Review & Forge Views.** Inject `forgePanel` and call `ctx.forgePanel.registerLens()` to filter files and highlight specific line ranges in the changes view. [](https://github.com/deepseek-ai/deepseek-harness/discussions/4353)

**3\. Load and Test via `cordis.yml`**  
During development, you do not need to publish an npm package. Create a `cordis.yml` patch file next to your script using the absolute path to your plugin: [](https://www.ssdnodes.com/learn/write-your-own-dsh-plugin)

yaml

```
- insert:
    - id: custom-ui
      name: '/absolute/path/to/your-folder/custom-web-ui.ts'

```



Launch the Web UI with your patch applied: [](https://www.ssdnodes.com/learn/write-your-own-dsh-plugin)

bash

```
dsh web --patch ./your-folder/cordis.yml

```



_(Once packaged or published, others can install it directly via `dsh plugin --profile <name> add <plugin-name>`.)_ [](https://github.com/deepseek-ai/deepseek-harness/discussions/4353)

---

### Method 2: No-Code Generation via Creator Mode

If you want to prototype a UI widget quickly, you can use the built-in **Creator Mode**. [](https://www.youtube.com/watch?v=3xprBcuJKDA&t=63)

* **Enable the Mode.** Start a new conversation in the Web UI, open **Settings**, and switch the agent preset to **Creator Mode** (granting workspace/file access permissions when prompted). [](https://offloop.org/learn/deepseek-harness-creator-mode)
* **Prompt the Interface.** Describe the exact UI change in plain English, such as _"add a plugin for a calculator overlay in the bottom right"_. The agent will write the Cordis plugin file, wire it into your profile, and reload it. [](https://www.youtube.com/watch?v=3xprBcuJKDA&t=63)
* **Manage in Settings.** You can toggle your custom plugins on or off anytime from the **Plugins** menu in Settings and refresh the browser to apply changes. [](https://www.youtube.com/watch?v=3xprBcuJKDA&t=63)

_Note on reliability:_ On [Reddit](https://www.reddit.com/r/DeepSeek/comments/1vthl6g/deepseek%5Fharness%5Fthe%5Feverything%5Fis%5Fa%5Fplugin%5Fpitch/), opinions are mixed regarding Creator Mode—while users agree the underlying Cordis architecture is very flexible for manual coding, some note that prompting the agent to build complex, non-trivial UI plugins from scratch can require manual debugging. [](https://www.reddit.com/r/DeepSeek/comments/1vthl6g/deepseek%5Fharness%5Fthe%5Feverything%5Fis%5Fa%5Fplugin%5Fpitch/)

If you'd like to dive deeper into code examples, let me know which part of the Web UI you want to customize:

* **Visual styling** (themes, CSS tokens, layout)
* **Custom chat components** (interactive message cards, tool outputs)
* **New panels or overlays** (sidebars, floating tools, settings tabs)

I can put together a starter template tailored to that specific UI hook.

* [](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/cookbook/extension-cookbook.md)  
GitHub  
extension-cookbook.md - deepseek-harness - GitHub  
A browser plugin contributing a business row to the built-in Web Client instead registers a ConversationNodeDefinition and keyed C...
* [](https://github.com/deepseek-ai/deepseek-harness/discussions/4353)  
GitHub  
A fully customizable appearance plugin for DeepSeek ...  
The plugin uses the official DeepSeek Harness plugin mechanisms, Install dsh plugin --profile add dsh-ui-appearance. This is a com...
* [](https://www.ssdnodes.com/learn/write-your-own-dsh-plugin)  
SSD Nodes  
Write your own dsh plugin for DeepSeek Harness - SSD Nodes  
October 27, 2026 — Load a single file, prove the runtime calls your code, then package it. Create a folder outside the harness checkout and put one f...

Show all

# how do you write extensions in code for deepseek harness to customize web ui

To customize the Web UI in **DeepSeek Harness (`dsh`)**, you  \[Highlight start\] write a **Cordis client plugin** that registers React components, themes, or message renderers into the interface's typed **Slot system** \[Highlight end\] . Because the entire Web UI is a tree of pluggable slots rather than a hardcoded layout, your extension mounts cleanly without modifying core source code. [](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/ui-workspace/README.md)

---

### 1\. Core Architecture: The Slot System

The Web Shell starts with a single `root` slot. Built-in layout plugins mount onto `root` and declare child slots that your plugin can target: [](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/ui-slots/README.md)

* **Top-level layout slots.** Include `sidebar`, `conversation`, `details`, and `shell.overlay` (ideal for floating widgets or modals).
* **Granular UI slots.** Target specific areas like `conversation.composer` (the input bar), `sidebar.workspaces.session.menu.item` (session dropdown menus), and `settings.general.item` (settings rows).
* **Slot composition kinds.** Slots support five modes: `single` (replaces an occupant), `list` (appends ordered items), `keyed` (renders based on a key), `chain` (entries elect themselves dynamically), and `hoc` (wraps existing child components). [](https://www.deepseek.com/en/harness/)

---

### 2\. Writing a Client UI Plugin

A standard client plugin exports a `name`, an `inject` array of required services (like `slots` or `theme`), and an `apply(ctx)` lifecycle function. [](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/cookbook/extension-cookbook.md)

#### Example A: Adding a UI Component to a Slot

To inject a custom button or panel—such as adding an item to the session menu or a floating overlay—register a React component with `ctx.slots.register()`: [](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/ui-conversation/README.md)

Client plugins export a name, an injection array (e.g., `slots` or `theme`), and an `apply(ctx)` lifecycle method. Full sample implementations for registering React components into slots, overriding CSS theme tokens, and handling live chat stream events can be reviewed directly in the [DeepSeek Harness Extension Cookbook](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/cookbook/extension-cookbook.md) and repository source files. [](https://github.com/deepseek-ai/deepseek-harness)

#### 3\. Packaging, Installing, and Testing

To load extensions into your local Web UI (`http://127.0.0.1:3080`): [](https://teamorouter.com/blogs/dsh-web-ui-guide)

* **Package Structure:** Bundle your compiled client entry file (`client.js`) and a `package.json` inside a dedicated plugin directory.
* **Installation:** Enable the extension via the Web UI's **Settings → Plugins** panel or the CLI plugin manager (`plugin_manager`).
* **Inspection & Creator Mode:** Query `runtimeSlots.listSubTree` at runtime to inspect active slots, or enable **Creator mode** under **Settings → Agent Presets** to generate and edit scaffolding code directly via prompts. [](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/ui-plugin-manager/README.md)

For comprehensive references, consult the [DeepSeek Harness GitHub repository](https://github.com/deepseek-ai/deepseek-harness), the Extension Cookbook, and the [UI Slots Documentation](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/ui-slots/README.md). 

If you'd like to narrow down the exact code structure, let me know:

* **Which area** of the Web UI you want to customize (sidebar, chat composer, floating overlay, or theme)
* Whether your plugin also needs a **server-side Host tool** or is **client-only**

I can put together a complete `package.json` and TypeScript boilerplate tailored to that setup.

* [](https://github.com/deepseek-ai/deepseek-harness/discussions/4353)  
GitHub  
A fully customizable appearance plugin for DeepSeek ...  
The plugin uses the official DeepSeek Harness plugin mechanisms, including theme. overrideTokens() and the settings. removing the ...
* [](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/cookbook/extension-cookbook.md)  
GitHub  
extension-cookbook.md - deepseek-harness - GitHub  
A UI plugin combines durable session/event records (Assistant settlements, turn/step boundaries, and tool activity) with transient...
* [](https://github.com/deepseek-ai/deepseek-harness)  
GitHub  
DeepSeek Harness: Everything is a Plugin. - GitHub  
November 28, 2026 — DeepSeek Harness ( dsh ) is an open-source agent harness developed by DeepSeek AI. plugin repository for discoverability.

Show all

# how does vscode extension archi work

Visual Studio Code  \[Highlight start\] uses a **microkernel architecture** that separates the core editor UI from an isolated **Extension Host process** \[Highlight end\] . This isolation ensures that poorly performing or crashing extensions never freeze the main editor window. [](https://jessvint.medium.com/vs-code-extensions-basic-concepts-architecture-8c8f7069145c)

### 1\. Process Isolation & Communication

VS Code runs across multiple separate processes built on Electron (Chromium and Node.js), as users on [Stack Overflow](https://stackoverflow.com/questions/62241119/architecture-of-vs-code) note: [](https://stackoverflow.com/questions/62241119/architecture-of-vs-code)

* **Main UI Process (Renderer).** Renders the editor interface, tabs, and panels using Chromium. Extensions cannot directly access or modify the UI DOM. [](https://stackoverflow.com/questions/62241119/architecture-of-vs-code)
* **Extension Host Process.** A separate Node.js (or Web Worker) process where all extension code runs. It communicates with the UI process asynchronously over an internal RPC message bus. [](https://snyk.io/blog/modern-vs-code-extension-development-basics/)
* **Language Servers.** Heavy code analysis tools like linters or compilers run in yet another separate process. They talk to the extension via the standardized Language Server Protocol (LSP). [](https://github.com/github/vscode-github-actions/blob/main/docs/project-architecture.md)

### 2\. Core Extension Anatomy

According to the [VS Code Extension Anatomy](https://code.visualstudio.com/api/get-started/extension-anatomy) guide, every extension relies on three primary building blocks: [](https://code.visualstudio.com/api/get-started/extension-anatomy)

* **Manifest (`package.json`).** Declares the extension's metadata, dependencies, and static UI hooks.
* **Entry File (`extension.ts` or `extension.js`).** Exports an `activate()` function that runs when the extension starts, alongside an optional `deactivate()` function for cleanup.
* **VS Code API (`vscode` module).** A curated set of JavaScript/TypeScript APIs imported by the entry file to interact with editors, files, and terminals safely. [](https://code.visualstudio.com/api/get-started/extension-anatomy)

### 3\. Lazy Activation & UI Hooks

To keep startup times fast, VS Code does not load extensions until they are actually needed: [](https://code.visualstudio.com/api/get-started/extension-anatomy)

* **Contribution Points.** Static JSON declarations in `package.json` that register UI elements—such as commands, menus, keybindings, or sidebar icons—before the extension's code even runs. [](https://jessvint.medium.com/vs-code-extensions-basic-concepts-architecture-8c8f7069145c)
* **Activation Events.** Triggers defined in `package.json` (like `onCommand` or `onLanguage`) that tell VS Code exactly when to wake up the extension and execute its `activate()` function. [](https://jessvint.medium.com/vs-code-extensions-basic-concepts-architecture-8c8f7069145c)
* **Sandboxed Webviews.** When an extension needs custom HTML/CSS interfaces, it renders them inside isolated `<iframe>` sandboxes that pass JSON messages back and forth with the extension host via `postMessage`. [](https://jessvint.medium.com/vs-code-extensions-basic-concepts-architecture-8c8f7069145c)

If you're planning to build an extension or explore deeper, let me know:

* **What type of extension** you want to build (language support, custom UI panel, theme, or CLI wrapper?)
* Your **preferred programming language** (TypeScript or JavaScript)

I can walk you through a starter project setup or explain the specific APIs you'll need.

* [](https://jessvint.medium.com/vs-code-extensions-basic-concepts-architecture-8c8f7069145c)  
Medium·Jessvin Thomas  
Medium  
January 1, 2025 — Custom Editor Views, Menus, Commands, Webviews run in sandboxed iframes communicating via postMessage and acquireVsCodeApi.
* [](https://code.visualstudio.com/api/get-started/extension-anatomy)  
Visual Studio Code  
Extension Anatomy | Visual Studio Code Extension API  
October 8, 2025 — Visual Studio Code extensions rely on Activation Events (events upon which your extension becomes active), auto-activates commands...
* [](https://stackoverflow.com/questions/62241119/architecture-of-vs-code)  
Stack Overflow  
Architecture of VS Code - Stack Overflow  
June 7, 2020 — VS Code leverages Electron, employing JavaScript/TypeScript, Node.js processes, and an embedded Chromium browser for its UI. utili...

Show all

# how does firefox extension archi work

8:45 PM

### how does firefox extension archi work

Modern Firefox extensions  \[Highlight start\] use the **WebExtensions API**, which runs isolated web code (HTML, CSS, and JavaScript) across separate browser processes to keep browsing fast and secure \[Highlight end\] . Rather than modifying Firefox's internal code directly, extensions interact with the browser through structured permissions and message passing. [](https://www.infoq.com/news/2017/12/firefox-quantum-extensions/)

#### Core Extension Components

An extension is packaged as a ZIP archive (`.xpi`) containing a central configuration file and separate scripts that handle different tasks:

* **Manifest (`manifest.json`).** This required JSON file acts as the blueprint for the extension. It declares the extension's name, version, requested permissions, and file paths for all scripts and UI elements.
* **Background Scripts (or Service Workers).** These act as the central brain of the extension, running independently of any specific web page. In modern Manifest V3 extensions, these run as event-driven scripts that wake up to handle browser triggers (like tab switches or network requests) and go idle to save memory. [](https://www.youtube.com/watch?v=HN6AAIQrs%5FQ&t=361)
* **Content Scripts.** These are JavaScript files injected directly into active web pages. They can read and modify a page's Document Object Model (DOM), allowing extensions to change page styles or extract text, though they have limited access to privileged browser APIs.
* **User Interface Pages.** Extensions can provide visible interfaces using standard web pages, including toolbar popups, sidebars, options pages, and custom New Tab overrides. [](https://www.youtube.com/watch?v=Q3AQ5D2QFwc&t=14)

#### Process Isolation and Security

Firefox uses a multi-process architecture (Electrolysis) to separate extension logic from both the main browser interface and individual websites: 

* **Dedicated Extension Process.** Firefox runs background scripts and UI pages in an isolated process separate from web content. If an extension crashes or hangs, it will not crash the entire browser.
* **Content Script Sandboxing.** Although content scripts execute inside a web page's process, Firefox isolates their JavaScript scope ("Xray vision"). This prevents malicious websites from hijacking the extension's variables or abusing its elevated permissions.
* **Explicit Permissions.** Extensions cannot access user data, cookies, or specific websites unless declared in `manifest.json` and approved by the user. Firefox also lets users restrict extension access on a per-site basis. [](https://pocketguides.animaldiversity.org/article/how-the-mozilla-firefox-extension-ecosystem-works-and-what-you-re-getting-wrong)

#### Communication and Data Flow

Because background scripts, content scripts, and UI popups live in isolated environments, they cannot directly call each other's functions. Instead, they coordinate in two ways:

* **Message Passing.** Components send JSON messages back and forth using `browser.runtime.sendMessage()` or long-lived ports (`browser.runtime.connect()`). For example, a content script can scrape data from a webpage and send a message to the background script to process it.
* **Shared Storage.** All contexts within an extension share access to the MDN WebExtensions Storage API (`browser.storage.local` and `browser.storage.sync`). Saving a setting in a popup page immediately makes that data readable by background and content scripts.

#### Cross-Browser Compatibility

Firefox's architecture aligns closely with the W3C Browser Extensions standard used by Chrome and Edge. Firefox supports both the `browser.*` namespace (which uses modern JavaScript Promises) and the callback-based `chrome.*` namespace, allowing developers to port extensions across browsers with minimal changes. For full technical guides, see the MDN Browser Extensions Documentation. [](https://www.infoq.com/news/2017/12/firefox-quantum-extensions/)

Are you looking to **build a new Firefox extension**, or are you exploring how **Manifest V2 vs. Manifest V3** affects existing add-ons? Let me know, and I can walk you through a starter setup or dive deeper into Firefox's specific API differences.

+5

* [](https://www.infoq.com/news/2017/12/firefox-quantum-extensions/)  
infoq.com  
Firefox Quantum Commits to Cross-Browser Extension ...  
Firefox now only supports extensions based on the WebExtensions API, joining Chrome and Edge in supporting extension development w...
* [](https://www.geeksforgeeks.org/techtips/explain-the-architecture-of-mozilla-firefox-browser/)  
GeeksforGeeks  
Explain the architecture of Mozilla Firefox Browser - GeeksforGeeks  
manages UI, add-ons, Content Processes: isolated per web page; handles plugins, network requests, graphics, video, and GPU acceler...
* [](https://www.youtube.com/watch?v=HN6AAIQrs%5FQ&t=361)  
YouTube·Mozilla Developer  
Add-ons for Firefox Android - Everything You Need to Know!  
Firefox for Android has implemented a more mature multi-process architecture, which properly manages the lifecycle of extensions, ...  
4m

Show all

## example file structure

example file structure

9:52 PM

### example file structure

A typical Firefox extension organizes its configuration, background logic, page-injection scripts, and UI assets into a **clean root directory anchored by `manifest.json`**.

#### Standard Folder Layout

#### How `manifest.json` Connects the Files

The `manifest.json` file sits at the very top level (never inside a subfolder) and points Firefox to each component using relative paths:

json

```
{
  "manifest_version": 3,
  "name": "My Extension",
  "version": "1.0",
  "description": "A sample Firefox extension structure.",
  "icons": {
    "48": "icons/icon-48.png",
    "96": "icons/icon-96.png"
  },
  "background": {
    "scripts": ["background/background.js"]
  },
  "content_scripts": [
    {
      "matches": ["*://*://*"],
      "js": ["content/content.js"],
      "css": ["content/content.css"]
    }
  ],
  "action": {
    "default_icon": "icons/icon-48.png",
    "default_title": "Open Extension",
    "default_popup": "popup/popup.html"
  },
  "options_ui": {
    "page": "options/options.html"
  },
  "permissions": ["storage", "activeTab"]
}

```



#### Key File Rules

* **Root-Level Manifest:** When packaging your extension into a `.zip` or `.xpi` file, zip the _contents_ of `my-firefox-extension/` so `manifest.json` is at the archive's root, not nested inside an extra wrapper folder.
* **No Inline Scripts:** For security (Content Security Policy), Firefox blocks inline `<script>` tags inside `popup.html` or `options.html`—all JavaScript must live in separate `.js` files.
* **Firefox MV3 Background Scripts:** Unlike Chrome, which strictly requires a single `service_worker` string in Manifest V3, Firefox supports `"scripts": ["background/background.js"]` as a non-persistent event page.

If you tell me **what your extension will do** (e.g., modify page layouts, block requests, add a sidebar tool), I can generate the **starter code** for these files.

## what do you write on each

what do you write on each

9:53 PM

### what do you write on each

Here is **minimal, working starter code for each file** in that structure. Together, these files create a complete extension that highlights links on a webpage when you click a button in the toolbar popup.

---

#### 1\. `manifest.json`

Defines the extension's metadata, permissions, and file mappings.

json

```
{
  "manifest_version": 3,
  "name": "Link Highlighter",
  "version": "1.0",
  "description": "Highlights all links on the active tab.",
  "icons": {
    "48": "icons/icon-48.png",
    "96": "icons/icon-96.png"
  },
  "background": {
    "scripts": ["background/background.js"]
  },
  "content_scripts": [
    {
      "matches": ["<all_urls>"],
      "js": ["content/content.js"],
      "css": ["content/content.css"]
    }
  ],
  "action": {
    "default_icon": "icons/icon-48.png",
    "default_title": "Highlight Links",
    "default_popup": "popup/popup.html"
  },
  "options_ui": {
    "page": "options/options.html"
  },
  "permissions": ["storage", "activeTab"]
}

```



---

#### 2\. `background/background.js`

Runs in the background to handle browser-level events (like installation defaults) and coordinate state.

javascript

```
// Set a default highlight color when the extension is first installed
browser.runtime.onInstalled.addListener(() => {
  browser.storage.local.set({ highlightColor: "#ffeb3b" });
  console.log("Extension installed and default color saved.");
});

```



---

#### 3\. `content/content.js` & `content/content.css`

Runs directly inside the web page to read or modify the page's DOM.

**`content/content.js`**

javascript

```
// Listen for messages sent from popup.js
browser.runtime.onMessage.addListener(async (message) => {
  if (message.action === "TOGGLE_HIGHLIGHT") {
    // Read the saved color from storage
    const { highlightColor } = await browser.storage.local.get("highlightColor");
    
    // Toggle a CSS class and custom color on every link
    document.querySelectorAll("a").forEach((link) => {
      link.classList.toggle("ext-highlighted");
      link.style.backgroundColor = link.classList.contains("ext-highlighted")
        ? highlightColor
        : "";
    });
  }
});

```



**`content/content.css`**

css

```
/* Styling injected into the webpage */
.ext-highlighted {
  border-radius: 3px;
  padding: 1px 3px;
  color: #000 !important;
}

```



---

#### 4\. `popup/popup.html`, `popup.css`, & `popup.js`

Creates the small dropdown window when a user clicks your extension's toolbar icon.

**`popup/popup.html`**

html

```
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <link rel="stylesheet" href="popup.css">
</head>
<body>
  <button id="highlight-btn">Toggle Highlights</button>
  <script src="popup.js"></script>
</body>
</html>

```



**`popup/popup.css`**

css

```
body {
  width: 180px;
  padding: 12px;
  font-family: system-ui, sans-serif;
}
button {
  width: 100%;
  padding: 8px;
  cursor: pointer;
}

```



**`popup/popup.js`**

javascript

```
document.getElementById("highlight-btn").addEventListener("click", async () => {
  // Find the currently active tab
  const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
  
  // Send a message to content.js running in that tab
  if (tab?.id) {
    browser.tabs.sendMessage(tab.id, { action: "TOGGLE_HIGHLIGHT" });
  }
});

```



---

#### 5\. `options/options.html` & `options.js`

Creates the settings page accessible when a user goes to `about:addons` \-> Preferences.

**`options/options.html`**

html

```
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
</head>
<body>
  <label>
    Highlight Color:
    <input type="color" id="color-picker" value="#ffeb3b">
  </label>
  <p id="status"></p>
  <script src="options.js"></script>
</body>
</html>

```



**`options/options.js`**

javascript

```
const picker = document.getElementById("color-picker");
const status = document.getElementById("status");

// Load existing setting on open
browser.storage.local.get("highlightColor").then((res) => {
  if (res.highlightColor) picker.value = res.highlightColor;
});

// Save new color whenever the user changes it
picker.addEventListener("input", async () => {
  await browser.storage.local.set({ highlightColor: picker.value });
  status.textContent = "Saved!";
});

```



#### How to Test It Locally

1. Open Firefox and type `about:debugging` in the address bar.
2. Click **This Firefox** on the left sidebar.
3. Click **Load Temporary Add-on...** and select your `manifest.json` file.

If you tell me **what specific feature you want to build** (e.g., an API fetcher, a page blocker, a note-taking sidebar), I can adapt these files to match your exact use case.

## minimal file structure

minimal file structure

9:53 PM

### minimal file structure

At its absolute bare minimum, a working Firefox extension only requires **two files** inside a single folder: `manifest.json` and one JavaScript file.

#### Bare-Minimum Folder Layout

text

```
my-minimal-extension/
├── manifest.json    # Required configuration
└── content.js       # Your actual code

```



---

#### What Goes in Each File

**1\. `manifest.json`**

json

```
{
  "manifest_version": 3,
  "name": "Minimal Extension",
  "version": "1.0",
  "content_scripts": [
    {
      "matches": ["<all_urls>"],
      "js": ["content.js"]
    }
  ]
}

```



**2\. `content.js`**

javascript

```
// Runs automatically on every page you visit
document.body.style.border = "5px solid red";

```



#### Why This Works

* **Icons are optional:** Firefox automatically supplies a default puzzle-piece icon if you omit the `icons` field.
* **No background script or UI needed:** If your extension simply modifies web pages automatically when they load, you do not need `background.js`, `popup.html`, or `options.html`.

Would you like to add a **toolbar button click trigger** (replacing the automatic page load with a 2-file `background.js` setup), or are you ready to **build a specific feature**?

## what more can you define

what more can you define

9:54 PM

### what more can you define

Beyond basic content scripts, popups, and background scripts, `manifest.json` supports **over 30 specialized keys** that let you integrate directly into Firefox's interface, network layer, and developer tools.

#### 1\. User Interface & Browser Surfaces

You can add custom views and entry points throughout Firefox:

* **`sidebar_action`**: Adds a persistent panel to the left or right side of the browser window (great for note-taking, bookmarks, or AI assistants).
* **`devtools_page`**: Adds a custom tab inside Firefox's Developer Tools (F12) for inspecting page data or network traffic.
* **`chrome_url_overrides`**: Replaces built-in pages, such as overriding the **New Tab** page (`newtab`) with a custom dashboard.
* **`omnibox`**: Registers a custom keyword in the address bar (e.g., typing `wiki cats` triggers your extension's search suggestions).
* **`commands`**: Binds custom keyboard shortcuts (like `Ctrl+Shift+Y`) to trigger background actions or open your popup.

#### 2\. Permissions & Capabilities

To access sensitive browser features, you declare specific permissions in `manifest.json`:

| Permission / Key              | What It Unlocks                                                                                                                             |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| **permissions**               | Built-in APIs like tabs, bookmarks, history, cookies, notifications, contextMenus (right-click items), and webRequest (network monitoring). |
| **host\_permissions**         | Explicit permission to read or modify data on specific websites (e.g., \*://\*://\*) or make cross-origin fetch() calls.                    |
| **optional\_permissions**     | Features the user only grants when they actually click a specific button, reducing upfront permission warnings.                             |
| **declarative\_net\_request** | Fast, privacy-preserving rulesets (JSON files) for blocking or redirecting network requests—used by modern ad blockers.                     |

#### 3\. Resources & Security Rules

* **`web_accessible_resources`**: Lists internal extension files (like custom fonts, images, or injected scripts) that regular websites are allowed to load.
* **`content_security_policy`**: Customizes what external scripts, styles, or remote servers your extension pages are permitted to connect to.
* **`incognito`**: Controls whether your extension shares state with Private Browsing windows (`spanning`), runs separately (`split`), or is disabled (`not_allowed`).

#### 4\. Localization & Firefox-Specific Settings

* **`default_locale` \+ `_locales/` folder**: Translates your extension's name, description, and UI text into multiple languages automatically.
* **`browser_specific_settings`**: Stores Firefox-only metadata under `"gecko"`, such as your unique add-on ID (`id`) and the oldest Firefox version you support (`strict_min_version`).

For a complete breakdown of every supported key, check the [MDN manifest.json Reference](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/manifest.json).

Which of these capabilities fits what you want to build—such as **right-click context menus**, **blocking/modifying network requests**, or a **custom sidebar**? Let me know and I can show you the exact `manifest.json` keys and code for it.

## what more can you have on file structure

what more can you have on file structure

9:54 PM

### what more can you have on file structure

Beyond the basic folders, a full-featured or production-ready Firefox extension adds  \[Highlight start\] **specialized directories for localization, network rules, dev tools, shared utilities, and build tooling** \[Highlight end\] .

#### Advanced Extension File Structure

#### What Each Extra Folder Does

* **`_locales/` (Reserved Name):** If you use `default_locale` in `manifest.json`, Firefox _requires_ this exact folder name. Each subfolder (`en`, `fr`, `ja`) holds a `messages.json` file with translated text.
* **`sidebar/`:** Holds the HTML/CSS/JS for Firefox's native sidebar (`sidebar_action`), letting users keep your UI open alongside web pages.
* **`devtools/`:** Contains a hidden `devtools.html` page that registers a custom panel inside Firefox's F12 DevTools (`devtools_page`).
* **`pages/`:** Stores full-screen extension pages like a custom New Tab override (`chrome_url_overrides`), an onboarding page opened via `runtime.onInstalled`, or your settings page.
* **`rules/`:** Contains static JSON rule files used by `declarative_net_request` to block or redirect URLs without running background JavaScript.
* **`shared/`:** Keeps common helper modules (such as storage wrappers or API clients) in one place so `popup.js`, `background.js`, and `options.js` don't duplicate code.
* **`web_accessible/`:** Organizes assets declared under `web_accessible_resources` (like custom fonts or page-level scripts) that websites are allowed to load.

#### Production / Build Tooling Files (Outside the Extension)

When developers use bundlers (like Vite, Webpack, or TypeScript) or Mozilla's official CLI tool (`web-ext`), the repository usually separates source code from the packaged output:

text

```
project-repo/
├── src/               # All the extension folders listed above (TypeScript/React/etc.)
├── dist/              # Compiled output folder (what you actually load into Firefox)
├── web-ext-artifacts/ # Final packaged .zip / .xpi files generated by `web-ext build`
├── package.json       # Build scripts and dependencies
└── .web-ext-config.mjs # Configuration for Mozilla's `web-ext` testing CLI

```



_(Note: Apart from `manifest.json` at the root and `locales/` for translations, Firefox does not enforce any specific folder names—you can organize your folders however you prefer as long as the paths in `manifest.json` match.)_

Are you planning to write this in **plain JavaScript**, or do you want to set up a **modern build pipeline** (like TypeScript, React/Svelte, or Mozilla's `web-ext` CLI)? Let me know and I can show you how to configure it.

## all files you can have. ignore those imports, like sidebar css for sidebar html, if they are not auto recognized by firefox

all files you can have. ignore those imports, like sidebar css for sidebar html, if they are not auto recognized by firefox

9:55 PM

### all files you can have. ignore those imports, like sidebar css for sidebar html, if they are not auto recognized by firefox

Firefox only automatically recognizes **specific files and entry points defined by the WebExtensions specification or explicitly mapped in `manifest.json`**. Everything else (like CSS files linked inside HTML or helper JS modules) is just standard web assets loaded by your own pages.

Here is the complete inventory of **every file type Firefox itself natively recognizes, parses, or executes**.

#### 1\. Automatically Recognized (No Path Needed in `manifest.json`)

Firefox looks for these exact filenames and paths automatically by convention:

* **`manifest.json`** _(Root)_ — The mandatory entry point for the entire extension.
* **`_locales/<lang>/messages.json`** — Automatically loaded for i18n translations whenever `default_locale` is set in `manifest.json` (e.g., `_locales/en/messages.json`).
* **`META-INF/`** _(Signed `.xpi` packages only)_ — Contains `manifest.mf`, `mozilla.sf`, and `mozilla.rsa`, automatically generated and verified by Mozilla when your extension is signed for distribution.

---

#### 2\. Natively Parsed or Executed via `manifest.json` Keys

These are the **only** files that Firefox's extension engine directly loads, injects, or parses based on manifest declarations:

##### Scripts & Styles (Injected or Executed by Firefox)

* **Background Scripts / Service Worker** (`background.scripts` or `background.service_worker`) — `.js` files run in the isolated background context.
* **Content Scripts** (`content_scripts[].js`) — `.js` files injected directly into matching web pages.
* **Content Stylesheets** (`content_scripts[].css`) — `.css` files injected directly into matching web pages.
* **User Scripts** (`user_scripts.api_script`) — A `.js` file that registers and manages third-party user scripts via the `browser.userScripts` API.

##### HTML Entry Points (Rendered in Firefox UI Surfaces)

* **Toolbar Popup** (`action.default_popup` / `browser_action.default_popup`) — `.html` rendered when clicking the toolbar button.
* **Page Action Popup** (`page_action.default_popup`) — `.html` rendered for address-bar page actions.
* **Sidebar Panel** (`sidebar_action.default_panel`) — `.html` rendered inside Firefox's native sidebar.
* **Options Page** (`options_ui.page`) — `.html` rendered inside `about:addons` preferences.
* **DevTools Page** (`devtools_page`) — Hidden `.html` loaded when F12 Developer Tools opens.
* **Built-in Page Overrides** (`chrome_url_overrides.newtab` / `bookmarks` / `history`) — `.html` replacing Firefox's native New Tab, Bookmarks, or History pages.
* **Background Page** (`background.page`, Manifest V2 only) — Hidden `.html` page hosting background scripts.

##### Configuration, Rules, & Dictionaries

* **Declarative Net Request Rulesets** (`declarative_net_request.rule_resources[].path`) — Static `.json` files containing URL blocking/redirecting rules parsed natively by Firefox's network engine.
* **Spellcheck Dictionaries** (`dictionaries`) — `.dic` and `.aff` (Hunspell) files that add custom spellcheck languages to Firefox.
* **Protocol Handler Templates** (`protocol_handlers[].uriTemplate`) — Local `.html` pages registered to handle custom URL schemes (like `web+myapp://`).

##### Images & Icons (Rendered in Browser Chrome)

Firefox natively renders **`.png`**, **`.svg`**, **`.jpg`**, **`.gif`**, and **`.ico`** files declared in:

* **`icons`** — Add-on manager and notification icons.
* **`action.default_icon` / `page_action.default_icon` / `sidebar_action.default_icon`** — Toolbar, address bar, and sidebar icons (plus `theme_icons` for light/dark mode variants).
* **`chrome_settings_overrides.search_provider.favicon_url`** — Custom search engine icon.

##### Exposed Web Assets

* **`web_accessible_resources`** — Any file type (`.js`, `.css`, `.png`, `.svg`, `.woff2`, `.json`, `.wasm`, etc.) explicitly allowlisted so normal web pages or injected scripts can fetch them via `moz-extension://<UUID>/...`.

Would you like to see a **single master `manifest.json`** showing how these specialized entries (like `dictionaries`, `protocol_handlers`, or `user_scripts`) are written, or focus on a specific one?

## file structure of recognized

file structure of recognized

9:55 PM

### file structure of recognized

10 sites

#### Here are top web results for exploring this topic:

[](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/manifest.json/web%5Faccessible%5Fresources)

MDN Web Docs·https://developer.mozilla.org

**web\_accessible\_resources** \- **Mozilla** \- MDN Web Docs

To make the selected image visible, the extension adds elements whose src attribute points to the beast's image. For the web page to be able to load the images, they must be made web accessible. With 

[](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/Anatomy%5Fof%5Fa%5FWebExtension)

MDN Web Docs·https://developer.mozilla.org

Anatomy of an **extension** \- **Mozilla** \- MDN Web Docs

In this article. manifest.json; Background scripts; Sidebars, popups, and options pages; Extension pages; Content scripts; Web accessible resources. Google Cloud. $300 Free Credits to Build on Google 

[](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/manifest.json)

MDN Web Docs·https://developer.mozilla.org

**manifest**.**json** \- **Mozilla** \- MDN Web Docs

The manifest.json file is the only file that every extension using WebExtension APIs must contain.

[](https://extensionworkshop.com/extension-basics/)

Firefox Extension Workshop·https://extensionworkshop.com

**Extension** Basics

Learn the basics of Firefox extension development. Explore the anatomy of a browser add-on, WebExtensions API concepts, and the manifest.json file.

[](https://github.com/cezaraugusto/browser-extension-manifest-fields)

GitHub·https://github.com

Parse and resolve browser **extension manifest** fields to absolute paths.

HTML, icons, JSON, and scripts declared in the manifest are resolved to absolute file system paths, with public-root inputs normalized (e.g., /something , /public/something , public/something ). Brows

[](https://stackoverflow.com/questions/41876439/how-to-access-the-manifest-json-file-of-a-firefox-extension)

Stack Overflow·https://stackoverflow.com

How to access the **manifest**.**json file** of a **Firefox extension**?

Highest score (default), Trending (recent votes count more), Date modified (newest first), Date created (oldest first). This answer is useful. 8\. This answer is not useful. Save this answer. Loading w

[](https://developer.chrome.com/docs/extensions/reference/manifest/web-accessible-resources)

Chrome for Developers·https://developer.chrome.com

**Manifest** \- Web Accessible Resources | Chrome **Extensions**

Only pages or scripts loaded from an extension's origin can access that extension's resources. Manifest declaration. Use the web\_accessible\_resources manifest property to declare which resources are e

[](https://www.pentest-book.com/others/browser-extension-security)

Pentest Book·https://www.pentest-book.com

Browser **Extension** Security | Pentest Book

Chrome Web Store https://chrome.google.com/webstore/category/extensions # Firefox Add-ons https://addons.mozilla.org/en-US/firefox/extensions/ # Enterprise extension policies # Windows registry reg qu

[](https://kaiwern.com/posts/2022/02/12/writing-a-simple-firefox-extension/)

kaiwern.com·https://kaiwern.com/posts/2022/02/12/writing-a-simple-firefox-extension/

Writing a simple **Firefox Extension**

Basic structure of web extension. Web extension is HTML, CSS and JavaScript that run on the web browser with some restrictions and permissions. Before writing any new kind of project, is always good t

[](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/manifest.json/action)

MDN Web Docs·https://developer.mozilla.org

action - MDN Web Docs - Mozilla

Firefox remembers the default\_area setting for an extension, even if that extension is uninstalled and subsequently reinstalled. To force the browser to acknowledge a new value for default\_area , the 

## file structure

file structure

9:55 PM

### file structure

Here is the **file tree containing strictly the files Firefox itself natively recognizes, parses, or executes**—with zero internal HTML imports (like popup CSS/JS) or helper modules included:

text

```
firefox-extension/
├── manifest.json                 # [Auto] Required root blueprint
├── _locales/                     # [Auto] Native i18n folder (requires default_locale)
│   └── en/
│       └── messages.json
├── META-INF/                     # [Auto] Added by Mozilla upon signing (.xpi only)
│   ├── manifest.mf
│   ├── mozilla.sf
│   └── mozilla.rsa
│
├── background.js                 # background.scripts / background.service_worker
├── content.js                    # content_scripts[].js
├── content.css                   # content_scripts[].css
├── user-script-api.js            # user_scripts.api_script
│
├── popup.html                    # action.default_popup / browser_action.default_popup
├── page-action.html              # page_action.default_popup
├── sidebar.html                  # sidebar_action.default_panel
├── options.html                  # options_ui.page
├── devtools.html                 # devtools_page
├── newtab.html                   # chrome_url_overrides.newtab (or bookmarks / history)
├── protocol-handler.html         # protocol_handlers[].uriTemplate
│
├── ruleset.json                  # declarative_net_request.rule_resources[].path
├── dictionary.dic                # dictionaries (Hunspell word list)
├── dictionary.aff                # dictionaries (Hunspell affix rules)
│
├── icon.png                      # icons / action / sidebar / theme_icons (png/svg/ico)
└── web-accessible-asset.js       # web_accessible_resources (any exposed file)

```



#### Summary of Path Rules

* **Fixed Paths (`[Auto]`):** Only `manifest.json`, `_locales/<lang>/messages.json`, and `META-INF/*` have hardcoded locations enforced by Firefox.
* **Custom Paths:** Every other file above can live in any subfolder or have any filename you choose, provided its exact relative path is registered under its corresponding key in `manifest.json`.

Would you like to see the **corresponding `manifest.json`** that maps all of these recognized files, or are you ready to start building with a specific subset?

## why can firefox extension archi be engineered this way unlike many heavy apps like vscode, requiring dep injection context and massive specific loading or cleanup apis

why can firefox extension archi be engineered this way unlike many heavy apps like vscode, requiring dep injection context and massive specific loading or cleanup apis

9:57 PM

### why can firefox extension archi be engineered this way unlike many heavy apps like vscode, requiring dep injection context and massive specific loading or cleanup apis

Firefox can keep its extension architecture so declarative and lightweight because  \[Highlight start\] **browsers already have a built-in sandboxed runtime, strict process isolation, and a fixed document lifecycle** \[Highlight end\] , whereas heavy desktop apps like VS Code have to invent an entire plugin platform from scratch on top of a single shared application core.

#### 1\. The Browser Already _Is_ a Sandboxed Runtime

Firefox's entire job is to download untrusted code (websites), execute it in isolated processes, render HTML/CSS UIs, and destroy all memory when a tab closes.

* **No manual cleanup APIs needed:** When you close a toolbar popup or a browser tab, Firefox's rendering engine (Gecko) automatically tears down that window's DOM, JavaScript heap, and event listeners. In VS Code, plugins share a long-lived Extension Host process, so VS Code must force developers to register every event listener into `context.subscriptions` (`Disposable` pattern) to prevent memory leaks.
* **Out-of-the-box UI sandboxes:** Firefox natively renders popups, sidebars, and options pages as standard, isolated web views. VS Code does not let extensions freely inject arbitrary HTML/CSS into its core workbench DOM (which would break layout or security); instead, VS Code must expose rigid, programmatic UI APIs (`TreeDataProvider`, `WebviewPanel`, `StatusBarItem`) that require dependency injection (`ExtensionContext`) to wire up.

#### 2\. Declarative Registration vs. Imperative Activation

* **Firefox registers capabilities statically (`manifest.json`):** Because web pages and browser events follow predictable patterns (URL matches, tab updates, toolbar clicks), Firefox reads `manifest.json` at install time and sets up lightweight native listeners. Your code does not even load into memory until a matching URL is visited or a button is clicked.
* **VS Code wires capabilities dynamically (`activate(context)`):** IDE features—like language servers, AST parsers, custom debuggers, and workspace-dependent commands—cannot be expressed purely in static JSON. VS Code must wake up the extension's Node.js runtime, pass it a live `ExtensionContext` object, and let the extension imperatively construct and register stateful services at runtime.

#### 3\. Standardized Surface vs. Deep Core Integration

* **WebExtensions talk to a narrow, standardized API:** Firefox extensions interact with the browser through an asynchronous, JSON-serializable message bridge (`browser.*` APIs). Because every boundary is a process/IPC boundary, extensions cannot hold direct memory references to Firefox's internal C++/Rust objects.
* **IDE plugins integrate deeply with live workspace state:** A VS Code extension needs synchronous or high-frequency access to active text buffers, syntax trees, terminal streams, and file watchers. That deep coupling requires dependency injection, service containers, and explicit lifecycle hooks (`activate` / `deactivate`) to keep the editor responsive.

#### Summary Comparison

| Architectural Trait    | Firefox (WebExtensions)                                        | Heavy Apps (e.g., VS Code)                                           |
| ---------------------- | -------------------------------------------------------------- | -------------------------------------------------------------------- |
| **Underlying Runtime** | Multi-process web engine (built for ephemeral, untrusted code) | Node.js / Electron host process (built for stateful desktop tooling) |
| **Memory & Cleanup**   | Automatic via browser tab/popup teardown                       | Manual via Disposable / context.subscriptions                        |
| **UI Rendering**       | Native isolated HTML/CSS documents                             | Restricted programmatic APIs + isolated Webviews                     |
| **Wiring & State**     | Declarative JSON manifest + async message passing              | Imperative activate(context) \+ dependency injection                 |

_(Historically, Firefox actually used to work like VS Code! Prior to 2017, Firefox's legacy XUL/XPCOM add-ons injected code directly into the browser's live UI and C++ internals, requiring complex startup/shutdown hooks and causing frequent crashes and memory leaks whenever Firefox updated—which is the exact reason Mozilla migrated to the declarative WebExtensions model.)_

Are you designing a **plugin system for your own application**, or comparing **extension architectures** to decide how to structure a project? Let me know, and we can explore how to apply declarative vs. dependency-injected patterns to your use case.

# . thinking

firefox has no features.

you could not even "register a command", like in userscript.

you have to build yourself on web, in extension specific ways.

and if you wanna override sth on some real apps, it's the same difficult, if not more.

# are chromium and firefox extension archi similar

 \[Highlight start\] **Yes, Chromium and Firefox extension architectures are very similar on the surface because both are built on the [WebExtensions API](https://faraazansari.medium.com/chrome-vs-firefox-extensions-the-real-differences-every-developer-should-know-fde1077079cb) standard** \[Highlight end\] **.** However, they diverge significantly under the hood in how they handle background execution, API promises, and network interception. [](https://faraazansari.medium.com/chrome-vs-firefox-extensions-the-real-differences-every-developer-should-know-fde1077079cb)

### Shared Foundation

At a structural level, extensions for both browsers use the same core building blocks, meaning simple add-ons can often be ported with minimal changes. [](https://metadesignsolutions.com/blog/cross-browser-extension-development-chrome-vs-firefox-vs-edge)

* **Manifest File.** Both require a `manifest.json` file to define permissions, metadata, and entry points.
* **Content Scripts.** Both inject JavaScript and CSS into isolated worlds alongside web pages to read or modify the DOM.
* **UI Components.** Both use standard HTML, CSS, and JavaScript for popups, options pages, and developer tools panels.
* **Core APIs.** Both share standard interfaces for storage, tabs, bookmarks, and message passing between isolated contexts. [](https://faraazansari.medium.com/chrome-vs-firefox-extensions-the-real-differences-every-developer-should-know-fde1077079cb)

### Key Architectural Differences

Once you move past basic UI and DOM manipulation, the underlying execution models differ in several critical ways. [](https://faraazansari.medium.com/chrome-vs-firefox-extensions-the-real-differences-every-developer-should-know-fde1077079cb)

| Feature                  | Chromium (Chrome, Edge, Brave)                                                                             | Firefox (Gecko)                                                                                                                    |
| ------------------------ | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| **Manifest Support**     | Strictly enforces **Manifest V3 (MV3)**.                                                                   | Supports both **Manifest V2 (MV2)** and **MV3**.                                                                                   |
| **Background Execution** | Uses non-persistent, event-driven **Service Workers** with no DOM access that terminate when idle.         | Supports persistent background pages/scripts (in MV2) alongside event pages and service workers, making long-running state easier. |
| **API Namespace**        | Primarily uses the chrome.\* namespace (historically callback-based, with gradual Promise support in MV3). | Uses the standard Promise-based browser.\* namespace (while also supporting chrome.\* for compatibility).                          |
| **Network Interception** | Relies heavily on the declarative declarativeNetRequest API, restricting real-time request modification.   | Retains full support for the blocking webRequest API, allowing dynamic, programmatic interception.                                 |
| **Message Routing**      | Allows direct messaging from popups to content scripts.                                                    | Generally favors routing messages through a central background hub.                                                                |

### Practical Impact for Developers

* **Cross-Browser Polyfills.** Developers commonly use Mozilla's `webextension-polyfill` library to normalize the `chrome.*` and `browser.*` namespaces so a single codebase works across both engines. [](https://faraazansari.medium.com/chrome-vs-firefox-extensions-the-real-differences-every-developer-should-know-fde1077079cb)
* **State Management.** Because Chromium aggressively terminates idle service workers, developers must persist state to `chrome.storage` rather than relying on global variables in memory. [](https://faraazansari.medium.com/chrome-vs-firefox-extensions-the-real-differences-every-developer-should-know-fde1077079cb)

Are you planning to **port an existing extension** or **build a new cross-browser extension** from scratch? If you share what **APIs or features** it relies on (like ad-blocking, background timers, or DOM scraping), I can highlight the exact compatibility hurdles you'll run into.

* [](https://faraazansari.medium.com/chrome-vs-firefox-extensions-the-real-differences-every-developer-should-know-fde1077079cb)  
Medium·Faraaz Ansari  
Medium  
February 22, 2026 — Chrome uses Manifest V3 (service workers, non-persistent, event-driven, no direct DOM access, frequent state re-initialization, st...
* [](https://metadesignsolutions.com/blog/cross-browser-extension-development-chrome-vs-firefox-vs-edge)  
MetaDesign Solutions  
Cross-Browser Extension Development: Chrome vs. Firefox vs ...  
Jul 13, 2026 — A simple extension that injects CSS or reads page content can often run on Chrome, aggressively each browser terminates idle proce...
* [](https://www.facebook.com/TheRakyatPost/videos/why-do-people-use-firefox-instead-of-google-chrome/1243833476759571/)  
Facebook·The Rakyat Post  
It's all about control. Firefox lets users take charge of their ...  
Oct 23, 2024 — It’s all about control. Firefox lets users take charge of their browsing experience with extensions that actually work the way th...  
[0:46](https://www.facebook.com/TheRakyatPost/videos/why-do-people-use-firefox-instead-of-google-chrome/1243833476759571/)



# how does deepseek harness hot load extensions on web

2:51 AM

### how does deepseek harness hot load extensions on web

**DeepSeek Harness (DSH)** hot-loads extensions on the web  \[Highlight start\] using the **Cordis meta-framework** \[Highlight end\] , which treats every component—including UI widgets, tools, and agent loops—as a runtime-swappable plugin. When you launch the Web UI (via `npx @deepseek-ai/dsh web`), a local Node.js backend manages the plugin tree and pushes live updates to the browser interface. [](https://www.deepseek.com/en/harness/)

#### How the Hot-Load Architecture Works

* **Runtime Mounting and Unmounting.** The [Cordis kernel](https://note.com/lunamen%5Fdou/n/n63ee1aabb88c?hl=en) dynamically mounts and unmounts plugin components during active execution. It tracks dependency trees so adding a plugin loads its requirements immediately without restarting the server.
* **Reversible Side Effects (`ctx.effect`).** Extensions register capabilities through [context APIs](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/cookbook/extension-cookbook.md) like `ctx.effect` and `ctx.tools`. When a plugin is disabled or updated, Cordis automatically rolls back all registered hooks, tools, and UI elements to prevent memory leaks or orphaned state. [](https://medium.com/@cdcore/deepseeks-new-harness-has-one-rule-everything-is-a-plugin-bfc0f39d92ed)
* **Layered Configuration Patches.** DSH assembles its active plugin tree from layered YAML files (`cordis.patch.yml`), spanning global bundles, user profiles, and CLI flags. Modifying a patch file updates the active configuration tree in memory. [](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/cookbook/extension-cookbook.md)
* **Web UI Event Streaming.** UI extensions hook directly into browser session streams (`agent/assistant-stream` and `session/event`). When a plugin mounts on the local host (`127.0.0.1:3080`), the Web UI dynamically injects new dashboard widgets, overlays, or review slots into your active session. [](https://xcloud.host/what-is-deepseek-harness-features-architecture-use-cases/)

#### Ways to Hot-Load Extensions

* **Creator Mode (In-Chat Generation).** Switching the Web UI to **Creator Mode** allows the agent to inspect its own runtime. When you describe a new feature in chat, the agent writes the plugin file, asks for a single approval click, and hot-loads the extension directly into your live session. (On [Reddit](https://www.reddit.com/r/DeepSeek/comments/1vthl6g/deepseek%5Fharness%5Fthe%5Feverything%5Fis%5Fa%5Fplugin%5Fpitch/), opinions are mixed on Creator Mode: some users find it difficult to prompt complex plugins reliably, while others note that writing plugins manually is straightforward once you learn the Cordis structure.)
* **Zero-Boilerplate File Drops.** Adding a custom capability requires dropping a single script file into your local plugin directory without a build step or manifest file. The harness detects the file and registers it into the active context.
* **Profile Patching.** You can toggle existing plugins or wire up external Model Context Protocol (MCP) servers by editing your profile's `cordis.patch.yml` file. [](https://www.youtube.com/watch?v=9F9x3MufdMQ&t=61)

If you're looking to build or install a specific extension, let me know:

* What **type of capability** you want to add (a custom UI widget, a tool hook, or an MCP integration)
* Whether you are **writing it manually** or using **Creator Mode**

I can share the exact `ctx` registration pattern or `cordis.patch.yml` snippet you need.

+7

* [](https://www.youtube.com/watch?v=9F9x3MufdMQ&t=61)  
YouTube·Hugging Face  
DeepSeek Harness (DSH) EXPLAINED | Everything Is a Plugin  
The DeepSeek Harness application is primarily used as an Electron-based desktop application, which is a wrapper around a previous ...  
2m
* [](https://www.deepseek.com/en/harness/)  
DeepSeek  
DeepSeek Harness | Explore the limits of intelligence  
DeepSeek Harness: Open-source desktop app and web UI harness built on Cordis's "everything is a plugin" architecture, available in...
* [](https://medium.com/@cdcore/deepseeks-new-harness-has-one-rule-everything-is-a-plugin-bfc0f39d92ed)  
Medium·Cordero Core  
DeepSeek's New Harness Has One Rule: Everything Is a Plugin  
harness scaffolds, builds, and hot-loads a new plugin into your. The demos making the rounds are toys, little dashboard widgets, a...

Show all

## does it send code to frontend

does it send code to frontend

3:20 AM

### does it send code to frontend

**It depends on what type of plugin you load.** DeepSeek Harness splits its architecture cleanly between server-side `host/` packages and browser-side `client/` packages, so frontend code is only sent to the browser when an extension registers browser-visible UI behavior. [](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/cookbook/extension-cookbook.md)

#### How Code Delivery Works by Plugin Type

* **Backend-Only Plugins (No Frontend Code Sent).** Tools, LLM adapters, sandboxes, and agent loops execute entirely inside the local Node.js runtime (`127.0.0.1:3080`). When you hot-load a backend tool, the server simply emits standard JSON session events (`session/event` or `agent/assistant-stream`) over WebSocket/HTTP to update the existing UI. [](https://open-vsx.org/extension/floatinghotpot/deepseek-harness-for-vscode)
* **Browser UI Plugins (Client Code Sent).** If an extension registers a custom React component, conversation row, or dashboard panel via the [packages/client/](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/README.md) APIs (such as registering a `ConversationNodeDefinition` and a keyed Chat renderer), the host server delivers that client bundle to the browser so the React 19 frontend can mount the new component. [](https://github.com/deepseek-ai/deepseek-harness)
* **Host-Driven UI Hooks (Data Only, No Client JS).** Some UI features—like Forge review lenses—run their logic on the server side (`host/`) and only pass structured data (like file paths and line ranges) to the existing frontend viewer. [](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/cookbook/extension-cookbook.md)

#### Security and Runtime Boundaries

* **Local Loopback Execution.** Because `dsh web` runs locally on your machine rather than on a remote cloud server by default, any "frontend" code delivered to the browser is served directly from your local filesystem (`~/.dsh` or your project directory). [](https://github.com/deepseek-ai/deepseek-harness)
* **Approval Gateways.** In **Creator Mode**, when the agent writes a new plugin, it pauses and requires explicit user approval before mounting the plugin or injecting any code into the active host or client context. [](https://www.youtube.com/watch?v=9F9x3MufdMQ)

Are you trying to:

* **Build a custom UI widget** that needs to run React code in the browser
* **Audit security/sandboxing** for third-party plugins

Let me know your goal, and I can point you to the exact `host/` vs. `client/` registration pattern.

+6

* [](https://github.com/deepseek-ai/deepseek-harness)  
GitHub  
DeepSeek Harness: Everything is a Plugin. - GitHub  
DeepSeek Harness ( dsh ) is an open-source agent harness developed by DeepSeek AI. An SSH launch only prints the host URL because ...
* [](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/cookbook/extension-cookbook.md)  
GitHub  
extension-cookbook.md - deepseek-harness - GitHub  
A UI plugin combines durable session/event records (Assistant settlements, turn/step boundaries, and tool activity) with transient...
* [](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/README.md)  
GitHub  
deepseek-harness/packages/client/README.md at master  
The client/ group provides the browser experience for the dsh web GUI, including conversation, navigation, settings, approvals, fi...

Show all

## does it send code to frontend for web customization

does it send code to frontend for web customization

3:21 AM

### does it send code to frontend for web customization

 \[Highlight start\] **Yes, for custom UI components and browser-side behavior, DeepSeek Harness sends compiled client JavaScript directly to the frontend.** \[Highlight end\]  However, simple layout tweaks (like pinning items) only send configuration state.

#### How Web Customization Delivery Works

* **Custom UI Slots and Widgets (Sends Client JS).** When a plugin adds new React components—such as custom settings forms, sidebar panels, or slash-command popups—it declares a browser half (`./client` export and `dsh.client` manifest). The local host server (`@deepseek-ai/dsh-web-app`) serves that compiled client bundle to the browser, where [ctx.clientModules](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/README.md) loads it and [ctx.uiRenderer](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/README.md) mounts it into the active React 19 UI slots.
* **Development Hot-Reloading (Sends Updated Client Modules).** During plugin development, the `hmr/` client package refreshes updated browser modules in place without requiring a full page reload. [](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/README.md)
* **Built-In Launcher & Layout Tweaks (Data/State Only).** Features like pinning or unpinning plugin launchers in menus (handled by `ui-entry-customization`) or toggling existing plugin settings only synchronize JSON state over `ctx.connection` RPC calls rather than shipping new executable code. [](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/README.md)

#### Key Takeaway on Execution

Because DSH runs locally (`127.0.0.1:3080`) and injects custom UI plugins straight into the browser DOM without an iframe sandbox, any client-side web customization runs with full access to your browser session. [](https://www.orcarouter.ai/blog/deepseek-harness-plugins)

If you're exploring web customization, let me know:

* Whether you want to **build a custom UI slot** (like a sidebar widget or settings page)
* Or if you're evaluating **browser security/isolation** for untrusted plugins

I can show you the exact `ctx.slots.register` pattern or trust-fence setup.

+4

* [](https://github.com/deepseek-ai/deepseek-harness)  
GitHub  
DeepSeek Harness: Everything is a Plugin. - GitHub  
prepares the repository artifacts. pnpm dsh web uses those built artifacts without rebuilding.
* [](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/AGENTS.md)  
GitHub  
deepseek  
\# New plugin package checklist ・ package images, dsh.client manifest, files list), tsconfig.json ・ using CSS Modules, README.md wi...
* [](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/README.md)  
GitHub  
deepseek-harness/packages/client/README.md at master  
The client/ group provides the browser experience for the dsh web GUI, including conversation, navigation, settings, approvals, fi...

Show all

## what web api does it use under the hood

what web api does it use under the hood

3:21 AM

### what web api does it use under the hood

Under the hood, DeepSeek Harness uses **standard ES Modules (ESM)** paired with a **custom runtime module loader (`@deepseek-ai/dsh-client-modules`)** and  \[Highlight start\] **HTTP/WebSocket RPC** \[Highlight end\] —rather than browser sandboxing APIs like `<iframe>` or Shadow DOM.

#### Core Web APIs & Browser Mechanisms

* **ES Modules (`import` / ESM Bundles).** Client plugins are compiled as standard JavaScript ES modules. The host server exposes these bundles over HTTP under a `/plugins` route (or via a `fetchBundle()` carrier), and the browser shell (`@deepseek-ai/dsh-web`) fetches and evaluates them dynamically. [](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/modules/README.md)
* **Shared Module Table (Singleton Dependency Injection).** Instead of browser Import Maps, DSH uses a custom client module registry (`ctx.clientModules`). When a plugin bundle loads, it registers a lazy factory function; when materialized, the shell resolves shared dependencies (like React 19) from a single host-managed module table so every plugin shares the exact same library instances. [](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/README.md)
* **Fetch API & WebSockets (`ctx.connection`).** To trigger hot-loads, sync UI state, and stream agent events, the browser communicates with the local Node.js server (`127.0.0.1:3080`) over persistent JSON-RPC connections (`ctx.connection`), while [ctx.fileUpload](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/README.md) uses standard `fetch` streams and `Blob` objects for binary transfers. [](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/README.md)
* **Direct DOM Mounting (React Portals / Slots).** Rather than isolating custom UI inside Web Components or `<iframe>` elements, [ctx.uiRenderer](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/README.md) binds plugin React components directly into named slot trees in the main document DOM.
* **Custom HMR (Hot Module Replacement).** During development, the `@deepseek-ai/dsh-client-hmr` package tracks static module dependency links, swaps out updated ESM modules in memory, and re-runs Cordis's `apply()` lifecycle hook without refreshing the page. [](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/README.md)

Are you looking to:

* **Write a client plugin** and need to know how `dsh.client.external` handles third-party ESM dependencies
* **Inspect the `/plugins` network requests** or module boot graph in browser DevTools

Let me know which direction you'd like to explore!

+3

* [](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/README.md)  
GitHub  
deepseek-harness/packages/client/README.md at master  
The client/ group provides the browser experience for the dsh web GUI, including conversation, navigation, settings, approvals, fi...
* [](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/modules/README.md)  
GitHub  
deepseek-ai/dsh-client-modules - GitHub  
Plugin bundles execute lazily — running a bundle only registers a factory, and module side effects run at materialization — so not...
* [](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/web/README.md)  
GitHub  
deepseek-harness/packages/client/web/README.md at master  
Built-in and installed browser plugins in the same page receive the same module instances. The shell supplies the dependency versi...

Show all

## how do they make serialized code live, like new function?

how do they make serialized code live, like new function?

3:22 AM

### how do they make serialized code live, like new function?

No—it **does not use `new Function()`, `eval()`, or `Blob` URLs** to execute serialized code. Instead, it turns plugin code into live JavaScript  \[Highlight start\] using **DOM `<script>` tag injection** paired with a **Lazy CommonJS (CJS) factory registry** inside \[Highlight end\] `@deepseek-ai/dsh-client-modules`.

#### How Serialized Code Becomes Live Execution

* **1\. Boot Graph Injection (`window.__DSH_BOOT__`).** When the page loads (or updates), the Node.js host injects an inline `<script>` block setting `window.__DSH_BOOT__` (escaping `<` characters so plugin strings cannot break out of the tag). This JSON boot graph lists every enabled client plugin along with its versioned combo-bundle URL under `/plugins`. [](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/modules/README.md)
* **2\. Dynamic `<script>` Transport.** Rather than fetching raw code strings and evaluating them via `new Function()`, the client module loader injects standard `<script>` elements pointing to the host's `/plugins` HTTP route (or resolves them through a `fetchBundle()` carrier). The browser's native JS engine parses and executes the script directly. [](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/modules/src/client/manifest.ts)
* **3\. Lazy-CJS Factory Registration (No Immediate Side Effects).** Executing the loaded `<script>` bundle does not immediately run your plugin's logic. Instead, the compiled bundle calls a global registration hook on the client module system (`ctx.modules`), handing it a standard JavaScript **factory function** `(require) => exports` and optional metadata. [](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/modules/README.md)
* **4\. On-Demand Materialization (`factory(require)`).** When Cordis's `EntryTree.import` actually activates the plugin (or another module `require`s it), the loader invokes that registered factory function (`factory(require) → exports`), passes in its custom `require` resolver for shared dependencies (like React 19), and memoizes the resulting exports in `loadCache`. [](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/modules/src/client/manifest.ts)
* **5\. Hot-Swapping via Revisioned `<script>` URLs.** When a plugin is edited or generated in Creator Mode, the host rebuilds the bundle, bumps its content hash, and updates the boot graph. The HMR hook points the updated entry to a new revisioned `/plugins` URL, loads the new `<script>` tag to overwrite the factory in the registry, and re-runs Cordis's `apply()` lifecycle. [](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/subsystems/client-modules.md)

If you're digging into the internals of `dsh-client-modules`, let me know if you want to see:

* How **shared dependencies** (like React or `@deepseek-ai/cordis`) are mapped into that custom `require()` function
* How **HMR disposes** of the old module exports before materializing the new factory

+3

* [](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/modules/src/client/manifest.ts)  
GitHub  
manifest.ts - deepseek-harness - GitHub  
Materialization \* (factory(require) → exports) happens on first import/require … a factory that requires \* another registered-but-
* [](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/modules/README.md)  
GitHub  
deepseek-ai/dsh-client-modules  
First import or synchronous require materializes JavaScript and caches its exports; recursive require cycles reject.
* [](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/subsystems/client-modules.md)  
GitHub  
client-modules.md - deepseek-harness - GitHub  
A graph describes desired browser entries without … a new combo-map URL appears only after a bundle revision changes, validates sn...

Show all

## what are the ways dynamic code can be loaded, compare

what are the ways dynamic code can be loaded, compare

3:23 AM

### what are the ways dynamic code can be loaded, compare

There are **six primary ways to load and execute dynamic JavaScript in the browser**, ranging from native browser module loading to raw string evaluation.

DeepSeek Harness chose **Dynamic `<script>` Tag Injection** (paired with a custom CJS factory) because it avoids Content Security Policy (CSP) `unsafe-eval` blocks while keeping full control over shared singleton dependencies like React 19.

#### Comparison of Dynamic Code Loading Techniques

| Method                                       | Mechanism                                                                                                               | CSP Compatibility                                              | Isolation / Security                                                          | Dependency Sharing                                                                  | Best Use Case                                                                   |
| -------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- | ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| **1\. Dynamic <script> Tag** _(Used by DSH)_ | Appends <script src="..."> to the DOM; script calls a global registry function.                                         | **High** (Requires only script-src allowlist; no unsafe-eval). | **None** (Runs in main window scope with full DOM access).                    | **Manual** (Via global registry or custom require wrapper).                         | Trusted local plugins, Webpack/Vite chunk loading, legacy/UMD bundles.          |
| **2\. Dynamic import()**                     | Native JS expression await import(url) returning an ES Module namespace.                                                | **High** (Follows standard script-src directives).             | **None** (Runs in main window scope, though module-scoped).                   | **Native** (Via <script type="importmap"> or bundler externals).                    | Modern ESM-first web apps, lazy-loading routes/components.                      |
| **3\. Blob / Data URLs + import()**          | Wraps a code string in new Blob(\[code\], {type: 'text/javascript'}), creates an object URL, and calls import(blobUrl). | **Medium-Low** (Requires blob: or data: in script-src).        | **None** (Still executes in the main window context).                         | **Hard** (Relative imports break unless rewritten to absolute URLs or import maps). | Executing code generated in memory (e.g., AI codegen, live playgrounds) as ESM. |
| **4\. new Function() / eval()**              | Compiles a raw JS string directly into an executable function in memory.                                                | **Poor** (Blocked by default unless unsafe-eval is enabled).   | **None** (eval accesses local scope; new Function accesses global scope).     | **Easy** (Can pass dependencies directly as function arguments).                    | Legacy template engines, quick math/expression evaluators, JSONP-style loaders. |
| **5\. Sandboxed <iframe> (srcdoc)**          | Loads HTML/JS inside an isolated frame with <iframe sandbox="allow-scripts">.                                           | **High** (Can enforce its own stricter CSP meta tags).         | **Strong** (Separate DOM, origin, and JS heap; communicates via postMessage). | **None** (Cannot share live JS objects like React instances across frames).         | Untrusted third-party widgets, user-submitted code previews, ads.               |
| **6\. Web Workers**                          | Runs a script URL or Blob URL on a separate background OS thread via new Worker().                                      | **Medium** (Controlled by worker-src / child-src).             | **Thread-Isolated** (No DOM or window access; communicates via postMessage).  | **None** (Separate memory space; data must be cloned or transferred).               | Heavy CPU tasks, untrusted non-UI logic, data processing plugins.               |

#### Key Architectural Trade-Offs

* **CSP vs. String Execution:** If you fetch code as a string via `fetch()`, running it with `new Function()` triggers `unsafe-eval` CSP violations, and wrapping it in a `Blob` requires `blob:` permissions. Serving a URL to a `<script>` tag or `import()` bypasses both issues because the browser treats it as a standard network resource.
* **Shared State vs. Sandboxing:** Frameworks like React break if two copies of React run on the same page. Methods 1–4 allow plugins to share a single React instance in the main window, whereas Methods 5–6 (`<iframe>` and Web Workers) isolate untrusted code completely at the cost of serializing every interaction over `postMessage`.
* **Why DSH Avoided Native `import()`:** Native `import()` relies on browser Import Maps (`<script type="importmap">`) to resolve bare specifiers like `import React from 'react'`. Import maps cannot easily be modified after modules start loading, whereas DSH's `<script>` \+ Lazy-CJS factory lets it hot-swap modules and override `require()` resolutions dynamically at runtime.

Are you designing a plugin architecture yourself? Let me know:

* Whether your plugins are **trusted** (first-party/local) or **untrusted** (third-party user scripts)
* If they need to **render shared UI** (like React components) or just run background logic

I can help you pick the cleanest loading and sandboxing pattern for your stack.

## example

example

3:25 AM

### example

Below are concrete, minimal code examples showing how each of the **six dynamic code-loading techniques** works in practice—starting with the **Dynamic `<script>` \+ Lazy Factory** pattern that DeepSeek Harness uses.

#### 1\. Dynamic `<script>` Tag + Lazy Factory _(DeepSeek Harness Pattern)_

The host serves a compiled bundle that registers a factory function into a global registry without executing immediately.

**Plugin Bundle (`/plugins/my-widget.js`):**

javascript

```
// Registers a factory; doesn't run until the host calls it
window.__DSH_REGISTRY__.register('my-widget', (require) => {
  const React = require('react'); // Resolves host's shared singleton
  return {
    render: () => React.createElement('div', null, 'Hello from DSH Plugin!'),
  };
});

```



**Host Loader:**

javascript

```
const factories = new Map();
const sharedDeps = { react: window.React };

window.__DSH_REGISTRY__ = {
  register: (id, factory) => factories.set(id, factory),
};

function loadPlugin(id, url) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = url;
    script.onload = () => {
      // Materialize on demand with custom require()
      const factory = factories.get(id);
      const pluginExports = factory((dep) => sharedDeps[dep]);
      resolve(pluginExports);
    };
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

```



#### 2\. Native Dynamic `import()`

Uses the browser's built-in ES Module loader. Best when dependencies are resolved via `<script type="importmap">` or bundled directly.

**Plugin File (`/plugins/my-widget.mjs`):**

javascript

```
export function activate(ctx) {
  console.log('Loaded natively as an ES Module!', ctx);
}

```



**Host Loader:**

javascript

```
async function loadESMPlugin(url, ctx) {
  // Adding a query param (?v=2) allows hot-reloading a new version
  const module = await import(`${url}?v=${Date.now()}`);
  module.activate(ctx);
}

```



#### 3\. `Blob` URL + `import()` _(In-Memory ESM)_

Turns raw JavaScript strings (such as AI-generated code) into a virtual file URL so the browser can parse it as a native ES module.

javascript

```
async function runGeneratedESM(codeString) {
  const blob = new Blob([codeString], { type: 'text/javascript' });
  const blobUrl = URL.createObjectURL(blob);

  try {
    const mod = await import(blobUrl);
    return mod.default();
  } finally {
    URL.revokeObjectURL(blobUrl); // Clean up memory
  }
}

// Usage:
runGeneratedESM(`export default () => "Executed from memory as ESM!"`);

```



#### 4\. `new Function()` _(Raw String Evaluation)_

Compiles a string directly into a function and passes shared dependencies as explicit arguments. Fast, but blocked by strict Content Security Policies (`unsafe-eval`).

javascript

```
function runStringPlugin(codeString, sharedContext) {
  // Wraps the string as: function(ctx) { <codeString> }
  const factory = new Function('ctx', codeString);
  return factory(sharedContext);
}

// Usage:
const result = runStringPlugin(
  `return ctx.user.toUpperCase() + " loaded!";`,
  { user: 'alice' }
);

```



#### 5\. Sandboxed `<iframe>` (`srcdoc`) _(Untrusted UI Isolation)_

Runs untrusted HTML/JS in a completely separate DOM and memory space, communicating only via `postMessage`.

javascript

```
function mountUntrustedWidget(container, pluginHtmlAndJs) {
  const iframe = document.createElement('iframe');
  // 'allow-scripts' lets JS run, but blocks access to parent DOM/cookies
  iframe.setAttribute('sandbox', 'allow-scripts');
  iframe.srcdoc = `
    <body>
      <button onclick="parent.postMessage({ type: 'PING' }, '*')">Click Me</button>
      <script>${pluginHtmlAndJs}<\/script>
    </body>
  `;

  window.addEventListener('message', (event) => {
    if (event.source === iframe.contentWindow) {
      console.log('Safe message from sandbox:', event.data);
    }
  });

  container.appendChild(iframe);
}

```



#### 6\. Web Worker _(Untrusted Background Logic)_

Executes code on a separate OS thread with zero access to `window` or the DOM.

javascript

```
function runBackgroundPlugin(workerCodeString, inputData) {
  const blob = new Blob([workerCodeString], { type: 'text/javascript' });
  const worker = new Worker(URL.createObjectURL(blob));

  worker.onmessage = (e) => {
    console.log('Result from worker thread:', e.data);
    worker.terminate();
  };

  worker.postMessage(inputData);
}

// Usage:
runBackgroundPlugin(
  `self.onmessage = (e) => self.postMessage(e.data * 2);`,
  21 // Logs: 42
);

```



Would you like to see:

* How **hot-swapping / cleanup** works when unloading a plugin in the `<script>` factory pattern (to avoid memory leaks)
* How to set up an **Import Map** so native `import()` can share libraries like React without a custom `require()` function

## compare script tag and await import

compare script tag and await import

3:26 AM

### compare script tag and await import

**Dynamic `<script>` injection** and **native `await import()`** both load JavaScript over the network without triggering `unsafe-eval` CSP errors, but they differ fundamentally in how they handle **module scope, dependency resolution, caching, and error propagation**.

#### Side-by-Side Comparison

| Dimension                  | Dynamic <script> Tag                                                                                                                   | Native await import(url)                                                                                                                             |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Execution Format**       | Classic script (or type="module" if specified). Classic scripts run in the global window scope.                                        | Always runs in **ES Module (ESM) strict mode** with isolated file scope.                                                                             |
| **Return Value / Exports** | Returns nothing directly. The script must call a global callback or attach properties to window to hand back exports.                  | Returns a **Promise resolving to a Module Namespace Object** ({ default, myExport }).                                                                |
| **Dependency Sharing**     | **Programmatic / Flexible.** Can pass a custom require() function at runtime to swap or mock shared libraries (like React) on the fly. | **Declarative / Static.** Relies on relative URLs or <script type="importmap">, which is locked once module loading begins.                          |
| **Browser Module Cache**   | Removing a <script> tag does not un-run it, but re-inserting a new <script> tag executes the file again.                               | **Permanent per URL.** Calling import('/a.js') twice returns the exact same cached module instance without re-executing.                             |
| **Hot-Reloading (HMR)**    | Easy to overwrite a global registry entry by loading a new <script> tag; old memory can be garbage-collected once unreferenced.        | Requires cache-busting query strings (import('/a.js?t=123')), and **every old URL stays pinned in the browser's module map** for the tab's lifetime. |
| **Error Handling**         | script.onerror only catches **network/404 errors**. Runtime syntax or execution errors fire globally on window.onerror.                | try / catch around await import() cleanly catches **network errors, syntax errors, and top-level execution errors** in one place.                    |
| **Top-Level await**        | Not supported in classic <script> tags.                                                                                                | Supported natively; await import() waits until the child module's top-level await settles.                                                           |

#### Key Trade-Offs

* **When `await import()` is better:**
  * You are building a standard modern web app with self-contained chunks (e.g., lazy-loading routes or modals).
  * You want clean `try/catch` error handling and native `export`/`import` syntax without writing custom global registries.
* **When Dynamic `<script>` is better (Why DeepSeek Harness uses it):**
  * **Runtime Dependency Injection:** Frameworks like React break if a plugin accidentally bundles its own copy of React. With a `<script>` wrapper `(require) => { ... }`, the host controls the exact dependency graph in JavaScript rather than fighting static browser Import Maps.
  * **Frequent Hot-Swapping:** During live plugin editing or AI code generation, cache-busting `await import()` leaks memory because browsers never evict old module URLs from the ESM module map. A `<script>` tag registering into a `Map` lets the host replace and garbage-collect old plugin factories cleanly.
  * **Combo-Bundling:** A single `<script>` request can register dozens of plugins at once (`registry.register('a', ...); registry.register('b', ...);`), whereas native ESM requires separate HTTP requests (or complex virtual URLs) per module.

Are you deciding between these two for a project? Let me know:

* Whether your plugins need to **share framework instances** (like React/Vue) from the host app
* If you need **live hot-reloading** without page refreshes

I can recommend the simplest setup for your constraints.

## can you use esm the dynamic script tag way

can you use esm the dynamic script tag way

3:30 AM

### can you use esm the dynamic script tag way

 \[Highlight start\] **Yes, you can—by setting**  \[Highlight end\] **`script.type = 'module'`.** However, doing so changes how the script behaves, giving you a hybrid that acts almost identically to `await import()` rather than a classic `<script>` tag.

#### How `<script type="module">` Works Dynamically

javascript

```
function loadModuleScript(url) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.type = 'module'; // Enables native ESM parsing
    script.src = url;
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

```



#### What Changes When You Add `type="module"`

| Behavior                   | Classic <script>                                                | <script type="module">                                                                                                                                                 |
| -------------------------- | --------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Syntax & Scope**         | Global scope; import/export throws a SyntaxError.               | Isolated module scope; supports import, export, and top-level await.                                                                                                   |
| **Re-execution / Caching** | Re-appending the same src URL executes the script again.        | **Cached by URL.** Re-appending <script type="module" src="/a.js"> a second time is a no-op; the browser skips it unless you append a cache-busting query (?v=2).      |
| **Getting Exports Back**   | Script must call a global function (window.register(...)).      | script.onload fires, **but you still don't get the export object**—the module still has to call a global registry function to pass its exports back to your host code. |
| **Execution Timing**       | Executes immediately upon download (unless async/defer is set). | Always deferred until the HTML document finishes parsing (even when injected dynamically).                                                                             |

#### The Verdict: Why People Rarely Use Dynamic `<script type="module">`

* **If you write standard `export` statements**, `<script type="module">` gives you no way to read those exports in JavaScript—so `await import(url)` is strictly cleaner because it returns `{ default, ... }` directly.
* **If you use a global registry callback** (like DeepSeek Harness does), `<script type="module">` adds browser URL-caching overhead without giving you any benefit over a classic `<script>` tag (unless your plugin specifically needs top-level `await` or static `import` statements inside the file).

Are you trying to load **existing ESM files** (written with `import`/`export`) into a plugin system, or are you **compiling plugins with a bundler** (like Vite, esbuild, or Rollup)? Knowing your build setup can help narrow down the cleanest format.

## how do they impl require, do extensions have to be written in cjs, do they analyze deps

how do they impl require, do extensions have to be written in cjs, do they analyze deps

3:31 AM

### how do they impl require, do extensions have to be written in cjs, do they analyze deps

 \[Highlight start\] **No, you do not write extensions in CommonJS (CJS)—you write them in standard TypeScript or ESM (** \[Highlight end\] **`import`/`export`).** The "Lazy-CJS" model is strictly an internal compilation and runtime transport format managed by DeepSeek Harness's bundler and client module loader (`@deepseek-ai/dsh-client-modules`). [](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/modules/README.md)

#### 1\. Do Extensions Have to Be Written in CJS?

* **Authoring Format (ESM / TypeScript):** DeepSeek Harness enforces **"ESM everywhere" (`"type": "module"`)** across its codebase and plugins. You write normal `import` and `export` statements (typically in `src/index.ts` and `src/client/index.ts`). [](https://github.com/deepseek-ai/deepseek-harness/discussions/5325)
* **Build-Time Transformation:** When a plugin is packaged or loaded, DSH's build tooling (such as `tsdown` / Rslib) compiles your ESM source code into a CJS-style wrapper function. That compiled output is what gets wrapped into a factory function and served over `/plugins`. [](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/subsystems/client-modules.md)

#### 2\. How `require()` Is Implemented Under the Hood

Inside `@deepseek-ai/dsh-client-modules`, the browser runtime (`ctx.modules` / `ClientModuleSystem`) maintains an in-memory **module registry and `loadCache`** rather than using Node's filesystem `require`: [](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/subsystems/client-modules.md)

* **Factory Registration:** When a `<script>` bundle executes in the browser, it registers a factory callback `(require) => exports` into the module table without running the code yet. [](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/modules/README.md)
* **Custom `require(specifier)` Lookup:** When Cordis activates the plugin (`EntryTree.import`), it invokes that factory and passes in a closure-bound `require` function.
  * If `specifier` matches a **host-provided singleton** (such as `react`, `@deepseek-ai/cordis`, or another loaded plugin), `require()` pulls the already-materialized instance directly from `loadCache`.
  * If `specifier` points to another registered lazy module that hasn't run yet, `require()` synchronously materializes its factory, caches its exports in `loadCache`, and returns them.
  * **Cycle Detection:** The loader tracks the active resolution stack and immediately rejects recursive `require` cycles. [](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/AGENTS.md)

#### 3\. How Dependency Analysis Works

DSH analyzes dependencies across **both build time and runtime**, rather than doing naive regex parsing in the browser:

* **Build-Time Static Analysis (Bundler + `dsh.client.external`):** During compilation (`tsdown.client.ts`), the bundler traverses your static `import` graph. Any package listed in DSH's baseline shared libraries or your `package.json`'s `dsh.client.external` field is left as an external `require('pkg-name')` call. All other third-party npm packages are bundled inline directly into your plugin's `lib/client.js` so the browser doesn't have to fetch extra files. [](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/AGENTS.md)
* **Host-Side Graph Composition (`window.__DSH_BOOT__`):** Before sending the page to the browser, the Node.js host scans all enabled plugins declaring `dsh.client`, resolves their package metadata, and builds a deterministic boot graph (`WebBootEntry` rows) injected into `window.__DSH_BOOT__`. [](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/subsystems/client-modules.md)
* **Runtime Edge Tracking:** As `require()` executes in the browser, `ClientModuleSystem` records the **observed dependency edges** and `ownerId` on each module record. When a plugin is hot-reloaded or uninstalled, Cordis uses these tracked edges alongside `ctx.effect` to tear down dependent modules cleanly. [](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/cookbook/extension-cookbook.md)

If you are building a client extension or replicating this architecture, let me know if you'd like to see:

* How **`dsh.client.external`** is configured in `package.json` to share third-party UI libraries
* How **Creator Mode** skips manual build steps when generating single-file plugins on the fly

+4

* [](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/subsystems/client-modules.md)  
GitHub  
client-modules.md - deepseek-harness - GitHub  
It scans the host Loader's entries for packages declaring dsh.client , composes the window.\_\_DSH\_BOOT\_\_ entry graph, serves versio...
* [](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/AGENTS.md)  
GitHub  
deepseek  
Static libraries are Web-shell build inputs: merges their imports, A dynamic browser half uses the baseline plus dsh.client.extern...
* [](https://github.com/deepseek-ai/deepseek-harness/discussions/5325)  
GitHub  
Validate and build DSH Bundles #5325 - deepseek-harness  
Configuration is only needed when a project uses different paths or additional patch-module mappings. @deepseek-ai/cordis as a pee...

Show all

## how could it be impl simpler

how could it be impl simpler

3:32 AM

### how could it be impl simpler

If I were building a hot-loadable web plugin system from scratch without needing DeepSeek Harness's massive multi-package Cordis graph, I would drop the custom CJS factory compiler, `<script>` tag registry, and boot graph entirely. Instead, I would use **Native ESM + Browser Import Maps + `await import()`**.

This replaces thousands of lines of custom module-loader code with \~40 lines of standard browser APIs.

#### The Simplest Architecture: Import Maps + `await import()`

##### 1\. Share Framework Dependencies with an Import Map (Zero Custom `require`)

Instead of compiling plugins to CJS and writing a custom `require()` function to share React, declare your host app's singletons once in your `index.html`. The browser natively routes every plugin's `import React from 'react'` to your host's exact instance.

html

```
<script type="importmap">
{
  "imports": {
    "react": "/vendor/react.esm.js",
    "react-dom": "/vendor/react-dom.esm.js",
    "@my-app/sdk": "/sdk/index.js"
  }
}
</script>

```



##### 2\. Write and Serve Pure ESM Plugins (Zero Custom Bundling)

Plugins are standard `.js` or `.ts` files transpiled with a single `esbuild` call (`format: 'esm'`, `external: ['react', 'react-dom', '@my-app/sdk']`). They simply export a `mount` function that returns a cleanup callback.

javascript

```
// /plugins/hello-widget.js
import React from 'react';

export function mount(container, sdk) {
  const root = sdk.createRoot(container);
  root.render(React.createElement('div', null, 'Hot-loaded in 20 lines!'));

  // Return a cleanup function for hot-reloading
  return () => root.unmount();
}

```



##### 3\. Hot-Load & Swap in \~25 Lines of Host Code

When your backend notifies the browser over WebSocket/SSE that a plugin changed, run the previous cleanup function and re-import with a cache-busting timestamp (`?t=...`).

javascript

```
const activeCleanups = new Map();

async function hotLoadPlugin(pluginId, url, container, sdk) {
  // 1. Tear down the old version if it exists
  if (activeCleanups.has(pluginId)) {
    activeCleanups.get(pluginId)();
    activeCleanups.delete(pluginId);
  }

  // 2. Fetch and execute the new ESM module natively
  const mod = await import(`${url}?t=${Date.now()}`);

  // 3. Mount and save the new teardown hook
  const cleanup = mod.mount(container, sdk);
  if (cleanup) activeCleanups.set(pluginId, cleanup);
}

```



#### What You Gain vs. What You Trade Off

* **What you eliminate:** No custom `window.__REGISTRY__`, no `<script>` tag DOM manipulation, no CJS wrapper compilation, and no manual dependency-edge tracking.
* **The two main trade-offs:**
  1. **Memory retention on heavy edits:** Because browsers never garbage-collect URLs from the native ESM module map, reloading a plugin 500 times in one tab session will hold old module code in memory until you refresh the page.
  2. **Fixed shared dependencies:** Once the first ES module loads on the page, the browser locks the `<script type="importmap">`, meaning plugins can't dynamically add _new_ shared libraries at runtime without bundling them inline.

_(Note: If your host app already uses Vite or Webpack and you can't easily expose `/vendor/react.esm.js` as a standalone URL, a common middle ground is exposing `window.MyAppDeps = { React }` and having a 5-line `esbuild` plugin rewrite `import React from 'react'` into `const React = window.MyAppDeps.React` at compile time.)_

Are you prototyping a plugin system right now? Let me know:

* Which **frontend framework and bundler** your host app uses (e.g., Vite, Next.js, vanilla JS)
* Whether plugins are **authored by developers** or **generated dynamically at runtime** (like an AI agent writing code)

I can tailor a working starter snippet for your exact setup.

## how does react consider it singleton

how does react consider it singleton

3:35 AM

### how does react consider it singleton

 \[Highlight start\] React doesn't actually enforce a global singleton itself \[Highlight end\] —instead, **React breaks if two different copies of the `react` module run in the same rendering tree** because React stores its internal hook state (`ReactCurrentDispatcher`) inside a private, module-scoped variable.

#### Why Two Copies of React Break

* **Module-Scoped State (`__SECRET_INTERNALS...`):** Inside `react.js`, React creates a hidden internal object (`React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_WILL_BE_FIRED` in React 19) that tracks which component is currently rendering and holds the active `useState` / `useEffect` dispatcher.
* **The Mismatch:** When `react-dom` starts rendering a component tree, it populates the dispatcher inside **Instance A** of `react`. If a hot-loaded plugin accidentally bundles or imports **Instance B** of `react` and calls `useState()`, Instance B checks its own empty dispatcher, sees `null`, and immediately throws the classic **"Invalid hook call"** error.

#### How Each Loading Pattern Guarantees a Single Reference (`ReactA === ReactB`)

For a plugin to work, the `React` object inside the plugin must pass a strict reference equality check (`pluginReact === hostReact`) with the `React` object used by the host app:

* **1\. Browser Import Maps (Browser Module Map Deduplication):**  
Browsers cache ES Modules strictly by their **resolved URL**. When both your host app and a hot-loaded plugin execute `import React from 'react'`, the Import Map resolves both specifiers to the exact same canonical URL (e.g., `https://localhost:3080/vendor/react.esm.js`). Because the URL matches, the browser evaluates the file once and hands the exact same module namespace object (`hostReact === pluginReact`) to both.
* **2\. DeepSeek Harness's Custom `require()` (`loadCache` Lookup):**  
At startup, the host app registers its own already-loaded `React` instance into `ClientModuleSystem`'s `loadCache` under the key `'react'`. When the plugin's factory `(require) => ...` runs `require('react')`, the custom `require` function intercepts the string `'react'` and returns that exact cached reference from `loadCache` instead of loading a new file.
* **3\. Global Variable / Bundler Shim (`window.__SHARED_REACT__`):**  
If the host app attaches `window.__SHARED_REACT__ = React` at boot, and the plugin compiler transforms `import React from 'react'` into `const React = window.__SHARED_REACT__`, both point to the exact same object in memory.

#### The Subtle Pitfall to Watch Out For

Even if you use an Import Map, **URL mismatches will silently create a second React instance**. For example, if your host app loads `/vendor/react.esm.js` (no query string), while a plugin imports `/vendor/react.esm.js?v=1` or imports a submodule like `react/jsx-runtime` that wasn't explicitly mapped in the Import Map, the browser treats it as a brand-new URL and evaluates a second, incompatible copy of React.

Are you running into an **"Invalid hook call" / duplicate React** error in a setup right now, or planning how to configure your bundler? Let me know:

* Your **host app bundler** (Vite, Webpack, Next.js, etc.)
* How you are **compiling the plugins** (esbuild, Rollup, Vite, or raw browser ESM)

I can show you the exact external/alias configuration to guarantee `pluginReact === hostReact`.

## what about preact

what about preact

3:36 AM

### what about preact

 \[Highlight start\] **Preact has the exact same single-instance requirement as React** \[Highlight end\] —if a hot-loaded plugin bundles its own copy of `preact` or `preact/hooks` instead of sharing the host's instance, hooks (`useState`, `useEffect`, `useContext`) will immediately break.

#### Why Preact Breaks with Two Copies

* **Module-Scoped `options` Object:** Internally, Preact coordinates rendering between `preact` (core) and `preact/hooks` via a shared, module-scoped `options` object (specifically `options.__b`, `options.__r`, and `options.diffed` hooks that track the currently rendering Virtual DOM `vnode`).
* **The Mismatch:** When the host's `preact` renders a component tree, it updates **Instance A's** `options` object with the active component's hook state array (`component.__H`). If a plugin imports **Instance B** of `preact/hooks` and calls `useState()`, Instance B reads from its own untouched `options` object, sees `undefined` for the current component, and throws `TypeError: Cannot read properties of undefined (reading '__H')`.

#### One Extra Gotcha in Preact: Subpath Exports

Unlike React (where most code only imports `'react'`), Preact splits its runtime across **three separate module entry points** that all talk to each other internally:

1. `preact` (core `h`, `render`, `Component`, `options`)
2. `preact/hooks` (`useState`, `useEffect`, etc. — imports `options` from `preact`)
3. `preact/jsx-runtime` (used automatically by modern JSX compilers like esbuild/TypeScript)

If your Import Map or custom `require()` shares `preact` and `preact/hooks`, **but forgets `preact/jsx-runtime`**, the JSX compiler will quietly bundle a second copy of `preact` into your plugin via `jsx-runtime` and break hooks anyway.

#### How to Share Preact Cleanly in an Import Map

Make sure every subpath used by your compiler is mapped to the exact same host vendor files:

html

```
<script type="importmap">
{
  "imports": {
    "preact": "/vendor/preact.mjs",
    "preact/hooks": "/vendor/preact-hooks.mjs",
    "preact/jsx-runtime": "/vendor/preact-jsx-runtime.mjs"
  }
}
</script>

```



_(Bonus: Because Preact is \~4 KB gzipped with zero complex build wrappers, serving those three ESM files directly from `nodemodules/preact` is much simpler than React, which historically only shipped CommonJS files in npm.)_

#### Alternative: Preact Signals (`@preact/signals`)

If you use **`@preact/signals`** instead of `preact/hooks` inside plugins, signals themselves are standalone reactive objects (`const count = signal(0)`) that don't depend on the active render dispatcher—though the auto-tracking JSX integration still relies on `options` hooks, so sharing the single `preact` instance remains best practice.

Are you considering Preact for a plugin host or widget runtime? Let me know if you want to see:

* How to configure **esbuild** so plugin JSX compiles against your shared `preact/jsx-runtime`
* How to isolate **plugin crashes** in Preact using `useErrorBoundary` so a buggy hot-loaded plugin doesn't take down the host UI

## what if you run two react, when will it work

what if you run two react, when will it work

3:37 AM

### what if you run two react, when will it work

 \[Highlight start\] **Running two copies of React on the same page works completely fine if each React copy manages its own separate `createRoot()` tree.** \[Highlight end\]  React only crashes when **Copy A** tries to render or call hooks inside a component tree owned by **Copy B**.

#### When Two Copies of React Work

* **Separate Root Mounting (`createRoot` Boundary):** If the host app renders its shell into `#app` using **React A**, and gives a hot-loaded plugin a plain DOM element `<div id="plugin-slot">` where the plugin mounts its own independent root (`ReactDOM_B.createRoot(slot).render(<Plugin />)`), **both run without errors**. Each React instance maintains its own Virtual DOM tree, fiber reconciler, and hook dispatcher independently.
* **Micro-Frontends & Sandboxed `<iframe>`s:** This is the standard pattern used by micro-frontend frameworks (like single-spa or Module Federation when versions differ) and `<iframe>` embeds—each widget owns its own DOM container and its own React root.

#### When Two Copies of React Break

Even with separate roots, crossing the boundary between **React A** and **React B** causes silent bugs or immediate crashes:

* **Passing JSX Elements Across Trees:** If Host (React A) passes `<Child />` as `children` or a prop into Plugin (React B), React B will either reject the element (`Objects are not valid as a React child` if the internal `$$typeof` symbol mismatches across major versions) or trigger an **Invalid Hook Call** when rendering it.
* **Sharing React Context (`useContext`):** Context created with `ReactA.createContext()` cannot be read by `ReactB.useContext()`—the plugin will only ever receive the default fallback value.
* **Nested Portals (`createPortal`):** Calling `ReactDOM_B.createPortal()` inside a tree managed by `ReactA` breaks event bubbling and context propagation.
* **Memory & Bundle Bloat:** Every plugin that bundles its own React adds \~45–150 KB+ of duplicate JavaScript to parse and keep in memory.

#### How to Make Separate Roots Communicate Cleanly

If you intentionally let plugins bundle their own React (or even mix React in the host with Preact/Vue/Svelte in plugins), treat the plugin boundary like a **plain DOM / Web Component boundary**:

* **Mount via `mount(domElement, props)`:** Pass only plain serializable data (strings, numbers, JSON objects) and plain JS callbacks (`onSave(data)`)—never JSX nodes or React Context objects.
* **Sync State via External Stores:** Use framework-agnostic event emitters, `CustomEvent` on the DOM node, or tiny vanilla stores (like Zustand's vanilla store or Nano Stores) instead of React Context.

Are you trying to support **plugins written in different frameworks or React versions** without breaking the host app? Let me know if you want to see a small **`mount(el, props)` wrapper pattern** that keeps separate React roots cleanly decoupled.

## can roots be nested in dom

can roots be nested in dom

3:38 AM

### can roots be nested in dom

 \[Highlight start\] **Yes, you can nest a second React root (`createRoot`) inside a DOM element rendered by an outer React root** \[Highlight end\] —as long as the outer React component treats that container DOM node as an empty leaf node (never rendering React children inside it).

#### How Nested Roots Work Safely

When Outer React renders `<div ref={slotRef} />` with **no children**, Outer React's reconciler claims ownership of the `<div>` itself, but **never touches its `innerHTML` or child nodes**. Inner React (`ReactDOM_B.createRoot(slotRef.current)`) is then free to own everything _inside_ that `<div>`.

jsx

```
// Host App (React A)
function PluginSlot({ plugin }) {
  const slotRef = useRef(null);

  useEffect(() => {
    const el = slotRef.current;
    if (!el) return;

    // Plugin mounts its own independent React B root inside the DOM node
    const unmount = plugin.mount(el);

    // Clean up Inner React BEFORE Outer React removes the <div>
    return () => unmount();
  }, [plugin]);

  // CRITICAL: Keep this element completely empty in Outer React
  return <div ref={slotRef} className="plugin-container" />;
}

```



#### 3 Rules to Avoid Crashes & Leaks with Nested Roots

1. **Never put JSX children inside the container:** If Outer React renders `<div ref={slotRef}>Loading...</div>` while Inner React also mounts into `slotRef`, both reconcilers will fight over the DOM children and throw `NotFoundError: Failed to execute 'removeChild' on 'Node'`.
2. **Unmount Inner React before Outer React removes the node:** Always call `innerRoot.unmount()` inside your `useEffect` cleanup function. If Outer React unmounts the parent component without unmounting Inner React first, Inner React's `useEffect` cleanups and subscriptions will leak in memory.
3. **Avoid React 18+ synchronous unmount race conditions:** Calling `innerRoot.unmount()` synchronously inside an outer `useEffect` cleanup can trigger a React warning (`Attempted to synchronously unmount a root while React was already rendering`). Deferring it by a microtask (`queueMicrotask(() => innerRoot.unmount())`) avoids the warning cleanly.

#### What Happens to DOM Events (`onClick`, etc.)?

* **Native browser events bubble normally** from Inner React up through Outer React's DOM nodes because it is still a single DOM tree.
* **Synthetic event stopping (`e.stopPropagation()`) across different React versions:** In React 17+, React attaches event listeners to each root container (`slotRef` and `#app`) rather than `document`. Calling `e.stopPropagation()` inside Inner React stops the event at `slotRef`, preventing it from bubbling up to Outer React as expected.

Would you like to see:

* How to wrap this pattern in a **Custom Element (`<plugin-slot>`)** so the browser manages `connectedCallback` / `disconnectedCallback` lifecycles automatically
* How to pass **reactive props** down into a nested root without unmounting and remounting it on every render

## can you run a string instead of run a script from some url

can you run a string instead of run a script from some url

3:51 AM

### can you run a string instead of run a script from some url

 \[Highlight start\] **Yes, you can run a raw JavaScript string directly in memory without serving it from a URL.** \[Highlight end\]  There are four ways to do this in the browser, depending on whether your code uses `import`/`export` syntax and what your Content Security Policy (CSP) allows.

#### 1\. `Blob` URL + `await import()` _(Best for ESM Strings)_

If your string contains `import` or `export` statements (like modern React/Preact components), wrap it in a `Blob` to give it a temporary in-memory URL and import it natively.

javascript

```
async function runESMString(codeString) {
  const blob = new Blob([codeString], { type: 'text/javascript' });
  const url = URL.createObjectURL(blob);

  try {
    const mod = await import(url);
    return mod; // Access mod.default or named exports
  } finally {
    URL.revokeObjectURL(url); // Immediately free the memory URL
  }
}

// Usage:
const mod = await runESMString(`
  export const greet = (name) => "Hello, " + name;
`);
console.log(mod.greet('World'));

```



* **Pros:** Supports `import`/`export`, top-level `await`, and works with browser `<script type="importmap">`.
* **Cons:** Requires `blob:` in your CSP `script-src` header (if CSP is enabled).

#### 2\. `new Function()` _(Fastest & Cleanest for Dependency Injection)_

If your string doesn't use top-level `import`/`export` syntax (or has already been compiled to a function body), `new Function()` compiles it directly into a JS function without creating URLs or DOM nodes.

javascript

```
function runFunctionString(codeString, sharedDeps) {
  // Creates: function(require) { <codeString> }
  const factory = new Function('require', codeString);
  return factory((depName) => sharedDeps[depName]);
}

// Usage:
const plugin = runFunctionString(
  `
    const React = require('react');
    return () => React.createElement('div', null, 'Loaded from string!');
  `,
  { react: window.React }
);

```



* **Pros:** Zero network/blob overhead; passes shared singletons (`React`, `sdk`) directly as arguments; garbage-collected automatically when unreferenced.
* **Cons:** Blocked if the site enforces a strict CSP without `'unsafe-eval'`.

#### 3\. Inline `<script>` Element (`script.textContent`)

You can inject a `<script>` tag and set its `.textContent` instead of `.src`. Unlike `new Function()`, it runs immediately and synchronously when appended to the DOM.

javascript

```
function runInlineScriptString(codeString) {
  const script = document.createElement('script');
  script.textContent = codeString;
  document.head.appendChild(script);
  script.remove(); // Clean up the tag; the code has already executed
}

// Usage (using a global registry callback like DeepSeek Harness):
runInlineScriptString(`
  window.__REGISTRY__.register('my-plugin', (require) => ({
    hello: () => 'Hi from inline script!'
  }));
`);

```



* **Pros:** No `blob:` URLs needed; works with CSP hashes/nonces (`script.nonce = '...'`) without enabling `unsafe-eval`.
* **Cons:** Cannot return values directly (must push exports into a global registry object).

#### 4\. Data URL + `await import()` _(Zero Cleanup Needed)_

Similar to `Blob` URLs, you can encode the string as a `data:text/javascript` URI.

javascript

```
async function runDataUrlString(codeString) {
  const encoded = encodeURIComponent(codeString);
  return await import(`data:text/javascript;charset=utf-8,${encoded}`);
}

```



* **Pros:** No `URL.revokeObjectURL()` cleanup required.
* **Cons:** Slower for large strings due to string encoding, and every unique string stays cached in the browser's module map for the lifetime of the tab.

#### Quick Summary: Which One Should You Pick?

* **If you control the page (like a local tool or Electron/Webview app):** Use **`new Function()`** for CJS/factory strings, or **`Blob` \+ `import()`** if your string uses `import`/`export`.
* **If you have a strict CSP (no `unsafe-eval` or `blob:`):** Use **Inline `<script>` with a CSP `nonce`**, passing exports back through a global registry object.

Where is your code string coming from—e.g., **generated by an LLM at runtime**, **fetched from a database/API**, or **compiled in the browser** (like with `esbuild-wasm` or Babel)? Knowing the source format can help pick the safest execution wrapper.

## what is csp, how does it work, what if you control the server, nodejs hono

what is csp, how does it work, what if you control the server, nodejs hono

3:53 AM

### what is csp, how does it work, what if you control the server, nodejs hono

**Content Security Policy (CSP)** is a browser security mechanism delivered via an HTTP response header (`Content-Security-Policy`) that tells the browser **which sources of JavaScript, CSS, images, and connections are allowed to execute or load on your page**.

If you control your Node.js + Hono server, **you have 100% control over CSP**—you can relax it to allow `new Function()`/`blob:` strings, tighten it with per-request nonces, or omit it completely on a local dev tool.

---

#### 1\. How CSP Works Under the Hood

* **Browser Enforcement:** When your server responds to an HTML request with a `Content-Security-Policy` header, the browser's JavaScript engine locks down execution rules for that tab before parsing the HTML.
* **What It Blocks by Default:** The moment you enable _any_ `script-src` rule (for example, `script-src 'self'`), the browser automatically **blocks four dynamic execution patterns** to prevent Cross-Site Scripting (XSS) attacks:
  1. Inline `<script>...</script>` blocks (including `script.textContent = ...`)
  2. `eval()` and `new Function()` (considered `'unsafe-eval'`)
  3. `blob:` and `data:` URLs in `import()` or `<script src="...">`
  4. External scripts from unlisted domains
* **If You Send No CSP Header:** If your Hono server doesn't attach a `Content-Security-Policy` header at all (which is the default for a fresh Hono app), **the browser imposes zero CSP restrictions**—`new Function()`, `Blob` \+ `import()`, and inline `<script>` tags all work out of the box.

---

#### 2\. Configuring CSP in Node.js + Hono

Hono includes a built-in `secureHeaders` middleware (`hono/secure-headers`) that lets you define your exact CSP rules per route.

##### Option A: Allow Dynamic String Execution (`new Function` \+ `Blob` ESM)

If you are building a local tool, playground, or AI-extension harness where you _want_ to run dynamic strings in memory, explicitly allow `'unsafe-eval'` and `blob:` on your app route:

typescript

```
import { Hono } from 'hono';
import { secureHeaders } from 'hono/secure-headers';

const app = new Hono();

app.use(
  '*',
  secureHeaders({
    contentSecurityPolicy: {
      defaultSrc: ["'self'"],
      // Allows 'self', new Function() ('unsafe-eval'), and Blob URLs (blob:)
      scriptSrc: ["'self'", "'unsafe-eval'", 'blob:'],
      connectSrc: ["'self'", 'ws:', 'wss:'],
    },
  })
);

```



##### Option B: Strict Production CSP Using Per-Request Nonces (No `unsafe-eval`)

If your app is hosted publicly and you want strict XSS protection while still injecting dynamic inline `<script>` tags, generate a cryptographic `nonce` per request in Hono:

typescript

```
import { Hono } from 'hono';
import { secureHeaders, NONCE } from 'hono/secure-headers';

const app = new Hono();

app.use(
  '*',
  secureHeaders({
    contentSecurityPolicy: {
      defaultSrc: ["'self'"],
      // Only scripts with this exact per-request nonce can execute
      scriptSrc: ["'self'", NONCE],
    },
  })
);

app.get('/', (c) => {
  const nonce = c.get('secureHeadersNonce'); // Built-in Hono nonce value
  return c.html(`
    <!DOCTYPE html>
    <html>
      <head>
        <script nonce="${nonce}">
          window.__APP_NONCE__ = "${nonce}";
        </script>
      </head>
      <body><div id="root"></div></body>
    </html>
  `);
});

```



With `window.__APP_NONCE__` passed to your frontend, your plugin loader can safely execute string plugins via inline `<script>` tags without enabling `unsafe-eval`:

javascript

```
function runTrustedStringWithNonce(codeString) {
  const script = document.createElement('script');
  script.nonce = window.__APP_NONCE__; // Browser verifies this matches the HTTP header
  script.textContent = codeString;
  document.head.appendChild(script);
  script.remove();
}

```



---

#### 3\. Important Caveat: CSP Protects Against _External_ Injection, Not Malicious Plugins

Even if you control the Hono server and use nonces:

* **CSP only gates _whether_ a script is allowed to start running.** Once your frontend calls `new Function(code)` or attaches `<script nonce="...">`, that plugin code has full access to `window`, `document`, `fetch()`, and user cookies/tokens.
* **If plugins come from untrusted third-party users**, relaxing CSP (`'unsafe-eval'`) or stamping untrusted code with your `nonce` lets that plugin impersonate the user. For untrusted user code, serve the plugin inside a **sandboxed `<iframe>` on a separate subdomain** (e.g., `://yourdomain.com`) with its own isolated CSP header.

Is your Hono app running **locally** (like a developer tool/CLI) or **deployed publicly for multiple users**? Let me know if you want to see how to isolate untrusted user-generated plugins on a separate route or subdomain in Hono.

## what is csp for

what is csp for

3:54 AM

### what is csp for

 \[Highlight start\] **Content Security Policy (CSP) is primarily designed to stop Cross-Site Scripting (XSS) and data-theft attacks** \[Highlight end\]  by acting as a strict allowlist for what your webpage is allowed to run and where it is allowed to send data.

Even when you write clean code, your browser blindly executes any JavaScript it sees on a page—which means if an attacker sneaks a malicious `<script>` tag into your site (for example, through a user comment, a compromised third-party npm library, or a URL parameter), the browser treats it as trusted code. CSP shuts that down.

#### The 4 Main Jobs of CSP

1. **Blocking Injected Scripts (XSS Defense):**  
If a user submits `<script>stealCookies()</script>` into a text field and your app accidentally renders it onto the page, CSP blocks it because inline scripts are forbidden unless they carry a secret per-request `nonce` or cryptographic hash from your server.
2. **Preventing Data Exfiltration (`connect-src` / `img-src`):**  
Even if malicious code somehow runs (e.g., via a supply-chain attack in a dependency), CSP restricts which external servers the browser can talk to. If your policy says `connect-src 'self'`, any attempt by rogue JavaScript to `fetch('https://evil-attacker.com...')` is immediately blocked by the browser.
3. **Stopping Malicious Third-Party Ads/Trackers:**  
If you embed external scripts (like analytics or payment widgets), CSP locks down which exact domains (`https://stripe.com`) can load scripts or iframes, preventing compromised third-party CDNs from pulling in secondary malware.
4. **Preventing Clickjacking (`frame-ancestors`):**  
CSP replaces the older `X-Frame-Options` header to stop shady websites from embedding your app inside an invisible `<iframe>` to trick users into clicking buttons without realizing it.

#### When You Actually Need It vs. When You Don't

* **You NEED CSP:** When your web app is **hosted publicly**, handles **user logins/tokens/payments**, or renders **user-generated content** (chat messages, markdown, comments, AI outputs).
* **You DON'T really need CSP:** When you are building a **local-only developer tool** (`127.0.0.1`), an internal single-user prototype, or an offline desktop wrapper where no untrusted users or external websites interact with the page.

Are you building a **public multi-user web app** or a **local/personal tool**? If you share what kind of user input or AI-generated content your app renders, I can tell you the exact 2–3 CSP rules worth keeping without getting in your way.

## what do ppl say on csp, does it just protect you when you are not careful enough

what do ppl say on csp, does it just protect you when you are not careful enough

3:55 AM

### what do ppl say on csp, does it just protect you when you are not careful enough

**Yes—that is one of the most common debates in web security.** Many developers view CSP as a "seatbelt" or "safety net" for when your primary defenses (like proper output escaping and input sanitization) fail, while security engineers argue that in modern apps with dozens of third-party dependencies, **nobody is careful enough 100% of the time**.

#### What Developers Say: The Two Camps

##### Camp 1: "It's a Painful Band-Aid for Bad Escaping" (The Skeptics)

* **First-Line Defense Matters Most:** Critics point out that if you properly escape HTML (which React/Preact do automatically for `{text}`) and sanitize rich HTML/Markdown (with DOMPurify), XSS shouldn't happen in the first place.
* **High Maintenance & False Sense of Security:** Many teams slap together a loose CSP (`'unsafe-inline'`, `'unsafe-eval'`, or broad CDNs like `*.jsdelivr.net`) just to pass a security audit. Security researchers routinely show that a sloppy CSP provides **zero actual protection** while still breaking analytics, inline styles, and hot-reloading during development.
* **Doesn't Stop Logic Bugs:** CSP won't stop an attacker if your own JavaScript intentionally reads user input and passes it into `new Function()` or `eval()` when `'unsafe-eval'` is enabled.

##### Camp 2: "Defense-in-Depth Is Mandatory Today" (The Advocates)

* **Supply-Chain & Third-Party Risk:** Modern apps pull in hundreds of npm packages, analytics scripts, and AI-generated outputs. Even if _your_ code is spotless, a compromised dependency or a subtle Markdown parser bug can introduce an XSS hole overnight. CSP ensures one bug doesn't equal full account takeover.
* **Data Exfiltration Containment (`connect-src`):** Even if an XSS bug slips through, a strict `connect-src` stops the attacker's script from sending stolen session tokens out to an external server.
* **Compliance & Enterprise Requirements:** Larger customers, browser extension stores, and security audits (SOC 2, PCI-DSS) explicitly require a strict CSP before approving an app.

#### The Practical Rule of Thumb Most Engineers Follow

* **Don't rely on CSP _instead_ of clean code.** Always sanitize user/AI HTML and avoid `dangerouslySetInnerHTML` or `eval()` on untrusted strings.
* **Use CSP selectively based on blast radius:**
  * **Local tools, prototypes, or single-user apps:** Skip CSP—the friction isn't worth it.
  * **Public apps with user accounts/payments:** Add a strict **nonce-based CSP** (and `connect-src`) once your core features stabilize, treating it as a cheap insurance policy against future dependency or parser bugs.

If you're deciding whether to add CSP to your Hono app right now, let me know:

* Whether your app **stores sensitive user tokens/data** or renders **untrusted user/AI HTML**
* What **third-party scripts or dynamic features** you need to run

I can tell you whether it's worth the setup friction for your specific case.


