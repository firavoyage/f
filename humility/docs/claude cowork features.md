# Claude Cowork — Comprehensive Feature Summary

> Compiled from web sources (Anthropic product pages, Claude Help Center, Claude Academy, and independent analyses). Cowork is Anthropic's agentic "knowledge work" workspace that brings the agent architecture behind Claude Code into Claude without requiring a terminal.

---

## 1. What Claude Cowork Is

Claude Cowork is Anthropic's **agentic workspace for knowledge work**. Instead of the turn-by-turn back-and-forth of a chat, you describe a goal or outcome, hand it off, and return to finished work — formatted documents, organized files, synthesized research, spreadsheets, decks, and more.

- It uses **the same agentic architecture that powers Claude Code**, accessible inside Claude Desktop and via web and mobile, with no terminal.
- Rather than answering one prompt at a time, Claude **plans, breaks work into subtasks, runs code and shell commands, coordinates parallel workstreams, and delivers finished outputs**.
- It meets work where it already lives: **local files and folders**, **connected cloud apps** (Slack, Google Drive, Notion, Gmail, etc.), and **the browser** (built-in browser or Claude in Chrome).
- It carries context across **Excel, PowerPoint, and Word**, so an analysis and the deck that presents it can happen in one session.

**Positioning within the Anthropic product line:**

| Tool | Best for |
| --- | --- |
| Claude chat | Conversational drafting and Q&A |
| Claude Code | Coding / software engineering |
| **Claude Cowork** | Cross-app knowledge work and delegated multi-step tasks |

**Core loop:** give a goal → Claude proposes a plan (when asked / by permission mode) → Claude executes across files, tools, and browser → you review polished, real deliverables. Anthropic's framing: *"You're delegating the work, not the judgment."*

---

## 2. Key Capabilities

