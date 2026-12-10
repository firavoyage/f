# OpenAI Codex CLI — Comprehensive Feature Summary

> Research compiled from web sources (OpenAI/ChatGPT Learn docs, OpenAI Help Center,
> `github.com/openai/codex`, and community references). Codex CLI evolves quickly —
> commands, flags, and defaults described here may have changed. Verify against the
> installed version with `codex --help`, `/status`, and the official docs.
>
> Note: some referenced material reflects recent documentation versions that mention
> model names (e.g. `gpt-6.1-sol`) and releases that may not match every installed build.

---

## 1. What Codex CLI is

OpenAI Codex CLI is a **lightweight, open-source coding agent that runs locally in your terminal**.
It lets you inspect a repository, plan and make changes, run local development tools, and
automate repeatable work without leaving the shell. It can be used:

- **Interactively** (terminal UI / TUI) for exploration, editing, debugging, and review.
- **Non-interactively** (`codex exec`) for scripts, CI, and pipelines.
- **For code review** (`codex review`) against uncommitted changes, a commit, or a base branch.

It is distinct from Codex Web (the cloud agent at chatgpt.com/codex) and from the Codex
desktop app (`codex app`), though they share configuration and account concepts.

---

## 2. Installation, updates, and authentication

- **Install (macOS/Linux standalone):**
  ```bash
  curl -fsSL https://chatgpt.com/codex/install.sh | sh
  ```
  Also available via Homebrew and npm.
- **Update:** re-run the install script, or use `codex update` where self-update is supported.
- **Sign in:** run `codex` and authenticate. Options include:
  - Sign in with ChatGPT (OAuth)
  - Device auth
  - API key
  - Access token piped over stdin
- **Auth commands:** `codex login`, `codex logout`.
- **Credential storage** is configurable (`cli_auth_credentials_store = "file" | "keyring" | "auto"`).
- ChatGPT login can be restricted to a workspace (`forced_chatgpt_workspace_id`) or a login
  method can be forced (`forced_login_method = "chatgpt" | "api"`).

---

## 3. Interactive terminal UI (TUI)

Run `codex` with no subcommand to launch the TUI. The HUD shows the active **model**, **reasoning
effort**, **directory**, and remaining **context**.

### 3.1 Core interactive controls

- **While running:**
  - `Enter` — inject new instructions into the current turn (**steer**).
  - `Tab` — **queue** a follow-up prompt, slash command, or shell command for the next turn.
  - `Esc` — interrupt the current turn.
  - `Esc Esc` (empty composer) — edit the previous message and **fork** the chat from that point.
- **Session/transcript:**
  - `Ctrl+C` — interrupt while working; close session when idle (same as `/exit`).
  - `Ctrl+L` — clear the terminal view but keep the chat.
  - `Ctrl+O` — copy the latest completed response (same as `/copy`).
  - `Ctrl+T` — open/close the full transcript; `F3`/`/` find text inside it.
  - `Alt+R` — toggle raw scrollback for easier selection/copying (same as `/raw`).
  - `Ctrl+/` — switch between a side chat and its parent.
- **Prompt authoring:**
  - `@` — search the workspace and insert a file path.
  - `$` — mention a skill / app slug.
  - `/` — open the slash-command popup (Tab autocompletes arguments).
  - `!` at line start — run a local shell command under current approval/sandbox settings.
  - `Ctrl+J` / `Shift+Enter` / `Alt+Enter` — insert a newline.
  - `Ctrl+G` — edit the draft in `$VISUAL`/`$EDITOR`.
  - `Ctrl+V` — paste an image (use `Ctrl+Alt+V` in WSL).
  - `Up`/`Down` — restore draft history; `Ctrl+R` — search prompt history.
- **Misc:**
  - `?` on an empty composer — shortcut overlay.
  - `Shift+Tab` / `/plan` — toggle **Plan mode**.
  - `Alt+.`/`Shift+Up` and `Alt+,`/`Shift+Down` — raise/lower reasoning effort.
  - `F8` — start/stop voice (where available).
  - `/vim` or `tui.vim_mode_default = true` — Vim-style editing.
  - `/keymap` — inspect/remap shortcuts, persisted to `[tui.keymap.*]` in `config.toml`.

