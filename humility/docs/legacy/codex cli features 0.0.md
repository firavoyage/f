<!-- use web search. never read local files. write a comprehensive summary of openai codex ci features. write
 /home/fira/Documents/f/humility/docs/codex cli features.md -->

# OpenAI Codex CLI — CI Features

A comprehensive summary of the CI (continuous integration) capabilities of the
OpenAI Codex CLI, compiled from OpenAI's official documentation, the
`openai/codex` and `openai/codex-action` repositories, OpenAI cookbook examples,
and third-party practitioner guides.

Primary sources are listed at the end. Where a claim comes from third-party or
community sources rather than OpenAI's official docs, that is noted inline.

---

## 1. What Codex CLI is

Codex CLI is OpenAI's local coding agent that runs in your terminal. It can
inspect a repository, make edits, run commands, and automate repeatable work.
The same binary has two broad surfaces:

- **Interactive TUI** — `codex`, for hands-on exploration, editing, review,
  delegation, and steering an active turn.
- **Non-interactive / headless mode** — `codex exec` (alias `codex e`), designed
  to run from scripts, pipelines, and CI jobs without opening the TUI.

The CI story rests almost entirely on the non-interactive surface plus the
official GitHub Action and SDK wrappers built on top of it.

Install methods: standalone installer (`curl -fsSL https://chatgpt.com/codex/install.sh | sh`),
npm (`@openai/codex`), Homebrew, and Windows installer. Version reporting is via
`codex --version`. Sign in with ChatGPT or an API key on first run.

---

## 2. `codex exec` — the CI entry point

`codex exec` runs one task non-interactively. You pass the instructions as an
argument, Codex reads the repository, acts inside its sandbox, and stops when the
task is done.

```bash
codex exec "summarize the repository structure and list the top 5 risky areas"
```

### Output stream contract

A defining feature for CI: **progress streams to `stderr`, and only the final
agent message is written to `stdout`.** This means you can redirect or pipe the
result without filtering noise:

```bash
codex exec "generate release notes for the last 10 commits" | tee release-notes.md
```

### Reading input from stdin

Two stdin behaviors:

- **Prompt + piped data** — if you pass a prompt argument *and* pipe data in,
  Codex treats the prompt as the instruction and the piped content as additional
  context:

  ```bash
  curl -s https://jsonplaceholder.typicode.com/comments \
    | codex exec "format the top 20 items into a markdown table" \
    > table.md
  ```

  ```bash
  git diff main...HEAD | codex exec "explain what this diff changes, file by file" > diff-notes.md
  ```

- **Prompt from stdin** — pass `-` as the prompt (or no prompt) to read the whole
  prompt from stdin:

  ```bash
  cat prompts/triage.md | codex exec -
  ```

The `resume` and `review` subcommands accept `-` the same way.

### Subcommands

- `codex exec resume` — continue a previous non-interactive session.
- `codex exec fork` — copy a saved session into a new session (optionally with a
  prompt, `--image`, or `--worktree`).
- `codex exec review` — run a code review without the UI (see §7).
- `codex exec` is also reachable as `codex e`.

---

## 3. Permissions, sandboxing, and approvals in CI

Two independent controls work together:

- **Sandbox** — the technical boundary on filesystem and network access.
- **Approval policy** — when the agent must stop and ask before crossing the
  sandbox boundary.

**By default, `codex exec` runs in a read-only sandbox.** Non-interactive runs
cannot answer approval prompts, so automation should pre-set the least permission
the task needs.

Sandbox modes:

| Sandbox | What Codex may do | Typical CI use |
| --- | --- | --- |
| `read-only` (default for exec) | Read files, no writes | Summaries, reviews, triage, gates |
| `workspace-write` | Edit files inside the workspace/project | Fixes, refactors, generated code |
| `danger-full-access` | No sandbox at all | Disposable containers/isolated runners only |

Examples:

```bash
# Allow edits inside the workspace
codex exec --sandbox workspace-write "fix the failing test in tests/api.test.ts"

# Broader access — only in a controlled environment (isolated CI runner/container)
codex exec --sandbox danger-full-access " "
```

Safety notes from OpenAI:

- Use `danger-full-access` only in a controlled environment, e.g. an isolated CI
  runner or container.
- Prefer `--add-dir` to grant write access to additional directories instead of
  jumping to `danger-full-access`.

### `--full-auto` is removed

Per OpenAI's current documentation, **`--full-auto` is no longer supported** in
`codex exec`. Scripts should switch to `--sandbox workspace-write`, or use
`--approve-for-me` to route approval requests through automatic review with the
`workspace-write` sandbox.

```bash
# Old scripts used:
codex exec --full-auto "..."
# Replace with:
codex exec --sandbox workspace-write "..."
# or automatic approval review:
codex exec --approve-for-me "..."
```

(The OpenAI source-tree `cli.rs` still carries a deprecated `--full-auto` alias
that prints a warning, and some older third-party references call it merely
"deprecated." Current user-facing docs treat it as unsupported — update scripts
regardless.)

### Approval policies

- `on-request` — agent works inside the sandbox by default and asks when it needs
  to exceed it.
- `never` — agent never stops for approval prompts. In CI nobody can answer a
  prompt, so headless jobs effectively need `never` (or a preset sandbox that
  makes approvals unnecessary).

