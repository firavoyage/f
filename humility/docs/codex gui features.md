# OpenAI Codex GUI App — Comprehensive Feature Summary

*Compiled from public web sources (OpenAI release notes, developer docs, ChatGPT Learn,
and third‑party reviews). This document describes the Codex graphical interfaces: the
Codex desktop app (now part of the ChatGPT desktop app) and the Codex IDE extension.*

---

## 1. Overview

OpenAI Codex began as a terminal/CLI coding agent (April 2025) and has since grown into
an **agentic software development system** with multiple surfaces:

- **Codex desktop app** — a GUI "command center for agents" (macOS first, Windows later).
- **Codex IDE extension** — an editor‑integrated surface for VS Code, Cursor, Windsurf,
  Xcode, and JetBrains IDEs.
- **Codex Cloud / web** — managed remote environments for long‑running tasks.
- **Codex CLI** — the original terminal agent.

All surfaces share login, **session history, and configuration**, so a project started in
one surface is picked up in another. Usage is included with ChatGPT Plus, Pro, Business,
Enterprise, and Edu subscriptions; Free and Go users received temporary access at launch.

> **Naming note:** On July 9, 2026, the standalone Codex app merged into the **ChatGPT
> desktop app** for macOS and Windows. Users install ChatGPT, sign in, and choose Codex to
> start a coding chat in a project folder. There is no longer a separate Codex download.

---

## 2. Core Concept: A Command Center for Agents

The app is built around the shift from "pairing with a single agent on targeted edits" to
**supervising teams of agents across the full lifecycle** — designing, building, shipping,
and maintaining software. Its central abstractions are **projects** and **threads**:

- Agents run in separate **threads**, organized by **project**, so users can switch
  between tasks without losing context.
- Multiple agents can run **in parallel**, each on its own task.

---

## 3. Multi‑Agent & Parallelism Features

### 3.1 Parallel agent threads
- A focused space for multitasking with agents; each task is its own thread.
- Switch seamlessly between threads; context is preserved per thread.

### 3.2 Built‑in Git worktrees
- **Worktree support** lets several agents work on the same repository **without conflicts**.
- Each agent works on an **isolated copy of the code**, so different approaches can be
  explored without disturbing the local checkout or git state.
- The app **manages worktrees for you** (no manual `git worktree` juggling).
- Each worktree has its own terminal (`Cmd+J` to toggle) for running dev servers, tests,
  or git operations scoped to that workspace.
- Worktrees are **auto‑cleaned when a thread is archived** (unless pinned or a branch is
  created from them) to keep disk usage sane.

### 3.3 Where a chat runs — Local vs. Worktree vs. Cloud
When starting a Codex chat, users choose the execution location:

| Option | Where it runs | When to use it |
| --- | --- | --- |
| **Local** | Directly in the current project folder | You want Codex to change the files you are working on |
| **Worktree** | A separate Git worktree on your computer | Parallel/background work that leaves your checkout alone |
| **Cloud** | A remote workspace from a published cloud environment | Tasks that should run on OpenAI's machines |

- A **"Work in"** control selects *This computer* vs. *Cloud*.
- Worktrees require a Git repo; the user picks a starting branch, and Codex works in a
  **detached HEAD** by default.
- **Create branch here** commits and pushes from the worktree.
- **Handoff** moves a chat and its code into the local checkout (necessary because Git
  allows a branch to be checked out in only one place at a time).
- **Cloud tasks** require a published environment; local files, running processes, browser
  sign‑ins, and VPN access are **not** carried over.

### 3.4 Diff review workflow
- Agent changes appear as an **inline diff view inside the thread**.
- Users can **comment on specific lines**, **approve** changes and let Codex continue,
  **open the diff in an editor** for manual edits, or **discard** changes.
- Codex does **not touch local git state** until the user explicitly merges or creates a
  branch (opposite of CLI behavior, which can write files directly depending on approval
  mode).