### 3.2 Built-in slash commands (selection)

`/permissions`, `/ide`, `/config`, `/keymap`, `/model`, `/fast`, `/plan`, `/status`,
`/agents`, `/subagents`, `/apps`, `/plugins`, `/hooks`, `/skills`, `/mcp`, `/mention`,
`/diff`, `/review`, `/compact`, `/copy`, `/raw`, `/recap`, `/init`, `/approve`, `/tui`,
`/prompts:*` (deprecated custom prompts), `/exit`.

- Commands can be typed while a turn runs and queued with `Tab`.
- `/init` scaffolds a starter `AGENTS.md`.
- `/mcp lo` + `Tab` completes to `/mcp login`.

### 3.3 Other TUI capabilities

- **Agent view:** follow agents and their work; multi-agent tools let agents open, read, or
  fork other tasks.
- **Voice:** speak to Codex and hear responses while you work.
- **Rendering:** LaTeX formulas and Mermaid diagrams render in the terminal.
- **Usage stats** viewable in the CLI.
- **Worktrees:** keep separate tasks in separate managed Git worktrees (`--worktree`).
- **Notifications, animations, tooltips, auto-recap** are configurable under `[tui]`.

---

## 4. Permissions: sandbox and approvals

Codex separates two controls:

- **Sandbox** — the technical/filesystem/network boundary for spawned commands (including
  tools like `git`, package managers, and test runners, not just built-in file ops).
- **Approval policy** — when the agent must stop and ask before going beyond that boundary.

Platform-native enforcement is used on macOS, Linux, WSL2, and native Windows.

### 4.1 Sandbox modes (`sandbox_mode` / `--sandbox`, `-s`)

| Mode | Behavior |
| --- | --- |
| `read-only` | Inspect files; no edits or command execution without approval. (Default in sample config.) |
| `workspace-write` | Read, edit within the workspace, run routine local commands. Default low-friction mode for local work. |
| `danger-full-access` | No filesystem/network restrictions. Use only when full access is intended. |

By default the sandbox has **no network access** and can write only inside the workspace
(current directory plus temp folders such as `/tmp`). Git repositories get the Auto preset
on launch.

### 4.2 Approval policies (`approval_policy` / `--ask-for-approval`, `-a`)

| Policy | Behavior |
| --- | --- |
| `on-request` | Work inside the sandbox; ask when it needs to exceed the boundary. (Default.) |
| `never` | Never stop for approval prompts. (Risky.) |
| granular | Allow/auto-reject selected prompt categories (e.g. `sandbox_approval`, `rules`, `mcp_elicitations`, `request_permissions`, `skill_approval`). |

- The retired `untrusted` approval policy is no longer supported; migrate to
  `sandbox_mode = "read-only"` + `approval_policy = "on-request"`.
- `approvals_reviewer` selects who reviews eligible prompts: `user` (default) or `auto_review`
  (a reviewer agent handles eligible requests).
- **Automatic approval review flag:** `--approve-for-me` / `--not-so-yolo` uses `on-request`
  approvals with `workspace-write`.

### 4.3 Full access vs. safe local automation

- Full access = `sandbox_mode = "danger-full-access"` + `approval_policy = "never"`.
- Safer unattended local preset = `--sandbox workspace-write --ask-for-approval on-request`
  (or `sandbox_mode = "workspace-write"` + `approval_policy = "on-request"`).
- **`--yolo` / `--dangerously-bypass-approvals-and-sandbox`** runs everything with no approvals
  or sandboxing — only inside an externally hardened/isolated environment.
- **`--add-dir`** grants extra writable directories alongside the workspace (prefer this over
  dropping to `danger-full-access`).
- `sandbox_workspace_write.writable_roots` extends writable roots in config.
- Writable roots, network access, and `$TMPDIR`/`/tmp` inclusion are configurable under
  `[sandbox_workspace_write]`.

---

## 5. Configuration (`config.toml`)