The old `untrusted` and `on-failure` approval values are retired. `-a` now takes
only `on-request` or `never`.

`--approve-for-me` (alias `--not-so-yolo`) uses `on-request` approvals with the
`workspace-write` sandbox and routes eligible requests to automatic review. It
conflicts with `--sandbox` and `--yolo`.

`--dangerously-bypass-approvals-and-sandbox` (alias `--yolo`) removes every
protection. Keep it for throwaway environments only — the flag's own help text
calls it "EXTREMELY DANGEROUS" and intended solely for externally sandboxed
environments.

### Project trust

Local `codex exec` and `codex review` runs load project configuration and
project-defined MCP servers **only for trusted projects**, even in a writable
sandbox. Pass `--trust` to save trust for this and future chats. Project-defined
MCP servers can run commands outside the sandbox. Trust persists with
`--ephemeral`. `--trust` cannot be combined with `--ignore-user-config`.

---

## 4. Authentication in CI

`codex exec` reuses saved CLI authentication by default. In CI, credentials are
usually provided explicitly.

### API key auth (recommended default)

Use `CODEX_API_KEY`:

```bash
CODEX_API_KEY=<api-key> codex exec --json "triage open bug reports"
```

`CODEX_API_KEY` works with `codex exec`, `codex review`, the TypeScript SDK, and
`codex exec-server --remote`.

**Security warning (from OpenAI):** do **not** set `OPENAI_API_KEY` or
`CODEX_API_KEY` as a *job-level* environment variable in workflows that check out
or run repository-controlled code. Build scripts, tests, dependency lifecycle
hooks, or a compromised action in the same job can read those variables. Scope
the key to the single step that needs it, and ensure no untrusted code runs in
the same process environment.

For GitHub Actions, prefer the Codex GitHub Action (§9), which installs Codex,
starts a Responses API proxy for the key, and applies a configurable safety
strategy.

### ChatGPT-managed auth in CI/CD (advanced)

For enterprise teams that need to run as a Codex user account (ChatGPT/Codex rate
limits instead of API-key usage) on trusted runners. OpenAI discourages this for
automation (API keys are simpler to provision and rotate), treats
`~/.codex/auth.json` like a password, and explicitly warns **not** to use this
workflow for public or open-source repositories. If `codex login` isn't available
on the runner, seed `auth.json` through secure storage, run Codex so it refreshes
in place, and persist the updated file between runs.

---

## 5. Machine-readable and structured output

### JSON Lines event stream

`--json` (a.k.a. `--experimental-json`) turns `stdout` into a JSON Lines (JSONL)
stream so you can capture every event while Codex runs:

```bash
codex exec --json "summarize the repo structure" | jq
```

Event types include `thread.started`, `turn.started`, `turn.completed`,
`turn.failed`, `item.*`, and `error`. Item types include agent messages,
reasoning, command executions, file changes, MCP tool calls, web searches, and
plan updates.

Sample stream (each line is a JSON object):

```json
{"type":"thread.started","thread_id":"0199a213-81c0-7800-8aa1-bbab2a035a53"}
{"type":"turn.started"}
{"type":"item.started","item":{"id":"item_1","type":"command_execution","command":"bash -lc ls","status":"in_progress"}}
{"type":"item.completed","item":{"id":"item_3","type":"agent_message","text":"Repo contains docs, sdk, and examples directories."}}
{"type":"turn.completed","usage":{"input_tokens":24763,"cached_input_tokens":24448,"output_tokens":122,"reasoning_output_tokens":0}}
```

The final `turn.completed` usage block is useful for token accounting in CI.

### Final message to a file

`-o` / `--output-last-message <path>` writes the final message to a file and
still prints it to `stdout`, so a script can display stdout while reading the
answer from the file.

### Structured output with a schema

`--output-schema <path>` constrains the final response to a JSON Schema, which is
what makes the output stable enough for downstream steps (job summaries, risk
reports, release metadata, machine-readable review comments).

`schema.json`:

```json
{
  "type": "object",
  "properties": {
    "project_name": { "type": "string" },
    "programming_languages": {
      "type": "array",
      "items": { "type": "string" }
    }
  },
  "required": ["project_name", "programming_languages"],
  "additionalProperties": false
}
```

```bash
codex exec "Extract project metadata" \
  --output-schema ./schema.json \
  -o ./project-metadata.json
```

Example final output:

```json
{
  "project_name": "Codex CLI",
  "programming_languages": ["Rust", "TypeScript", "Shell"]
}
```

Caveats (largely third-party): if the model cannot satisfy the schema, Codex
retries internally before surfacing an error, and the exact retry behavior is not
documented publicly — treat schema-validation failures as non-deterministic in CI
and always check the exit code. A schema file that cannot be read or is not valid
JSON stops the run before it starts.

A typical pattern combines schema output with an exit-code gate:

```bash
#!/usr/bin/env bash
set -euo pipefail

codex exec --sandbox read-only --ephemeral --ignore-user-config \
  --output-schema triage.schema.json -o triage.json \
  "Triage the failures in ci.log. Do not edit anything."

python3 - <<'PY'
import json, sys
r = json.load(open("triage.json"))
print(f"triage: {r['severity']}: {r['summary']}")
sys.exit(1 if r["severity"] == "high" else 0)
PY
```

