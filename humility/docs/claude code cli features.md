# Claude Code CLI — Comprehensive Feature Summary

Claude Code is Anthropic's agentic coding assistant that runs in the terminal (and
desktop, IDE extensions, browser, and CI). It pairs Claude models with built-in
tools for file operations, search, execution, and web access, wrapped in an agentic
harness that manages the loop and the context the model sees. This document
summarizes its CLI surface: shell commands, launch flags, in-session slash commands,
the extension system, permissions, sessions, and environments.

---

## 1. What Claude Code Is

- **Agentic loop.** Every task moves through three blended phases: **gather context**,
  **take action**, **verify results**. Claude decides each next step from what it
  learned, chaining dozens of actions.
- **Models + tools.** The model reasons; tools let it act. Claude Code is the
  surrounding layer ("agentic harness") that supplies tools and manages context.
- **Built-in tool categories:**
  | Category | Capability |
  |---|---|
  | File operations | Read, edit, create, rename, reorganize files |
  | Search | Find files by pattern, regex content search, codebase exploration |
  | Execution | Run shell commands, start servers, run tests, use git |
  | Web | Web search, fetch docs, look up errors |
  | Code intelligence | Type errors/warnings after edits, go-to-definition, find references (needs code intelligence plugins) |
- Plus orchestration tools: spawning subagents, asking the user questions, task
  tracking, and more.