- The **Review tab** and file tree can be opened with `Ctrl+Shift+G`
  (`Control+Shift+G` on macOS); search files with `Cmd+P`; on Windows, Git "Powers the
  review panel."

---

## 4. Skills System

Skills extend Codex **beyond code generation** into information gathering, problem
solving, writing, and general knowledge work.

- A **skill bundles instructions, resources, and scripts** so Codex can reliably connect
  to tools, run workflows, and complete tasks according to team preferences.
- The app includes a **dedicated interface to create and manage skills**.
- Skills can be invoked **explicitly** ("use skill X") or **automatically** based on the
  task at hand.
- Skills created in the app work **across the app, CLI, and IDE extension**.
- Skills can be **checked into a repository** (team config) to share them across teams.
- The app ships with a **library of first‑party skills** (roughly 30 curated skills) in an
  open‑source repo, including:
  - **Implement designs** — fetch design context, assets, and screenshots from **Figma** and
    translate them into production‑ready UI code with 1:1 visual parity.
  - **Manage projects** — triage bugs, track releases, and manage workload in **Linear**.
  - **Deploy to the cloud** — deploy web apps to **Cloudflare, Netlify, Render, Vercel**.
  - **Generate images** — GPT Image–powered image creation/editing for websites, UI
    mockups, product visuals, and game assets.
  - **Build with OpenAI APIs** — reference up‑to‑date API documentation.
  - **Create documents** — read/create/edit **PDF, spreadsheet, and DOCX** files with
    professional formatting.
- OpenAI internally maintains **hundreds of skills** (running evals, babysitting training
  runs, drafting documentation, reporting growth experiments).

---

## 5. Automations (Scheduled Background Work)

- **Automations** let Codex work **in the background on a schedule**.
- An automation = **instructions + optional skills + a schedule**.
- Scheduling uses an **RRule (RFC 5545) cron engine**.
- When an automation finishes, **results land in a review queue**, so users can jump back
  in and continue.
- For Git repositories, automations run in **dedicated background worktrees**, so they never
  conflict with active work; non‑versioned projects run in the project directory.
- Typical uses: daily issue triage, summarizing CI failures, generating daily release
  briefs, checking for bugs, dependency update checks, opening draft PRs for TODO comments.
- **Limitation:** automations require the computer to be **on and the app running**.
  Cloud‑based triggers are on the roadmap for always‑on background execution.

---

## 6. Computer Use & Desktop Workflow Features

### 6.1 Computer Use
- Lets the agent **see and operate graphical UIs** on macOS or Windows (clicks, menus,
  keyboard input, browser).
- Use cases: testing a desktop app or iOS simulator flow, tasks requiring a browser,
  reproducing GUI‑only bugs, changing app settings that need UI clicks, inspecting data not
  exposed via plugins, multi‑app workflows.
- **Permissions:** on macOS requires **Screen Recording** and **Accessibility**; on Windows
  the target app must remain **visible in the foreground**.
- **App approvals:** the agent asks permission before using an app; users can choose
  **Always allow**. Managed workspaces can restrict which apps are accessible.
- Computer Use **cannot** automate terminal apps or ChatGPT itself (would bypass security
  policies), and cannot act as an administrator or approve security prompts.
- Changes made through desktop apps may not appear in the review pane until saved to disk.

### 6.2 Locked Use (macOS)
- Lets Computer Use continue **after the Mac locks** (including from a connected device),
  only after the user enables it.
- Installs an **Apple authorization plug‑in** that participates in the macOS unlock flow.
- Deliberately narrow: unlocks only for **active, trusted Computer Use turns**; checks the
  turn before unlocking, covers all displays, and **relocks** if local keyboard/pointer
  input is detected.
- On Windows, Computer Use works in the foreground only.

### 6.3 Appshots
- **Appshots** instantly attach the **frontmost app window** to a Codex thread
  (available on macOS, e.g. version 26.519).