---

## 6. Flags relevant to CI automation

Flags shared by the interactive command and `exec` (unless noted):

| Flag | Values | Purpose |
| --- | --- | --- |
| `PROMPT` | string or `-` | The task. Use `-` to read the prompt from stdin. |
| `-s, --sandbox` | `read-only`, `workspace-write`, `danger-full-access` | Capability boundary for model-generated commands. Defaults to config (`read-only` for `exec`). |
| `-a, --ask-for-approval` | `on-request`, `never` | When Codex pauses. Interactive only — `exec` never asks. |
| `--approve-for-me`, `--not-so-yolo` | boolean | Automatic approval review with `workspace-write` + `on-request`. Conflicts with `--sandbox` and `--yolo`. |
| `--dangerously-bypass-approvals-and-sandbox`, `--yolo` | boolean | No approvals, no sandbox. Extremely dangerous. |
| `-m, --model` | string | Pin the model for the run. |
| `-p, --profile` | string | Select a configuration profile. |
| `-c` / `--config` | key=value | Arbitrary config overrides. |
| `--json`, `--experimental-json` | boolean | Emit a JSONL event stream on stdout. |
| `-o, --output-last-message` | path | Write the final message to a file (also printed to stdout). |
| `--output-schema` | path | Force the final answer to conform to a JSON Schema. |
| `--ephemeral` | boolean | Do not persist session rollout files to disk. |
| `--ignore-user-config` | boolean | Do not load `$CODEX_HOME/config.toml`. |
| `--ignore-rules` | boolean | Skip user and project execpolicy `.rules` files. |
| `--skip-git-repo-check` | boolean | Run outside a Git repository (see §8). |
| `--add-dir` | path | Add a workspace root / writable directory. |
| `-C, --cd` | path | Set working directory (used before `resume`). |
| `--trust` | boolean | Save project trust for this and future chats. |
| `--search` | boolean | Enable live web search for the run. |
| `--image` | path | Attach images to a prompt. |
| `--worktree` | boolean | Create a managed Git worktree for a new/forked run. |

Removed/retired: `--full-auto` (use `--sandbox workspace-write` or
`--approve-for-me`), and the `untrusted`/`on-failure` approval values.

---

## 7. Code review (`codex exec review`)

Codex has a dedicated review surface that reports prioritized findings **without
modifying the working tree** — low risk for a pre-merge gate or pre-push hook.

```bash
codex exec review --uncommitted        # review uncommitted changes
codex exec review --base main          # review a branch against its base
codex exec review --commit 1a2b3c4     # review a single commit
```

Custom review instructions can be added as a prompt (e.g. focus on error
handling). Interactive review presets include: review against a base branch
(PR style), review uncommitted changes, review a commit, or custom instructions.

Review jobs should stay in the default **read-only** sandbox; a separate pipeline
step can open a pull request if change is desired.

### Example: portable shell review gate

```bash
#!/usr/bin/env bash
set -euo pipefail

codex exec --sandbox read-only --ephemeral --ignore-user-config \
  -o review.md \
  "Review only the changes on this branch relative to origin/main. \
   End with exactly one line: VERDICT: PASS or VERDICT: FAIL."

grep -q "VERDICT: PASS" review.md
```

(`fetch-depth: 0` / full clone ensures `origin/main` is present to diff against.)

---

## 8. Git repository requirement

Codex requires commands to run inside a Git repository, to prevent destructive
changes in directories you cannot roll back. Override with:

```bash
codex exec --skip-git-repo-check "..."
```

only when you are sure the environment is safe (e.g. a scratch directory).

The TypeScript SDK exposes the equivalent `skipGitRepoCheck` option.

---

## 9. The Codex GitHub Action (`openai/codex-action@v1`)

The official action runs Codex in GitHub Actions jobs, applies patches, or posts
reviews. It installs the Codex CLI, starts a Responses API proxy when you provide
an API key, and runs `codex exec` under the permissions you specify. It is the
recommended way to run Codex in GitHub Actions instead of installing the CLI and
passing the key to a shell step.

Use it to:

- Automate Codex feedback on pull requests or releases without managing the CLI.
- Gate changes on Codex-driven quality checks.
- Run repeatable tasks (code review, release prep, migrations) from workflow YAML.

### Prerequisites

- Store your OpenAI key as a GitHub secret (e.g. `OPENAI_API_KEY`) and reference
  it in the workflow.
- Run on a Linux or macOS runner. On Windows, set `safety-strategy: unsafe`.
- Check out code before invoking the action.
- Supply a prompt inline (`prompt`) or from a repo file (`prompt-file`). Storing
  prompts in `.github/codex/prompts/` is suggested.

### Example workflow — PR review + feedback comment