- **User config:** `~/.codex/config.toml` (or `$CODEX_HOME/config.toml`).
- **Project config:** `.codex/config.toml` (loaded only when the project is trusted).
- **Profiles:** `$CODEX_HOME/profile-name.config.toml`, selected with `--profile`/`-p`.
- **Overrides:** `-c key=value` at the command line takes precedence for that invocation
  (values parse as TOML when possible, otherwise literal strings).
- `--strict-config` errors on unrecognized fields.

### 5.1 Common configuration areas

- **Model:** `model`, `model_provider`, `model_reasoning_effort`, `model_reasoning_summary`
  (`auto | concise | detailed | none`), `model_verbosity` (`low | medium | high`),
  `plan_mode_reasoning_effort`, `review_model`, `service_tier`, context window and
  auto-compaction thresholds, `tool_output_token_limit`.
- **Instructions:** `developer_instructions`, `model_instructions_file`, `compact_prompt`,
  `project_doc_max_bytes`, `project_doc_fallback_filenames`, `project_root_markers`.
- **Approvals/sandbox:** `approval_policy`, `approvals_reviewer`, `sandbox_mode`,
  `default_permissions`, `[sandbox_workspace_write]`, `allow_login_shell`.
- **Auth:** `cli_auth_credentials_store`, `chatgpt_base_url`, `openai_base_url`,
  `forced_chatgpt_workspace_id`, `forced_login_method`.
- **MCP:** `[mcp_servers]`, `mcp_oauth_credentials_store`, callback port/URL settings,
  `mcp_optional_startup_grace_ms`.
- **Web search:** `web_search = "disabled" | "cached" | "indexed" | "live"`.
- **Agents/goals/skills:** `[agents]` (multi-agent enablement, concurrency, subagent model
  and reasoning effort), `[goals]` token budget, `[skills]` catalog budget and overrides.
- **Environment:** `[shell_environment_policy]` (inherit `all | core | none`, filters,
  explicit set, secret filtering).
- **History:** `[history]` persistence (`save-all | none`) and max bytes.
- **UI:** `[tui]` (alternate screen, notifications, animations, keymap, recaps, Vim mode).
- **Networking:** `[features.network_proxy]` and `[permissions.*.network]` domain/proxy rules.
- **Logging/state:** `log_dir`, `sqlite_home`, `thread_unload_delay_secs`.

### 5.2 Model providers

- Built-in provider IDs are reserved: `openai`, `ollama`, `lmstudio`, `amazon-bedrock`,
  `amazon-bedrock-runtime`, `gcp` (Google Cloud Vertex AI).
- Custom providers are defined under `[model_providers.<id>]` with `name`, `base_url`,
  `wire_api` (`responses`), auth (`env_key`, `env_http_headers`, `http_headers`,
  `[model_providers.<id>.auth]` command-backed tokens, gateway OAuth), retries, and
  streaming timeouts.
- `--oss` uses a local open-source provider (LM Studio or Ollama); `--local-provider` picks one.
- **Amazon Bedrock** and **Google Vertex AI** have built-in provider configurations.

---

## 6. Project instructions with `AGENTS.md`

Codex reads `AGENTS.md` files **before doing any work** and builds an instruction chain once
per run (per launched TUI session).

**Discovery precedence:**
1. **Global** (`$CODEX_HOME`, default `~/.codex`): `AGENTS.override.md`, else `AGENTS.md`
   (first non-empty only).
2. **Project**: starting at the project root (typically the Git root) down to the current
   working directory; per directory checks `AGENTS.override.md`, then `AGENTS.md`, then any
   `project_doc_fallback_filenames` (e.g. `TEAM_GUIDE.md`, `.agents.md`). At most one file per
   directory.
3. **Merge order**: concatenated root-down, joined with blank lines; files closer to the cwd
   override earlier guidance because they appear later.

- Combined size is capped by `project_doc_max_bytes` (default 32 KiB).
- Use `/init` to scaffold a starter file; keep it short and practical.
- Good `AGENTS.md` content: repo layout, run/build/test/lint commands, conventions, constraints,
  and definition of done.

---

## 7. Reusable guidance: skills, plugins, prompts, hooks