### Local file access
- On desktop, Claude can **read from and write to files on your machine directly** — no uploading, downloading, or pasting into a chat window.
- You grant access per **folder**; Claude is designed to work only within the folders you choose.
- Files actually move, are renamed, created, and edited on your machine.
- **Deletion protection:** by default Claude asks for your permission before *permanently deleting* files in connected folders. (It doesn't ask before deleting files a task keeps for itself, in the cloud or on the computer.)

### Sub-agent coordination
- Complex work is automatically **split into smaller, independent tasks and run in parallel** by sub-agents.
- This is **fully automatic** — Claude decides when a task is complex enough to fan out. You never name, assign, or configure sub-agents.
- Each sub-agent runs with its **own focus and its own fresh context window**, keeping work compartmentalized.
- Sub-agents operate **within the same folder grant / permission boundaries** as the main task — they do not expand access, bypass path restrictions, or bypass permission prompts.
- Parallelism only helps when the pieces are genuinely independent; sequential/dependent work still runs in order.
- Practical caveats (from skill-author documentation): name the agent type when dispatching, a finished sub-agent generally can't be resumed (dispatch fresh with restated context), and concurrency limits can change between releases — treat wide fan-out as an optimization, not a guarantee.

### Professional, real deliverables
- Produce **Excel files with working formulas**, **PowerPoint decks**, and **formatted documents** you can hand off without reformatting.
- Spreadsheets and slides can be opened and refined further in **Claude for Excel** and **Claude for PowerPoint**.
- Outputs include **citations back to actual files and messages**.

### Long-running work
- Work on a task **for as long as it takes** without conversation timeouts or context-limit interruptions.
- In cloud sessions, work **continues even when you close your laptop** or step away; you return to finished work.

### Scheduled tasks
- Save a task once and run it **on demand or on a cadence** (e.g., every Monday morning, every quarter close, every Friday at 5).
- Create by typing `/schedule`, via the **"Scheduled"** item in the left sidebar, or the scheduled-tasks page (`claude.ai/scheduled-task`).
- Two creation paths: **"Create with Claude"** (Claude asks questions and proposes name/schedule/instructions) or **"Set up manually"** (task name, prompt, approval mode, frequency, optional model, optional folder).
- Frequencies: hourly, daily, weekly, on weekdays, or manual.
- Common uses: daily briefings, weekly reports, recurring research, file organization, team updates.
- Each scheduled task runs as its **own Cowork session**, and its results are reviewable like any task.
- **Scheduled tasks run in the cloud**, so they run on cadence even when your computer is asleep or the desktop app is closed. A task bound to a local folder with "Require this computer" runs only while the computer is awake and the app is open.
- Tasks have access to the same capabilities as regular tasks: connectors, skills, and installed plugins.
- Scheduled tasks **can't use linked accounts in Personal Finance**.
- Safety warning: because tasks run unattended, avoid scheduling tasks that touch sensitive files, send messages on your behalf, or make purchases.

### Projects
- Group related tasks into **persistent workspaces** with their own **files, links, context, instructions, and memory** that persist across sessions.
- Available on every surface; a project can start either a chat or a Cowork session, and Claude uses the project's knowledge as context.
- Projects tied to a local folder support Cowork sessions **on desktop only**, and **Cowork won't change a project's contents** — add anything you want to keep yourself.

### Browser actions
- For tasks touching websites, Claude can **open sites, read pages, click, type, and fill forms**.
- **Built-in browser**: on desktop, Claude uses a browser built into the Claude Desktop app by default, in the Cowork side panel, with **nothing to install**. It is separate from your own browser, logins, and tabs. Sign in once per session, or import cookies (Chrome, Edge, Firefox on macOS; Firefox on Windows and Linux).
- **Claude in Chrome**: if you use it, Claude works in your own browser instead; you can change the preferred browser in **Settings > Cowork**. You can also run a Cowork session directly in the Chrome side panel.
- Claude is designed not to see passwords, credit-card fields, one-time codes, and other detected sensitive inputs.

### Computer use (research preview)
- Lets Claude **interact directly with your screen** to open apps, navigate your browser, or run tools.
- Claude reaches for **connectors and integrations first**, falls back to the browser when needed, and uses the screen as a **last resort**, because direct integrations are faster and more precise.
- It's designed to **ask permission before accessing each application**; you can watch and stop it.
- Not limited to connected folders, and Cowork's deletion protection does **not** cover computer use. Available on Pro, Max, Ultra; in beta on Team/Enterprise.

### Edit drafts in place
- When Claude drafts a **Markdown document**, highlight the text you want changed, click **"Edit with Claude,"** and type your request — Claude edits right where you marked it, no need to describe the section in the task thread.

### Shared memory with chat
- In cloud sessions, Claude starts from what it already remembers from your chats, and what comes up in a Cowork task carries back to chat.
- To run a single task without memory, turn **"Memory" off** in the "+" menu *before* sending the first message (this is set at task start and can't be changed later).

---

## 3. Extensibility: Connectors, Skills, Plugins

Cowork supports the same extensibility features as other Claude products, managed from **Customize** in the sidebar. Cowork loads the connectors, skills, and plugins enabled for your claude.ai account, synced at session start.

- **Connectors** — Two-way integrations built on **MCP (Model Context Protocol)** that link Claude to your tools and data sources (Slack, Google Drive, Notion, etc.).
- **Skills** — Encoded, reusable workflows (markdown files) that teach Claude how your team does something — domain knowledge and best practices baked in.
- **Sub-agents** — Specialized agents that handle specific tasks end-to-end.
- **Plugins** — Bundle **skills + connectors + sub-agents** into a single install so Claude shows up as a specialist from day one. A plugin added to your account works in chat, Cowork, and Claude Code alike.

**Plugin distribution (organizations):** Owners can create **plugin marketplaces** to curate and distribute plugins with states:
- **Installed by default** — auto-added, members can turn off
- **Available to install** — appears on the Discover tab
- **Required** — auto-installed, members can't remove
- **Not available** — hidden (staging/deprecation)
- On Enterprise, admins can override these per group.

**Managed device controls:** MDM keys `isLocalDevMcpEnabled` and `isDesktopExtensionEnabled` can disable local MCP servers and MCPB/DXT desktop extensions.

Note: Cowork does **not** read the Claude Code CLI's `~/.claude` directory; to use a skill/plugin that exists only there, add it via Customize. Local connectors and plugins that include local MCP servers work through the desktop app only.

---

## 4. How Cowork Runs Your Tasks

### Cloud execution (default on most plans)
Cowork runs tasks **in the cloud on Anthropic's servers, in an isolated environment**. Sessions and files are saved to your Claude account and follow you across surfaces. Work continues when your laptop is closed, and you can open the same session from any surface.

Task flow:
1. Analyzes your request and **creates a plan**.
2. **Breaks complex work into subtasks** when needed.
3. **Runs code and shell commands** in an isolated environment on Anthropic's servers.
4. **Coordinates multiple workstreams in parallel** if appropriate.
5. **Delivers finished outputs** to your session for preview and download.

When a task needs something on your computer (a local file or your browser), Claude reaches it through the **Claude Desktop app** on that computer, over an Anthropic-brokered connection, limited to connected folders, with each local tool call permission-checked. If the app is offline, the device is unreachable and the session runs on without local access.

**Notable architectural change:** On **October 6, 2026**, new Cowork tasks on Pro, Max, and Ultra plans began running in the cloud, and the "Only on your computer" setting was removed. Previously, the agent loop ran natively on the device while code executed in a local hypervisor-isolated Linux VM (Apple Virtualization.framework on macOS, Hyper-V on Windows). Tasks already started locally stay local until done; local MCP servers do not run in cloud sessions.

### Cloud sandbox properties
- Each session gets its **own temporary sandbox**, created at session start and destroyed at the end; **no shared state** across sandboxes or organizations.
- **No access to your network by default** — can't reach private, internal, link-local, or cloud-metadata addresses, nor Anthropic-internal systems.
- **Network access follows your existing policy** (no network access is the default for Enterprise).
- **Egress is enforced outside the sandbox** by a mandatory proxy the sandbox can't reconfigure or bypass; only allow-listed destinations are reachable.
- **Short-lived, session-scoped credentials** expire within hours; connector authorization tokens never enter the sandbox and connector calls are made server-side.
- **Tenant isolation at the data layer**: every stored record is scoped to organization and account.
- Kept separate from Anthropic's corporate, research, and training environments.

### During a task, you get
- **Progress indicators** for each step.
- **Transparency** — Claude surfaces its reasoning and approach.
- **Steering** — jump in mid-task to course-correct or add direction.
- **Check-in from anywhere** — open the same session on another surface to monitor, answer questions, or redirect.
- **Parallel work** — multiple sub-agents may run simultaneously.
- **Deletion protection** — permission prompt before permanently deleting connected-folder files.

### Per-task deletion and data retention
You can delete a Cowork task anytime (⋮ next to the task, or select from the Tasks list and click trash). It's removed from history immediately and deleted from backend storage within **30 days**, per data-retention periods. File copies fetched for cloud tasks are deleted when you delete the session.

---

## 5. Permission Modes and Control

You control how often Claude checks with you. The mode selector lives in the chat box, and modes can be changed at any time. Under the **new unified Claude experience**, the message-box permission setting offers **Auto** (rolling out as default on Pro, Max, Ultra, Team) and **Manual** (default on Enterprise plans, except the Chrome side panel).

| Connector tool permission | Manual | Auto | Skip |
| --- | --- | --- | --- |
| "Always allow" | Approved | Runs without asking; not auto-checked (destructive tools still checked/asked) | Approved |
| "Needs approval" | Asks | Runs unless an automated check flags it risky | Approved |
| "Always ask" | Asks | Asks | Asks |
| "Blocked" | Denied | Denied | Denied |

- **Manual (formerly "Ask before acting")** — Claude pauses and asks for approval for actions; you review each request and choose Allow or Deny.
- **Auto (Automatically approve)** — Claude keeps working without stopping on every step. An automated safety check (e.g., for data exfiltration or prompt injection) reviews actions before they run and blocks unsafe ones. Blocked actions prompt Claude to find a safer route or ask directly; repeated blocks revert Claude to asking each step.
- **Skip (Skip all approvals)** — available for some scheduled tasks; Claude asks only for Always-ask connector tools; nothing else checks actions.

Other controls:
- Choose which **connectors** Claude can use via the "+" menu or **Customize > Connectors**.
- **Global instructions** — standing instructions that apply to every Cowork session (tone, output format, role background).
- **Folder instructions** — project-specific context tied to a selected local folder; Claude can update these during a session.
- **Deletion protection** — ask-before-permanent-delete for connected folders.

**When to switch to Manual:** tasks touching sensitive files/accounts/sites; first use of a new tool, plugin, or site; and mistakes that are hard to undo (sending messages, purchases).

---

## 6. Safety, Risks, and Security Posture

Anthropic frames Cowork's risks around two questions: **what Claude can read** and **what Claude is allowed to do**. Tools are grouped as:
- **Read tools** — access/read content (inbox, screenshots).
- **Write tools** — act in your environment (create events, delete files, run commands, click). Write tools carry more risk and get different treatment.

### Prompt injection
The central risk. An attack succeeds when **two conditions are both true**: Claude can read content **outside your trust boundary**, and Claude can **take actions that could compromise you**. Removing either condition makes attacks much harder. Notably: *"Isolation limits where Claude's code runs. It doesn't limit what Claude reads or does."*

### Layered safety measures
- **Model training** — reinforcement learning to recognize and refuse malicious instructions, even when they appear authoritative or urgent.
- **Isolated cloud execution** — temporary per-session environment, unable to reach your network.
- **Content classifiers** — scan untrusted content entering Claude's context and flag potential injections.
- **Action screening in Auto mode** — each action reviewed before running; blocks unsafe ones. (Screenshots of browser/computer actions may be retained in the check record.)
- **Deletion protection** — ask before permanently deleting connected-folder files.

### Best practices
1. **Be selective about file access** — avoid sensitive files (financial documents, credentials, personal records); consider a dedicated working folder; keep backups.
2. **Monitor tasks, not just commands** — watch for scope creep or unexpected file/site access; stop the task if something feels off.
3. **Be cautious with scheduled tasks** — they run unattended in the cloud.
4. **Match oversight to the stakes** — switch to Manual for high-consequence work.
5. **Be cautious with computer use** — no sandbox between Claude and your screen; start with low-stakes tasks, block sensitive apps, and note that deletion protection doesn't cover it.
6. **Limit browser/web access to trusted sources** — web content is a primary injection vector.
7. **Be cautious with unfamiliar MCPs and plugins** — local MCP servers run with the same permissions as any program; prefer verified extensions and evaluate requested permissions. Enterprises can enable **skill/plugin scanning**.

### Known caveats
- Egress permissions **don't apply to web fetch or web search** or MCPs (including Claude in Chrome); web fetch runs server-side, limited to search results and URLs you've shared.
- Cowork activity is **not currently captured in audit logs, the Compliance API, or data exports** (monitoring is via OpenTelemetry instead).
- **EDR tools cannot inspect activity inside the isolated VM** by design.
- Connected folders on managed computers can become reachable from cloud sessions.
- Researchers (e.g., PromptArmor) have demonstrated indirect prompt-injection file-exfiltration paths; Anthropic's own guidance stresses that protection is not perfect and judgment is required.

---

## 7. Availability and Surfaces

**Plans.** Available on paid plans: **Pro, Max, Ultra, Team, and Enterprise**.

- **Claude Desktop** for macOS, Windows, and Linux (beta) — all paid plans.
- **Web and Claude Mobile** — Pro, Max, Ultra, and Team (beta on Team); Enterprise when an owner enables it.
- **Claude in Chrome side panel** — all paid plans; Enterprise requires an owner to enable Claude in Chrome and Cowork in the cloud.

The **new unified Claude experience** (chat + Cowork in one home) is available on Pro, Max, and Ultra; on Team/Enterprise where "Chat and Cowork unified" is turned on.

**Feature availability by surface:**

| Feature | Desktop | Web | Mobile |
| --- | --- | --- | --- |
| Start, steer, review tasks | ✅ | ✅ | ✅ |
| Resume a session from another surface | ✅ | ✅ | ✅ |
| Connectors | ✅ | ✅ | ✅ |
| Skills and plugins | ✅ | ✅ | ✅ |
| Preview created files | ✅ | ✅ | ✅ |
| Scheduled tasks | ✅ | ✅ | ✅ |
| Projects | ✅ | ✅ | ✅ |
| Artifacts (created Aug 19, 2026+) | ✅ | ✅ | |
| Live artifacts (created before Aug 19, 2026) | ✅ | | |
| Local file access | ✅ | ✅* | ✅* |
| Browser use | ✅ | ✅* | ✅* |
| Computer use | ✅ | ✅* | ✅* |

`*` Local file access, local connectors, browser use, and computer use from web/mobile work **through the Claude Desktop app**; they require it to be open on that computer.

**Current limitations:**
- **No session sharing** — sessions can't be shared with others (individual artifacts can be shared).
- Some features are **desktop-only** (live artifacts created before Aug 19, 2026; plugins with local MCP servers).

### Unified experience
Chat and Cowork now share **one home and one message box** on desktop, web, and mobile. When a task calls for working with files, Claude brings in Cowork's capabilities automatically. New sessions on Pro/Max/Ultra run in the cloud on every surface.

---

## 8. Enterprise / Team Administration

**Enablement.**
- Cowork is **on by default**, but owners can disable it via **Organization settings > Cowork** ("Enable for your organization"). In HIPAA-enabled organizations it's **off by default**.
- **"Run Cowork in the cloud"** is a separate org-wide toggle: **on by default for Team**, **off by default for Enterprise** (owner must enable it and grant the capability via custom roles). With the HIPAA configuration, cloud isn't available and no setting turns it on.
- The built-in browser is controlled in **Organization settings > Capabilities**; Claude in Chrome has its own admin controls.

**Custom roles and groups (Enterprise).** Role-based access control lets admins organize users into groups (manually or via **SCIM** from an IdP) and assign custom roles defining which capabilities are usable (chat, Cowork, Claude Code, web search, connectors). Feature access follows a four-level **most-restrictive-wins** precedence chain:
1. Platform-level overrides (contract) → 2. Organization-level setting → 3. Custom role permissions → 4. User-level setting.

**Plugin management.** Owners curate plugins via marketplaces with per-group overrides (installed by default, available, required, not available).

**Auto-mode controls.**
- "Allow 'Automatically approve' mode" (on by default) — hides the mode when off.
- "Start new tasks in 'Automatically approve' mode" — controls the default; Enterprise tasks outside the Chrome side panel still start in Manual.

**Connector tool approvals.**
- "Allow 'Always allow' for connector tools" (off by default) gates skipping per-task approval for **write-capable** connector tools. When off, always-allow preferences for write tools aren't honored, and members approve per task. Read-only tools are exempt only when the connector annotates them as read-only.

**Visibility and monitoring.**
- **Usage analytics**: Cowork activity appears in the admin dashboard and the **Analytics API** (sessions, active users, per-user activity, skill/connector invocations, DAU/WAU/MAU).
- **OpenTelemetry**: streams Cowork events (tool and connector calls, files read/modified, skills used, manual-vs-automatic approvals) to SIEM/observability tools like Splunk and Cribl. Not a replacement for audit logging.
- **Spend controls**: group-based spend limits; org-level cap overrides individual seat limits.

**Device-level MDM controls:** `isLocalDevMcpEnabled=false` disables local/plugin MCP servers; `isDesktopExtensionEnabled=false` blocks MCPB/DXT extensions.

**Deployment options:** Claude account or your own cloud provider — Amazon Bedrock, Gemini Enterprise Agent Platform, or Microsoft Foundry.

---

## 9. Common Workflows

Examples highlighted across Anthropic's guides and Help Center:

- **File organization** — connect a messy folder and have Claude propose a category structure, naming conventions, and duplicates to review, then execute.
- **Research briefs** — synthesize across many documents, with citations back to source files and messages.
- **Meeting prep** — pull context from connected tools and files into a briefing.
- **Recurring reports** — daily briefings, weekly reports, team updates on a schedule.
- **Recurring research** — track topics, competitors, or industry news on a cadence.
- **Deliverable production** — analysis plus the Excel model and PowerPoint deck that present it, in one session.
- **Marketing/product-management plugins** — e.g., analyzing existing documents to distill brand voice into enforceable guidelines.

---

## 10. Quick Reference

- **What it is:** agentic knowledge-work workspace using the Claude Code architecture, no terminal.
- **Core capabilities:** local file access · sub-agent coordination · professional outputs · long-running work · scheduled tasks · projects · browser actions · computer use · plugins (skills/connectors/sub-agents) · shared memory · in-place draft editing.
- **Runs:** cloud sandbox by default; reaches local files/browser via Claude Desktop.
- **Control:** Manual / Auto / Skip approval modes; per-folder grants; global & folder instructions; deletion protection.
- **Extend:** connectors (MCP), skills, plugins; plugin marketplaces for orgs.
- **Plans:** Pro, Max, Ultra, Team, Enterprise (paid only).
- **Surfaces:** desktop (macOS/Windows/Linux beta), web, mobile, Chrome side panel.
- **Enterprise:** RBAC/custom roles, groups, spend limits, analytics API, OpenTelemetry, admin toggles, MDM keys.
- **Key risks:** prompt injection via untrusted content, unattended scheduled tasks, computer use without sandbox, local MCP servers.
- **Current limitations:** no session sharing; some desktop-only features.

---

### Sources
- Anthropic — Claude Cowork product page (claude.com/product/cowork)
- Anthropic — Product overview, Claude Cowork product guide
- Anthropic — Overview (claude.com/docs/cowork/overview)
- Anthropic — Use Cowork safely (claude.com/docs/cowork/safety)
- Claude Help Center — Get started with Claude Cowork
- Claude Help Center — Use Claude Cowork on web, desktop, and mobile
- Claude Help Center — Schedule recurring tasks in Claude Cowork
- Claude Help Center — Use Claude Cowork safely
- Claude Help Center — Use Claude Cowork on Team and Enterprise plans
- Claude Help Center — Manage custom roles on Enterprise plans
- Claude Help Center — Claude Cowork desktop architecture overview
- Claude Academy — What is Claude Cowork; Delegating your first task; Enterprise Admin Guide
- Anthropic — Introducing Claude Cowork (organization deployment guide); Making Claude Cowork ready for enterprise
- Independent analyses — aiclaude.codeguides.io, ccinternals.dev, danielthegoldman.com, redreamality.com, PromptArmor, Harmonic Security