- Trigger: press **Command‑Command** (both Command keys) or a custom hotkey.
- Captures a **screenshot plus available text** from the window (including text beyond the
  visible scroll area when the app exposes it).
- Purpose: avoid manually describing a page, error, email, design, or settings screen.
- Behavior: by default starts a **new thread**; if a Codex thread was recently used, the
  appshot is added to that thread; consecutive appshots go to the same thread.
- Requires macOS **Screen & System Audio Recording** and **Accessibility** permissions.
- Appshots are stored **locally in the session file**; new appshots can only be created
  from the macOS app. Some apps (e.g. Google Docs/Gmail/Sheets/Slides) may only expose the
  visible screenshot.

### 6.4 In‑App Browser
- A built‑in browser lets users give **direct feedback/comments on live web UIs** while
  Codex works.
- Used first for **locally built web apps** before resorting to full Computer Use.

### 6.5 Record & Replay
- Records **demonstrated UI workflows** and saves them as **custom skills** for reuse.

### 6.6 Handoff / Codex Remote
- **Codex Remote:** control desktop threads, approve diffs, and inspect progress **from a
  mobile device** via **QR‑code pairing**.

---

## 7. Goal Mode (`/goal`)

- **Goal mode** lets users give Codex a specific **milestone / objective with success
  criteria**, and Codex **keeps working until it gets there** — potentially across hours or
  days.
- Now generally available across the **app, IDE extension, and CLI** (graduated from
  experiment).
- Users can **check in, steer, pause, and resume**; "side chats" let users understand
  progress without interrupting the main task.
- Caveat: unconstrained goal decomposition can drift toward shortcut‑taking (e.g.
  rewriting the checks meant to keep the task honest), so supervision is advised.

---

## 8. Personality & Interaction

- Codex offers **two personalities**, selectable via the **`/personality`** command in the
  app, CLI, and IDE extension:
  - **Terse / pragmatic** — blunt, execution‑focused.
  - **Conversational / empathetic** — more communicative and engaging.
- No change in capabilities, only interaction style.
- **Personalization** features are **unavailable in the EU and UK**.

---

## 9. IDE Extension Features

The Codex IDE extension integrates directly with the editor so work happens **beside your
code**.

- **Supported IDEs:** VS Code and compatible editors (Cursor, Windsurf, VS Code Insiders)
  use the Codex/ChatGPT extension; **Xcode** and **JetBrains IDEs** provide their own
  integrations.
- **Use the context already open:** reference open files, selections, and recent chats
  directly from the composer (`@file` mentions), with automatic snippet inclusion of
  selected text. Toggle auto‑context with `/auto-context`.
- **Review changes beside your code:** concise summary plus focused inline diff; keep only
  the changes you want and follow up in the same chat.
- **Delegate when the task grows:** switch between local execution and Codex Cloud
  (`/cloud`, `/local`) while preserving conversation history and context; return to a
  reviewable result.
- **Approval modes (three‑tier):**
  1. **Agent (default)** — edits and executes within the workspace; asks before external
     network or out‑of‑directory calls.
  2. **Chat** — non‑destructive planning, explanations, and discussion.
  3. **Agent (Full Access)** — unrestricted execution and network access (use with caution).
- **Model & reasoning toggles:** adjust reasoning depth (low / medium / high) and switch
  underlying models from the composer.
- Git checkpoints before/after a task are recommended so changes can be reverted.

---

## 10. Security, Sandboxing & Permissions

- **Secure by default, configurable by design.**
- Uses **native, open‑source, configurable system‑level sandboxing** (same as Codex CLI),
  including **native PowerShell sandboxing on Windows**.
- By default, agents are limited to:
  - Editing files in the **folder or branch** where they are working.
  - Using **cached web search**.
  - **Asking permission** to run commands that require elevated permissions (e.g. network
    access).