### What Claude can access
- Your project files (and, per permissions, files elsewhere)
- Your terminal — anything you could run (build tools, git, package managers)
- Git state: current branch, uncommitted changes, recent history
- `CLAUDE.md` (or a repository's `AGENTS.md`) for persistent project instructions
- **Auto memory** (`MEMORY.md`, first 200 lines/25KB load at session start)
- Configured extensions: MCP servers, skills, subagents, Chrome integration

---

## 2. Shell Commands (CLI subcommands)

Run from your terminal to start, resume, or manage sessions.

| Command | Purpose |
|---|---|
| `claude` | Start an interactive session |
| `claude "query"` | Interactive session with an initial prompt |
| `claude -p "query"` | Print/SDK mode — query, then exit |
| `cat file \| claude -p "query"` | Process piped content |
| `claude -c` | Continue the most recent conversation in this directory |
| `claude -c -p "query"` | Continue via SDK/print mode |
| `claude -r "<session>" "query"` | Resume a session by ID or name |
| `claude update` | Update to the latest version |
| `claude install [version]` | Install/reinstall native binary (`stable`, `latest`, or a version) |
| `claude doctor` | Read-only installation and settings diagnostics |
| `claude auth login` / `logout` / `status` | Authentication management (`--console`, `--sso`, `--email`, `--text`) |
| `claude setup-token` | Generate a long-lived OAuth token for CI/scripts |
| `claude agents` | Agent view: monitor and dispatch parallel background sessions (`--json`, `--cwd`, etc.) |
| `claude attach <id\|name>` | Attach to a background session in this terminal |
| `claude logs <id\|name>` | Print recent output from a background session |
| `claude stop <id>` (alias `kill`) | Stop a background session |
| `claude respawn <id>` | Restart a background session with its conversation intact (`--all`) |
| `claude rm <id>` | Remove a background session from the list |
| `claude daemon logs\|run\|status\|stop` | Manage the background-session supervisor |
| `claude mcp` | Configure MCP servers |
| `claude mcp add --web <name> <url>` | Add a remote MCP server as a claude.ai connector |
| `claude mcp login\|logout <name>` | Run/clear MCP OAuth from the shell |
| `claude plugin` (alias `plugins`) | Manage plugins |
| `claude purge [path]` | Delete local state for a project (`--dry-run`, `--yes`, `--interactive`, `--all`) |
| `claude remote-control` (alias `rc`) | Start a Remote Control server (control from claude.ai/app) |
| `claude import [source]` | Bring config from other coding agents (Codex, Gemini, Cursor) |
| `claude auto-mode defaults\|reset` | Inspect or restore the auto-mode classifier rules |
| `claude gateway` | Start the self-hosted Claude apps gateway (`--config gateway.yaml`) |
| `claude self-hosted-runner` | Register a machine/container to host cloud sessions (`setup`, `doctor`, `orchestrator`) |
| `claude ultrareview [target]` | Non-interactive deep multi-agent review (`--json`, `--timeout`, `--post`) |

- Typo'd subcommands get a closest-match suggestion and exit without starting a session.
- `claude --dangerously-skip-permissions daemon <sub>` routes to the daemon subcommand
  when `claude` is aliased with that flag.

---

## 3. CLI Launch Flags

`claude --help` does not list every flag. Highlights:

### Directories, model, and session control
- `--add-dir` — add working directories for read/edit access (does not discover most
  `.claude/` config from them).
- `--model` — set model for the session (alias like `sonnet`, `opus`, `haiku`, `fable`,
  or full name).
- `--effort` — reasoning effort: `low`, `medium`, `high`, `xhigh`, `max`, `ultracode`.
- `--fallback-model` — comma-separated fallback chain when primary is overloaded.
- `--advisor <model>` — enable the server-side advisor tool.
- `--name`/`-n` — display name for the session.
- `--session-id` — use a specific UUID.
- `--continue`/`-c`, `--resume`/`-r`, `--fork-session` — continue, resume, or fork.
- `--from-pr` — filter the session picker to sessions linked to a PR/MR.
- `--teleport` — resume a cloud session locally.
- `--remote-control`/`--rc` — start with Remote Control enabled.

### Permissions and safety
- `--permission-mode` — `default`/`manual`, `acceptEdits`, `plan`, `auto`, `dontAsk`,
  `bypassPermissions`.
- `--dangerously-skip-permissions` — equivalent to `bypassPermissions`.
- `--allow-dangerously-skip-permissions` — add bypass to the `Shift+Tab` cycle without
  starting in it.
- `--allowedTools` / `--allowed-tools` — tools that run without prompting.
- `--disallowedTools` / `--disallowed-tools` — deny rules; a bare name removes the tool.
- `--tools` — restrict available built-in tools (`""`, `"default"`, or a list).
- `--permission-prompt-tool`, `--permission-prompts` — handle prompts in non-interactive runs.
- `--restricted` — restricted evaluation mode (removes WebFetch and command/code tools).
- `--safe-mode` — start with customizations disabled for troubleshooting.

### System prompt
- `--system-prompt` / `--system-prompt-file` — replace the default prompt.
- `--append-system-prompt` / `--append-system-prompt-file` — append to the default.
- `--system-prompt-snapshot off` — rebuild prompt every request instead of reusing the
  recorded first-request prompt.
- `--exclude-dynamic-system-prompt-sections` — improve prompt-cache reuse for multi-user runs.
- `--append-subagent-system-prompt[-file]` — append text to subagent system prompts (`-p` only).

### Print/SDK, output, and scripting
- `--print`/`-p` — non-interactive.
- `--output-format` — `text`, `json`, `stream-json`.
- `--input-format` — `text`, `stream-json`.
- `--json-schema` — validated structured JSON output.
- `--max-turns`, `--max-budget-usd` — cap turns or estimated spend.
- `--include-partial-messages`, `--include-hook-events`, `--forward-subagent-text`,
  `--replay-user-messages`, `--prompt-suggestions`.
- `--no-session-persistence` — don't save/resume sessions.
- `--mcp-config`, `--strict-mcp-config`, `--plugin-dir`, `--plugin-url`.
- `--settings`, `--setting-sources`.
- `--bare` — minimal mode; skip auto-discovery of hooks, skills, commands, subagents,
  MCP servers, auto memory, and CLAUDE.md for fast scripted startup.
- `--init`, `--init-only`, `--maintenance` — run Setup hooks.

### Worktrees, UI, and environment
- `--worktree`/`-w` — start in an isolated git worktree; can branch from a PR/MR.
- `--tmux`, `--teammate-mode` — worktree/agent-team display options.
- `--ide`, `--chrome`/`--no-chrome`, `--desktop`.
- `--tui`, `--ax-screen-reader`, `--verbose`, `--debug`, `--debug-file`.
- `--cloud`, `--environment`, `--correlation-id`, `--metadata`, `--ref` — cloud/self-hosted.
- `--bg`/`--background`, `--exec` — background agents and shell jobs.
- `--disable-slash-commands` — disable all skills/commands for the session.
- `--version`/`-v`.

---

## 4. In-Session Slash Commands

Type `/` to see available commands; `/` + letters filters. A command is recognized only
at the start of a message; trailing text becomes arguments. Up to six skills can be
chained in one message (`/skill-a /skill-b do XYZ`). Some commands (`/status`, `/tasks`,
`/usage`) run immediately mid-turn; others queue.

### Typical workflow
- **First session in a repo:** `/init` (starter `CLAUDE.md`) → `/memory` → `/mcp` →
  `/permissions`.
- **During a task:** `/plan`, `/model`, `/effort`, `/context`, `/compact`, `/btw`.
- **Parallel work:** `/tasks`, `/background`, `/batch`.
- **Before shipping:** `/diff`, `/code-review` (`/review`), `/security-review`.
- **Between sessions:** `/clear`, `/resume`, `/branch`, `/fork`, `/teleport`, `/remote-control`.
- **When something's wrong:** `/rewind`, `/doctor`, `/debug`, `/feedback`.

### Selected commands by category

**Setup & configuration**
`/init`, `/memory`, `/config` (alias `/settings`), `/permissions` (alias `/allowed-tools`),
`/hooks`, `/mcp`, `/plugin`, `/reload-plugins`, `/reload-skills`, `/keybindings`,
`/statusline`, `/theme`, `/tui`, `/terminal-setup`, `/output-style`, `/import`,
`/update-config`, `/install-github-app`, `/install-slack-app`, `/setup-bedrock`,
`/setup-vertex`, `/web-setup`, `/sandbox`, `/auto-mode-setup`.

**Session & context management**
`/clear` (aliases `/reset`, `/new`), `/compact`, `/context [all]`, `/resume` (alias
`/continue`), `/branch`, `/fork`, `/subtask`, `/background` (alias `/bg`), `/rename`,
`/recap`, `/export`, `/copy`, `/rewind` (aliases `/checkpoint`, `/undo`), `/goal`,
`/tasks` (alias `/bashes`), `/stop`, `/exit` (alias `/quit`), `/restart` (alias `/update`).

**Model, effort, and response shape**
`/model`, `/effort`, `/fast`, `/advisor`, `/focus`, `/color`, `/vim` (removed; use
`/config`), `/voice`, `/output-style`.

**Review, quality, and shipping**
`/code-review` / `/review` (levels `low`–`ultra`, `--fix`, `--comment`, `--max-findings`),
`/security-review`, `/diff`, `/simplify`, `/verify`, `/run`, `/run-skill-generator`,
`/ship`, `/ship:review`, `/steward`, `/ultrareview` (prefer `/code-review ultra`),
`/autofix-pr`, `/fewer-permission-prompts`.

**Bundled skills / workflows**
`/batch`, `/deep-research`, `/loop` (alias `/proactive`), `/schedule` (alias `/routines`),
`/dataviz`, `/design`, `/design-sync`, `/motion`, `/slides`, `/whiteboard`,
`/claude-api`, `/claude-approvals`, `/claude-in-chrome`, `/workflow-authoring`,
`/plugin-authoring`, `/artifact-capabilities`, `/artifact-diagramming`, `/artifacts`.

**Diagnostics & account**
`/doctor` (alias `/checkup`, `prompt-audit`), `/debug`, `/bug` (alias `/share`),
`/feedback`, `/heapdump`, `/insights`, `/skill-doctor`, `/skills`, `/status`, `/usage`
(aliases `/cost`, `/stats`), `/login`, `/logout`, `/upgrade`, `/passes`, `/privacy-settings`,
`/rate-limit-options`, `/usage-credits`, `/team-onboarding`, `/release-notes`, `/help`.

- **MCP prompts** can appear as commands.
- A few commands (e.g. `/heapdump`) are hidden from the menu until typed in full.
- Command availability varies by platform, plan, and environment.

---

## 5. Extension System

Extensions customize what Claude knows, connect it to services, and automate workflows.

| Feature | What it does | When to use |
|---|---|---|
| **CLAUDE.md** | Persistent context loaded every conversation | Project conventions, "always do X" rules |
| **Output styles** | Set Claude's role, tone, response format for a session | Consistent voice/format; non-engineering roles |
| **Skills** | Reusable knowledge/workflows, invocable via `/name` or auto-loaded | Reference docs, repeatable tasks |
| **Subagents** | Isolated execution context returning summaries | Context isolation, parallel/specialized work |
| **Dynamic workflows** | Script that runs many subagents, returns one result | Codebase-wide audits, large migrations |
| **Cross-session messaging** | Pass a message between your sessions | Sessions needing each other's findings mid-task |
| **Code intelligence** | Language-server navigation and diagnostics | Typed languages, large codebases |
| **MCP** | Connect to external services/tools | Databases, Slack, browser control |
| **Hooks** | Script/HTTP/MCP/prompt/subagent on lifecycle events | Automation that must run every time |
| **Artifacts** | Publish session output as private interactive web pages | Sharing visually (timelines, slides, designs) |
| **Plugins / marketplaces** | Package and distribute the above | Reuse a setup across repos or share it |

### Feature distinctions
- **Skill vs Subagent:** skills are reusable content added to context; subagents are
  isolated workers whose tool calls stay out of your main window. Subagents can preload
  skills; a skill can run in isolated context with `context: fork`.
- **CLAUDE.md vs Skill:** CLAUDE.md loads every session; skills load on demand. Keep
  CLAUDE.md under ~200 lines; move reference material to skills or `.claude/rules/`.
- **CLAUDE.md vs Output style:** facts/rules vs role/tone/format. Both are instructions,
  not enforcement.
- **Hook vs Skill:** hooks fire deterministically on events; skills are interpreted.
  Put guardrails (must-hold rules) in hooks.
- **Subagent vs Workflow:** with subagents, Claude decides turn by turn; in a workflow,
  the script decides.
- **MCP vs Skill:** MCP provides the connection/tools; skills teach how to use them.

### Precedence
- CLAUDE.md files and hooks: all apply.
- Skills, subagents, MCP servers with the same name: managed settings win; otherwise
  personal skill > project; project subagent > personal; personal project-scoped MCP >
  project shared > global.

### Context costs
| Feature | Loads | Cost |
|---|---|---|
| CLAUDE.md | Session start | Every request |
| Output styles | Session start / on switch | Every request |
| Skills | Descriptions at start; full content when used | Low |
| MCP servers | Tool names at start; schemas on demand | Low until used |
| Code intelligence | After edits / on lookup | Low; can reduce file reads |
| Subagents | When spawned | Isolated from main |
| Hooks | On trigger | Zero unless output returned |

---

## 6. Permissions & Safety

### Permission modes (cycle with `Shift+Tab`)
- **Auto** — a classifier reviews actions in the background and blocks risky ones
  (default starting mode on many plans/versions).
- **Manual** — asks before edits and commands.
- **Accept edits** — edits and common filesystem commands run without asking.
- **Plan** — explores and proposes a plan before doing work.
- **Bypass permissions** — skip checks (`--dangerously-skip-permissions`).

Allow/deny/ask rules live in `.claude/settings.json` (and other scopes), configurable via
`/permissions` or `--allowedTools` / `--disallowedTools`.

### Checkpoints
Claude Code snapshots files Claude edits so you can restore them. Press `Esc` twice to
rewind, or use `/rewind`. Checkpoints are separate from git, survive resume, and cover
file changes only (not remote systems; symlinked/hard-linked files are skipped).

---

## 7. Sessions & Context

- Conversations are saved as plaintext JSONL under `~/.claude/projects/`, enabling
  rewind, resume, and fork.
- Sessions are **independent** and tied to a directory; use git worktrees to run
  parallel sessions per branch.
- **Resume** (`--continue` / `--resume`) reopens the same session ID and appends;
  **fork** (`--fork-session` / `/branch`) copies history into a new ID.
- **Context window** holds conversation, files, command output, CLAUDE.md, auto memory,
  loaded skills, and system instructions. Claude auto-compacts as it fills; put
  persistent rules in CLAUDE.md and use `/context` to inspect usage.
- Manage context with skills (on-demand loading) and subagents (isolated windows).
- `--autocompact` / `/autocompact` control the auto-compact window.
- System prompt flags are recorded on the first request of a conversation; later launches
  reuse it unless compacted or `--system-prompt-snapshot off` is set.

---

## 8. Environments & Interfaces

**Execution environments:**
- **Local** — your machine (default).
- **Cloud** — Anthropic-managed or self-hosted VMs.
- **Remote Control** — your machine, controlled from a browser.

**Interfaces:** terminal, desktop app, IDE extensions (VS Code, JetBrains), claude.ai/code,
Remote Control, and CI/CD (GitHub Actions, GitLab CI).

**Parallelism:** background agents (`--bg`, `/background`, `/fork`), subagents (`/subtask`),
agent teams, dynamic workflows (`/batch`, `/workflows`), and cloud sessions
(`--cloud`, `/teleport`, `/schedule`).

---

## 9. Configuration

- Settings files with layered precedence: managed/organization → user → project → local,
  overridable per-session with `--settings` and `--setting-sources`.
- `/config key=value` sets settings directly (also works in `-p` and Remote Control).
- `/doctor` diagnoses install/settings/extension/CLAUDE.md problems and can fix them.
- Key configurable areas: model & effort, permissions, hooks, MCP servers, plugins,
  status line, theme/TUI, keybindings, attribution, auto memory, and auto mode.

---

## 10. Quick Reference Cheat Sheet

```bash
# Interactive / one-shot
claude
claude "explain this project"
claude -p "explain this function" --output-format json
cat logs.txt | claude -p "explain"          # pipe content

# Sessions
claude -c                                   # continue latest
claude -r "auth-refactor" "Finish this PR"  # resume by name
claude --fork-session --resume abc123       # fork on resume

# Background agents
claude --bg "investigate the flaky test"
claude agents --json
claude attach 7c5dcf5d
claude logs 7c5dcf5d
claude stop 7c5dcf5d

# Permissions / model / effort
claude --permission-mode plan
claude --dangerously-skip-permissions
claude --model claude-sonnet-5 --effort high
claude --allowedTools "Bash(git log *)" "Read"

# Worktrees & cloud
claude -w feature-auth --tmux
claude --cloud "Fix the login bug"
claude --teleport

# Fast scripted runs
claude --bare -p "query"
claude -p --max-turns 3 --max-budget-usd 5.00 "query"
```

**Key in-session commands:** `/init`, `/memory`, `/plan`, `/model`, `/effort`, `/context`,
`/compact`, `/diff`, `/code-review`, `/security-review`, `/rewind`, `/doctor`, `/hooks`,
`/mcp`, `/permissions`, `/resume`, `/clear`, `/background`, `/tasks`, `/batch`.

---

*Sources: Anthropic Claude Code documentation — CLI reference, Commands, Extend Claude
Code, How Claude Code works, Tools reference, and Quickstart (code.claude.com/docs).*