```yaml
name: Codex pull request review
on:
  pull_request:
    types: [opened, synchronize, reopened]

jobs:
  codex:
    runs-on: ubuntu-latest
    permissions:
      contents: read
    outputs:
      final_message: ${{ steps.run_codex.outputs.final-message }}
    steps:
      - uses: actions/checkout@v5
        with:
          ref: refs/pull/${{ github.event.pull_request.number }}/merge
          fetch-depth: 0
          persist-credentials: false

      - name: Run Codex
        id: run_codex
        uses: openai/codex-action@v1
        with:
          openai-api-key: ${{ secrets.OPENAI_API_KEY }}
          prompt-file: .github/codex/prompts/review.md
          output-file: codex-output.md

  post_feedback:
    runs-on: ubuntu-latest
    needs: codex
    if: needs.codex.outputs.final_message != ''
    permissions:
      issues: write
      pull-requests: write
    steps:
      - name: Post Codex feedback
        uses: actions/github-script@v7
        with:
          github-token: ${{ github.token }}
          script: |
            await github.rest.issues.createComment({
              owner: context.repo.owner,
              repo: context.repo.repo,
              issue_number: context.payload.pull_request.number,
              body: process.env.CODEX_FINAL_MESSAGE,
            });
        env:
          CODEX_FINAL_MESSAGE: ${{ needs.codex.outputs.final_message }}
```

Note the split: the Codex job has only `contents: read`, and the job that posts
the comment holds write permissions but never receives the API key.

### Example — PR review with a permission profile

```yaml
      - name: Run Codex
        id: run_codex
        uses: openai/codex-action@v1
        with:
          openai-api-key: ${{ secrets.OPENAI_API_KEY }}
          permission-profile: ":workspace"
          prompt: |
            This is PR #${{ github.event.pull_request.number }} for ${{ github.repository }}.
            Review ONLY the changes introduced by the PR:
              git log --oneline ${{ github.event.pull_request.base.sha }}...${{ github.event.pull_request.head.sha }}
            Suggest improvements, potential bugs, or issues. Be concise and specific.
            Pull request title and body:
            ----
            ${{ github.event.pull_request.title }}
            ${{ github.event.pull_request.body }}
```

### Action inputs (selected)

| Name | Description | Default |
| --- | --- | --- |
| `openai-api-key` | Key used to start the Responses API proxy for OpenAI. Store in `secrets`. | `""` |
| `github-oidc` | Use OIDC. Requires `id-token: write`, `identity-provider-id`, `service-account-id`. Incompatible with API keys and endpoint overrides. | `false` |
| `oidc-audience` | Audience registered on the OpenAI workload identity provider. | `https://api.openai.com` |
| `identity-provider-id` | OpenAI workload identity provider ID (with OIDC). | `""` |
| `service-account-id` | OpenAI service account selected by the identity mapping (with OIDC). | `""` |
| `responses-api-endpoint` | Override endpoint (requires `openai-api-key`). | `""` |
| `prompt` | Inline prompt. Supply exactly one of `prompt` or `prompt-file`. | `""` |
| `prompt-file` | Prompt path relative to repo root. Mutually exclusive with `prompt`. | `""` |
| `output-file` | File where the final Codex message is written. | `""` |
| `working-directory` | Directory passed to `codex exec --cd`. Defaults to repo root. | `""` |
| `sandbox` | Legacy sandbox mode (`workspace-write`, `read-only`, `danger-full-access`). Mutually exclusive with `permission-profile`. | `""` |
| `permission-profile` | Built-in or configured permission profile (`:read-only`, `:workspace`, or a named profile). | `""` |
| `codex-version` | Version to install for both `@openai/codex` and `@openai/codex-responses-api-proxy`. | `""` |
| `codex-args` | Extra `codex exec` args; JSON array (`["--ephemeral"]`) or shell string. | `""` |
| `output-schema` | Inline schema contents written to a temp file and passed to `--output-schema`. Mutually exclusive with `output-schema-file`. | `""` |
| `output-schema-file` | Schema file forwarded to `--output-schema`. | `""` |
| `model` | Model the agent should use. | `""` |
| `effort` | Reasoning effort. | `""` |
| `codex-home` | Codex CLI home (config/cache). | `""` |
| `safety-strategy` | How privileges are restricted. See below. | `drop-sudo` |
| `codex-user` | Username when `safety-strategy: unprivileged-user`. | `""` |
| `allow-users` | Extra GitHub usernames allowed to trigger the action. | `""` |
| `allow-bots` | Let trusted GitHub bots bypass the write-access check. | `false` |
| `allow-bot-users` | List of bot usernames that bypass the write-access check. `*` unsupported. | `""` |

`codex-version` pins the CLI and proxy to the same release, independently of the
action SHA.

### Action outputs

- `final-message` — the final message returned by `codex exec`. Map it to a job
  output or handle it in later steps. Combine `output-file` with artifact upload
  to collect the full transcript. When structured data is needed, pass
  `--output-schema` through `codex-args` (or use `output-schema` /
  `output-schema-file`).

For example, a scheduled dependency audit using codex-args:

```yaml
name: Nightly Dependency Audit
on:
  schedule:
    - cron: '0 3 * * 1'
jobs:
  audit:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Run Codex audit
        uses: openai/codex-action@v1
        id: audit
        with:
          openai-api-key: ${{ secrets.OPENAI_API_KEY }}
          prompt: |
            Audit all npm dependencies for known vulnerabilities,
            licence conflicts, and outdated major versions.
          codex-args: >-
            ["--output-schema", ".github/schemas/audit.json",
             "--ephemeral", "--sandbox", "read-only"]
          output-file: audit-results.json
          sandbox: read-only
      - name: Parse and gate
        run: |
          CRITICAL=$(jq '[.vulnerabilities[] | select(.severity == "critical")] | length' audit-results.json)
          if [ "$CRITICAL" -gt 0 ]; then
            echo "::error::$CRITICAL critical vulnerabilities found"
            exit 1
          fi
```