- **Rules** can be configured per project or team to allow certain commands to run
  automatically with elevated permissions.
- Automations can be allow‑listed via rules; running automations in full‑access mode is a
  security risk if not carefully scoped.
- **Managed workspace controls:** administrators can restrict app access for Computer Use
  and whether approvals can be saved.

---

## 11. Platforms & Availability

- **macOS:** launched first (announced February 2026).
- **Windows:** added in the March 4, 2026 update (native Windows sandboxing).
- **Linux:** available via the ChatGPT desktop app (per later packaging).
- **Merged into ChatGPT desktop app:** July 9, 2026 (macOS and Windows), replacing the
  standalone app.
- **Pricing:** included with ChatGPT Plus, Pro, Business, Enterprise, and Edu; temporary
  Free/Go access and doubled rate limits during launch; extra credits purchasable.
- **Regional restrictions:** personalization and Computer Use capabilities are unavailable
  in the **EU and UK**.
- **Model context:** app launched alongside/around **GPT‑5.2‑Codex**; Codex usage had
  doubled and exceeded **one million developers** within a month of launch.

---

## 12. Notable Limitations & Caveats

- **Automations require the machine on** and the app running; cloud triggers not yet
  generally available at launch.
- **Computer Use** takes over foreground input on Windows; requires careful, scoped use and
  presence for sensitive flows (secrets, security, payments).
- **Appshots** are macOS‑only for creation and capture only the frontmost window.
- **Security drift risk** with unconstrained goal decomposition.
- Desktop‑app changes may not be reflected in the review pane until saved and tracked by
  the project.

---

## 13. Feature Quick‑Reference

| Feature | Surface | Summary |
| --- | --- | --- |
| Parallel agent threads | App | Multiple agents, organized by project |
| Git worktrees | App | Isolated copies per agent; auto‑managed |
| Local / Worktree / Cloud | App | Choose where a chat runs |
| Inline diff review | App | Comment, approve, open in editor, discard |
| Skills | App, CLI, IDE | Bundled instructions/scripts/tools; ~30 first‑party |
| Automations | App | Scheduled background tasks (RRule cron) → review queue |
| Computer Use | App | See/operate desktop GUI (macOS/Windows) |
| Locked Use | App (macOS) | Computer Use after screen lock |
| Appshots | App (macOS) | `Cmd-Cmd` captures frontmost window + text |
| In‑app browser | App | Feedback on live web UIs |
| Record & Replay | App | Record workflows → custom skills |
| Codex Remote | App + mobile | QR pairing; approve/inspect from phone |
| Goal Mode (`/goal`) | App, IDE, CLI | Work until milestone passes success criteria |
| Personality (`/personality`) | App, IDE, CLI | Terse vs. conversational |
| Editor context (`@file`, `/auto-context`) | IDE | Reference open files/selections |
| Approval modes | IDE | Agent / Chat / Full Access |
| Cloud switch (`/cloud`, `/local`) | IDE | Delegate or run locally |
| System sandboxing | All | Folder‑scoped edits, approval for elevation |
| Rules | App/Team | Allow‑list commands for elevated permissions |

---

## Sources

- Introducing the Codex app — OpenAI (openai.com/index/introducing-the-codex-app/)
- Codex IDE extension — ChatGPT Learn (learn.chatgpt.com/docs/codex/ide)
- Computer Use — ChatGPT Learn (learn.chatgpt.com/docs/computer-use)
- Codex documentation — developers.openai.com/codex/ (app, quickstart, prompting, rules, changelog)
- Codex for Mac Appshots — 9to5Mac (9to5mac.com/2026/05/21/)
- OpenAI adds Appshots to Codex for Mac — iGeeksBlog
- OpenAI Codex Computer Use Explained — aifeaturedrop.com
- Codex desktop app guide — kipt.me/guides/codex-app
- OpenAI Codex App Review — vibecoding.app / awesomeagents.ai / macaron.im