- **Skills** package repeatable instructions in `SKILL.md` with supporting context/assets.
  They work across CLI, IDE extension, and desktop app, and can be invoked explicitly or
  implicitly. Personal skills live in `$HOME/.agents/skills`; shared team skills in
  `.agents/skills` in a repo. `/skills` browses and selects them.
- **Plugins** connect Codex to team tools and data. Manage with `codex plugin` and
  `codex plugin marketplace` (add/list/upgrade/remove marketplaces from Git or local
  sources). `/plugins` browses installed and discoverable plugins.
- **Apps / connectors** can be attached as `$app-slug` mentions (`/apps`).
- **Custom prompts** (`~/.codex/prompts/*.md`, invoked as `/prompts:<name>`) are
  **deprecated** in favor of skills. They supported YAML front matter (`description`,
  `argument-hint`), positional `$1`–`$9`, `$ARGUMENTS`, and named `$KEY=value` placeholders.
- **Lifecycle hooks** (`hooks.json` or inline `[hooks]`, toggled via `features.hooks`) can
  run at lifecycle/tool events; manage and trust them with `/hooks`.

---

## 8. Model Context Protocol (MCP)

Codex supports **local (stdio)** and **remote (streamable HTTP)** MCP servers, configured in
`config.toml` (user or trusted-project scope) and shared across the CLI, desktop app, and
IDE extension.

- **CLI management:** `codex mcp list`, `codex mcp add <name> -- <stdio command>`,
  `codex mcp add <name> --url <url>`, `codex mcp login <name>` (use `--no-browser` when there
  is no local browser), `codex mcp remove`.
- **STDIO options:** `command` (required), `args`, `env`, `env_vars` (plain names or
  `{ name, source = "local"|"remote" }`), `cwd`.
- **HTTP options:** `url` (required), `auth` (`oauth` default, or `chatgpt`), `bearer_token_env_var`,
  `http_headers`, `env_http_headers`, `http_headers_helper`.
- **General options:** `environment_id` (local or registered executor), `startup_timeout_sec`
  (default 10), `tool_timeout_sec` (default 60), `enabled`, `required`, `startup_readiness`
  (`connection | catalog`), `enabled_tools`, `disabled_tools`,
  `default_tools_approval_mode` (`auto | prompt | writes | approve`), per-tool
  `approval_mode` and `output_token_limit`, and OAuth settings (`callback_port`, `client_id`,
  `client_secret`, `oauth_resource`).
- Identity allowlists can pin exact commands/URLs (with exact/prefix/regex matchers).
- MCP server enablement can be governed by managed/allowlist configuration.

---

## 9. Multi-agent, subagents, and worktrees

- **Subagents / multi-agent tools** let Codex delegate focused work to specialized agents
  and bring findings back into the main session (`/subagents`, `[agents]` config).
- Configure `max_concurrent_threads_per_session`, default subagent model/reasoning effort,
  and custom agent roles (e.g. a reviewer agent with its own config file).
- **Goals** support persisted objectives and automatic continuation with a token budget.
- **Worktrees** (`--worktree`) keep separate tasks in separate managed Git worktrees.

---

## 10. Context inputs: images and web search

- **Images:** `--image`/`-i` attaches one or more images to the first prompt (comma-separated or
  repeated); paste images into the interactive composer with `Ctrl+V`. Useful for error
  screenshots, architecture diagrams, and design references.
- **Web search:** `--search` sets `web_search = "live"` for current releases/docs/external
  behavior; the default is `"cached"` (OpenAI-maintained index). Other modes: `disabled`,
  `indexed`. With `--yolo`/full access, web search defaults to live. Search activity stays
  visible in the transcript.

---

## 11. Sessions: resume, fork, archive, queue

- `codex resume` — continue a previous session by ID, or resume the most recent chat; recent
  chats can be reopened from the current repo and searched across local chats.
- `codex fork` — fork a previous interactive session into a new chat, preserving the original.
- `codex archive` / `codex unarchive` — archive/restore a session by ID or exact name.
- `codex delete` — permanently delete a saved session.
- `codex queue` — queue a text message for an existing session (by UUID or exact name).
- `codex agents` — agent command center on a shared local or remote server.
- `codex --remote` connects to a remote app-server over WebSocket or a Unix socket for several
  session commands (`resume`, `fork`, `archive`, etc.).