### GitHub Actions OIDC

Instead of storing an API key, map your repository and trusted ref/workflow to an
OpenAI service account using the federation setup guide. Grant `id-token: write`
only to the Codex job. Set `github-oidc: "true"`, plus `identity-provider-id` and
`service-account-id`. Note that running `codex` directly in a later step bypasses
the action's credential filtering.

### Safety strategies (`safety-strategy`)

The action controls how much access Codex has on the runner:

- **`drop-sudo` (default)** — On Linux/macOS, revokes the default user's `sudo`
  before invoking Codex. On Linux it also removes access to root-owned service
  sockets under `/run` (including the Docker daemon) via a socket ACL. Codex
  starts with `no_new_privs`, no supplementary groups, and empty capability sets.
  These account and socket mutations can outlive a job on reused self-hosted
  runners — use on disposable runners and run the action as the last step.
- **`unprivileged-user`** — Runs Codex as the user in `codex-user`. Use with a
  self-managed runner that has a pre-created unprivileged account. Ensure that
  user can read/write the checkout.
- **`read-only`** — Codex runs in a read-only sandbox; it cannot mutate the
  filesystem or access the network directly. The API key still flows through the
  proxy, so Codex could read it if it can reach process memory. Don't rely on
  `read-only` alone to protect secrets.
- **`unsafe`** — No privilege reduction; Codex runs as the default `runner` user
  (typically with `sudo`). Only when you fully trust the prompt. On Windows
  runners this is the **only** supported choice; the action fails otherwise.

### Permission profiles vs legacy sandbox

Codex permission profiles independently describe filesystem and network access.
For workflows that need to edit the checkout, prefer `permission-profile: ":workspace"`
over the legacy `workspace-write` fallback. Use `:read-only` for read-only
workflows, or a named profile defined in `config.toml` under `codex-home`.

Details:

- Permission profiles are **beta** and require Codex CLI **0.138.0 or later**; do
  not select one while pinning an older `codex-version`.
- The action does **not** pass `--sandbox` when `permission-profile` is set,
  because the profile and legacy sandbox systems do not compose. Supplying both
  inputs fails before Codex starts.
- `safety-strategy: read-only` forces the legacy read-only sandbox and therefore
  cannot be combined with a permission profile. Keep `safety-strategy: drop-sudo`
  or use a deliberately configured unprivileged user when selecting a profile.
- For backward compatibility, omitting both `permission-profile` and `sandbox`
  still runs Codex with the legacy `workspace-write` sandbox.
- `--full-auto` cannot be combined with a permission profile or an effective
  read-only sandbox.
- Treat `codex-home/config.toml` and named profile definitions as **trusted
  workflow configuration**; they are not sanitized by `codex-args` validation and
  must not come from an untrusted checkout.

### Action security checklist (from OpenAI)

- Limit who can start the workflow. Prefer trusted events or explicit approvals;
  use `allow-users` / `allow-bots` deliberately.
- Sanitize prompt inputs from PR titles/bodies, commit messages, and issue bodies
  to avoid prompt injection. Review HTML comments or hidden text.
- Protect `OPENAI_API_KEY` with `drop-sudo` or an unprivileged user; never leave
  the action in `unsafe` mode on multi-tenant runners.
- Run Codex as the **last step** in a job so later steps don't inherit unexpected
  state changes.
- Rotate keys immediately if you suspect the proxy logs or action output leaked
  secret material.

---

## 10. Common CI patterns

### Autofix CI failures (GitHub Actions)

Use `openai/codex-action` (not a shell step holding the key). Pattern:

1. Trigger a follow-up workflow when the main CI workflow completes with an
   error (e.g. `on: workflow_run`).
2. Check out the failing commit with **repository read permissions only**.
3. Run setup commands *before* Codex, without exposing the API key to those steps.
4. Run the Codex GitHub Action.
5. Save Codex's local changes as a **patch artifact**.
6. In a **separate job**, apply the patch and open a pull request.

The Codex job has only `contents: read`; the `open_pr` job receives write
permissions but no API key. This separates patch generation from PR publication.

### Pre-merge review gate

- Full clone (`fetch-depth: 0`) so the base ref is available.
- Read-only sandbox.
- Structured output (`--output-schema`) or a `VERDICT: PASS/FAIL` sentinel in the
  final message, then `grep`/`jq` to turn it into an exit code.
- Keep the review advisory at first; gate only once the rubric is trusted.

### Triage a failed build

Feed the rubric and the tail of the log as one prompt:

```bash
{ cat triage-rubric.md; echo; echo '--- ci.log ---'; tail -n 300 ci.log; } |
  codex exec --sandbox read-only --ephemeral --ignore-user-config \
    --output-schema triage.schema.json -o triage.json -
```

Put the severity rubric in a reviewable file rather than leaving "high/medium/low"
to the model's judgment. Gate on `high` only; make the first version
non-blocking, upload `triage.json` as an artifact, and inspect it for a week.

### Two-stage pipeline with `resume`

`codex exec resume` preserves context across steps, cheaper and more coherent
than independent `codex exec` calls:

```bash
codex exec "review the change for race conditions"
codex exec resume --last "fix the race conditions you found"
```

Target a specific session with `codex exec resume <SESSION_ID>`. Codex reuses the
session's working directory, workspace roots, and sandbox permissions. Override
with `-C` or `--sandbox` *before* `resume`; use `--add-dir` before `resume` to add
a workspace root. `resume --last` picks the most recent session from the current
working directory; `--all` searches across all sessions.

### Reproducibility flags

CI wants determinism. Combine:

- `--ephemeral` — don't persist session rollout files.
- `--ignore-user-config` — don't load `$CODEX_HOME/config.toml` (authentication
  still works).
- `--ignore-rules` — skip user and project execpolicy `.rules` files (know what
  you give up before using it).

A run that ignores a laptop's config behaves the same on a runner. For
network-mounted home directories, keep job state local and retain the session
rollout.

### Worktrees

`--worktree` (new or forked runs) creates a managed Git worktree, useful for
isolated parallel attempts:

```bash
codex exec --worktree "implement the next step"
codex exec fork <SESSION_ID> --worktree "try an alternative approach"
```

`--worktree` requires local execution; don't combine it with `resume`, `review`,
`--ephemeral`, or `--ignore-user-config`.

---

## 11. Non-GitHub CI systems

GitLab has no first-party Codex action; run `codex exec` directly. Minimal GitLab
job:

```yaml
codex_review:
  stage: codex
  image: node:24
  rules:
    - if: '$CI_MERGE_REQUEST_ID && $OPENAI_API_KEY'
  script:
    - npm -g i @openai/codex@0.147.0
    - codex --version
    - |
      CODEX_API_KEY="$OPENAI_API_KEY" codex exec --json \
        --sandbox read-only \
        -o codex-report.md \
        "Review the changes against $CI_MERGE_REQUEST_TARGET_BRANCH_NAME and describe risks" \
        < /dev/null > codex-events.jsonl
  artifacts:
    when: always
    paths: [codex-report.md, codex-events.jsonl]
```

Important operational details from community GitLab guides:

- `codex exec` reads `CODEX_API_KEY`, **not** `OPENAI_API_KEY` — map it explicitly.
- Use a masked CI/CD variable; fork merge-request pipelines do not receive the
  parent project's variables.
- `GIT_DEPTH: "0"` (full clone) keeps the merge-request diff base commit
  available.
- Inside a default Docker container, Codex's own sandbox may not work (`bwrap:
  No permissions to create a new namespace`), so some images run with
  `--sandbox danger-full-access` and rely on the container as the only isolation
  — which means the API key is readable by anything the agent runs. Treat such
  jobs as untrusted input.

Jenkins: use `withCredentials` for key injection, `disableConcurrentBuilds()`,
and a `milestone` gate so a newer commit cancels a stale review run. Azure DevOps
and Buildkite likewise just invoke `codex exec` with a structured-output schema
and archive the JSON as an artifact.

---

## 12. Codex SDK (programmatic CI)

The TypeScript SDK (`@openai/codex-sdk`, Node.js 18+) wraps the `codex` CLI: it
spawns the CLI and exchanges JSONL events over stdin/stdout. Use it to control
Codex as part of a CI/CD pipeline, build internal tools, or integrate Codex into
an application.

```typescript
import { Codex } from "@openai/codex-sdk";

const codex = new Codex();
const thread = codex.startThread();
const turn = await thread.run("Diagnose the test failure and propose a fix");

console.log(turn.finalResponse);
console.log(turn.items);
```

Features relevant to CI:

- **Streaming**: `runStreamed()` returns an async generator of structured events
  (`item.completed`, `turn.completed`, etc.) for reacting to intermediate progress.
- **Structured output**: pass `outputSchema` (a JSON object) per turn; can be
  generated from a Zod schema via `zod-to-json-schema` with `target: "openAi"`.
- **Images**: structured input entries attach images via `--image`.
- **Resuming threads**: persisted in `~/.codex/sessions`; reconstruct with
  `resumeThread(threadId)`.
- **Working directory / Git**: `workingDirectory` and `skipGitRepoCheck` options.
- **Environment control**: `env` option to fully control which variables the CLI
  receives; the SDK injects required vars (e.g. `CODEX_API_KEY`) on top.
- **Config overrides**: `config` (flattened to dotted `--config key=value`) and
  `configOverrides` (raw TOML, applied after and taking precedence).

An OpenAI cookbook "Build Code Review with the Codex SDK" example exists for
GitHub/GitLab/Jenkins, but OpenAI marks the GitHub variant **archived** because it
exposed API/repo tokens to the whole job and combined review with PR write
permissions. Use the current Codex GitHub Action workflow and security checklist
instead.

Note: `codex mcp-server` and the standalone `codex-mcp-server` binary have been
removed; use the Codex app server for existing integrations.

---

## 13. `codex exec-server` (remote/embedded execution)

`codex exec-server` (and the `codex-exec-server` binary) is a small JSON-RPC
server for spawning and controlling subprocesses through `codex-utils-pty`. It
provides CLI entrypoints, a Rust client (`ExecServerClient`), and a protocol
module. Relevant CI/remote features:

- **Transports**: `ws://IP:PORT` (default), `--remote URL --environment-id ID`,
  and `forward --connect ws://HOST:PORT --remote URL --environment-id ID`.