---

## 12. Non-interactive and CI usage

### 12.1 `codex exec` (alias `codex e`)

Runs Codex non-interactively for scripts/CI and prints results to stdout or JSONL.

Notable flags:
- `--json` / `--experimental-json` — newline-delimited JSON events for downstream scripting.
- `--color` — ANSI color control (`always | never | auto`).
- `--cd`/`-C` — set workspace root.
- `--ephemeral` — don't persist session rollout files.
- `--ignore-user-config`, `--ignore-rules` — skip user config or execpolicy rules.
- Sandbox/approval and image flags as above.
- Resume/fork sessions from the command line.

### 12.2 `codex review`

Runs a **non-interactive code review** without modifying the working tree. Choose exactly one
target: `--uncommitted` (staged/unstaged/untracked), `--base <branch>`, or `--commit <SHA>`,
or pass custom review instructions (use `-` to read from stdin). `--title` labels the summary
(with `--commit`); `--trust` trusts the project for the review (including its MCP servers).

Interactive review presets include: review against a base branch (PR style), review
uncommitted changes, review a commit, or custom instructions.

---

## 13. Command and flag reference (highlights)

**Commands:** `codex` (TUI), `codex exec`/`e`, `codex review`, `codex resume`, `codex fork`,
`codex archive`/`unarchive`, `codex delete`, `codex queue`, `codex agents`, `codex app`,
`codex app-server`, `codex mcp`, `codex plugin`, `codex plugin marketplace`, `codex login`,
`codex logout`, `codex completion`, `codex features`, `codex sandbox`, `codex doctor`,
`codex update`, `codex debug *` (experimental), `codex execpolicy` (experimental),
`codex remote-control` (experimental).

**Selected global flags:**
- `--add-dir`, `--cd`/`-C`, `--config`/`-c`, `--profile`/`-p`
- `--model`/`-m`, `--image`/`-i`, `--search`, `--oss`, `--local-provider`
- `--sandbox`/`-s`, `--ask-for-approval`/`-a`, `--approve-for-me`/`--not-so-yolo`,
  `--dangerously-bypass-approvals-and-sandbox`/`--yolo`
- `--enable`/`--disable` (feature flags), `--strict-config`, `--no-alt-screen`, `--no-daemon`
- `--worktree`, `--remote`, `--remote-auth-token-env`, `--dangerously-bypass-hook-trust`

**Feature flags** are managed with `codex features list|enable|disable` and stored under
`[features]` in `config.toml`. Examples: `apps`, `goals`, `hooks`, `fast_mode`, `memories`,
`multi_agent`, `remote_plugin`, `shell_snapshot`, `shell_tool`, `unified_exec`.

**Other utilities:**
- `codex completion` generates Bash/Zsh/Fish/PowerShell completions.
- `codex doctor` produces a diagnostic report (install, config, auth, runtime, Git, terminal,
  app-server, threads).
- `codex sandbox` runs arbitrary commands inside Codex-provided sandboxes.
- `codex execpolicy` evaluates rule files to preview allow/prompt/block decisions.

---

## 14. Best practices

- Create Git checkpoints before and after tasks to make reverting easy.
- Prefer `--sandbox workspace-write --ask-for-approval on-request` for low-friction local work;
  reserve full-access/`--yolo` for hardened, isolated environments.
- Extend access with `--add-dir`/`writable_roots` rather than removing the sandbox.
- Keep `AGENTS.md` short and accurate; add rules only after repeated mistakes.
- Reuse repeated prompts/workflows as **skills**; keep each skill scoped to one job.
- Use **Plan mode** for larger investigations and **steer/queue** to manage an active turn.
- Verify guidance by asking Codex to summarize loaded instruction files.

---

## 15. Caveats

- Codex CLI is open source (`github.com/openai/codex`) and moves fast; option names,
  defaults, and command maturity (Stable/Beta/Experimental/Deprecated) change between
  releases.
- Some documentation surfaced in this research references future model names and releases;
  always confirm behavior with `codex --help`, `/status`, and `codex features list`.