- **Auth**: opt-in WebSocket auth flags incl. capability tokens, token files, and
  signed bearer tokens (`Authorization: Bearer TOKEN`, requires `wss://` or
  loopback). Use a protected transport or TLS proxy for remote access.
- **Remote registration**: registers with an environment registry and reconnects
  via a rendezvous websocket. Credentials can be supplied via
  `--registration-bearer-stdin`, `--executor-credential-stdin`, `CODEX_API_KEY`
  (sent as a bearer on registration), `CODEX_ACCESS_TOKEN` with
  `--use-agent-identity-auth`, or AWS SigV4.
- **Lifecycle**: `initialize` → `initialized` → process/filesystem RPCs.
  `process/start` spawns managed processes with `processId`, `argv`, `cwd`, `env`,
  `tty`, `pipeStdin`, `arg0`. Output streams via `process/output`; exit via
  `process/exited`. Reusing a `processId` is rejected.

This is an advanced integration surface for building custom remote clients and
harnesses rather than typical CI jobs.

---

## 14. Project configuration and guidance in CI

### `AGENTS.md`

`AGENTS.md` is an open-format README for agents that loads into context
automatically. It's the recommended place to encode how a team wants Codex to
work in a repo, and it travels with the repository so CI runs inherit it.

A good `AGENTS.md` covers:

- repo layout and important directories
- how to run the project
- build, test, and lint commands
- engineering conventions and PR expectations
- constraints and do-not rules
- what "done" means and how to verify work

Levels: a global `~/.codex/AGENTS.md` for personal defaults, a repo-level file
for shared standards, and more specific files in subdirectories. Files closer to
the working directory win (concatenated root-down, closer files later). There is
also `AGENTS.override.md` at the global level with higher precedence.

`/init` scaffolds a starter `AGENTS.md`. Keep it short and accurate; add rules
only after you notice repeated mistakes.

### `config.toml`

Defaults for `sandbox_mode`, `approval_policy`, `approvals_reviewer`, and
`sandbox_workspace_write.writable_roots` live in `config.toml`. In CI,
`--ignore-user-config` skips the user's `config.toml`; `--codex-home` (action) or
`CODEX_HOME` selects a shared config directory. Use `-c key=value` to override
specific keys per run.

Common config values:

- Sandbox: `read-only`, `workspace-write`, `danger-full-access`.
- Approval policy: `on-request`, `never` (`untrusted` retired).
- `approvals_reviewer`: `user` (default) or automatic review.

### MCP in CI

Codex supports STDIO and Streamable HTTP MCP servers with OAuth. In CI:

- Project-defined MCP servers load only for trusted projects (`--trust`), and can
  run commands outside the sandbox — a trust/permission consideration.
- `codex mcp list --json` shows what a runner has configured.
- If an enabled MCP server is configured with `required = true` and fails to
  initialize, `codex exec` exits with an error instead of continuing without it.
- Keep MCP server names short and descriptive; declare skill→MCP dependencies in
  `agents/openai.yaml`.

### Skills and subagents

- **Skills** (`SKILL.md` plus optional `scripts/`, `references/`, `assets/`) give
  reusable capabilities, global (`~/.agents/skills`) or repo (`.agents/skills`).
  Progressive disclosure: metadata first, `SKILL.md` loaded when chosen.
- **Subagents** delegate noisy/specialized work to focused agents with their own
  tools and MCP servers.

---

## 15. Exit codes and error handling

OpenAI's docs don't publish a formal exit-code contract; community inspection of
the `codex exec` source (v0.172.0 era) reports that every failure path uses
status `1`:

- a turn ending in `failed` or `interrupted` (Ctrl-C interrupts the turn)
- an error Codex will not retry
- before the turn starts: a bad `-c` override, a `config.toml` or rules file that
  won't load, an output schema that can't be read or isn't valid JSON, a missing
  prompt, or the Git-repo check
- a `required = true` MCP server that fails to start

So in CI: **test for zero and treat anything else as failure**; read the reason
from `stderr` or the `--json` stream (`turn.failed`, `error`).

```bash
set -euo pipefail
if ! codex exec --output-schema ./schema.json -o ./result.json "task"; then
  echo "codex exec failed — check stderr for details"
  exit 1
fi
jq '.summary' ./result.json
```

MCP initialization errors, schema-validation exhaustion, and agent turn failures
are the main non-zero causes.

---

## 16. Practical CI checklist

- [ ] Authenticate with a **scoped** `CODEX_API_KEY` (never job-level alongside
      repo-controlled code). On GitHub, prefer `openai/codex-action`.
- [ ] Choose the **narrowest sandbox** that lets the job finish: `read-only` for
      review/triage, `workspace-write` to edit, `danger-full-access` only in a
      disposable container.
- [ ] Prefer `permission-profile: ":workspace"` (Codex CLI ≥ 0.138.0) on the
      GitHub Action over the legacy `sandbox` input for editable workflows.
- [ ] Keep reviews **advisory first**; gate only after the prompt/rubric is
      trusted, and gate on the highest severity only.
- [ ] Make runs reproducible: `--ephemeral --ignore-user-config` (and
      `--ignore-rules` if intended).
- [ ] Use `--output-schema` + `-o` for parseable results; parse with `jq`/Python.
- [ ] Use `--json` to capture the full event stream and token usage.
- [ ] Always check exit codes / wrap in retries for non-deterministic schema
      failures.
- [ ] Split credentials: a read-only Codex job generates a patch/artifact; a
      separate write-permission job opens the PR or posts the comment.
- [ ] Sanitize untrusted prompt inputs (PR titles/bodies, commit messages, diffs)
      against prompt injection.
- [ ] Run Codex as the **last step** in the job; on GitHub-hosted runners keep the
      default `safety-strategy: drop-sudo`.
- [ ] Put project rules in `AGENTS.md` so CI runs match local conventions.

---

## 17. Notable version churn to watch

- `--full-auto` — no longer supported; use `--sandbox workspace-write` or
  `--approve-for-me`.
- Approval values `untrusted` / `on-failure` — retired; only `on-request` and
  `never` remain.
- `/agent`, `/sandbox-add-read-dir` slash commands replaced by `/agents` and
  permission-profile read rules (community report).
- Legacy `[profiles.x]` `config.toml` tables superseded by
  `$CODEX_HOME/x.config.toml` (community report).
- GitHub Action `sandbox` input is now **legacy**; prefer `permission-profile`.
- Permission profiles are beta and require Codex CLI ≥ 0.138.0.

---

## Sources

Official (OpenAI):

- Non-interactive mode — https://learn.chatgpt.com/docs/non-interactive-mode
- Codex GitHub Action — https://learn.chatgpt.com/docs/github-action
- Codex CLI overview — https://learn.chatgpt.com/docs/codex/cli
- Command line options / `codex exec` reference — https://learn.chatgpt.com/docs/cli/reference
- Customization (AGENTS.md, skills, MCP, subagents) — https://learn.chatgpt.com/docs/customization/overview
- Codex Manual / best practices — https://learn.chatgpt.com/docs/codex-manual
- `openai/codex-action` repository and `action.yml` — https://github.com/openai/codex-action
- `openai/codex` repository (`codex-rs/exec/src/cli.rs`, `sdk/typescript/README.md`, `codex-rs/exec-server/README.md`) — https://github.com/openai/codex
- Codex SDK docs — https://developers.openai.com/codex/sdk (TypeScript SDK README in repo)
- Build Code Review with the Codex SDK (cookbook, GitHub variant archived) — https://developers.openai.com/cookbook/examples/codex/build_code_review_with_codex_sdk
- Autofix CI failures on GitHub with Codex CLI (cookbook, archived) — https://developers.openai.com/cookbook/examples/codex/autofix-github-actions
- Docs MCP — https://developers.openai.com/learn/docs-mcp

Third-party / community (noted where their claims are used):

- Codex CLI for CI/CD: `codex exec`, non-interactive mode and pipeline integration — https://codex.danielvaughan.com/2026/03/26/codex-cli-cicd-non-interactive/
- Codex exec Structured Output Pipelines — https://codex.danielvaughan.com/2026/06/11/codex-exec-structured-output-pipelines-output-schema-json-resume-ci-automation/
- Self-Hosted Code Review Pipelines across GitHub/GitLab/Azure/Jenkins — https://codex.danielvaughan.com/2026/04/29/codex-cli-self-hosted-code-review-pipelines-multi-platform-ci-cd/
- Run Codex CLI with GitLab CI — https://tool-containers.hgh.dev/docs/ai/codex/gitlab-ci/
- Codex | GitLab CI/CD Pipelines — https://gitlabpipelines.com/helpers/codex.html
- `codex exec`: run Codex non-interactively in scripts and CI (AgentAtlas) — https://agentatlas.dev/guides/codex-exec-non-interactive/
- `codex exec` non-interactive mode, flags and CI (Everpod) — https://everpod.ai/guides/codex-exec
- Codex Exec in CI: Practical Guide to Headless OpenAI Agents — https://www.developersdigest.tech/blog/codex-exec-ci-headless-guide
- Codex in CI/CD: Pipelines, Gates, and Non-Interactive Runs (ProxyLLM) — https://proxyllm.ai/blog/codex-cli-ci-cd-guide/
- Run Codex from a script (Tokenise / Rosvetic) — https://tokenise.rosvetic.com/posts/codex-exec-in-scripts-and-ci/
- OpenAI Codex CLI (headless) — Cyberine — https://cyberine.dev/docs/providers/codex-cli/
- Codex CLI commands cheat sheet (Continuum) — https://continuumcode.ai/guides/codex-cli-commands/
- Codex CLI Guide 2026 (Blake Crosley) — https://blakecrosley.com/guides/codex

*Compiled from web sources; verify flag and input names against `codex exec --help`
and the pinned `codex-version`/action SHA before wiring into a blocking gate.*
