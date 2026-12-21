# . sh

```
 ~ % b rm -g @earendil-works/pi-coding-agent

bun remove v1.3.14 (0d9b296a)

18 packages installed [331.00ms]
Removed: 1
Saved lockfile
 ~ % b add -g @earendil-works/pi-coding-agent

bun add v1.3.14 (0d9b296a)
Resolving dependencies
Resolved, downloaded and extracted [54]

installed @earendil-works/pi-coding-agent@1.6.0 with binaries:
 - pi

34 packages installed [6.17s]

Blocked 1 postinstall. Run `bun pm -g untrusted` for details.
Saved lockfile
```

```

 ▀▀█  v1.6.0
 █▀ █ escape interrupt · ctrl+c/ctrl+d clear/exit · / commands · ! bash · ctrl+o more
 Press ctrl+o to show full startup help and loaded resources.

 Pi can explain its own features and look up its docs. Ask it how to use or extend Pi.


 Warning: No models available. Use /login to log into a provider via OAuth or API key. See:
   /home/fira/.bun/install/global/node_modules/@earendil-works/pi-coding-agent/docs/providers.md
   /home/fira/.bun/install/global/node_modules/@earendil-works/pi-coding-agent/docs/models.md
```

```

 ▀▀█  v1.6.0
 █▀ █ escape interrupt · ctrl+c/ctrl+d clear/exit · / commands · ! bash · ctrl+o more
 Press ctrl+o to show full startup help and loaded resources.

 Pi can explain its own features and look up its docs. Ask it how to use or extend Pi.

──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────

──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
~
0.0%/262k (auto)                                                                                    moonshotai/kimi-k2.7-code • medium
```

```
 ~ % pi install npm:pi-web-access
pi install npm:pi-toolset-permissions
Installing npm:pi-web-access...
npm warn Unknown user config "prefer-frozen-lockfile". This will stop working in the next major version of npm.
npm warn Unknown user config "resolution-mode". This will stop working in the next major version of npm.

added 211 packages in 13s
Installed npm:pi-web-access
Installing npm:pi-toolset-permissions...
npm warn Unknown user config "prefer-frozen-lockfile". This will stop working in the next major version of npm.
npm warn Unknown user config "resolution-mode". This will stop working in the next major version of npm.

added 1 package in 1s
Installed npm:pi-toolset-permissions
```

```
 ~ % pi install npm:pi-bar

Installing npm:pi-bar...
npm warn Unknown user config "prefer-frozen-lockfile". This will stop working in the next major version of npm.
npm warn Unknown user config "resolution-mode". This will stop working in the next major version of npm.

added 1 package in 2s
Installed npm:pi-bar
```

```
 ~ % pi install npm:pi-usage-widget

Installing npm:pi-usage-widget...
npm warn Unknown user config "prefer-frozen-lockfile". This will stop working in the next major version of npm.
npm warn Unknown user config "resolution-mode". This will stop working in the next major version of npm.

added 1 package in 2s
Installed npm:pi-usage-widget
```

```
 ...f/humility/source % pi --help
pi - AI coding assistant with read, bash, edit, write tools

Usage:
  pi [options] [--] [@files...] [messages...]

Commands:
  pi install <source> [-l]     Install extension source and add to settings
  pi remove <source> [-l]      Remove extension source from settings
  pi uninstall <source> [-l]   Alias for remove
  pi update [source|self|pi]   Update pi, extensions, or model catalogs
  pi list                      List installed extensions from settings
  pi config [-l]               Open TUI to enable/disable package resources (Tab switches scope)
  pi auth <command>            Log in or out, print credentials, or check provider readiness
  pi mcp <command>             Manage MCP servers
  pi <command> --help          Show help for install/remove/uninstall/update/list/config/auth/mcp

Options:
  --provider <name>              Provider to search for --model (requires --model)
  --model <pattern>              Model pattern or ID (supports "provider/id" and optional ":<thinking>")
  --api-key <key>                API key (defaults to env vars)
  --system-prompt <text>         System prompt (default: coding assistant prompt)
  --append-system-prompt <text>  Append text or file contents to the system prompt (can be used multiple times)
  --mode <mode>                  Output mode: text (default), json, or rpc
  --print, -p                    Non-interactive mode: process prompt and exit
  --continue, -c                 Continue the most recent session for the current directory
  --resume, -r                   Pick a session to resume
  --session <path|id>            Open a session by file path or full/partial ID
  --session-id <id>              Use the current directory's existing session with the ID, creating it otherwise
  --fork <path|id>               Fork a session by file path or full/partial ID into the current directory
  --session-dir <dir>            Directory for session storage and lookup
  --no-session                   Don't save session (ephemeral)
  --name, -n <name>              Set session display name
  --models <patterns>            Comma-separated model patterns for Ctrl+P cycling
                                 Supports globs (anthropic/*, *sonnet*) and fuzzy matching
  --no-tools, -nt                Disable all tools by default (built-in and extension)
  --no-builtin-tools, -nbt       Disable built-in tools by default but keep extension/custom tools enabled
  --tools, -t <tools>            Comma-separated allowlist of tool names or patterns (*) to enable
                                 Keeps MCP tools unless an entry starts with mcp__
                                 Only +name/-name entries add to or remove from the defaults
  --exclude-tools, -xt <tools>   Comma-separated denylist of tool names or patterns (*) to disable
                                 Applies to all tools, MCP tools included
  --thinking <level>             Set thinking level: off, minimal, low, medium, high, xhigh, max
  --extension, -e <path>         Load an extension file or builtin:<name> (can be used multiple times)
  --no-extensions, -ne           Disable extension discovery and built-in extensions (explicit -e paths still work)
  --no-mcp                       Disable built-in MCP support: no servers connect and no MCP tools
  --skill <path>                 Load a skill file or directory (can be used multiple times)
  --no-skills, -ns               Disable skills discovery and loading
  --prompt-template <path>       Load a prompt template file or directory (can be used multiple times)
  --no-prompt-templates, -np     Disable prompt template discovery and loading
  --theme <path>                 Load a theme file or directory (can be used multiple times)
  --use-theme <name[/name]>      Set the initial interactive theme for this run
  --no-themes                    Disable theme discovery and loading
  --no-context-files, -nc        Disable AGENTS.md and CLAUDE.md discovery and loading
  --export <file> [output]       Export session file to HTML and exit
  --list-models [search]         List available models (with optional fuzzy search)
  --verbose                      Force verbose startup (overrides quietStartup setting)
  --tui-mode <mode>              TUI mode: fullscreen (default) or regular
  --approve, -a                  Trust project-local files for this run
  --no-approve, -na              Ignore project-local files for this run
  --offline                      Disable startup network operations (same as PI_OFFLINE=1)
  --                             End option parsing; treat remaining arguments as messages/files
  --help, -h                     Show this help
  --version, -v                  Show version number

Extensions can register additional flags (e.g., --plan from plan-mode extension).
Extension CLI Flags:
  --inner-extensions <value>  JSON array of extension paths to load only inside the sandbox.
  --inner-pi <value>          Absolute path to the inner Pi executable.
  --inner-node <value>        Absolute path to Node.js 22.19 or newer.


Examples:
  # Print a provider API key for an external client
  pi auth print-api-key --provider openai

  # Print an OAuth bearer token for an external client (refreshes if expired)
  pi auth print-bearer-token --provider openai-codex

  # Interactive mode
  pi

  # Interactive mode with initial prompt
  pi "List all .ts files in src/"

  # Include files in initial message
  pi @prompt.md @image.png "What color is the sky?"

  # Non-interactive mode (process and exit)
  pi -p "List all .ts files in src/"

  # Prompt beginning with a dash
  pi -p -- "- Summarize these points"

  # Multiple messages (interactive)
  pi "Read package.json" "What dependencies do we have?"

  # Continue previous session
  pi --continue "What did we discuss?"

  # Start a named session
  pi --name "Refactor auth module"

  # Use different model
  pi --provider openai --model gpt-4o-mini "Help me refactor this code"

  # Use model with provider prefix (no --provider needed)
  pi --model openai/gpt-4o "Help me refactor this code"

  # Use model with thinking level shorthand
  pi --model sonnet:high "Solve this complex problem"

  # Limit model cycling to specific models
  pi --models claude-sonnet,claude-haiku,gpt-4o

  # Limit to a specific provider with glob pattern
  pi --models "github-copilot/*"

  # Cycle models with fixed thinking levels
  pi --models sonnet:high,haiku:low

  # Start with a specific thinking level
  pi --thinking high "Solve this complex problem"

  # Read-only mode (no file modifications possible)
  pi --tools read,grep,find,ls -p "Review the code in src/"

  # Add codemode to the default tools
  pi --tools +codemode

  # Codemode with only the tools of one MCP server
  pi --tools read,bash,codemode,'mcp__radius__*'

  # Disable one tool while keeping the rest available
  pi --exclude-tools ask_question

  # Export a session file to HTML
  pi --export ~/.pi/agent/sessions/--path--/session.jsonl
  pi --export session.jsonl output.html

Environment Variables:
  ANTHROPIC_AUTH_TOKEN             - Anthropic bearer auth token
  ANTHROPIC_API_KEY                - Anthropic Claude API key
  ANTHROPIC_OAUTH_TOKEN            - Anthropic OAuth token (alternative to API key)
  ANT_LING_API_KEY                 - Ant Ling API key
  OPENAI_API_KEY                   - OpenAI GPT API key
  AZURE_OPENAI_API_KEY             - Azure OpenAI API key
  AZURE_OPENAI_BASE_URL            - Azure OpenAI/Cognitive Services base URL (e.g. https://{resource}.openai.azure.com)
  AZURE_OPENAI_RESOURCE_NAME       - Azure OpenAI resource name (alternative to base URL)
  AZURE_OPENAI_API_VERSION         - Azure OpenAI API version (default: v1)
  AZURE_OPENAI_DEPLOYMENT_NAME_MAP - Azure OpenAI model=deployment map (comma-separated)
  DEEPSEEK_API_KEY                 - DeepSeek API key
  NVIDIA_API_KEY                   - NVIDIA NIM API key
  GEMINI_API_KEY                   - Google Gemini API key
  GROQ_API_KEY                     - Groq API key
  CEREBRAS_API_KEY                 - Cerebras API key
  XAI_API_KEY                      - xAI Grok API key
  FIREWORKS_API_KEY                - Fireworks API key
  TOGETHER_API_KEY                 - Together AI API key
  BASETEN_API_KEY                  - Baseten API key
  OPENROUTER_API_KEY               - OpenRouter API key
  AI_GATEWAY_API_KEY               - Vercel AI Gateway API key
  ZAI_API_KEY                      - ZAI Coding Plan API key (Global)
  ZAI_CODING_CN_API_KEY            - ZAI Coding Plan API key (China)
  MISTRAL_API_KEY                  - Mistral API key
  MINIMAX_API_KEY                  - MiniMax API key
  MOONSHOT_API_KEY                 - Moonshot AI API key
  OPENCODE_API_KEY                 - OpenCode Zen/OpenCode Go API key
  KIMI_API_KEY                     - Kimi For Coding API key
  META_API_KEY                     - Meta Model API key
  CLOUDFLARE_API_KEY               - Cloudflare API token (Workers AI and AI Gateway)
  CLOUDFLARE_ACCOUNT_ID            - Cloudflare account id (required for both)
  CLOUDFLARE_GATEWAY_ID            - Cloudflare AI Gateway slug (required for AI Gateway)
  QWEN_TOKEN_PLAN_TEAM_API_KEY     - Qwen Token Plan Team API key (international region)
  QWEN_TOKEN_PLAN_TEAM_CN_API_KEY  - Qwen Token Plan Team API key (China region)
  QWEN_TOKEN_PLAN_INDIVIDUAL_API_KEY - Qwen Token Plan Individual API key (international region)
  QWEN_TOKEN_PLAN_INDIVIDUAL_CN_API_KEY - Qwen Token Plan Individual API key (China region)
  XIAOMI_API_KEY                   - Xiaomi MiMo API key (api.xiaomimimo.com billing)
  XIAOMI_TOKEN_PLAN_CN_API_KEY     - Xiaomi MiMo Token Plan API key (China region)
  XIAOMI_TOKEN_PLAN_AMS_API_KEY    - Xiaomi MiMo Token Plan API key (Amsterdam region)
  XIAOMI_TOKEN_PLAN_SGP_API_KEY    - Xiaomi MiMo Token Plan API key (Singapore region)
  AWS_PROFILE                      - AWS profile for Amazon Bedrock
  AWS_ACCESS_KEY_ID                - AWS access key for Amazon Bedrock
  AWS_SECRET_ACCESS_KEY            - AWS secret key for Amazon Bedrock
  AWS_BEARER_TOKEN_BEDROCK         - Bedrock API key (bearer token)
  AWS_REGION                       - AWS region for Amazon Bedrock (e.g., us-east-1)
  PI_CODING_AGENT_DIR              - Config directory (default: ~/.pi/agent)
  PI_CODING_AGENT_SESSION_DIR      - Session storage directory (overridden by --session-dir)
  PI_PACKAGE_DIR                   - Override package directory (for Nix/Guix store paths)
  PI_OFFLINE                       - Disable startup network operations when set to 1/true/yes
  PI_SELF_UPDATE_COMMAND           - Command pi update runs to update pi itself ({packageName}, {version}, {installSpec})
  PI_TELEMETRY                     - Override install telemetry when set to 1/true/yes or 0/false/no
  PI_SHARE_VIEWER_URL              - Base URL for /share command (default: https://pi.dev/session/)

Built-in Tool Names:
  read       - Read file contents
  bash       - Execute bash commands
  powershell - Execute PowerShell commands on Windows
  edit       - Edit files with find/replace
  write      - Write files (creates/overwrites)
  grep       - Search file contents (read-only, off by default)
  find       - Find files by glob pattern (read-only, off by default)
  ls         - List directory contents (read-only, off by default)
```

```
 ...f/humility/source % pi remove npm:pi-toolset-permissions
Removing npm:pi-toolset-permissions...
npm warn Unknown user config "prefer-frozen-lockfile". This will stop working in the next major version of npm.
npm warn Unknown user config "resolution-mode". This will stop working in the next major version of npm.

removed 1 package in 333ms
Removed npm:pi-toolset-permissions
```

# . sessions

```

 ▀▀█  v1.6.0
 █▀ █ escape interrupt · ctrl+c/ctrl+d clear/exit · / commands · ! bash · ctrl+o more
 Press ctrl+o to show full startup help and loaded resources.

 Pi can explain its own features and look up its docs. Ask it how to use or extend Pi.

[Extensions]
  pi-toolset-permissions:src, pi-web-access:dist


 Default model: openrouter/openai/gpt-6-luna


 try web search


 What would you like me to search for?


 test


 Performing a web search

 I’m considering running a web search query with the term "test." Since I already tried a web search, I’ll make sure to provide a
 clear purpose before calling the tool. I’ll add commentary text to explain what I’m doing when I use the tool. This way, everything
 will be straightforward for the user! I just want to ensure that my next steps are organized and clear. Let’s get started!

 I’ll search the web for “test” to check that web search is working.


 search "test"
 3 sources
 **Provider:** exa

 # Meaning of test in English test noun [ C ] us Listen to the American English pronunciation / test/ uk Listen to the British
 English pronunciation / test/ A1 a way of discovering, by questions or practical activities, what someone knows, or what someone or
 something can do or is like: The class are taking/having/doing a spelling test today. She had to take/do an aptitude test before she
 got the job. B1 a medical examination of part of your body in order to find out how health...


 Added the toolset web_search.

 Web search is working. It returned results for “test,” including the Cambridge Dictionary definition.

 Session exported to: /home/fira/foo.jsonl

──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────

──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
~
↑9 ↓152 R4.6k W2.9k CH79.6% $0.000 0.3%/1.1M (auto)                                                         openai/gpt-6-luna • medium
toolsets: 6 on 0 ask 0 off sandboxes:off filesystem:off PROJECT ONLY toolsets: 6 on 0 ask 0 off sandboxes:off filesystem:off PROJEC...
```

```jsonl
{"type":"session","version":3,"id":"01a202c9-56fd-7581-acb2-a528eaba1f37","timestamp":"2026-11-22T10:28:41.848Z","cwd":"/home/fira"}
{"type":"model_change","id":"9d450ca6","parentId":null,"timestamp":"2026-11-22T10:24:41.337Z","provider":"openrouter","modelId":"moonshotai/kimi-k2.7-code"}
{"type":"thinking_level_change","id":"2f6dbbd9","parentId":"9d450ca6","timestamp":"2026-11-22T10:24:41.337Z","thinkingLevel":"medium"}
{"type":"model_change","id":"e54d9078","parentId":"2f6dbbd9","timestamp":"2026-11-22T10:25:34.548Z","provider":"openrouter","modelId":"openai/gpt-6-luna"}
{"type":"model_change","id":"da6c96de","parentId":"e54d9078","timestamp":"2026-11-22T10:25:39.366Z","provider":"openrouter","modelId":"openai/gpt-6-luna"}
{"type":"message","id":"bf8e8bac","parentId":"da6c96de","timestamp":"2026-11-22T10:26:28.318Z","message":{"role":"system","content":"","sections":{"preamble":"You are a coding assistant running inside pi, a coding agent harness. Help users inspect files, run commands, and modify code.","tools":"<tools>\n- bash: Execute bash commands (ls, grep, find, etc.)\n- web_search: Web research. Prefer {queries:[...]} with 2-4 varied angles; omit provider unless overriding the default.\n- source_check: Gather source evidence with passage citations for a claim.\n- fetch_content: Use to fetch URL content, direct images, GitHub repos, and videos.\n- get_search_content: Use after web_search, source_check, or fetch_content to read stored content; findText finds passages without paging.\n- permissions: Read or change toolsets, path scope, and sandboxes (asks the user to confirm)\n\nAdditional tools may be available.\n</tools>","rules":"<rules>\n- Use bash for file operations like ls, rg, find\n- You can inspect PI_* environment variables for current model and session details.\n- Before each ask tool call, state the action and its specific purpose, including in subagents. Call the tool directly. Approval resumes that same call.\n- For off tools, request set_toolset only if the permissions toolset is on. Never bypass a refusal.\n- If a subagent uses ask_parent for a permission change, call permissions with the requested action and wait for user consent. Resume the child with the result. A child request is not user consent.\n- Be concise in your responses\n- Show file paths clearly when working with files\n</rules>","docs":"<docs>\nPi documentation (read only when the user asks about the harness itself, its SDK, extensions, themes, skills, or TUI):\n- Main documentation: /home/fira/.bun/install/global/node_modules/@earendil-works/pi-coding-agent/README.md\n- Additional docs: /home/fira/.bun/install/global/node_modules/@earendil-works/pi-coding-agent/docs\n- Examples: /home/fira/.bun/install/global/node_modules/@earendil-works/pi-coding-agent/examples (extensions, custom tools, SDK)\n- When reading pi docs or examples, resolve docs/... under Additional docs and examples/... under Examples, not the current working directory\n- When asked about: extensions (docs/extensions.md, examples/extensions/), themes (docs/themes.md), skills (docs/skills.md), prompt templates (docs/prompt-templates.md), TUI components (docs/tui.md), keybindings (docs/keybindings.md), SDK integrations (docs/sdk.md), custom providers (docs/custom-provider.md), adding models (docs/models.md), packages (docs/packages.md), environment variables (docs/environment-variables.md), MCP servers (docs/mcp.md), codemode scripts and non-LLM models such as classifiers and image models (docs/codemode.md)\n- Before implementing harness changes, read the relevant docs and examples in full, following related cross-references.\n</docs>","cwd":"<cwd>\n/home/fira\n</cwd>"},"timestamp":1795343188314,"toolsAdded":[{"name":"read","description":"Read the contents of a file. Supports text files and images (jpg, png, gif, webp, bmp). Images are sent as attachments. For text files, output is truncated to 2000 lines or 50KB (whichever is hit first). Use offset/limit for large files. When you need the full file, continue with offset until complete.","parameters":{"type":"object","required":["path"],"properties":{"path":{"type":"string","description":"Path to the file to read (relative or absolute)"},"offset":{"type":"number","description":"Line number to start reading from (1-indexed)"},"limit":{"type":"number","description":"Maximum number of lines to read"}}},"constrainedSampling":{"type":"json_schema","strict":"prefer"}},{"name":"bash","description":"Execute a bash command in the current working directory. Returns stdout and stderr. Output is truncated to last 2000 lines or 50KB (whichever is hit first). If truncated, full output is saved to a temp file. Optionally provide a timeout in seconds.","parameters":{"type":"object","required":["command"],"properties":{"command":{"type":"string","description":"Shell command to execute"},"timeout":{"type":"number","description":"Timeout in seconds (optional, no default timeout)"}}},"constrainedSampling":{"type":"json_schema","strict":"prefer"}},{"name":"edit","description":"Edit a single file using exact text replacement. Every edits[].oldText must match a unique, non-overlapping region of the original file. If two changes affect the same block or nearby lines, merge them into one edit instead of emitting overlapping edits. Do not include large unchanged regions just to connect distant changes.","parameters":{"type":"object","required":["path","edits"],"properties":{"path":{"type":"string","description":"Path to the file to edit (relative or absolute)"},"edits":{"type":"array","items":{"type":"object","required":["oldText","newText"],"properties":{"oldText":{"type":"string","description":"Exact text for one targeted replacement. It must be unique in the original file and must not overlap with any other edits[].oldText in the same call."},"newText":{"type":"string","description":"Replacement text for this targeted edit."}}},"description":"One or more targeted replacements. Each edit is matched against the original file, not incrementally. Do not include overlapping or nested edits. If two changes touch the same block or nearby lines, merge them into one edit instead."}}},"constrainedSampling":{"type":"json_schema","strict":"prefer"}},{"name":"write","description":"Write content to a file. Creates the file if it doesn't exist, overwrites if it does. Automatically creates parent directories.","parameters":{"type":"object","required":["path","content"],"properties":{"path":{"type":"string","description":"Path to the file to write (relative or absolute)"},"content":{"type":"string","description":"Content to write to the file"}}},"constrainedSampling":{"type":"json_schema","strict":"prefer"}},{"name":"web_search","description":"Search the web for sources or answers. Full results are stored for retrieval with get_search_content by responseId. Prefer 2-4 varied queries.","parameters":{"type":"object","properties":{"query":{"type":"string"},"queries":{"type":"array","items":{"type":"string"},"description":"Run concurrently (up to three at a time); vary the angle"},"numResults":{"type":"integer","minimum":1,"maximum":20,"description":"Default 5"},"includeContent":{"type":"boolean","description":"Also fetch full page content"},"recencyFilter":{"type":"string","enum":["day","week","month","year"]},"domainFilter":{"type":"array","items":{"type":"string"},"description":"Prefix - to exclude"},"category":{"type":"string","description":"Exa only, e.g. news"},"model":{"type":"string","description":"Model ID; needs provider openai, gemini, xai, mistral"},"provider":{"type":"string","description":"auto, all, a name, or comma-separated names; omit for the configured default."},"workflow":{"type":"string","enum":["none","summary-review","auto-summary"],"description":"Default none; summary-review opens the curator; auto-summary summarizes"},"proxy":{"type":"string","description":"Proxy URL; omit by default (env proxy vars ignored); \"\" forces direct"}}}},{"name":"source_check","description":"Gather cited web passages about a claim for manual review.","parameters":{"type":"object","required":["claim"],"properties":{"claim":{"type":"string","description":"Assertion to check"},"queries":{"type":"array","items":{"type":"string"},"description":"Default: the claim"},"numResults":{"type":"integer","minimum":1,"maximum":20,"description":"Default 5"},"fetchContent":{"type":"boolean","description":"Fetch top 5 pages for exact passages"},"recencyFilter":{"type":"string","enum":["day","week","month","year"]},"domainFilter":{"type":"array","items":{"type":"string"},"description":"Prefix - to exclude"},"provider":{"type":"string","description":"auto, all, a name, or comma-separated names; omit for the configured default."},"proxy":{"type":"string","description":"Proxy URL; omit by default; \"\" forces direct"}}}},{"name":"fetch_content","description":"Fetch web pages, PDFs, GitHub repos, images, YouTube and local video, as the mode allows. Full content is stored for retrieval with get_search_content.","parameters":{"type":"object","properties":{"url":{"type":"string"},"urls":{"type":"array","items":{"type":"string"}},"forceClone":{"type":"boolean","description":"Clone GitHub repos over the size limit"},"prompt":{"type":"string","description":"Question for video analysis or answer mode"},"mode":{"type":"string","enum":["readable","raw","answer"],"description":"readable (default): extract readable content as markdown; raw: return the exact textual body using direct HTTP only; answer: answer a prompt using only fetched content."},"answerModel":{"type":"string","description":"provider/model-id for answer mode"},"timestamp":{"type":"string","description":"Video frame time ('1:23:45') or range ('23:41-25:00'); needs ffmpeg"},"frames":{"type":"integer","minimum":1,"maximum":12,"description":"Frames over a range, 5s apart from one time, or over the video"},"model":{"type":"string","description":"Gemini model for video analysis"},"auth":{"anyOf":[{"type":"string"},{"type":"boolean"}],"description":"authFetch profile name, or true for the only one"},"proxy":{"type":"string","description":"Proxy URL; omit by default; \"\" forces direct"},"redirects":{"type":"string","enum":["same-origin"],"description":"Refuse cross-origin redirects"}}}},{"name":"get_search_content","description":"Page through or search stored content from web_search, source_check, or fetch_content by responseId.","parameters":{"type":"object","required":["responseId"],"properties":{"responseId":{"type":"string"},"query":{"type":"string"},"queryIndex":{"type":"integer","minimum":0},"url":{"type":"string"},"urlIndex":{"type":"integer","minimum":0},"offset":{"type":"integer","minimum":0},"limit":{"type":"integer","minimum":1,"maximum":30000,"description":"Characters, default the maximum"},"findText":{"anyOf":[{"type":"string","minLength":1,"maxLength":500},{"type":"array","items":{"type":"string","minLength":1,"maxLength":500},"minItems":1,"maxItems":10}],"description":"Find passages instead of paging"},"findMode":{"type":"string","enum":["exact","case-insensitive","fuzzy"]}}}},{"name":"permissions","description":"Read or change the toolsets, path scope, and bash sandboxes. Every change asks the user to confirm.","parameters":{"type":"object","required":["action"],"properties":{"action":{"anyOf":[{"type":"string","const":"status"},{"type":"string","const":"request_tool"},{"type":"string","const":"set_scope"},{"type":"string","const":"add_path"},{"type":"string","const":"remove_path"},{"type":"string","const":"add_toolset"},{"type":"string","const":"remove_toolset"},{"type":"string","const":"set_toolset"},{"type":"string","const":"set_sandbox"},{"type":"string","const":"set_unsandboxed_tools"},{"type":"string","const":"add_mount"},{"type":"string","const":"remove_mount"},{"type":"string","const":"save_defaults"}],"description":"Action to run. Read status first when the reason for a block is unclear."},"enabled":{"type":"boolean","description":"Legacy on/off value for set_toolset, or value for set_sandbox."},"mode":{"anyOf":[{"type":"string","const":"off"},{"type":"string","const":"on"},{"type":"string","const":"ask"},{"type":"string","const":"read"},{"type":"string","const":"read+write"}],"description":"set_toolset: off, on, ask. Filesystem: off, read, read+write. Use mode or enabled, not both."},"tool":{"type":"string","description":"Target tool name for request_tool."},"input":{"type":"object","patternProperties":{"^.*$":{}},"description":"Exact target arguments for request_tool."},"reason":{"type":"string","description":"What the call does and why it is needed."},"scope":{"anyOf":[{"type":"string","const":"project"},{"type":"string","const":"everywhere"},{"type":"string","const":"custom"}],"description":"project: project root only. custom: project root plus saved extra paths. everywhere: no path limit."},"path":{"type":"string","description":"Directory for add_path, remove_path, add_mount, and remove_mount."},"writable":{"type":"boolean","description":"add_mount: true mounts the directory read-write, so the sandboxed tools can change it."},"name":{"type":"string","description":"Toolset name for add_toolset, remove_toolset, and set_toolset."},"patterns":{"type":"array","items":{"type":"string"},"description":"Regular expression sources for add_toolset, tested against tool names."},"sandbox":{"anyOf":[{"type":"string","const":"filesystem"},{"type":"string","const":"no_network"}],"description":"Sandbox key for set_sandbox."}}}}]}}
{"type":"message","id":"63d1e836","parentId":"bf8e8bac","timestamp":"2026-11-22T10:26:28.319Z","message":{"role":"user","content":[{"type":"text","text":"try web search"}],"timestamp":1795343188313}}
{"type":"message","id":"c75d7fd3","parentId":"63d1e836","timestamp":"2026-11-22T10:26:31.346Z","message":{"role":"assistant","content":[{"type":"thinking","thinking":"","thinkingSignature":"[{\"type\":\"reasoning.encrypted\",\"data\":\"gAAAAABrAsNXj13cYUrrdwPTJOF-g-EL0X1WB62YyC1uqUiDOr3ZBS--LQSxIuNBkSkuXYAeIW8rynISq0B4Qko8_A_R_NTijaGPnBPEYJIam5LBkddHSI-b9go8vGEXpm00jU4SxNjFd7Gd8WBbZL8MCGPIkXkM4dQE088wBbQHyOz4ZBRJ62jxVGAIDjQdpVaBUEz6fpUdwYq11sJuYD94YX1moTu6jn3az5jC5dqvEQw_P10Iqv_tJv8R-tbpcFcfTKH-dpVjhIm0WCTjP7zQhx4kFLUYiyew0ulS7GLT2Bh2JuWah3xNP63NWdMCLp46v4M65Yu0fY9MvT-ofSgrXsIVHqiy8NlG03sJi0lxUXv_6IKh2gdA_ed8BZdSwEZ9aEqo7robEy7BgXkB_lYDTUnDTzxp1Cvx_X1NaxOKaXx8OcTNgvznpePM1z8t7YzEmezl55YP5qy-L6r7PXlI3izkl4GwNnRMv384Xf91yTpDAv2nGOU4Ljsii8i1PLqXISIAPFM7KqUMcj1sDDHG6tLaDCXPEfZZ_bgmvmcgdMKuHZsF6WOrcQPpWQRnR-jCd1VDjOWFzDGAvMY3ziBBvIvVnaY_a5r_zb6GHCYoXsAxluK5YMOGp8yAMAMLSHkL3TPfa5PpzWgyranXEa-IqXrP7aES0SvuZjUtI516zfphhXYkLtq6_yrb3vxXRGauUT4PHq_XFchwKvwOpoV2Btrux8zKOnZAoy--t6n7dsMTTozwBGKPKIq64FOEaNis1n0gih9y6QlPdvs2DUIxHf3Ohbk_qbAb2nr9Qz2VHTNYIdUpqVD0P03rQyt-_yzzWGe6a199WOUoMqwqolqBVVMS0opfhVKUhE_WLdK-EzeeEZUiKRKRWSvRL1tNgjxdJsptQtxmzwwH3L1PozbtcDO0cSz0sLpnQ8JZ-le70CiSbT49_ZJJOTMeRewJ5hwdmqYByJZADq2AySO3ji2UjwMHLoE9xtJV_F_2SLFe5B9KmEavzPedH9D0GUctD3Vzt6-bHN5Ljqc8HIk6Ek9mEfWWcs0ypEkZZCRn6_bgP6Pj4JHKurWvnrEFHrXrHlhdssfQjCA_WaCWc4NgQdcEVZN3Vx20AJ9F0PoVw5TMxyS-OeioxV9mEL624TPloDSIWu4BB6BrOSraPED9tIEse56hvObvfMOsG4wOyT5EBYzZNYG9YuBOw8ypkvlfbeERDcigTx2qZYx-w39NsFp8dTXtGaAcOHdBCy0wrpLcS5adYstu0QkFGTbgscUQmWOiA0k_JdXaWur8HEwQ-FVCUmckGCLk0tdQeA19C_aaU9qamMaBLWkrD13tPSi7B43CsxJ3SqyJjD2hrmJoPLPDE_sfGMCQX7M2RNj6hCybguUEMd6cm5Xz9K_e52zfDxhKdTkuV22sCrJ9yoplrEmjz6t6mV4awu_FedUg9zHx3Y-CNxW1xcvEwUGqswm6KDyzDtex5IaMZgHYv1UmIWji4OQyDpKq_xE0NW0sBl57h5QhNRL2tHYBOwq8uSI5WsnEXJVOGoxJcOwCObV6hXz6W3meFbHKwqmfpM2F6SFv2-Sj_uXs6uVtxGMM6yOmeBCkKOHg1nH88bfe4tHb-TvPs2X3-GzyUnrfbX1hZXF-kE6m-SODvs4_vY7_UmIGA1gcqmiCK6UyU1_6rrdvYFC-OtK6WqRVmqALb-snl1SEb-Iv5Vnse-Vv4YMgp51MfwJnX_fX-7RPFnPx3D-ZnVNuzykB0fN7djiZm_Cwm_gmYaVx5UWT3LkNRA7VQK_HOfSiNXXxEQQcKphej5aaDOmzSUODJDXHb57UO-fGMKlms8P67ViJbVMDa5wo_9SiOyKU0rFQwZhnhpLk6fWrJHuFoGxUq12r_CQWyX65a-htaU7jRcJZ6LWhSkwRvxNBUuFavqLr4mkSy0UhXzRxaaQgp6dMN-TAqkOny6m1uV_8w1cNFihm0TW1W3i70ldjNE1QADVwCVGRSoOE6lVxB0hD0K75Brl2Yh4YzMFozyvxbyI83LSWJhbIylvbN2JZ8_m84P0gO3YTngUNlzX3ihVnNJry5gwekA==.eyJlbmRwb2ludF9zbHVnIjoib3BlbmFpL2dwdC02LWx1bmEtMjAyNjA5MjJ8b3BlbmFpIn0\",\"format\":\"openai-responses-v1\",\"id\":\"rs_04dbf94c29c2fc94016b02c356177887d19e291d5c1e93c5f6\",\"index\":0}]"},{"type":"text","text":"What would you like me to search for?"}],"api":"openai-completions","provider":"openrouter","model":"openai/gpt-6-luna","usage":{"input":3,"output":40,"cacheRead":0,"cacheWrite":2293,"reasoning":25,"totalTokens":2336,"cost":{"input":3.0000000000000004e-7,"output":0.000019999999999999998,"cacheRead":0,"cacheWrite":0.000286625,"total":0.000306925,"totalFromProvider":true}},"stopReason":"stop","timestamp":1795343188357,"responseId":"gen-1795343189-kUrJuX0WKcB0VKYMywNV","rawStopReason":"stop","durationMs":2989,"thinkingLevel":"medium"}}
{"type":"message","id":"3e0960f8","parentId":"c75d7fd3","timestamp":"2026-11-22T10:26:34.049Z","message":{"role":"user","content":[{"type":"text","text":"test"}],"timestamp":1795343194047}}
{"type":"message","id":"ae734ea1","parentId":"3e0960f8","timestamp":"2026-11-22T10:26:36.833Z","message":{"role":"assistant","content":[{"type":"thinking","thinking":"**Performing a web search**\n\nI’m considering running a web search query with the term \"test.\" Since I already tried a web search, I’ll make sure to provide a clear purpose before calling the tool. I’ll add commentary text to explain what I’m doing when I use the tool. This way, everything will be straightforward for the user! I just want to ensure that my next steps are organized and clear. Let’s get started!","thinkingSignature":"[{\"type\":\"reasoning.summary\",\"summary\":\"**Performing a web search**\\n\\nI’m considering running a web search query with the term \\\"test.\\\" Since I already tried a web search, I’ll make sure to provide a clear purpose before calling the tool. I’ll add commentary text to explain what I’m doing when I use the tool. This way, everything will be straightforward for the user! I just want to ensure that my next steps are organized and clear. Let’s get started!\",\"format\":\"openai-responses-v1\",\"index\":0},{\"type\":\"reasoning.encrypted\",\"data\":\"gAAAAABrAsNcDFj1A-4d5hQSwjxwhpQSJxyRqWWmlz8L-LSY6hn35iSHpFNnnKs997nFdcMBspgD_fez7N3uI5_YTm_HQrcdS8pK41P_hfdbjnNS3UV5YaueeGtPg5LbXPnudfxy7zjoJ4vzuMo-vJ2233qYtXkj43QuIFbeA5ceu743tK3AdNUpz6ufTjuq498eYOPGCGjAvxOeOaWq5JKQRoZqSG_x2WPJoRLe23d_PfwYDeTNk00rVNjct91OLUIV0cXFSVNSEwK9ob6Ofv8PEpe0boi-bmWU2ct11-EwuU4uz5iAhHfmXFbmSEwHfk5HiPQJokPXOjwf6eMOMdoUrB7QYue3WhCvQEHlFhLBJKa5lIQMP2iqcjhl4rM1l4v1vS7NdwsUmU5mwrUElKwF52v_MNmGtgI_Qc4zlEnaezp6l67XCWQtvAqVqVgLDbP7OMW3EL4x182yg-iTORlfvse5B7Za_Vd9hny5JieJXeQ_m00ngTlUlSGAjCklaLdHH2SrGP9-ayJRSkMoQQTDckDqTqaA6JiySpOM-2kxur0kN6B5XXhEYWMsIBZclse4BYFJjDjdVTySPWL3tyTqiuGBahYoSqefKpLrYaDM5DqvSVh7j7pz1qCAYcvkSJRwfGJGYEvOYjAyjeihq3i8Qn-y57sEb2k28Xvjtxg0ce4d6bhuhW4OAYrDtMjCLM3F4KMWGLHaMTcyKW8w5EQ-feD3cV41qx01TLIBlnSGa9aE4kKpOGvbE7qQsgNUIdNjlPdrslqtb2stwxsrM2iP1BMh60eLlvDoQeFRoXCc5f2veQ2F0YuxIPqpD661ZFwMT1Y-9VqHdoPozJ-PPkbt-wYxADa6NMTos1iJKavmyKaftQAZpA6SRqke76Jg4yQooEg07DANL0u24D1nLYK6ma8aGjXbM8-7TH-ilUjjhhcBIk1sge1e_g5QwXAHiNUEhduhprUZpnWDXEeUD5ItKThpbzQHoweQ3UcA1zu_jDegMf_mpmO-XlKZYMxVcwZEDll2cU5HHOHCbEM-cjZWAcB2cNu0vKXF1ulX0d7TtQbIXwU7YFIZbE22df1T7H5J7dq6eRiy4VFBcIojV-SRNBYq2N854akXVnykXDCkKvr6-Y0590MU-weXmw72p7LCz_Ds7lwizek1c-4jA-Vt2VpMaHtxjfdwRO57sVyVS0cr-Xz8LymfxndZlWh6tT1HzHfW49Ia0DQS03FMSnpOBiUbT0hAKT30ciblLFTeENiNz7-uwCwXaIj6i-OMMR8X9rTlf_FmppdoXlM9gC7SuzQqSczD4eJYvcaspiE5pmlpiJT1Rr-bRVyR0zivvrtHZMe-rHWNKxc2QFa6P-nt3JEaoW3Zq_SYGgjYH_RDhBDAahlaA-KehaOlbfu9oQeK5jA1KiRSukKk7gWbMBbg6oKJ6RipAkCJ78suuvj3L9QIsSZvoByHNt9PnpvW9e-ZPTOlQxijxQg4JwURXF_tiKaw1RqbBZ-iijYAYAyQak4dzQ2rRNngZTvJOlA7Q6dKGxaucbtnzJ-6oU2wcnREkNpsYbg-Pmf0yNaJqszXlfbb_AK8lSPVUwY478-75sd1eJf-LpY4NhuoLvnuTTwkKiaqHO516Dxt75NeWwgSKt5qnrqda3H0gFRRqlvS56ylK0lzVmbYwf5B-n_69k8Duoa4yFTVtFWnYo8wUEQGT3UZMIel4-mOsDQyBEYBqwnO4WVqbiqGvS6Lg_dd_Ywek-PpD_LpSx1zK6JVKLsvBxaHewb2xESfhqSMccY7M61eZQTm1cL_LOu_6lSbMlAp8ttMwvlKBvdc3onoMXgKViWbP97V1IpWwf4BHRG9-u1IPTq8GyEtD53A9rAZfdmNd8FKxeunifmDJOp_Qv6REbAgP7UO5PQXMtdb_v3iVSP7W6qRvRBCa47LgROOO_OhQhBC4m2CKvGz5q5O7xys2woWDF78MDXIJLEjRgW7h7tVpZzgYvQIUMu0JymAGBOwOoE07HLFIASU2vTeOJu7iRhwZQeZFYrmuHSiWQeWmA4x4Hk7AqV7KJ_oQdm4p5OaBrfYN7d59u0XQu6VOW6tqB0_G9nUNKNYRm7ygX-080ABnW1yIaMB-tqx8fbzbiIyCpdtUtrkhudNm_br4i3DPYDzX1BbresVaAL44FzbdpRuGdcFMVFKEGqxi5-ugZTqShxStMWfVgHLvTnc9GLTVjc5G9LJ0MmZTCB8QbCt5QWfknVFqRuNm7bFqEmTeK8l8eKvnfCVzG24jbv8rqkbTeOBmdqCT86My4SFBsDghFnWEGTw6KMl.eyJlbmRwb2ludF9zbHVnIjoib3BlbmFpL2dwdC02LWx1bmEtMjAyNjA5MjJ8b3BlbmFpIn0\",\"format\":\"openai-responses-v1\",\"id\":\"rs_04dbf94c29c2fc94016b02c35b324c87d18fc03a3f8f69c333\",\"index\":1}]"},{"type":"text","text":"I’ll search the web for “test” to check that web search is working."},{"type":"toolCall","id":"call_5d6a8d83ea924f489d9616bf57fb223a","name":"web_search","arguments":{"query":"test","numResults":3}}],"api":"openai-completions","provider":"openrouter","model":"openai/gpt-6-luna","usage":{"input":3,"output":90,"cacheRead":2293,"cacheWrite":47,"reasoning":41,"totalTokens":2433,"cost":{"input":3.0000000000000004e-7,"output":0.000044999999999999996,"cacheRead":0.00002293,"cacheWrite":0.000005875,"total":0.000074105,"totalFromProvider":true}},"stopReason":"toolUse","timestamp":1795343194051,"responseId":"gen-1795343194-x9uTMzmuNKxheeBZkp7B","rawStopReason":"tool_calls","durationMs":2782,"thinkingLevel":"medium"}}
{"type":"custom","customType":"web-search-results","data":{"id":"mwrozpj0phbq4k","type":"search","timestamp":1795343208444,"queries":[{"query":"test","answer":"# Meaning of test in English test noun [ C ] us Listen to the American English pronunciation / test/ uk Listen to the British English pronunciation / test/ A1 a way of discovering, by questions or practical activities, what someone knows, or what someone or something can do or is like: The class are taking/having/doing a spelling test today. She had to take/do an aptitude test before she got the job. B1 a medical examination of part of your body in order to find out how healthy it is or what is \nSource: TEST | definition in the Cambridge English Dictionary (https://dictionary.cambridge.org/us/dictionary/english/test)\nAuthors: Cambridge Dictionary\n\nTest(s), testing, or TEST most often refers to: - Test (assessment), an educational assessment intended to measure the respondents' knowledge or other abilities ... ### Computing - .test, a reserved top-level domain ... ### Other uses in science and technology - Experiment, a procedure carried out in order to test a hypothesis - Statistical hypothesis test, techniques to reach conclusions about probabilistic behavior - Metal testing - Mechanical testing - Proof test, a stress test to demonstrate\nSource: Test (https://en.wikipedia.org/wiki/Test)\nPublished: 2026-09-29\n\nAn examination (exam or evaluation), or test, is an educational assessment intended to measure a test-taker's knowledge, skill, aptitude, physical fitness, or classification in many other topics (e.g., beliefs or personal opinion). [1] A test may be administered verbally, on paper, on a computer, or in a predetermined area that requires a test taker to demonstrate or perform a set of skills. Tests vary in style, rigor and requirements. There is no general consensus or invariable standard for tes\nSource: Exam (https://en.wikipedia.org/wiki/Test_(assessment))","results":[{"title":"TEST | definition in the Cambridge English Dictionary","url":"https://dictionary.cambridge.org/us/dictionary/english/test","snippet":""},{"title":"Test","url":"https://en.wikipedia.org/wiki/Test","snippet":""},{"title":"Exam","url":"https://en.wikipedia.org/wiki/Test_(assessment)","snippet":""}],"error":null,"provider":"exa","providers":["exa"]}]},"id":"967fcb13","parentId":"ae734ea1","timestamp":"2026-11-22T10:26:48.444Z"}
{"type":"message","id":"166aebf2","parentId":"967fcb13","timestamp":"2026-11-22T10:26:48.445Z","message":{"role":"toolResult","toolCallId":"call_5d6a8d83ea924f489d9616bf57fb223a","toolName":"web_search","content":[{"type":"text","text":"**Provider:** exa\n\n# Meaning of test in English test noun [ C ] us Listen to the American English pronunciation / test/ uk Listen to the British English pronunciation / test/ A1 a way of discovering, by questions or practical activities, what someone knows, or what someone or something can do or is like: The class are taking/having/doing a spelling test today. She had to take/do an aptitude test before she got the job. B1 a medical examination of part of your body in order to find out how healthy it is or what is \nSource: TEST | definition in the Cambridge English Dictionary (https://dictionary.cambridge.org/us/dictionary/english/test)\nAuthors: Cambridge Dictionary\n\nTest(s), testing, or TEST most often refers to: - Test (assessment), an educational assessment intended to measure the respondents' knowledge or other abilities ... ### Computing - .test, a reserved top-level domain ... ### Other uses in science and technology - Experiment, a procedure carried out in order to test a hypothesis - Statistical hypothesis test, techniques to reach conclusions about probabilistic behavior - Metal testing - Mechanical testing - Proof test, a stress test to demonstrate\nSource: Test (https://en.wikipedia.org/wiki/Test)\nPublished: 2026-09-29\n\nAn examination (exam or evaluation), or test, is an educational assessment intended to measure a test-taker's knowledge, skill, aptitude, physical fitness, or classification in many other topics (e.g., beliefs or personal opinion). [1] A test may be administered verbally, on paper, on a computer, or in a predetermined area that requires a test taker to demonstrate or perform a set of skills. Tests vary in style, rigor and requirements. There is no general consensus or invariable standard for tes\nSource: Exam (https://en.wikipedia.org/wiki/Test_(assessment))\n\n---\n\n**Sources:**\n1. TEST | definition in the Cambridge English Dictionary\n   https://dictionary.cambridge.org/us/dictionary/english/test\n\n2. Test\n   https://en.wikipedia.org/wiki/Test\n\n3. Exam\n   https://en.wikipedia.org/wiki/Test_(assessment)\n---\nFull search results are stored as responseId \"mwrozpj0phbq4k\". Use get_search_content({ responseId: \"mwrozpj0phbq4k\", queryIndex: 0, offset: 0, limit: 30000 }) to retrieve the first bounded page."}],"details":{"queries":["test"],"queryCount":1,"successfulQueries":1,"totalResults":3,"includeContent":false,"fetchId":null,"searchId":"mwrozpj0phbq4k","queryProviders":[{"query":"test","providers":["exa"]}],"truncated":false,"originalChars":2058,"returnedChars":2058,"omittedChars":0},"isError":false,"durationMs":717,"timestamp":1795343208445}}
{"type":"message","id":"e5782268","parentId":"166aebf2","timestamp":"2026-11-22T10:26:49.986Z","message":{"role":"assistant","content":[{"type":"text","text":"Web search is working. It returned results for “test,” including the Cambridge Dictionary definition."}],"api":"openai-completions","provider":"openrouter","model":"openai/gpt-6-luna","usage":{"input":3,"output":22,"cacheRead":2340,"cacheWrite":598,"reasoning":0,"totalTokens":2963,"cost":{"input":3.0000000000000004e-7,"output":0.000011,"cacheRead":0.0000234,"cacheWrite":0.00007475,"total":0.00010945,"totalFromProvider":true}},"stopReason":"stop","timestamp":1795343208448,"responseId":"gen-1795343209-iyFFEwZyX3JIc0OUG0wo","rawStopReason":"stop","durationMs":1538,"thinkingLevel":"medium"}}
```

```

 ▀▀█  v1.6.0
 █▀ █ escape interrupt · ctrl+c/ctrl+d clear/exit · / commands · ! bash · ctrl+o more
 Press ctrl+o to show full startup help and loaded resources.

 Pi can explain its own features and look up its docs. Ask it how to use or extend Pi.

[Extensions]
  pi-toolset-permissions:src, pi-web-access:dist


 what tools do you have


 Thinking...

 I can:

 - Inspect and modify files: read, write, and make targeted edits.
 - Run shell commands: list/search files, run tests, and other commands in the workspace.
 - Research the web: search for sources, check claims, and fetch pages or other content.
 - Manage tool permissions: check or request changes to available tools and workspace access.

 I can also run independent tool calls in parallel.

 A new session starts from these settings. The template is /home/fira/.pi/agent/permissions.json.

──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────

──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
~
↑3 ↓140 W2.3k CH0.0% $0.000 0.2%/1.1M (auto)                                                                openai/gpt-6-luna • medium
toolsets: 4 on 1 ask 0 off sandboxes:off filesystem:off EVERYWHERE toolsets: 4 on 1 ask 0 off sandboxes:off filesystem:off EVERYWHERE
```

```
 A new session starts from these settings. The template is /home/fira/.pi/agent/permissions.json.
 Permissions

 Toolsets
   > read                    [ON] 4 patterns
     write                   [ASK] 4 patterns
     execute                 [ON] 4 patterns
     subagent                [ON] 1 pattern
     permissions             [ON] 1 pattern

 Sandboxes (ALL tools · Linux)
     Applies to all tools except unsandboxed tools.
     Filesystem              [OFF] [disabled: requires project or custom scope]
     Network                 [ALLOW CONNECTIONS]
     Filesystem is disabled. Select project or custom scope to use it.
     Unsandboxed tools        0 patterns
     Unsandboxed tools run on the host even while a layer is on.
     Custom mounts            0 mounts
     A mounted directory is visible to the sandboxed tools.

 Scope
     Scope defines the paths exposed to the read and write toolsets and to the sandboxed tools.
     Modality                [EVERYWHERE]
     Custom Paths             0 extra paths

 Defaults
     Make these settings default
     New sessions start from /home/fira/.pi/agent/permissions.json

 Toolsets: OFF blocked · ON no request · ASK approve each call
 The permissions toolset has only OFF and ON.
 If several toolsets match, ON takes priority over ASK and OFF.
 j/k move · l enter · h back · space off → on → ask
~
↑3 ↓140 W2.3k CH0.0% $0.000 0.2%/1.1M (auto)                                                                openai/gpt-6-luna • medium
```

```

 ▀▀█  v1.6.0
 █▀ █ escape interrupt · ctrl+c/ctrl+d clear/exit · / commands · ! bash · ctrl+o more
 Press ctrl+o to show full startup help and loaded resources.

 Pi can explain its own features and look up its docs. Ask it how to use or extend Pi.

[Extensions]
  pi-bar:status-footer.ts, pi-toolset-permissions:src, pi-web-access:dist

──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────

──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
gpt-6-luna ❯ medium ❯ 0.0% / 1.1M ❯ toolsets: 4 on 1 ask 0 off sandboxes:off filesystem:off EVERYWHERE ❯ +1
```

```

 ▀▀█  v1.6.0
 █▀ █ escape interrupt · ctrl+c/ctrl+d clear/exit · / commands · ! bash · ctrl+o more
 Press ctrl+o to show full startup help and loaded resources.

 Pi can explain its own features and look up its docs. Ask it how to use or extend Pi.

[Extensions]
  pi-bar:status-footer.ts, pi-toolset-permissions:src, pi-web-access:dist


 Opening web search curator...


 [web-search-results]

 No completed search results were available when the curator session finished.

 Sources
 - None

 ────────────────────────────────────────────────────────────────────────────────

 Full search results are stored as responseId "mwrpjz3sb4wnnz". Use get_search_content({ responseId: "mwrpjz3sb4wnnz", queryIndex: 0,
 offset: 0, limit: 30000 }) to retrieve the first bounded page.


 Thinking...

 I’ll retrieve the stored results for query 0 so we can see what the curator session found.


 get_content queryIndex=0 @ 0
  Index out of range


 There are no indexed queries in that response, so I’ll check whether it contains any stored content without selecting a query.


 get_content offset=0
  No query specified


 Operation aborted

──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────

──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
gpt-6-luna  ❯  medium  ❯  0.3% / 1.1M
```

```
pi-bar settings
Choose what appears in your footer. Changes save immediately.

>

→ Model                   shown
  Show provider           hidden
  Thinking level          shown
  Context usage           shown
  Cache hit ratio         hidden
  Estimated session cost  hidden
  Session token totals    hidden
  Current directory       hidden
  Progress update         shown
  Progress model          auto
  Extension badges        hidden
  Choose badges           2/2 enabled

  Show the current chat model's name. This does not change your model.

  Type to search · Enter/Space to change · Esc to close
gpt-6-luna  ❯  medium  ❯  0.3% / 1.1M
```

```

 ▀▀█  v1.6.0
 █▀ █ escape interrupt · ctrl+c/ctrl+d clear/exit · / commands · ! bash · ctrl+o more
 Press ctrl+o to show full startup help and loaded resources.

 Pi can explain its own features and look up its docs. Ask it how to use or extend Pi.


[Context]
  .pi/agent/AGENTS.md

[Extensions]
  pi-bar:status-footer.ts, pi-toolset-permissions:src, pi-web-access:dist


 can you see some coding style guide


 Thinking...

 Yes. The project style guide is in /home/fira/.pi/agent/AGENTS.md. It says to use TypeScript, Bun, and Vite; prefer snake_case
 naming, functional and modular code, function declarations for named functions, and type rather than interface. It also favors
 self-explanatory code over comments.

──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────

──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
gpt-6-luna  ❯  medium  ❯  0.2% / 1.1M
```

```
 ~ % link
Create and check symlinks

Usage:
  link <source> <target>    Create symlink
  link <target>             Check symlink
  link [flag]               Check version or help

Options:
  -v, --version             Print version
  -h, --help                Print help
 ~ % link /home/fira/Documents/f/humility/contributing.md ~/.pi/agent/AGENTS.md
```

```

 ▀▀█  v1.6.0
 █▀ █ escape interrupt · ctrl+c/ctrl+d clear/exit · / commands · ! bash · ctrl+o more
 Press ctrl+o to show full startup help and loaded resources.

 Pi can explain its own features and look up its docs. Ask it how to use or extend Pi.


[Context]
  ~/.pi/agent/AGENTS.md

[Extensions]
  pi-bar:status-footer.ts, pi-toolset-permissions:src, pi-web-access:dist

──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────

──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
gpt-6-luna  ❯  medium  ❯  0.0% / 1.1M
```

```
 ▀▀█  v1.6.0
 █▀ █ escape interrupt · ctrl+c/ctrl+d clear/exit · / commands · ! bash · ctrl+o more
 Press ctrl+o to show full startup help and loaded resources.

 Pi can explain its own features and look up its docs. Ask it how to use or extend Pi.


[Context]
  ~/.pi/agent/AGENTS.md

[Extensions]
  pi-bar:status-footer.ts, pi-toolset-permissions:src, pi-web-access:dist


 Default thinking level: off

──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────

Thinking Level

Shift+Tab cycles thinking levels in-session

>

→ ✓ off       No reasoning · default
    low       Light reasoning (~2k tokens)
    medium    Moderate reasoning (~8k tokens)
    high      Deep reasoning (~16k tokens)
    xhigh     Extra-high reasoning (~32k tokens)
    max       Maximum reasoning

  Enter to select · Ctrl+S to set as default · Escape/Ctrl+C to cancel
──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
gpt-6-luna  ❯  off  ❯  0.0% / 1.1M
```

```

 ▀▀█  v1.6.0
 █▀ █ escape interrupt · ctrl+c/ctrl+d clear/exit · / commands · ! bash · ctrl+o more
 Press ctrl+o to show full startup help and loaded resources.

 Pi can explain its own features and look up its docs. Ask it how to use or extend Pi.


[Context]
  .pi/agent/AGENTS.md

[Extensions]
  pi-bar:status-footer.ts, pi-toolset-permissions:src, pi-usage-widget, pi-web-access:dist


──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
─────────────────────────────────────────────────────────── Usage Settings ───────────────────────────────────────────────────────────
┌─ Live Preview - Hidden ────────────────────────────────────────────────────────────────────────────────────────────────────────────┐
└────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┘
──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
 [ Global ] [ ● Summary ] [ ● Per Provider ] [ ● Per Model ] [ ● Provider & Model ]
──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
▸ Default Widget Mode: Hidden ▶
  Time Scope: Today ▶
  Customize Widget Colors ▶
  Active Modes: Summary, Per Provider, Per Model, Provider & Model ▶

  Pi Hotkeys: Alt+U = Cycle time scope • Alt+Ctrl+U = Cycle display mode
──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
                                     ← → tabs • ↑↓ select • ← → cycle • Enter open • Esc/q close
──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
gpt-6-luna  ❯  off  ❯  0.0% / 1.1M
```

```

 what if you see ttft 2 sec on openrouter gpt 6 luna



 search 3 queries
   "OpenRouter GPT-6 Luna model ttft time to first token latency"
   "OpenRouter GPT 6 Luna latency"
   "OpenRouter model latency TTFT provider routing"
  3/3 queries, 15 sources (content ready)
  Providers used: Query 1: exa; Query 2: exa; Query 3: exa

  ... (16 more lines, 18 total, ctrl+o to expand)


 About 2 seconds can be normal for GPT-6 Luna via OpenRouter, especially if it’s one request rather than a persistent median.
 OpenRouter’s model page reports roughly 1–2 seconds median latency, depending on provider; the listed standard providers differ, and
 routing can choose among them. That page’s “latency” isn’t necessarily identical to your app’s TTFT, so treat it as context rather
 than a direct comparison. citeturnweb_search0turnweb_search1

 In this codebase, the app’s time_to_first_token starts just before fetch() and ends at the first nonempty content or reasoning
 delta. Thus, a measured 2 seconds includes the OpenRouter/provider response time and network/stream transit. I found no intentional
 delay in that path.

 If 2 seconds is consistent, compare a few requests with OpenRouter’s own request/provider details and your app’s recorded TTFT. If
 it is substantially higher than OpenRouter’s TTFT for the same prompt and conditions, investigate the request/network path;
 otherwise, provider routing, prompt size, or model-side processing is the likelier explanation. OpenRouter also documents provider
 routing preferences for prioritizing latency, though that can trade off against price or availability. citeturnweb_search2
```

# . thoughts

it copys on any selection, whether response or prompt.

---

idk why kimi 2.7 default.

---

i can not really inspect the exact sources and content in context for web search.

---

extensions are not first class citizens. they are usually prefixed w a nonsensical npm (or git) everywhere, and seems they are using npm directly, which is deprecated imo.

---

extension can inject badges. but on bar it's either shown or not. all extension badges. while badges of pi itself are surgical.

---

it's reasonable to recognize claude md by default.

it might not be good.

it's political and ugly.

---

slash seems to have no effect once you type some prompts.

i wonder.

---

doesnt feel thinking necessary.

it's more consistently reliable if you toggle it on though. maybe not a good tradeoff. idk. i may try.

---

i could make a plan.

i could permit their first edit.

i could not really code review. it's unformatted json w tons of `\n` in their write.

---

```jsonl
{"type":"thinking_level_change","id":"70d388b6","parentId":"c8638bee","timestamp":"2026-11-22T12:25:07.328Z","thinkingLevel":"off"}
```

why isnt timestamp number?!

---

the "single edit no match all" often gets in the way.

maybe unclean code issue.

---

they could not easily edit files > 200 lines for example.

---

interesting citation tokens.

# how to use pi agent like a pro

Using **Pi Agent** like a pro means embracing its minimalist philosophy—a tiny core of basic tools (`read`, `write`, `edit`, `bash`) paired with aggressive customization at the edges. Rather than relying on heavy built-in guardrails, power users treat Pi like a programmable editor (similar to Neovim) and tailor it directly to their workflow. [](https://www.youtube.com/watch?v=yAPKzHrx3eo)

Here are the best practices and power-user workflows to master Pi:

### 1\. Master Non-Linear Session Navigation

Unlike standard linear chat interfaces, Pi stores sessions as trees, allowing you to explore different coding paths without losing your original context. [](https://www.youtube.com/watch?v=8Dt0HM8HIq4&vl=en)

* **Navigate history with `/tree`.** Jump back to any earlier message in your conversation, edit your prompt, and resubmit while preserving the alternate branch in the same session file. [](https://www.youtube.com/watch?v=8Dt0HM8HIq4&vl=en)
* **Branch experiments with `/fork` and `/clone`.** Use `/fork` to start a new conversation branch from a previous message, or `/clone` to duplicate your current state before trying a risky refactor. [](https://www.youtube.com/watch?v=8Dt0HM8HIq4&vl=en)
* **Multitask with `/resume`.** Switch cleanly between different tasks and session trees within the same terminal window. [](https://www.youtube.com/watch?v=1ND1IsFcgGc)

### 2\. Optimize Models and Thinking Levels on the Fly

You don't need to stick to one model for an entire task. Power users switch models mid-session based on complexity and cost. [](https://www.youtube.com/watch?v=04EL2%5FLlenc&t=156)

* **Switch models rapidly.** Press `Ctrl+L` to open the model selector or `Ctrl+P` to quickly cycle through your configured models. [](https://www.youtube.com/watch?v=8Dt0HM8HIq4&vl=en)
* **Dial in reasoning effort.** Press `Shift+Tab` (or use `/settings`) to adjust the model's "thinking level" on the fly, using low thinking for quick boilerplate and high thinking for complex architecture. [](https://www.youtube.com/watch?v=04EL2%5FLlenc&t=156)
* **Leverage Virtual Models and Code Mode.** In newer versions (Pi 1.5+), you can use virtual models to let Pi automatically route requests to the best model based on task difficulty. Enable "code mode" so Pi writes small JavaScript filters to process tool outputs before they hit your context window, keeping token usage low and speed high. [](https://www.youtube.com/watch?v=3giACfGjwpE)

### 3\. Keep Context Lean with Skills and `AGENTS.md`

Loading massive system prompts slows down responses and degrades accuracy. Pi is designed to keep your context window clean. [](https://www.youtube.com/watch?v=BZ0w0JhPQ9o&t=5)

* **Scope project rules with `AGENTS.md`.** Place an `AGENTS.md` file in your project root for codebase-specific instructions, and use `~/.pi/agent/` (`system.md` or `APPEND_SYSTEM.md`) for global behavioral rules.
* **Use lazy-loaded Skills.** Store reusable workflows as `SKILL.md` folders inside `~/.pi/agent/skills/` or `.pi/skills/`. Pi only feeds the skill's name and description to the model at startup, loading the full instructions only when relevant or when you manually trigger `/skill:<skill-name>`.
* **Pinpoint files with `@`.** Use `@` symbols in your prompts to explicitly scope context to exact files rather than letting the agent guess. [](https://composio.dev/content/top-pi-agent-skills)

### 4\. Have Pi Write Its Own TypeScript Extensions

One point of agreement among users on [Reddit](https://www.reddit.com/r/PiCodingAgent/comments/1sttlg9/any%5Fgreat%5Ftutorial%5Fof%5Fhow%5Fuse%5Fthis%5Ftool/) is that Pi's biggest superpower is self-extension. Because Pi understands its own architecture, you can prompt it to build custom TypeScript extensions for its own harness. [](https://www.reddit.com/r/PiCodingAgent/comments/1sttlg9/any%5Fgreat%5Ftutorial%5Fof%5Fhow%5Fuse%5Fthis%5Ftool/)

* **Build custom hooks and UI.** Ask Pi to write TypeScript extensions for custom safety guardrails (since Pi runs in "YOLO" mode without permission blocks by default), automated linters, or custom UI widgets.
* **Hot-reload changes.** After Pi writes or modifies an extension, run `/reload` to immediately incorporate the new behavior into your active session without restarting.
* **Install community packages.** Extend capabilities instantly via npm or Git using `pi install npm:<package-name>` or `pi install git:github.com/<user>/<repo>` (for example, adding web search or vision handoff packages). [](https://www.youtube.com/watch?v=FJxgz5pN4wU&t=7)

### 5\. Use `tmux` and Headless Modes for Automation

By default, Pi runs on a single main thread without background bash execution. [](https://www.youtube.com/watch?v=yAPKzHrx3eo)

* **Pair with `tmux`.** When you need Pi to run dev servers, watch logs, or execute long-running background processes, instruct it to spawn and read `tmux` sessions.
* **Run outside the interactive TUI.** For CI/CD pipelines or shell scripts, invoke Pi in print mode (`pi -p`), stream structured output via JSON event mode, or run it as an RPC daemon. [](https://hoangyell.com/pi-agent-setup-best-practices/)

For a visual walkthrough of setting up custom prompts, navigating session trees, and extending Pi's harness, watch this quick guide:

16:50

[](https://www.youtube.com/watch?v=8Dt0HM8HIq4&vl=en)

Learn 90% Of Pi Agent in Under 17 Minutes

212K views · 6 months ago

YouTube · Brandon Melville

If you'd like to dive deeper into setting up your workflow, let me know:

* Which **LLM providers or local models** (e.g., Anthropic, OpenAI, OpenRouter, Ollama) you plan to use
* What **specific workflow** you want to automate (e.g., custom safety hooks, MCP servers, or automated code reviews)

I can give you exact configuration snippets or extension prompts to get started.

* [](https://www.youtube.com/watch?v=04EL2%5FLlenc&t=156)  
YouTube·Christian Lempa  
Pi: Open-Source AI Agent Terminal Set-Up  
May 19, 2026 — Adjust settings like "thinking mode" via the \`/settings\` command to control the LLM's reasoning level for different task complexit...  
5m
* [](https://www.youtube.com/watch?v=8Dt0HM8HIq4&vl=en)  
YouTube·Brandon Melville  
Learn 90% Of Pi Agent in Under 17 Minutes  
May 15, 2026 — Pi's navigation includes \`Ctrl+L\` to choose models, \`Ctrl+P\` to cycle models, and \`Shift+Tab\` to change the thinking level.  
16:50
* [](https://www.youtube.com/watch?v=3giACfGjwpE)  
YouTube·DevOps Toolbox  
Wait… Pi Can Do WHAT?!  
Nov 18, 2026 — allows Pi to write small JavaScript scripts. Virtual models enable automatic model switching, where Pi decides which model (e.g., ...  
11:29

Show all

# how to config pi agent like a pro

2:13 AM

Configuring the **Pi coding agent** (`@mariozechner/pi-coding-agent`) like a pro centers on keeping its core minimal while layering global defaults, project-specific rules, and custom extensions. Because Pi deliberately avoids bloated built-in features to save context tokens, power users treat its configuration much like Neovim—building a tailored harness using local directories and TypeScript. [](https://news.ycombinator.com/item?id=48847407)

### 1\. Structure Your Two-Tier Config

Pi splits configuration into a global user directory (`~/.pi/agent/`) and a local project directory (`.pi/`). Project files override global settings once you grant folder trust, and you can apply manual edits anytime without restarting by running `/reload`. [](https://docs.pi.dev/latest/configuration)

* **`settings.json`** stores your default model, reasoning levels, and installed packages.
* **`models.json`** configures custom OpenAI-compatible endpoints or local LLMs like Ollama and LM Studio.
* **`keybindings.json`** remaps terminal UI shortcuts to match your muscle memory.
* **`AGENTS.md` (or `CLAUDE.md`)** injects standing behavioral rules across directories. Put personal workflow rules globally (such as "never auto-commit" or "use `jj` instead of `git`") and repository architecture rules in the project root.
* **`APPEND_SYSTEM.md` & `SYSTEM.md`** let you append instructions to Pi's lightweight system prompt or completely replace it for specialized workflows. [](https://www.youtube.com/watch?v=04EL2%5FLlenc&t=156)

### 2\. Master Multi-Model Routing & Shortcuts

Power users avoid sticking to one expensive frontier model for every task, instead using Pi's instant mid-session model switching while preserving conversation state. 

* **Authenticate multiple providers** via `/login` (supporting subscriptions like Claude Pro/Max and ChatGPT Plus/Pro alongside standard API keys) so you can mix models freely. [](https://www.youtube.com/watch?v=8Dt0HM8HIq4&vl=en)
* **Route models by task complexity** using `Ctrl+L` to pick a specific model or `Ctrl+P` to cycle through favorites. For example, you can use a fast, cheap model for file scraping, a vision model for UI screenshots, and a heavy reasoning model for architecture. [](https://www.youtube.com/watch?v=8Dt0HM8HIq4&vl=en)
* **Toggle reasoning dynamically** with `Shift+Tab` (or `/settings`) to dial "thinking mode" up for tricky debugging and down for simple edits. [](https://www.youtube.com/watch?v=04EL2%5FLlenc&t=156)

### 3\. Build on the 4-Tier Customization Ladder

Instead of overloading your system prompt, move repeated workflows up Pi's customization ladder: [](https://hoangyell.com/pi-agent-setup-best-practices/)

* **Prompt Templates (`prompts/*.md`)** turn frequently used prompts into custom slash commands.
* **Agent Skills (`skills/<name>/SKILL.md`)** package domain-specific instructions and helper scripts that load only when relevant, preventing context bloat.
* **TypeScript Extensions (`extensions/*.ts`)** hook directly into Pi's lifecycle to add custom tools, pre-tool security hooks, or UI widgets. You can ask Pi itself to write and hot-reload these extensions using its built-in documentation.
* **Community Packages** can be installed via `pi install npm:<package>` or `pi install git:<repo>`. Popular community additions include `pi-mcp-adapter` (for Model Context Protocol servers), `pi-web-access` (for web search), and `pi-observational-memory`. [](https://www.reddit.com/r/PiCodingAgent/comments/1t41thp/my%5Fpowerful%5Fpi%5Fagent%5Fsetup/)

### 4\. Pro Workflow & Context Habits

* **Navigate sessions as trees.** Pi saves conversations as JSONL trees rather than flat logs. Use `/tree` to jump back to an earlier node and fix a bad prompt without polluting the context window, or use `/fork` to branch off a sub-task. [](https://www.youtube.com/watch?v=8Dt0HM8HIq4&vl=en)
* **Scope context aggressively.** Use `@filename` to pull exact files into context, and start fresh branches when switching features so token costs stay low and reasoning stays sharp. [](https://news.ycombinator.com/item?id=48847407)
* **Avoid bloated starter distros.** While pre-packaged setups like `oh-my-pi` and `lazypi` exist, developers on [Hacker News](https://news.ycombinator.com/item?id=48847407) largely favor starting minimal and adding only the extensions you actively need to prevent token inflation. Meanwhile, users on [Reddit](https://www.reddit.com/r/PiCodingAgent/comments/1t41thp/my%5Fpowerful%5Fpi%5Fagent%5Fsetup/) note that pairing `pi-observational-memory` with `pi-fork` is especially effective for keeping long sessions dense without hitting context limits. [](https://www.reddit.com/r/PiCodingAgent/comments/1t41thp/my%5Fpowerful%5Fpi%5Fagent%5Fsetup/)

Check out the official [Pi Configuration Documentation](https://docs.pi.dev/latest/configuration) for full JSON schemas and file path rules. [](https://docs.pi.dev/latest/configuration)

Would you like help setting up a specific part of your config, such as:

* Writing a global **`AGENTS.md`** template for your coding style
* Configuring **`models.json`** for local LLMs or multi-provider routing
* Building a custom **TypeScript extension** or **slash command**?

* [](https://www.youtube.com/watch?v=04EL2%5FLlenc&t=156)  
YouTube·Christian Lempa  
Pi: Open-Source AI Agent Terminal Set-Up  
Custom providers, including local LLMs like Lama and LM Studio, can be configured in the \`models.json\` file. Select your desired c...  
5m
* [](https://deepakness.com/blog/pi-agent-setup/)  
DeepakNess  
Setting Up and Using the Pi Coding Agent | DeepakNess  
Overview: Pi is an open-source terminal coding agent by Mario Zechner featuring a small core with read, write, edit, and bash tool...
* [](https://docs.pi.dev/latest/configuration)  
Pi.dev  
Configuration - Pi Documentation  
User-level settings, including preferences, defaults, resource paths, and Pi package declarations. /models.json Compatible endpoin...

Show all

# popular extensions of pi agent

Because the **Pi coding agent** ships with a minimalist core of just four built-in tools (read, bash, edit, and write), its most popular extensions focus on adding web access, sub-agent delegation, Model Context Protocol (MCP) support, persistent memory, and terminal UI upgrades. [](https://pi.dev/packages)

According to download metrics from the official [Pi Package Catalog](https://pi.dev/packages) and the [Awesome Pi Coding Agent directory](https://awesome-pi.site/extensions/), the top community extensions fall into a few key categories. [](https://pi.dev/packages)

### Core Capabilities & Integrations

* **`pi-web-access` (1.4M/mo downloads).** Adds web search, URL fetching, GitHub repo cloning, PDF extraction, and video analysis. It supports search providers like OpenAI, Brave, Tavily, and Firecrawl. [](https://pi.dev/packages)
* **`pi-mcp-extension` (1M/mo downloads).** Connects Pi to external tools and data sources using the Model Context Protocol. It supports stdio, SSE, and Streamable HTTP transports with minimal bloat. [](https://pi.dev/packages)
* **`pi-web-search` (93.4k/mo downloads).** Provides native web search directly through model providers, including Gemini, xAI Grok, OpenAI Responses, and Anthropic.
* **`@gotgenes/pi-anthropic-auth` (48.7k/mo downloads).** Enables Anthropic OAuth compatibility for authenticating models. [](https://pi.dev/packages)

#### Multi-Agent, Memory, and Monorepo Extensions

* **Multi-Agent & Workflow Orchestration:** Popular options include `pi-subagents` (1.1M/mo downloads) for agent delegation and scripted workflows, `@tintinweb/pi-subagents` (86.6k/mo downloads) for Claude Code-style parallel subagents with a live fleet widget, `@opengsd/gsd-core` (92k/mo downloads) for meta-prompting and spec-driven development, and `pi-advisor-flow` (89.9k/mo downloads) for Executor-Advisor patterns. For task tracking, `@juicesharp/rpiv-todo` (89.9k/mo downloads) adds session todo lists.
* **Memory & Security:** `pi-memory` (91.9k/mo downloads) provides semantic search across logs and long-term memory, `@gotgenes/pi-permission-system` (51.1k/mo downloads) adds safety prompts before executing sensitive commands, and `@heyhuynhgiabuu/pi-pretty` (44.7k/mo downloads) enhances terminal output with syntax highlighting and tree views.
* **Monorepos & Bundles:** Curated collections like [narumiruna/pi-extensions](https://github.com/narumiruna/pi-extensions) offer modular tools like `pi-goal` and `pi-lsp`, while [tmustier/pi-extensions](https://github.com/tmustier/pi-extensions) features file viewers and session recap dashboards. Community discussions on [Reddit's r/PiCodingAgent](https://www.reddit.com/r/PiCodingAgent/comments/1vj6wjo/which%5Fextensions%5Fdo%5Fyou%5Fuse/) note mixed feedback on session intercoms, often favoring `pi-link` for stability. [](https://www.reddit.com/r/PiCodingAgent/comments/1vj6wjo/which%5Fextensions%5Fdo%5Fyou%5Fuse/)

#### How to Install Extensions

Install any package permanently via the CLI using `pi install npm:<package-name>` (e.g., `pi install npm:pi-web-access`), or test an extension for a single session without saving by running `pi -e npm:<package-name>`. [](https://github.com/narumiruna/pi-extensions)

If you'd like to build out a specific setup, let me know:

* Your **primary use case** (e.g., web research, parallel sub-agents, or safer permissions)
* Which **LLM provider** you are using

I can put together a tailored starter command with compatible extensions for your workflow.

* [](https://www.reddit.com/r/PiCodingAgent/comments/1vj6wjo/which%5Fextensions%5Fdo%5Fyou%5Fuse/)  
Reddit·r/PiCodingAgent  
Which extensions do you use? : r/PiCodingAgent - Reddit  
August 8, 2026 — The \`pi-intercom\` extension, designed for messaging between Pi sessions, has reported issues such as orphaned sub-agents sending m...
* [](https://pi.dev/packages)  
Pi.dev  
Package Catalog  
PDF extraction, YouTube video understanding, and local video analysis for Pi coding agent. pi install npm:pi-web-access
* [](https://github.com/tmustier/pi-extensions)  
GitHub  
GitHub - tmustier/pi-extensions: A set of delightful extensions for Pi. Note I now use different extensions for my pi setup, see https://github.com/tmustier/vibes · GitHub  
tmustier/pi-extensions … provides example extensions and agent skills for the Pi coding agent, Extensions: /readfiles (in-terminal...

Show all

# how to config pi agent

Configure the **Pi coding agent** across two levels: **global user settings** located in `~/.pi/agent/` and **project-specific settings** located in `.pi/` inside your working directory. Most basic preferences can be adjusted interactively in the terminal, while advanced setups rely on JSON and Markdown files. [](https://docs.pi.dev/latest/configuration)

### 1\. Interactive Terminal Setup

Launch Pi by typing `pi` in your terminal, then use built-in slash commands to configure core features: 

* **Authenticate providers.** Run `/login` to connect subscriptions (such as Claude Pro or ChatGPT Plus) or paste API keys for providers like Anthropic, OpenAI, and Google Gemini. Credentials save automatically to `~/.pi/agent/auth.json`.
* **Select models.** Run `/model` (or press `Ctrl+L`) to pick your active coding model. Press `Shift+Tab` to adjust the reasoning or "thinking" level.
* **Adjust preferences.** Run `/settings` to toggle options like UI themes, default models, and terminal scrollback behavior (`tuiMode`).
* **Apply manual edits.** Run `/reload` whenever you edit configuration files, instructions, or extensions outside the interface. [](https://www.youtube.com/watch?v=04EL2%5FLlenc&t=156)

### 2\. Core Configuration Files

For deeper control, edit files directly in your global directory (`~/.pi/agent/`) or your local project folder (`.pi/`). Project files override global ones once you grant trust to the workspace. [](https://gist.github.com/schpet/85531b6a05a5d8119e859bdec6b0e0b8)

| File Name            | Location         | Purpose                                                                                                     |
| -------------------- | ---------------- | ----------------------------------------------------------------------------------------------------------- |
| **settings.json**    | Global & Project | Controls UI preferences, default models, resource paths, and package declarations.                          |
| **models.json**      | Global           | Configures custom endpoints and local LLMs (such as Ollama or Llama.cpp) with context limits and base URLs. |
| **mcp.json**         | Global & Project | Registers Model Context Protocol (MCP) servers using command, args, or HTTP url properties.                 |
| **keybindings.json** | Global           | Customizes terminal UI keyboard shortcuts.                                                                  |

### 3\. Instructions and System Prompts

Pi uses Markdown files to shape how the agent behaves and understands your codebase: [](https://docs.pi.dev/latest/configuration)

* **Project and user context.** Create an `AGENTS.md` or `CLAUDE.md` file in your global agent directory, project root, or subdirectories. Pi automatically reads and combines these files for any folder you work in. [](https://docs.pi.dev/latest/configuration)
* **Extend default behavior.** Add an `APPEND_SYSTEM.md` file in `~/.pi/agent/` or `.pi/` to tack extra behavioral rules onto Pi's built-in system prompt. [](https://docs.pi.dev/latest/configuration)
* **Replace the system prompt.** Add a `SYSTEM.md` file to completely overwrite Pi's default prompt. A project-level `SYSTEM.md` takes priority over the global one. [](https://docs.pi.dev/latest/configuration)

### 4\. Extensions, MCP Servers, and Skills

Pi keeps its core minimal and relies on add-ons for extra tools: [](https://www.sitepoint.com/pi-1-0-coding-agent-setup-mcp/)

* **Add MCP servers.** Run `pi mcp add` in your terminal or edit `mcp.json` directly. Check active servers with `pi mcp list`.
* **Install packages and extensions.** Run `pi install npm:<package-name>` to add community tools like `pi-web-access` or `pi-mcp-adapter`. You can also drop custom TypeScript files into `~/.pi/agent/extensions/` or `.pi/extensions/`.
* **Add reusable skills and prompts.** Place task-specific instructions in `skills/` and custom slash-command templates in `prompts/` inside either configuration directory. [](https://hoangyell.com/pi-agent-setup-best-practices/)

For full schema details and advanced examples, check the [Pi Configuration Documentation](https://docs.pi.dev/latest/configuration) or the [Pi 1.0 Setup Guide on SitePoint](https://www.sitepoint.com/pi-1-0-coding-agent-setup-mcp/). 

If you'd like help setting up a specific part of Pi, let me know:

* Which **model provider** or **local LLM** (like Ollama or LM Studio) you want to connect
* Whether you need examples for **`models.json`**, **`mcp.json`**, or **`AGENTS.md`**

I can generate the exact configuration file snippet for your setup.

* [](https://www.youtube.com/watch?v=04EL2%5FLlenc&t=156)  
YouTube·Christian Lempa  
Pi: Open-Source AI Agent Terminal Set-Up  
May 19, 2026 — Select your desired coding model using the \`/model\` command. Adjust settings like "thinking mode" via the \`/settings\` command to c...  
5m
* [](https://docs.pi.dev/latest/configuration)  
Pi.dev  
Configuration - Pi Documentation  
Configuration Pi supports user-level and project configuration. In interactive mode, use /settings to change common preferences. s...
* [](https://deepakness.com/blog/pi-agent-setup/)  
DeepakNess  
Setting Up and Using the Pi Coding Agent | DeepakNess  
May 29, 2026 — Pi is an open-source terminal coding agent by Mario Zechner featuring a small core with read, write, edit, and bash tools, extensi...

Show all

# how to setup pi-web-access

To set up **pi-web-access**—the web search, content extraction, and video understanding extension for the **Pi coding agent**—install the package via Pi's CLI and optionally configure API keys for custom search providers. [](https://www.npmjs.com/package/pi-web-access?activeTab=readme)

### 1\. Install the Extension

* **Run the install command.** Open your terminal and run `pi install npm:pi-web-access` to add the package to your Pi installation.
* **Reload Pi.** Restart your active Pi session or run `/reload` inside the terminal interface to activate the new tools.
* **Start using zero-config search.** The extension works out of the box with no API keys by routing searches through Exa MCP. If you are signed into Pi with an OpenAI Codex subscription or Kimi Code Plan via `/login`, it can also reuse that authentication automatically. [](https://pi.dev/packages/@yassimba/pi-web-access)

### 2\. Optional: Configure Search & Media Providers

For higher rate limits, private search, or video analysis, create or edit the configuration file at **`~/.pi/agent/web-search.json`**. [](https://www.npmjs.com/package/pi-web-access?activeTab=readme)

json

```
{
  "provider": "exa",
  "exaApiKey": "exa-...",
  "openaiApiKey": "sk-...",
  "braveApiKey": "BSA_...",
  "perplexityApiKey": "pplx-...",
  "geminiApiKey": "AIza...",
  "tavilyApiKey": "tvly-...",
  "allowBrowserCookies": false
}

```



* **Set your preferred provider.** Leave `"provider"` unset (or set to `"auto"`) to let the extension cascade through available providers automatically. You can also specify a single provider like `"exa"`, `"brave"`, `"openai"`, `"perplexity"`, or `"gemini"`. [](https://www.npmjs.com/package/pi-web-access?activeTab=readme)
* **Enable video and PDF features.** Adding a `geminiApiKey` or enabling `"allowBrowserCookies": true` (while signed into Google in Chrome) unlocks YouTube video understanding, local screen recording analysis, and enhanced PDF extraction. [](https://www.npmjs.com/package/@wirebabel/pi-web-access)
* **Use self-hosted search.** You can configure a local SearXNG endpoint in the config file if you prefer private, self-hosted web search. [](https://www.npmjs.com/package/pi-web-access?activeTab=readme)

### 3\. Available Tools After Setup

Once installed, your Pi agent automatically gains access to three primary tools: [](https://pi.dev/packages/@yassimba/pi-web-access)

* **`web_search`:** Searches the web and summarizes results using your configured Pi model.
* **`fetch_content`:** Extracts readable text from web pages and PDFs, inspects YouTube videos, and automatically clones GitHub repositories locally so Pi can read the source code directly.
* **`get_search_content`:** Retrieves full page content cached from earlier searches in your session. [](https://x.com/nicopreme/status/2025952842293412037)

_(Note: If you are using the security-hardened `@diegopetrucci/pi-web-access` fork instead of the upstream [nicobailon/pi-web-access](https://github.com/nicobailon/pi-web-access) package, you must also set the `PICODINGAGENTDIR` environment variable to an absolute directory path before running any tools.)_ [](https://github.com/nicobailon/pi-web-access)

Are you planning to use the **zero-config setup**, or would you like help configuring a **specific search or video provider** (like Gemini, Brave, or SearXNG) in your `web-search.json` file?

* [](https://github.com/nicobailon/pi-web-access)  
GitHub  
GitHub - nicobailon/pi-web-access  
Web search and content extraction extension for Pi coding agent. The agent can now pull specific values off a page, like a price o...
* [](https://deepakness.com/blog/pi-agent-setup/)  
DeepakNess  
Setting Up and Using the Pi Coding Agent - DeepakNess  
May 29, 2026 — It works out of the box with Exa search (no API key needed), and you can optionally add API keys for Perplexity, Exa, or Gemini fo...
* [](https://www.npmjs.com/package/pi-web-access?activeTab=readme)  
NPM  
pi-web-access  
November 15, 2026 — web\_search tries a configured SearXNG endpoint first for local/private search. curator summary drafts are generated separately by ...

Show all

# how to config pi for manual code review

To configure the **Pi coding agent** for manual code review, you restrict its file-editing permissions so it operates in a read-only mode and define your review standards via repository instructions. By default, Pi has no built-in permission popups and grants full `write`, `edit`, and `bash` access, so locking down its tools is essential for safe, human-led code reviews. [](https://www.reddit.com/r/PiCodingAgent/comments/1ug2vt4/your%5Fpi%5Fcoding%5Fsetup/)

### 1\. Enforce Read-Only Tool Access

Restrict Pi to read-only inspection tools when launching a review session so it cannot modify files or run destructive shell commands. [](https://www.implicator.ai/how-to-install-pi-coding-agent-and-set-up-your-first-project/)

* **Use the `--tools` CLI flag.** Start Pi with `pi --tools read,grep,find,ls` to strip away `write`, `edit`, and `bash` capabilities.
* **Create a shell alias.** Add `alias pi-review='pi --tools read,grep,find,ls'` to your `.zshrc` or `.bashrc` file for one-command review sessions.
* **Control terminal commands manually.** Run git diffs yourself inside the Pi prompt using the `!` prefix (such as `! git diff main`) to inject the output into the conversation without granting the AI autonomous shell access. [](https://docs.pi.dev/latest/usage)

### 2\. Define Review Rules in `AGENTS.md`

Pi automatically discovers instructions from `~/.pi/agent/` and your repository root's `AGENTS.md` file. Add a dedicated section to guide how Pi analyzes code during reviews. [](https://omidsaffari.com/blog/pi-coding-agent-1-0-setup)

* **Set behavioral guardrails.** Instruct Pi to act strictly as a reviewer, point out edge cases or security issues, and never propose full-file rewrites unless asked.
* **Specify project standards.** Document your repository's architectural patterns, naming conventions, and test coverage expectations so Pi flags violations accurately. [](https://omidsaffari.com/blog/pi-coding-agent-1-0-setup)
* **Reload changes mid-session.** Run `/reload` inside the terminal interface whenever you update your `AGENTS.md` rules. [](https://omidsaffari.com/blog/pi-coding-agent-1-0-setup)

### 3\. Optimize Reasoning and Context Scoping

Fine-tune how Pi processes large diffs and complex logic during an interactive review. [](https://docs.pi.dev/latest/usage)

* **Increase reasoning depth.** Run `/thinking` or press `Shift+Tab` to raise the model's reasoning level for deep architectural or security audits.
* **Target specific files.** Type `@` followed by a filename in the prompt to explicitly pull modified files into context.
* **Branch review discussions.** Use `/fork` or `/tree` to explore specific bug hypotheses without cluttering your main review thread. [](https://hoangyell.com/pi-agent-setup-best-practices/)

### Community Best Practices

One point of agreement among users on [r/PiCodingAgent](https://www.reddit.com/r/PiCodingAgent/comments/1ug2vt4/your%5Fpi%5Fcoding%5Fsetup/) is that running a vanilla Pi setup without tool guardrails risks accidental file modifications or deletions, making it critical to disable `bash` and write tools during read-only workflows. [](https://www.reddit.com/r/PiCodingAgent/comments/1ug2vt4/your%5Fpi%5Fcoding%5Fsetup/)

Would you like help setting up a **custom prompt template** or **TypeScript extension** in `~/.pi` to automate diff fetching and formatting for your code reviews?

* [](https://www.implicator.ai/how-to-install-pi-coding-agent-and-set-up-your-first-project/)  
Implicator.ai  
How to Set Up Pi Coding Agent for Your First Project  
May 17, 2026 — Configuration: Write \`AGENTS.md\` for scopes, verification commands, and secret exclusions. Testing: Execute read-only smoke tests ...
* [](https://www.reddit.com/r/PiCodingAgent/comments/1ug2vt4/your%5Fpi%5Fcoding%5Fsetup/)  
Reddit·r/PiCodingAgent  
Your pi coding setup : r/PiCodingAgent - Reddit  
June 26, 2026 — A vanilla Pi setup, without proper guardrails, can lead to accidental file modifications or deletions. It is crucial to manage too...
* [](https://docs.pi.dev/latest/usage)  
Pi.dev  
Use Pi in the terminal - Pi Documentation  
Press Ctrl+L to open the same selector. /thinking selects how much reasoning the current model uses. Press Shift+Tab to cycle thro...

Show all

# how to config pi approval requirement for specific tools

### how to config pi approval requirement for specific tools

Because Pi runs in "YOLO mode" (auto-approving all tool calls) by default, **you must install a permission extension** to require confirmation for specific tools. [](https://agentrq.com/guidelines/yolo-mode/pi)

Depending on whether you want a menu-driven toggle, MCP-specific rules, or a custom script, choose one of the three setups below.

---

#### Option 1: Toolset-Based Approvals (Recommended)

If you want an interactive UI to toggle permissions on the fly for groups of tools (`read`, `write`, `execute`) or custom regex patterns, use the [pi-toolset-permissions](https://pi.dev/packages/pi-toolset-permissions) extension. [](https://pi.dev/packages/pi-toolset-permissions)

1. **Install the extension:**  
bash  
```  
pi install npm:pi-toolset-permissions  
```  
  
_(Alternatively, test it for one session without saving via `pi -e npm:pi-toolset-permissions`.)_
2. **Configure tool states:**
  * Launch Pi and run `/permissions` to open the configuration menu.
  * Set the desired toolset (e.g., `execute` or `write`) or custom regex pattern to **`ask`**.
  * In `ask` mode, Pi displays the exact tool input and requires confirmation for each individual call.

---

#### Option 2: Specific MCP Tool Approvals

If you are using Model Context Protocol (MCP) servers and want to gate destructive tool calls (like `delete_*` or `remove_*`), use the [pi-native-mcp-approvals](https://pi.dev/packages/pi-native-mcp-approvals?page=89) package. [](https://pi.dev/packages/pi-native-mcp-approvals?page=89)

1. **Install the extension:**  
bash  
```  
pi install npm:pi-native-mcp-approvals  
```  

2. **Create the policy file:**  
Create `~/.pi/agent/extensions/native-mcp-approvals/config.json` (or place it inside your project's `.pi` folder for project-specific rules, as users on [r/PiCodingAgent](https://www.reddit.com/r/PiCodingAgent/comments/1wbdw9y/best%5Fconfiguration%5Ffor%5Fdifferent%5Fproductproject/) agree is standard practice):  
json  
```  
{  
  "approveTools": ["delete_*", "remove_*", "your_specific_tool"],  
  "exemptServers": []  
}  
```  
  
_Note: Patterns are case-sensitive, use `*` as a wildcard, and should omit the `mcp_<server>_` prefix._
3. **Apply changes:**  
Run `/reload` inside Pi. [](https://www.reddit.com/r/PiCodingAgent/comments/1wbdw9y/best%5Fconfiguration%5Ffor%5Fdifferent%5Fproductproject/)

---

#### Option 3: Custom TypeScript Extension (or `oh-my-pi` Fork)

* **Custom Gate:** Pi's repository includes a `permission-gate.ts` example that you can drop into `~/.pi/agent/extensions/` to intercept specific tools or dangerous bash commands (`rm -rf`, `sudo`) using native confirmation dialogs. As suggested in a [Pi GitHub Discussion](https://github.com/earendil-works/pi/discussions/2629), you can also prompt Pi itself to generate a custom TypeScript extension tailored to your exact tool rules.
* **Built-in Config (`oh-my-pi`):** If you are using the `oh-my-pi` fork rather than standard Pi, you can set policies directly in your user configuration without extensions using `tools.approval.<toolName>: "prompt"`. [](https://github.com/can1357/oh-my-pi/blob/main/docs/approval-mode.md)

If you'd like help setting up a **custom TypeScript gate**, let me know:

* The **exact tool names** (e.g., `bash`, `write`, `edit`, or custom MCP tools) you want to restrict
* Whether you want **argument-level filtering** (e.g., only prompting on specific flags or file paths)

* [](https://pi.dev/packages/pi-native-mcp-approvals?page=89)  
Pi.dev  
pi-native-mcp-approvals · Packages  
November 1, 2026 — Matching is case-sensitive; \* matches any characters, and other punctuation is converted to underscores. For shortened names, use ...
* [](https://agentrq.com/guidelines/yolo-mode/pi)  
AgentRQ  
How to Enable YOLO Mode in Pi | AgentRQ Guidelines  
October 30, 2026 — So with a gate like permission-gate.ts installed in … each command it stops shows up in the AgentRQ task. Answer Allow Once to run...
* [](https://pi.dev/packages/pi-toolset-permissions)  
Pi.dev  
pi-toolset-permissions · Packages - Pi coding agent  
November 19, 2026 — This extension adopts a different modular, on-the-fly approach: you can toggle sets of tools and sandboxes using a simple menu dur...

Show all

# how to use pi-toolset-permissions

2:23 AM

### how to use pi-toolset-permissions

You can use **[pi-toolset-permissions](https://pi.dev/packages/pi-toolset-permissions)** to control which tool groups, directories, and OS sandboxes the Pi coding agent can access during a session. It lets you toggle permissions on the fly through a slash command or by asking the AI directly in chat. [](https://pi.dev/packages/pi-toolset-permissions)

#### 1\. Install or Run the Extension

* **Install permanently.** Run `pi install npm:pi-toolset-permissions` in your terminal to load the extension automatically in future sessions.
* **Try temporarily.** Run `pi -e npm:pi-toolset-permissions` to test the extension for a single session without saving it. [](https://pi.dev/packages/pi-toolset-permissions)

#### 2\. Manage Permissions via the Menu

* **Open the configuration screen.** Type `/permissions` in your Pi session to open the interactive menu. [](https://pi.dev/packages/pi-toolset-permissions)
* **Toggle toolset states.** Set any tool group (such as `execute` for Bash commands or `permissions` for self-modification) to **on**, **off**, or **ask**. [](https://pi.dev/packages/pi-toolset-permissions)
* **Set path scopes.** Choose which directories file tools and the filesystem sandbox can access:
  * `PROJECT ONLY` restricts access strictly to your current project root.
  * `CUSTOM PATHS` allows access to the project root plus saved extra directories.
  * `EVERYWHERE` removes directory restrictions. [](https://pi.dev/packages/pi-toolset-permissions)
* **Configure the OS sandbox.** Enable the operating-system boundary to isolate shell commands at the OS level rather than relying only on command text checks. [](https://pi.dev/packages/pi-toolset-permissions)

#### 3\. Change Permissions via Natural Language

* **Request changes in chat.** Tell the AI what you want to restrict or allow, such as _"run in read-only mode now"_ or _"forbid writing on that file"_. [](https://pi.dev/packages/pi-toolset-permissions)
* **Confirm the dialog.** When the `permissions` toolset is set to **on**, the AI invokes its built-in `permissions` tool (`set_toolset`) and prompts you with a confirmation dialog before applying any state change. [](https://pi.dev/packages/pi-toolset-permissions)
* **Lock AI self-modifications.** Set the `permissions` toolset to **off** in the `/permissions` menu if you want to prevent the AI from requesting permission changes while keeping your `/permissions` command active. [](https://pi.dev/packages/pi-toolset-permissions)

If you'd like to set up a specific workflow, let me know:

* Whether you want to configure **custom directory paths** or **read-only modes**
* How strict you want the **OS sandbox** to be for shell commands

I can help you map out the exact toolset states to use.

* [](https://pi.dev/packages/pi-toolset-permissions)  
Pi.dev  
pi-toolset-permissions · Packages - Pi coding agent  
The extension provides a tool to modify the list of allowed toolsets. The AI can request state changes when the permissions toolse...

## how to hide the bottom status bar of this tool

how to hide the bottom status bar of this tool

2:38 AM

### how to hide the bottom status bar of this tool

**`pi-toolset-permissions` does not have a built-in setting to hide its bottom footer status badge**, because Pi extensions render their footer indicator directly via the host UI API (`ctx.ui.setStatus`). [](https://docs.pi.dev/latest/extensions)

However, you can hide or filter out extension status badges using a statusbar extension or by patching the package locally:

#### 1\. Hide Extension Badges via a Statusbar Extension

If you use a customizable statusbar package for Pi, you can disable extension badges globally or hide the specific badge key without editing extension code:

* **pi-bar:** Run `/bar` in your session to open the menu, navigate to the **Extension badges** or **Badge** rows, and toggle the permissions badge to **hidden** (or run `/bar badges hide <key>`).
* **[pi-inline-statusline](https://pi.dev/packages/pi-inline-statusline):** Run `/statusline` to open the interactive segment selector and toggle off the permissions status segment.
* **[pi-statusbar](https://github.com/BumpyClock/pi-statusbar):** Customize `leftSegments`, `rightSegments`, and `secondarySegments` in `~/.pi/agent/settings.json` to exclude extension status items. [](https://pi.dev/packages/pi-inline-statusline)

#### 2\. Remove `setStatus` Locally (If Using Default Pi Footer)

If you use Pi's default footer without a statusbar extension, you can remove the status call from the installed package source:

* **Locate the installed package.** Open your global Pi packages directory (typically `~/.pi/agent/node_modules/pi-toolset-permissions` or inside your local `node_modules/pi-toolset-permissions`).
* **Comment out `setStatus`.** Search the extension's `.ts` or `.js` files for `ctx.ui.setStatus(` and comment those lines out, then run `/reload` inside Pi. _(Note: Updating the package later will overwrite this edit.)_

If you'd like help hiding it with your current setup, let me know:

* Whether you use **Pi's default footer** or a **statusbar extension** (like `pi-bar` or `pi-statusbar`)
* Whether you installed `pi-toolset-permissions` **globally or per-project**

I can give you the exact command or file path to update.

* [](https://docs.pi.dev/latest/extensions)  
Pi.dev  
Extensions  
Extensions are TypeScript modules that extend Pi's behavior. An extension runs inside the Pi process. It can inspect prompts, tool...
* [](https://pi.dev/packages/pi-inline-statusline)  
Pi.dev  
pi-inline-statusline · Packages  
Use the /statusline command to persistently show or hide individual segments: interactive toggle selector. In the interactive sele...
* [](https://forums.raspberrypi.com/viewtopic.php?t=369556)  
Raspberry Pi Forums  
SOLVED hide task/menu bar Pi400 - Raspberry Pi Forums  
Re: hide task/menu bar Pi400\. Thu Apr 25, 2024 12:29 am. :lol: so you got it mousepad opens the file that already is there. .confi...

Show all

## easiest setup to hide toolset permissions status bar

easiest setup to hide toolset permissions status bar

2:39 AM

### easiest setup to hide toolset permissions status bar

The easiest setup to hide the status badge without modifying package files (so it survives updates) is to install **`pi-bar`** and hide the badge through its interactive menu.

#### 1\. Install `pi-bar`

Run this command in your terminal:

bash

```
pi install npm:pi-bar

```



_(If you are already inside a Pi session, run `/reload` afterward.)_

#### 2\. Hide the Permissions Badge

1. Type **`/bar`** in your Pi session to open the configuration menu.
2. Select **Extension badges** (or **Badge** rows).
3. Find the permissions status entry and toggle it to **hidden**.

Once hidden, `pi-bar` saves that preference automatically in your configuration so the badge stays gone across future sessions and package updates.

If you'd prefer not to install another extension, let me know if you use **macOS/Linux** or **Windows** and I can give you a one-line terminal command to patch your local `pi-toolset-permissions` file directly.

# why is pi agent called

The creator of the Pi coding agent, **Mario Zechner**, deliberately chose the name "Pi" because he wanted it to be **impossible to find on search engines**. [](https://www.youtube.com/watch?v=RKHaecOi0CA)

When he first built the project, he had no intention of turning it into a commercial product or growing a user base. According to [eesel AI's breakdown of Pi](https://www.eesel.ai/blog/pi-coding-agent), Zechner explained his naming choice in his design post as giving it _"a name that's entirely un-Google-able, so there will never be any users."_ 

### Key Details Behind the Name and Origin

* **Anti-marketing philosophy.** Alongside naming the tool "Pi" so search results would be flooded with the mathematical constant instead of his software, Zechner initially hosted the project on a domain called `shittycodingagent.ai` to further deter random users. [](https://www.youtube.com/watch?v=RKHaecOi0CA)
* **Frustration with bloat.** Zechner built Pi as a personal side project after growing frustrated with tools like Claude Code, which he felt had become overly complex with hidden prompts and unnecessary features. [](https://composio.dev/content/pi-vs-omp)
* **Minimalist design.** True to the simplicity of a short two-letter name, [Pi](https://pi.dev/) is stripped down to a tiny system prompt and just four core tools (read, write, edit, and bash). [](https://lucumr.pocoo.org/2026/1/31/pi/)
* **Accidental popularity.** His plan to stay completely under the radar failed once OpenClaw—a viral personal AI agent built on top of Pi's components—gained massive traction, bringing widespread attention to Pi's minimalist architecture. [](https://newsletter.pragmaticengineer.com/p/building-pi-and-what-makes-self-modifying)

Would you like to know more about **how Pi works** under the hood, or how it compares to **OpenClaw** and other coding agents?

* [](https://lucumr.pocoo.org/2026/1/31/pi/)  
Armin Ronacher's Thoughts and Writings  
Pi: The Minimal Agent Within OpenClaw | Armin Ronacher's Thoughts and Writings  
January 31, 2026 — Pi is a minimal coding agent with a tiny system prompt and four core tools (Read, Write, Edit, Bash) created by Mario Zechner, und...
* [](https://www.youtube.com/watch?v=RKHaecOi0CA)  
YouTube·CultRepo  
Meet Pi: The Minimalist, Self-Modifying Coding Agent  
Aug 20, 2026 — The intention was to make Pi difficult to find, initially naming its website "shittycodingagent.ai" and calling it "Pi" because it...  
11:23
* [](https://pi.dev/)  
Pi.dev  
Pi Coding Agent  
Pi is a minimal agent harness. Customize Pi with extensions, skills, prompt templates, and themes. skips features like sub-agents ...

Show all

# pi agent creator background

The creator of the Pi coding agent is **Mario Zechner**, an Austrian software developer and veteran open-source programmer based in Graz. Before entering the AI tooling space, he spent nearly two decades building game development frameworks, mobile compilers, and commercial animation software. [](https://gamedevdays.com/speaker/mario-zechner/)

### Career & Open-Source Background

* **Game Development & libGDX.** Around 2009, Zechner created libGDX, a widely used open-source, cross-platform Java game development framework. It powered major indie hits like _Slay the Spire_ and _Ingress_, earned a Duke's Choice Award in 2014, and remained under his leadership until he handed maintenance over to core contributors in 2016\. He also authored the book _Beginning Android Games_. [](https://ai.engineer/speakers/mario-zechner)
* **Mobile Compilers & RoboVM.** Zechner was a core team member and "Head Geek" at RoboVM, an ahead-of-time compiler that allowed Java code to run natively on iOS. After building its first commercial debugger add-on, the company was acquired by Xamarin (and subsequently Microsoft), which later shut the project down. That experience heavily shaped his skepticism of closed corporate ecosystems and his insistence on keeping core tools open and forkable. [](https://at.linkedin.com/in/mariozechner)
* **Spine & Esoteric Software.** Beginning in 2016, Zechner spent nearly a decade working with Esoteric Software on Spine, a popular commercial 2D skeletal animation tool for game developers built on top of libGDX. [](https://esotericsoftware.com/blog/Spine-3-4-released)
* **Research & Civic Tech.** Early in his career, Zechner worked in applied research at Know-Center focusing on natural language processing, information retrieval, and machine learning. Outside of commercial work, he has built civic data tools like _Heisse Preise_ to track supermarket price inflation in Austria. [](https://ai.engineer/speakers/mario-zechner)

### Creation of Pi & Philosophy

* **Motivation for Pi.** In August 2025, Zechner created [Pi](https://pi.dev/) out of frustration with existing AI coding agents like Claude Code and OpenCode. He felt competing tools suffered from bloated system prompts, opaque context manipulation, and frequent bugs.
* **Minimalist Design.** Drawing on his background building low-level, unopinionated developer frameworks, Zechner designed Pi around a tiny core with just four basic tools (`read`, `write`, `edit`, and `bash`) and a TypeScript extension system that allows the agent to modify and extend itself.
* **Ecosystem & Earendil.** Pi gained widespread traction in the developer community and became the underlying agent harness powering Peter Steinberger's personal AI assistant, OpenClaw. In early 2026, Zechner joined Earendil—a company co-founded by his longtime friend and Flask creator Armin Ronacher—bringing Pi under the Earendil umbrella while keeping its core MIT-licensed. [](https://www.youtube.com/watch?v=RjfbvDXpFls&vl=en&t=62)

If you'd like to explore further, I can break down:

**Pi's technical architecture** (how its four-tool core and self-modifying TypeScript extensions work)**How Pi compares to Claude Code** or other terminal coding harnesses**The connection between Pi and OpenClaw**

Which of these would be most helpful?

* [](https://www.youtube.com/watch?v=RjfbvDXpFls&vl=en&t=62)  
YouTube·AI Engineer  
Building pi in a World of Slop — Mario Zechner  
Apr 16, 2026 — Building pi in a World of Slop — Mario Zechner um in 2025 I started using cloud code in about April. I think thanks to Peter uh be...  
9m
* [](https://newsletter.pragmaticengineer.com/p/building-pi-and-what-makes-self-modifying)  
The Pragmatic Engineer  
Building Pi, and what makes self-modifying software so fascinating  
Apr 29, 2026 — Mario Zechner is the creator of Pi, a minimalist, self-modifying AI coding agent, that is the foundation upon which OpenClaw (crea...
* [](https://medium.com/@urvvil08/i-tried-pi-after-watching-its-founder-explain-why-he-quit-claude-code-7b747c37fa22)  
Medium·Urvil Joshi  
Medium  
May 6, 2026 — Overview: Pi is an open-source, minimal coding agent created by Mario Zechner featuring a sub-1,000-token system prompt and four c...

Show all



# how to setup agent md for pi agent

To set up an **`AGENTS.md`** file for the Pi coding agent, create a Markdown file named `AGENTS.md` in your project root or global configuration folder. Pi automatically discovers these files at startup and injects their contents directly into the system prompt. [](https://dev.to/arshtechpro/pi-the-open-source-ai-coding-agent-you-probably-havent-tried-yet-2h0h)

### 1\. Where to Place `AGENTS.md`

Pi looks for instruction files across three hierarchical levels and concatenates them together: 

* **Global instructions.** Save a file at `~/.pi/agent/AGENTS.md` for universal rules across all sessions, such as preferred version control tools or general coding habits.
* **Parent directories.** Place files in parent folders when working inside monorepos to share guidelines across sub-projects.
* **Project root.** Place `AGENTS.md` (or `CLAUDE.md`) in your active repository root for project-specific tech stacks, commands, and workflows. [](https://www.youtube.com/shorts/kbFSuLsOqYk)

### 2\. How to Create It

You can set up the file manually or automate generation using a Pi extension. On [Reddit's r/PiCodingAgent](https://www.reddit.com/r/PiCodingAgent/comments/1tcm0p5/how%5Fto%5Finit%5Fagentmd%5Ffor%5Fpi%5Fagent/), opinions are mixed on the best workflow, with some developers preferring to write the file by hand and others asking Pi or an extension to draft a starting template. [](https://www.reddit.com/r/PiCodingAgent/comments/1tcm0p5/how%5Fto%5Finit%5Fagentmd%5Ffor%5Fpi%5Fagent/)

* **Automated initialization.** Install the official [pi-agentsmd package](https://pi.dev/packages/pi-agentsmd) by running `pi install npm:pi-agentsmd` in your terminal. Once installed, launch `pi` inside your repository and run `/init` so the active model scans your codebase and generates a tailored `AGENTS.md`. [](https://pi.dev/packages/pi-agentsmd)
* **Manual creation.** Create an empty `AGENTS.md` file in your project root and add clear, concise Markdown instructions. Keep the file brief so you preserve Pi's lightweight system prompt. [](https://agents.md/)

### 3\. What to Include

Follow the open [AGENTS.md specification](https://agents.md/) by focusing on actionable context the agent needs to work safely in your codebase: [](https://www.youtube.com/watch?v=dcxOU3ghcfc&t=96)

* **Build and test commands.** List exact terminal commands for installing dependencies, running dev servers, linting, and running tests (such as `pnpm test` or `pnpm lint`). [](https://agents.md/)
* **Architecture and conventions.** Specify your tech stack, directory structure, naming conventions, and formatting preferences. [](https://agents.md/)
* **Guardrails and exclusions.** Define strict boundaries, such as prohibiting automatic git commits without approval or listing sensitive files to ignore. [](https://www.implicator.ai/how-to-install-pi-coding-agent-and-set-up-your-first-project/)

### Example `AGENTS.md` Template

markdown

```
# Project Guidelines

## Commands
- Install: `pnpm install`
- Dev server: `pnpm dev`
- Test: `pnpm test`
- Lint: `pnpm lint`

## Code Style
- Use TypeScript strict mode and functional patterns.
- Follow camelCase for variables and functions.

## Rules
- Run tests before finishing any code change.
- Never commit changes or modify `.env` files without explicit approval.

```



_(Note: After editing `AGENTS.md`, restart your Pi session or start a new conversation so the updated instructions load into the system prompt.)_ [](https://www.youtube.com/watch?v=dcxOU3ghcfc&t=96)

If you'd like help drafting a custom `AGENTS.md`, share your **tech stack** and **preferred test/build commands**, and I can generate a tailored file for your project.

* [](https://www.reddit.com/r/PiCodingAgent/comments/1tcm0p5/how%5Fto%5Finit%5Fagentmd%5Ffor%5Fpi%5Fagent/)  
Reddit·r/PiCodingAgent  
How to init Agent.md for pi agent? : r/PiCodingAgent - Reddit  
May 14, 2026 — Users can create an \`AGENTS.md\` file by asking the Pi agent to generate it, potentially as a starting point for further edits. How...
* [](https://deepakness.com/blog/pi-agent-setup/)  
DeepakNess  
Setting Up and Using the Pi Coding Agent - DeepakNess  
May 29, 2026 — Pi loads AGENTS.md files at startup and injects them into the system prompt. I keep my global AGENTS.md minimal. Check the project...
* [](https://agents.md/)  
AGENTS.md  
AGENTS.md  
AGENTS.md markdown file providing detailed build, test, and style instructions specifically for AI coding agents. Works across div...

Show all



# how to check usage stats on pi agent

9:00 AM

### how to check usage stats on pi agent

You can check your usage statistics on the **Pi coding agent** by installing a community extension, using a CLI analytics tool, or inspecting the raw JSONL session files stored locally in `~/.pi/agent/sessions/`. [](https://pi.dev/packages/pi-usage-widget)

#### 1\. In-App Pi Extensions (Recommended)

Install an extension directly using `pi install` to view live metrics and interactive dashboards inside your coding sessions: [](https://github.com/Observal/pi-insights)

* **Live Cost & Token Widget.** Install [pi-usage-widget](https://pi.dev/packages/pi-usage-widget) via `pi install npm:pi-usage-widget` to display real-time costs, tokens, and cache stats right above your editor. You can also run `/usage` inside a session to open a full interactive dashboard. [](https://pi.dev/packages/pi-usage-widget)
* **Subscription & Rate-Limit Monitor.** Install [pi-usage](https://github.com/mtrojnar/pi-usage) to check your remaining usage limits across providers like Anthropic Claude, Codex, GitHub Copilot, and OpenRouter at startup. [](https://github.com/mtrojnar/pi-usage)
* **Tool & Skill Breakdown.** Install [pi-tool-stats](https://pi.dev/packages/pi-tool-stats) to track which tools, skills, and slash commands you use most. Run `/tool-stats` or `/tool-stats 7` inside Pi to see a 30-day or 7-day breakdown. [](https://pi.dev/packages/pi-tool-stats)
* **Deep Workflow Reports.** Install [pi-insights](https://github.com/Observal/pi-insights) via `pi install npm:@observal/pi-insights` and run `/pi-insights` to generate an HTML report analyzing session friction, token waste, and model efficiency. [](https://github.com/Observal/pi-insights)
* **TUI Cost Dashboard.** Users on [r/PiCodingAgent](https://www.reddit.com/r/PiCodingAgent/comments/1uoq5b4/pi%5Fatlas%5F020%5Fa%5Fdashboard%5Fto%5Fsee%5Fyour%5Ftoken%5Fusage/) also recommend **Pi Atlas**, a terminal dashboard for tracking token usage and estimated costs broken down by individual skills. [](https://www.reddit.com/r/PiCodingAgent/comments/1uoq5b4/pi%5Fatlas%5F020%5Fa%5Fdashboard%5Fto%5Fsee%5Fyour%5Ftoken%5Fusage/)

#### 2\. External CLI Reporting with `ccusage`

If you prefer checking stats outside of a Pi session, the [ccusage](https://ccusage.com/guide/pi/) CLI natively parses Pi's local session logs without requiring any extension setup: [](https://ccusage.com/guide/pi/)

* **Daily Usage.** Run `npx ccusage@latest pi daily` (or `bunx ccusage pi daily`) in your terminal to view daily token counts and costs.
* **Monthly or Per-Session Views.** Swap `daily` for `monthly` or `session` to group your usage by month or individual coding session.
* **Date & JSON Filtering.** Add flags like `--since 2026-05-01 --until 2026-05-16` to filter dates or `--json` for raw data output. [](https://ccusage.com/guide/pi/)

#### 3\. Direct Session Logs & Cloud Tracing

* **Local JSONL Files.** Pi automatically logs every prompt, tool call, and token count locally under `~/.pi/agent/sessions/<encoded-cwd>/`. You can inspect these files directly or ask Pi to analyze its own session folder for custom breakdowns.
* **Sentry AI Observability.** If you want cloud-based trace monitoring, follow the [Sentry Pi monitoring guide](https://sentry.io/cookbook/monitor-pi-with-sentry/) to install `@sentry/pi` and track per-prompt costs and latency in a web dashboard. [](https://www.youtube.com/shorts/kig11LxUtxk)

Are you looking to track **real-time API costs** inside your editor, check **provider subscription limits**, or analyze **historical usage** across past sessions? Let me know and I can walk you through the exact setup steps.

* [](https://pi.dev/packages/pi-usage-widget)  
Pi.dev  
pi-usage-widget · Packages - Pi coding agent  
A Pi extension that shows your usage statistics as a live widget above the editor. The widget is fully themeable: toggle, reorder,
* [](https://pi.dev/packages/pi-tool-stats)  
Pi.dev  
pi-tool-stats · Packages - Pi coding agent  
Use pi normally — the extension silently records every skill load, slash command, tool call, and tool result to \~/.pi/agent/tool-s...
* [](https://github.com/Observal/pi-insights)  
GitHub  
Observal/pi-insights: Personal usage analytics for Pi coding ...  
Scans your session history, extracts deterministic stats and LLM-powered facets, then generates a self-contained HTML report cover...

Show all

## how to hide pi install npm:pi-usage-widget and only use that command

how to hide pi install npm:pi-usage-widget and only use that command

9:03 AM

### how to hide pi install npm:pi-usage-widget and only use that command

To hide the persistent widget bar above your editor and only open the dashboard on demand via `/usage`, configure **pi-usage-widget** using its built-in settings menu: [](https://pi.dev/packages/pi-usage-widget)

1. **Open the settings menu.** Inside an active Pi session, run `/usage-settings` (or open `/usage` and navigate to the settings entry point).
2. **Disable all display modes.** In the **Enable / disable modes** section, toggle off all active widget display modes.
3. **Use `/usage` on demand.** With all persistent display modes disabled, the live bar above your editor stays hidden, while running `/usage` will continue to open the interactive dashboard whenever you want to check your stats.

_(Tip: You can also press `Ctrl+Alt+U` or run `/cycle-usage-mode` at any time to cycle through whichever modes you have left enabled.)_ 

Did disabling the modes in **`/usage-settings`** hide the bar as expected, or would you like to inspect the extension's **local configuration file** directly?

* [](https://pi.dev/packages/pi-usage-widget)  
Pi.dev  
pi-usage-widget · Packages · Pi  
Toggle which display modes appear in the Ctrl+Alt+U cycle. The widget only cycles through enabled modes.



# . sh (pi-web)

```
 ~ % npx @agegr/pi-web@latest
Downloading node-pty@1.2.0-beta.15: 7.15 MB/7.15 MB, done
 WARN  Tarball download average speed 44 KiB/s (size 80 KiB) is below 50 KiB/s: https://registry.npmjs.org/@smithy/types/-/types-4.20.0.tgz (GET) @agegr/pi-web@0.18.0: 2.38 MB/7.34 MB
 WARN  Request took 12124ms: https://registry.npmjs.org/@next%2Fswc-win32-x64-msvc
 WARN  Tarball download average speed 6 KiB/s (size 7 KiB) is below 50 KiB/s: https://registry.npmjs.org/@aws-sdk/eventstream-handler-node/-/eventstream-handler-node-3.972.42.tgz (GET)
 WARN  Request took 17631ms: https://registry.npmjs.org/@next%2Fswc-win32-arm64-msvc
 WARN  Tarball download average speed 46 KiB/s (size 353 KiB) is below 50 KiB/s: https://registry.npmjs.org/caniuse-lite/-/caniuse-lite-1.0.30001826.tgz (GET)b@0.18.0: 3.39 MB/7.34 MB
 WARN  4 other warnings
 WARN  1 deprecated subdependencies found: node-domexception@1.0.0
Packages: +161
++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
Downloading @earendil-works/pi-coding-agent@1.6.0: 7.97 MB/7.97 MB, done
Downloading @agegr/pi-web@0.18.0: 7.34 MB/7.34 MB, done
Downloading @img/sharp-libvips-linux-x64@1.3.4: 8.22 MB/8.22 MB, done
Progress: resolved 190, reused 60, downloaded 98, added 159
Downloading next@16.4.6: 31.94 MB/43.67 MB
Downloading @next/swc-linux-x64-gnu@16.4.6: 28.80 MB/35.23 MB
^C
 ~ % npm install -g @agegr/pi-web@latest
bun add v1.3.14 (0d9b296a)
Resolving dependencies
Resolved, downloaded and extracted [118]

installed @agegr/pi-web@0.18.0 with binaries:
 - pi-web

29 packages installed [45.85s]

Blocked 1 postinstall. Run `bun pm -g untrusted` for details.
Saved lockfile
```

```
 ~ % pi-web
▲ Next.js 16.4.6
- Local:         http://127.0.0.1:30141
- Network:       http://127.0.0.1:30141
✓ Ready in 255ms
✓ Running next.config.ts took 55ms
[pi-web] session_start dispatched to extensions for session 01a20409-6112-77c3-b80d-74b0c00cd876
[pi-web] session_start dispatched to extensions for session 01a203d2-c8e7-70b2-8645-521e2b16920b
[pi-web] session_start dispatched to extensions for session 01a203b0-54aa-76a5-b3d2-7a92181b77f7
[pi-web] session_start dispatched to extensions for session 01a20396-2602-7299-b8a9-1341c3cd5939
[pi-web] session_start dispatched to extensions for session 01a20389-4059-7340-8c27-112946420c7c
[pi-web] session_start dispatched to extensions for session 01a2037b-e923-73ed-bd65-37e12a813436
```

```
 ~ % pi-web
▲ Next.js 16.4.6
- Local:         http://127.0.0.1:30141
- Network:       http://127.0.0.1:30141
✓ Ready in 255ms
✓ Running next.config.ts took 55ms
[pi-web] session_start dispatched to extensions for session 01a20409-6112-77c3-b80d-74b0c00cd876
[pi-web] session_start dispatched to extensions for session 01a203d2-c8e7-70b2-8645-521e2b16920b
[pi-web] session_start dispatched to extensions for session 01a203b0-54aa-76a5-b3d2-7a92181b77f7
[pi-web] session_start dispatched to extensions for session 01a20396-2602-7299-b8a9-1341c3cd5939
[pi-web] session_start dispatched to extensions for session 01a20389-4059-7340-8c27-112946420c7c
[pi-web] session_start dispatched to extensions for session 01a2037b-e923-73ed-bd65-37e12a813436
^C⨯ Error: failed to pipe response
    at ignore-listed frames {
  [cause]: Error: pi-web server shutting down
      at ignore-listed frames
}
```


# how to disable pi agent update available notification

To disable the "update available" notification in the **Pi coding agent**, set the **`PI_SKIP_VERSION_CHECK=1`** environment variable. This disables automatic version checks for both Pi's built-in updater and the [pi-updater package](https://pi.dev/packages/pi-updater). 

### Permanent Fix (Shell Configuration)

Add the environment variable to your shell profile so it applies to every session: [](https://pi.dev/packages/pi-updater)

1. Open your shell configuration file (e.g., `~/.bashrc`, `~/.zshrc`, or `~/.config/fish/config.fish`).
2. Add the following line:
  * **Bash / Zsh:**  
  bash  
  ```  
  export PI_SKIP_VERSION_CHECK=1  
  ```  
  
  * **Fish:**  
  fish  
  ```  
  set -Ux PI_SKIP_VERSION_CHECK 1  
  ```  
  
3. Restart your terminal or reload your configuration (e.g., `source ~/.zshrc`).

### Alternative Options

* **Offline Mode.** Setting `export PI_OFFLINE=1` also disables automatic version checks along with other network features.
* **Single-Session Disable.** Run Pi with the variable inline (`PI_SKIP_VERSION_CHECK=1 pi`) to suppress the check for just that run.
* **Ignore a Specific Version (`pi-updater`).** If you have the `pi-updater` extension installed and only a Pi core update is available, select **Ignore `<version>`** from the prompt to silence notices for that specific release without disabling future checks. [](https://pi.dev/packages/pi-updater)

_Note: Even with automatic checks disabled, you can still check for updates manually anytime by running `/update` inside an interactive Pi session or `pi update` in your terminal._ [](https://pi.dev/packages/pi-updater)

Are you using the **CLI version** of Pi or the **Pi Agent Desktop** app? Let me know if you also want to suppress package/extension update banners.

AI can make mistakes, so double-check responses 

* [](https://pi.dev/packages/pi-updater)  
Pi.dev  
pi-updater · Packages - Pi coding agent  
November 19, 2026 — Manual /update checks still offer it. If the automatic version check fails, it can use a cached result. After an update restarts P...



# . sh

```
 ~ % pi install npm:pi-better-edit
Installing npm:pi-better-edit...
npm warn Unknown user config "prefer-frozen-lockfile". This will stop working in the next major version of npm.
npm warn Unknown user config "resolution-mode". This will stop working in the next major version of npm.

added 13 packages in 4s
Installed npm:pi-better-edit
 ~ % pi install npm:@narumitw/pi-plan-mode

Installing npm:@narumitw/pi-plan-mode...
npm warn Unknown user config "prefer-frozen-lockfile". This will stop working in the next major version of npm.
npm warn Unknown user config "resolution-mode". This will stop working in the next major version of npm.

added 5 packages in 5s
Installed npm:@narumitw/pi-plan-mode
```

```

 ▀▀█  v1.6.0
 █▀ █ escape interrupt · ctrl+c/ctrl+d clear/exit · / commands · ! bash · ctrl+o more
 Press ctrl+o to show full startup help and loaded resources.

 Pi can explain its own features and look up its docs. Ask it how to use or extend Pi.


[Context]
  .pi/agent/AGENTS.md

[Extensions]
  @narumitw/pi-plan-mode:dist, pi-bar:status-footer.ts, pi-better-edit:dist, pi-usage-widget, pi-web-access:dist

```

```
 ~ % pi install npm:pi-better-edit
Installing npm:pi-better-edit...
npm warn Unknown user config "prefer-frozen-lockfile". This will stop working in the next major version of npm.
npm warn Unknown user config "resolution-mode". This will stop working in the next major version of npm.

added 13 packages in 4s
Installed npm:pi-better-edit
 ~ % pi install npm:@narumitw/pi-plan-mode

Installing npm:@narumitw/pi-plan-mode...
npm warn Unknown user config "prefer-frozen-lockfile". This will stop working in the next major version of npm.
npm warn Unknown user config "resolution-mode". This will stop working in the next major version of npm.

added 5 packages in 5s
Installed npm:@narumitw/pi-plan-mode
 ~ % pi uninstall npm:@narumitw/pi-plan-mode

Removing npm:@narumitw/pi-plan-mode...
npm warn Unknown user config "prefer-frozen-lockfile". This will stop working in the next major version of npm.
npm warn Unknown user config "resolution-mode". This will stop working in the next major version of npm.

removed 5 packages in 720ms
Removed npm:@narumitw/pi-plan-mode
```

```

 ▀▀█  v1.6.0
 █▀ █ escape interrupt · ctrl+c/ctrl+d clear/exit · / commands · ! bash · ctrl+o more
 Press ctrl+o to show full startup help and loaded resources.

 Pi can explain its own features and look up its docs. Ask it how to use or extend Pi.


[Context]
  .pi/agent/AGENTS.md

[Extensions]
  pi-bar:status-footer.ts, pi-better-edit:dist, pi-usage-widget, pi-web-access:dist

```

# what do ppl say about pi agent edit tool

11:29 PM

### what do ppl say about pi agent edit tool

Developers view the **Pi coding agent's built-in edit tool** as intentionally minimal and model-agnostic, though it has sparked debate over exact-match failures and missing out-of-the-box safety features.

#### Design Philosophy & Strengths

* **Simple, model-agnostic format.** Unlike tools tailored to a single AI provider's patch format, Pi's built-in edit tool uses a straightforward schema (`path` plus an `edits[]` array with `oldText` and `newText`). As detailed by developer Armin Ronacher on [X](https://x.com/mitsuhiko/article/2072955230862332106), this "intentionally boring" design works across 15+ LLM providers and allows multiple disjoint changes to a file in one call. [](https://x.com/mitsuhiko/article/2072955230862332106)
* **Ultra-low token overhead.** Reviewers on [YouTube](https://www.youtube.com/watch?v=o8-EgQhqdU0) and [Agentic AI Knowledge Base](https://agentic-ai.readthedocs.io/en/latest/AgentHarness/pi-dev/) highlight that Pi's four core tools (`read`, `write`, `edit`, `bash`) and system prompt combined take up fewer than 1,000 tokens. This keeps context windows clean and avoids bloating prompts. [](https://www.youtube.com/watch?v=o8-EgQhqdU0)
* **Easy to override or replace.** Because Pi treats everything beyond its four core tools as opt-in, users can swap out or wrap the default edit tool using TypeScript extensions. [](https://www.youtube.com/watch?v=MsPhMhfvgD4&t=176)

#### Common Criticisms & Friction Points

* **Strict matching failures.** Developers have reported occasional edit failures—even when using frontier Anthropic models—because the default tool relies on exact text replacements and throws an error if invoked slightly off-spec. [](https://x.com/mitsuhiko/article/2072955230862332106)
* **No built-in undo/redo or permissions.** As noted on [daily.dev](https://daily.dev/posts/pi-coding-agent-is-now-my-absolute-favorite--yxzsptoyy), Pi executes file edits and bash commands immediately without asking for approval, and lacks built-in undo/redo. Users must install separate npm extensions like `pi-permission-system` to add guardrails. [](https://daily.dev/posts/pi-coding-agent-is-now-my-absolute-favorite--yxzsptoyy)
* **Lack of visual IDE diffs.** In a review on [Medium](https://medium.com/@BenjaminWegener/mastering-pi-my-journey-to-the-customizable-coding-agent-99909abea73e), a developer noted that Pi's terminal-only interface lacks the inline visual diffs most developers rely on in IDEs, forcing workarounds like opening an external editor. [](https://medium.com/@BenjaminWegener/mastering-pi-my-journey-to-the-customizable-coding-agent-99909abea73e)

#### Community Workarounds

* **Drop-in replacement packages.** To solve strict matching and safety issues, community developers have built enhanced alternatives. For example, the [pi-agent-edit package](https://pi.dev/packages/pi-agent-edit) on the Pi gallery shadows the built-in tool to add tolerant matching, stale-read guards, ambiguity recovery, and automatic rollback backups. [](https://pi.dev/packages/pi-agent-edit)

Are you looking to **troubleshoot edit failures** with a specific LLM, or would you like help **setting up an extension** like `pi-agent-edit` or permission prompts?

+6

* [](https://www.youtube.com/watch?v=o8-EgQhqdU0)  
YouTube·Academind  
Here's why I like Pi  
pi is a great AI agent coding agent. Pi is amazing because it's extremely minimal. has four tools out of the box for reading writi...  
9:25
* [](https://www.youtube.com/watch?v=MsPhMhfvgD4&t=176)  
YouTube·AI Jason  
Why I switched to Pi...  
The extension system exposes almost every part of the agent for modification, including tools, context, hooks, session management,  
4m
* [](https://pi.dev/packages/pi-agent-edit)  
Pi.dev  
pi-agent-edit · Packages  
An agent-built edit tool for Pi: lossless tolerant matching, actionable ambiguity recovery, stale-read guards, and recoverable fil...

Show all

## what do ppl say about find and replace approach, or alternatively like line number

what do ppl say about find and replace approach, or alternatively like line number

11:30 PM

### what do ppl say about find and replace approach, or alternatively like line number

 \[Highlight start\] Developers largely view **find-and-replace as the safest default for LLMs** while treating **raw line numbers as fragile** \[Highlight end\] , though a newer middle-ground approach—**hash-anchored line tags**—has gained traction to fix the flaws of both. [](https://pi.dev/packages/pi-better-edit)

#### Find-and-Replace (`oldText` / `newText`)

* **Why people like it.** LLMs are naturally better at predicting text sequences than counting lines. Requiring exact context acts as a built-in safety check—if the text doesn't match, the tool fails safely rather than overwriting the wrong code. As Armin Ronacher noted on [X](https://x.com/mitsuhiko/article/2072955230862332106), it also avoids forcing models to track extra metadata or hashes. [](https://deska.dev/blog/agent-file-editing-strategies)
* **Where it falls short.** Models frequently stumble on minor whitespace, indentation, or duplicate blocks. Furthermore, forcing an agent to regurgitate 30–50 lines of unchanged `oldText` burns expensive output tokens and slows down responses. [](https://pi.dev/packages/pi-agent-edit)

#### Line-Number Edits

* **Why people like it.** Specifying a line range (`replace lines 12–18`) uses almost zero extra tokens because the model doesn't have to repeat existing code. [](https://pi.dev/packages/pi-better-edit)
* **Where it falls short.** Developer consensus is that raw line numbers are notoriously unreliable for LLMs:
  * **Coordinate drift.** Inserting or deleting a single line shifts every line below it, causing subsequent edits in the same turn to land in the wrong spot unless applied strictly from bottom to top.
  * **Counting hallucinations.** Models frequently suffer from off-by-one errors when estimating line positions. [](https://dev.to/ceaksan/i-benchmarked-5-file-editing-strategies-for-ai-coding-agents-heres-what-actually-works-1855)

#### Quick Comparison

| Approach                | Token Cost               | Reliability           | Main Failure Mode                          |
| ----------------------- | ------------------------ | --------------------- | ------------------------------------------ |
| **Find & Replace**      | High (must echo oldText) | High (self-verifying) | Whitespace mismatches & duplicate snippets |
| **Raw Line Numbers**    | Very Low                 | Low                   | Off-by-one errors & line shifting mid-edit |
| **Hash-Anchored Lines** | Low                      | Very High             | Requires custom read \+ edit tool pair     |

#### The Emerging Compromise: Hash-Anchored Lines

To avoid both the token bloat of find-and-replace and the drift of line numbers, developers like [antirez](https://antirez.com/news/166) and Pi extension authors (`pi-better-edit`, `oh-my-pi`) popularized **content-addressed line tags**. [](https://antirez.com/news/166)

When the agent reads a file, every line is prefixed with a short checksum (e.g., `10:Q8fA int count = 10;`). The agent edits by referencing the hash tag rather than repeating the code or trusting shifting line numbers—giving you low token usage without silent overwrites. [](https://antirez.com/news/166)

Are you **building your own agent tool** and deciding on a schema, or looking to **swap Pi's default edit tool** for a hash-anchored extension?

+6

* [](https://pi.dev/packages/pi-better-edit)  
Pi.dev  
pi-better  
Every line gets a unique 4-char hash (A-Za-z0-9) that stays stable across edits; stale or ambiguous anchors are rejected, never fu...
* [](https://antirez.com/news/166)  
antirez  
Alternatives for the EDIT tool of LLM agents -  
10:Q8fA int count = 10; So there are line numbers and tags. The tag is 4 chars, on average 2.5 LLM tokens, representing a checksum...
* [](https://fabianhertwig.com/blog/coding-assistants-file-edits/)  
fabianhertwig.com  
How AI Assistants Make Precise Edits to Your Files  
successful formats often avoid line numbers and clearly provide both the code to be replaced and its replacement, using distinct d...

Show all

## what extensions should i install

what extensions should i install

11:32 PM

### what extensions should i install

I recommend starting with  \[Highlight start\] **five core extensions** that address Pi's intentional out-of-the-box omissions \[Highlight end\] —specifically edit reliability, safety guardrails, code diagnostics, and external tool access—without bloating your token budget.

#### 1\. Better File Edits & Safety Guardrails

Since Pi executes commands immediately and uses strict text matching by default, these two extensions add essential protection:

* **[pi-agent-edit](https://pi.dev/packages/pi-agent-edit) (`pi install npm:pi-agent-edit`)**. Shadows the built-in `edit` and `read` tools to add whitespace-tolerant matching, stale-read protection, and automatic rollback backups. [](https://pi.dev/packages/pi-agent-edit)
* **[cc-safety-net](https://pi.dev/packages) (`pi install npm:cc-safety-net`)** or **[pi-permission-system](https://daily.dev/posts/pi-coding-agent-is-now-my-absolute-favorite--yxzsptoyy) (`pi install npm:pi-permission-system`)**. Blocks destructive shell commands (like `rm -rf`) and secret file reads, or prompts you for approval before running bash commands and file writes. [](https://pi.dev/packages)

#### 2\. Code Intelligence & Diagnostics

* **[pi-lens](https://pi.dev/packages) (`pi install npm:pi-lens`)** or **[pi-lsp](https://github.com/narumiruna/pi-extensions) (`pi install npm:@narumitw/pi-lsp`)**. Hooks your language servers, linters, and type-checkers directly into Pi so the agent sees compiler errors immediately after making an edit. [](https://github.com/narumiruna/pi-extensions)

#### 3\. Workflow & Context Management

* **pi-mcp-extension (`pi install npm:pi-mcp-extension`)**. Adds lightweight Model Context Protocol (MCP) support with lazy loading so you can connect external tools and databases without filling up your context window. [](https://pi.dev/packages)
* **pi-subagents (`pi install npm:@tintinweb/pi-subagents`)**. Enables parallel background sub-agents for research or multi-file refactoring while keeping your main session's context clean. [](https://pi.dev/packages)

#### 4\. Optional Quality-of-Life Picks

* **Structured Questions (`pi install npm:@juicesharp/rpiv-ask-user-question`)**. Lets Pi present interactive multiple-choice prompts instead of guessing when requirements are ambiguous.
* **Read-Only Planning (`pi install npm:@narumitw/pi-plan-mode`)**. Adds a `/plan` command to collaborate on an implementation plan before Pi touches any files.
* **Persistent Memory ([pi-llm-wiki](https://www.reddit.com/r/PiCodingAgent/comments/1tvko93/a%5Fbit%5Flate%5Finto%5Fthe%5Fparty%5Fbut%5Fpi%5Fis%5Fawesome%5Fand/))**. Users on [r/PiCodingAgent](https://www.reddit.com/r/PiCodingAgent/comments/1tvko93/a%5Fbit%5Flate%5Finto%5Fthe%5Fparty%5Fbut%5Fpi%5Fis%5Fawesome%5Fand/) agree this acts as a helpful markdown "second brain" for retaining research notes across sessions. [](https://www.reddit.com/r/PiCodingAgent/comments/1tvko93/a%5Fbit%5Flate%5Finto%5Fthe%5Fparty%5Fbut%5Fpi%5Fis%5Fawesome%5Fand/)

#### Quick Tip Before Installing

Pi extensions execute with your full OS user permissions. You can test any package safely for a single session without saving it to your config by running `pi -e npm:<package-name>`, or run `/reload` after installing. [](https://github.com/narumiruna/pi-extensions)

If you tell me your **primary programming language** and **which LLM provider you use** (e.g., Anthropic, OpenAI, local Ollama), I can narrow this down to a minimal starter config.

+3

* [](https://pi.dev/packages)  
Pi.dev  
Package Catalog - Pi  
A structured questionnaire the model can put to you when it would otherwise guess, with typed options instead of free-form replies...
* [](https://www.reddit.com/r/PiCodingAgent/comments/1tvko93/a%5Fbit%5Flate%5Finto%5Fthe%5Fparty%5Fbut%5Fpi%5Fis%5Fawesome%5Fand/)  
Reddit·r/PiCodingAgent  
a bit late into the party, but Pi is awesome, and here are list of ...  
The \`pi-llm-wiki\` extension functions as a "second brain" for the Pi Agent, This allows for persistent, cross-project knowledge re...
* [](https://github.com/narumiruna/pi-extensions)  
GitHub  
narumiruna/pi-extensions: A monorepo of Pi Coding Agent ...  
Important Pi extensions run with your full user permissions. Review an extension before installing it from any third party.

Show all

## what extensions should i install on edit tool

what extensions should i install on edit tool

11:33 PM

### what extensions should i install on edit tool

If you want to upgrade Pi's file-editing experience specifically, I recommend installing  \[Highlight start\] **[pi-better-edit](https://pi.dev/packages/pi-better-edit)** \[Highlight end\]  if you want a hash-anchored workflow with undo support, or **[pi-semantic-edit](https://pi.dev/packages/pi-semantic-edit)** if you want to keep Pi's standard `oldText`/`newText` schema with much smarter matching.

Because edit replacements shadow Pi's built-in `read` and `edit` tools, **pick only one** of the core replacements below, and optionally pair it with an automation or approval extension.

#### 1\. Core `edit` Tool Replacements (Pick One)

* **Best for hash-anchored edits & undo: [pi-better-edit](https://pi.dev/packages/pi-better-edit) (`pi install npm:pi-better-edit`)**. Assigns a unique 4-character content hash to every line, eliminating whitespace mismatches and line-drift errors while adding persistent undo across restarts. _(Note: Requires Node.js ≥ 24)._ [](https://pi.dev/packages/pi-better-edit)
* **Best drop-in `oldText` upgrade: [pi-semantic-edit](https://pi.dev/packages/pi-semantic-edit) (`pi install npm:pi-semantic-edit`)**. Keeps the exact same `edits[]` schema that models already expect, but adds a 10-pass tolerant matcher for indentation/Unicode drift, a `replaceAll` flag, and a stale-read guard. [](https://pi.dev/packages/pi-semantic-edit)
* **Alternative tolerant matcher with backups: [pi-agent-edit](https://pi.dev/packages/pi-agent-edit) (`pi install npm:pi-agent-edit`)**. Another drop-in replacement for `read`/`edit` that adds byte-level version tracking, ambiguity recovery, and automatic rollback backups. [](https://pi.dev/packages/pi-agent-edit)

#### 2\. Companion Extensions for Edits (Optional)

Unlike the tools above, these hook into Pi's lifecycle rather than replacing `edit`, so you can safely combine them with your choice above:

* **Auto-format & lint after edits: [pi-edit-hooks](https://pi.dev/packages/pi-edit-hooks) (`pi install npm:pi-edit-hooks`)**. Automatically runs formatters, linters, or type-checkers (like `ruff`, `tsc`, or `go vet`) on edited files at the end of a turn, grouped properly for monorepos. [](https://pi.dev/packages/pi-edit-hooks)
* **Approval prompts & Plan mode: [pi-pledit](https://pi.dev/packages/pi-pledit) (`pi install npm:pi-pledit`)**. Adds a Claude Code–style mode switcher (`F6`) to toggle between prompting before edits, auto-accepting edits, and read-only Plan mode. [](https://pi.dev/packages/pi-pledit)

#### Quick Comparison

| Extension            | Editing Approach           | Standout Feature                                  |
| -------------------- | -------------------------- | ------------------------------------------------- |
| **pi-better-edit**   | Hash-anchored lines        | Persistent undo + zero-token auto-rebasing        |
| **pi-semantic-edit** | Find & Replace (edits\[\]) | 10-pass whitespace/Unicode tolerance + replaceAll |
| **pi-agent-edit**    | Find & Replace (edits\[\]) | Stale-read protection + rollback backups          |

Would you like to test one of these temporarily using **`pi -e`**, or would you like help configuring **`pi-edit-hooks`** for your language's linter/formatter?

+3

* [](https://pi.dev/packages/pi-pledit)  
Pi.dev  
pi-pledit · Packages · Pi  
Plan Mode (read-only tools/bash, blocks edits/writes, saves plans to .pi/plans/ offers execution/review/feedback dialog); customiz...
* [](https://pi.dev/packages/pi-better-edit)  
Pi.dev  
pi-better-edit · Packages  
Hash-anchored read/edit/undo tools for pi-coding-agent. Every line gets a unique 4-char hash (A-Za-z0-9) that stays stable across ...
* [](https://pi.dev/packages/pi-semantic-edit)  
Pi.dev  
pi-semantic-edit · Packages  
Install pi-semantic-edit from npm and Pi will load the resources declared by the package manifest. Pi packages can execute code an...

Show all

## pick one

pick one

11:34 PM

### pick one

I would pick **`pi-better-edit`**, provided you are running Node.js 24 or newer.

It solves both major headaches of LLM code editing at once:

* **Eliminates failed matches & token waste.** Because every line gets a content hash, the model doesn't have to burn output tokens echoing large blocks of `oldText` or fail on minor indentation mismatches.
* **Adds persistent undo.** It gives you a safety net to roll back bad edits even across terminal restarts—something Pi lacks out of the box.

Run this in your terminal to install it:

bash

```
pi install npm:pi-better-edit

```



_(Note: If you are on an older version of Node.js or use smaller/local models that struggle with custom hash-tag schemas, go with **`pi-semantic-edit`** instead—it works seamlessly with every model's built-in `oldText`/`newText` training)._

Would you like to **test it safely in a single session** first, or do you want a quick walkthrough of how its **undo commands** work?

## why not others

why not others

11:34 PM

### why not others

The other edit extensions each have specific architectural trade-offs that hold them back compared to **`pi-better-edit`**, depending on how you work:

* **Why not `pi-semantic-edit`?** While its 10-pass fuzzy matcher fixes whitespace errors, it still relies on the `oldText` / `newText` paradigm. That means your LLM still has to waste output tokens echoing back large chunks of unchanged code, and fuzzy matching carries a slight risk of accidentally matching the wrong block if you have repetitive code.
* **Why not `pi-agent-edit`?** It solves stale reads and adds backups, which is great, but it lacks the persistent cross-session undo workflow and still incurs the token overhead of standard find-and-replace.
* **Why not Pi's built-in `edit` tool?** It has zero undo capability—if an agent mangles a file and you haven't committed to Git yet, you have to manually fix it or prompt the model to revert it—and a single misplaced space causes the entire edit call to fail.
* **Why not `pi-edit-hooks` or `pi-pledit`?** These aren't actually `edit` tool replacements. They are workflow wrappers (auto-running linters or adding approval prompts) that you install _on top of_ an edit tool rather than instead of one.

In short, **`pi-better-edit`** is the only option that simultaneously eliminates find-and-replace token bloat, prevents line-drift errors, and gives you a true undo history.

Are you currently using **Git for checkpoints** (which makes built-in undo less critical) or running **smaller/local models** that prefer standard find-and-replace?

## what do ppl say on pi-plan-mode

what do ppl say on pi-plan-mode

11:37 PM

### what do ppl say on pi-plan-mode

Opinions on **`pi-plan-mode` extensions** are divided: while many developers appreciate having a Claude Code–style `/plan` workflow with read-only guardrails and structured questions, Pi's creator and several veteran users consider modal plan modes an unnecessary anti-pattern. [](https://www.reddit.com/r/PiCodingAgent/comments/1tq0ht0/piagent%5Fplan%5Fmode%5Fshould%5Fi%5Fuse%5Fan%5Fextension%5Fa/)

#### Why Developers Use Plan-Mode Extensions

* **Safe exploration before touching code.** Developers coming from Claude Code or OpenCode like using extensions such as [@narumitw/pi-plan-mode](https://pi.dev/packages/@narumitw/pi-plan-mode), [milanglacier/pi-plan-mode](https://github.com/milanglacier/pi-plan-mode), or [qmx/pi-plan-mode](https://github.com/qmx/pi-plan-mode) to lock out `edit` and `write` tools while the agent inspects a codebase. [](https://github.com/milanglacier/pi-plan-mode)
* **Durable, cross-session plan files.** Popular forks write plans to persistent markdown files (such as `.pi/plans/` or `session.plan.md`) that survive session compaction and restarts, allowing you to hand-edit the plan or execute it in a fresh session with clean context. [](https://www.reddit.com/r/PiCodingAgent/comments/1vnnm34/i%5Fbuilt%5Fa%5Fplan%5Fbuild%5Fmode%5Ffor%5Fpi/)
* **Interactive clarification & model switching.** Users like that modern plan extensions add structured multiple-choice prompts (`plan_mode_question`) to resolve ambiguities upfront, and some let you use a stronger reasoning model for planning before switching to a faster model for implementation. [](https://pi.dev/packages/@narumitw/pi-plan-mode)

#### Criticisms & Why Some Skip It

* **Pi's creator calls it an anti-pattern.** In his design philosophy post, Pi creator Mario Zechner notes on [mariozechner.at](https://mariozechner.at/posts/2025-11-30-pi-coding-agent/) that Pi intentionally omits a built-in plan mode—simply asking the agent to discuss an approach or write a `PLAN.md` file achieves the same result with full observability and zero hidden prompt manipulation. [](https://mariozechner.at/posts/2025-11-30-pi-coding-agent/)
* **Workflow friction and forgotten toggles.** Users on [r/PiCodingAgent](https://www.reddit.com/r/PiCodingAgent/comments/1tq0ht0/piagent%5Fplan%5Fmode%5Fshould%5Fi%5Fuse%5Fan%5Fextension%5Fa/) agree that built-in or rigid plan modes can feel annoying, cause wasted tool calls if you forget to toggle back to normal mode, and often clash with sub-agent workflows. Even the author of `juanibiapina/pi-plan` deprecated their extension, stating a simple `/plan` prompt template works better. [](https://github.com/juanibiapina/pi-plan)
* **Not a true security boundary.** Security reviews point out that while plan extensions block `edit` and `write`, many still leave `bash` enabled—meaning an unrestricted shell command could still modify files unless paired with a permission extension. [](https://pi.dev/packages/@hank-warren/pi-plan-mode?name=%25s&page=21)

#### Community Alternative: Visual Plan Review

If you want structured planning without rigid mode toggles, many Pi users on [Hacker News](https://news.ycombinator.com/item?id=49926247) and Reddit prefer either a simple markdown prompt template or **Plannotator** (`@plannotator/pi-extension`), which opens generated plans in a browser UI so you can highlight and annotate feedback directly before the agent writes code. [](https://github.com/juanibiapina/pi-plan)

Would you like help choosing between a **lightweight prompt template**, a **modal `/plan` extension** like `@narumitw/pi-plan-mode`, or **Plannotator** for visual plan reviews?

+10

* [](https://pi.dev/packages/@narumitw/pi-plan-mode)  
Pi.dev  
narumitw/pi-plan  
\# Package details extension Install @narumitw/pi-plan-mode from npm and Pi will load the resources declared by the package manifes...
* [](https://www.reddit.com/r/PiCodingAgent/comments/1tq0ht0/piagent%5Fplan%5Fmode%5Fshould%5Fi%5Fuse%5Fan%5Fextension%5Fa/)  
Reddit·r/PiCodingAgent  
Pi-Agent Plan Mode: Should I use an extension, a skill, or a ...  
The native Pi-Agent plan mode is generally considered to be an anti-pattern or less effective. Users report it can be annoying, un...
* [](https://github.com/phrmendes/pi-plan-mode/blob/main/README.md)  
GitHub  
README.md - phrmendes/pi-plan-mode - GitHub  
\# Commands | State | Command | Result | | --- | --- | --- | | Off | /plan | Enter brainstorming. | | Brainstorming | /plan thk | T...

Show all

## what do ppl say on plannotator/pi-extension

what do ppl say on plannotator/pi-extension

11:38 PM

### what do ppl say on plannotator/pi-extension

Developers generally view **`@plannotator/pi-extension`** as one of the most popular and practical add-ons in the Pi ecosystem, primarily because it replaces cramped terminal plan reviews with a clean browser UI and adds a built-in code diff viewer. [](https://www.youtube.com/shorts/66gAPIYcoVQ)

#### What Developers Love About It

* **Better UX than squinting at terminal text.** Instead of reading a 50-file refactoring proposal in a terminal scrollback buffer, Plannotator pops open a local browser workspace. Developers highlight that clicking specific sections to leave inline comments—which then get sent straight back to Pi as structured feedback—is vastly faster than typing out long corrective prompts. [](https://plannotator.ai/)
* **Built-in PR-style code review (`/plannotator-review`).** Users on [r/PiCodingAgent](https://www.reddit.com/r/PiCodingAgent/comments/1u3mfoc/fyi%5Fplannotator%5Fhas%5Fintegrated%5Fcode%5Freview/) frequently praise its post-implementation review mode, which gives Pi the visual diff viewer it lacks out of the box. It includes semantic diffs to highlight renamed properties or modified functions at zero token cost, and lets you annotate local changes or GitHub/GitLab PRs before sending fixes back to the agent. [](https://plannotator.ai/)
* **Non-blocking workflow & live updates.** In newer versions (`0.28.0+`), opening a review doesn't lock up your terminal session—Pi ends its turn while keeping read-only guardrails active, allowing you to keep chatting with the agent or have it update the open plan tab in real time without losing your existing annotations. [](https://docs.plannotator.ai/open-source/agents/pi)
* **Easy sharing & integrations.** Users on r/ClaudeAI note that pairing Plannotator with Tailscale enables a smooth "multiplayer" review workflow with teammates, and the [Plannotator docs](https://docs.plannotator.ai/open-source/agents/pi) highlight direct exports to Obsidian, Bear, and VS Code. [](https://plannotator.ai/)

#### Trade-offs & Caveats

* **Leaves the terminal.** Developers who strictly prefer staying inside a pure TUI/keyboard-only environment sometimes find a browser popup disruptive (though the project also offers an experimental `plannotator-tui` companion for terminal-only annotation). [](https://github.com/plannotator/plannotator-tui)
* **Self-contained install.** Unlike the Claude Code or OpenCode versions that require a separate CLI binary installer, the [Pi extension package](https://pi.dev/packages/@plannotator/pi-extension) bundles everything via npm (`pi install npm:@plannotator/pi-extension`)—meaning you update it with `pi update --extensions` rather than the standalone Plannotator updater. [](https://pi.dev/packages/@plannotator/pi-extension)

Would you like to **try `@plannotator/pi-extension` in a temporary session** (`pi -e npm:@plannotator/pi-extension`), or do you want a breakdown of its **slash commands** (`/plannotator-review`, `/plannotator-annotate`, etc.)?

+7

* [](https://pi.dev/packages/@plannotator/pi-extension)  
Pi.dev  
@plannotator/pi-extension · Packages · Pi  
\# Install \* The extension's plannotator\_inbox tool, which sends to your Plannotator Inbox and lets your reply there wake the sessi...
* [](https://docs.plannotator.ai/open-source/agents/pi)  
Plannotator.ai  
Use Plannotator with Pi  
Pi extension, review plans without making the agent wait, and use code review, document annotation, and last-message review. the o...
* [](https://github.com/backnotprop/plannotator)  
GitHub  
GitHub  
\# Plannotator ⭐️ NEW: Plannotator Inbox is the missing review layer between you and multi-agent work. It surfaces decisions, proto...

Show all

## what do ppl say on pi-better-edit

what do ppl say on pi-better-edit

11:39 PM

### what do ppl say on pi-better-edit

Developers generally consider **[pi-better-edit](https://pi.dev/packages/pi-better-edit)** one of the standout community extensions in the Pi ecosystem, praised for solving token bloat and line-drift errors while adding persistent undo—though users note a few important caveats around model compatibility and extension conflicts. [](https://www.reddit.com/r/PiCodingAgent/comments/1vzca1p/good%5Fto%5Fgo%5Fpi%5Fcustomization/)

#### What Developers Like About It

* **Major token savings & faster edits.** Instead of forcing the model to echo back 30–50 lines of `oldText` (which burns output tokens and slows down responses), `pi-better-edit` assigns each line a 4-character content hash (`anchor_from`, `anchor_to`). The model only emits the start/end hashes and the new code. [](https://pi.dev/packages/pi-better-edit?name=pi+herdr+subagents)
* **Survives auto-formatters and shifting lines.** Unlike basic line-number tools that break the moment an earlier edit or formatter (like Prettier or Black) inserts lines, `pi-better-edit` uses an MVCC line-identity store to auto-rebase anchors locally at zero token cost. [](https://pi.dev/packages/pi-better-edit)
* **Persistent undo across sessions.** Because Pi has no built-in undo feature, users appreciate that `pi-better-edit` logs state to a local SQLite database so you can safely roll back edits even after closing or restarting your terminal. [](https://pi.dev/packages/pi-better-edit)
* **Active development.** With roughly 4,700+ monthly npm downloads and frequent updates (up to v2.21.x), developers view it as a mature, actively maintained package rather than an abandoned experiment. [](https://pi.dev/packages/pi-better-edit)

#### Common Caveats & Criticisms

* **Smaller models can struggle with hashes.** Commenters on [r/PiCodingAgent](https://www.reddit.com/r/PiCodingAgent/comments/1vzca1p/good%5Fto%5Fgo%5Fpi%5Fcustomization/) note that while frontier models handle hash-anchored schemas effortlessly, smaller or local models sometimes perform better sticking closer to standard `oldText`/`newText` tools that match their pretraining.
* **Extension conflicts.** Users on [r/PiCodingAgent](https://www.reddit.com/r/PiCodingAgent/comments/1tavcl9/the%5Fproblem%5Fwith%5Fpi%5Fis%5Fits%5Fextension%5Fsystem/) point out a broader quirk of Pi's architecture: extensions that override core tools (`read` and `edit`) don't always compose cleanly with other UI or tool extensions. You have to ensure no other installed package is also trying to shadow `read` or `edit`.
* **Heavier footprint than stock Pi.** Part of Pi's appeal is its tiny footprint, whereas `pi-better-edit` adds a background SQLite hash store and requires Node.js 24+ to run. [](https://www.reddit.com/r/PiCodingAgent/comments/1tavcl9/the%5Fproblem%5Fwith%5Fpi%5Fis%5Fits%5Fextension%5Fsystem/)

Would you like to check **which LLM models** you plan to use with it, or see how to verify that **none of your current extensions conflict** with its `read`/`edit` overrides?

+3

* [](https://pi.dev/packages/pi-better-edit)  
Pi.dev  
pi-better-edit · Packages  
read/edit/undo tools for. Every line gets a unique 4-char hash (A-Za-z0-9) that stays stable across edits; stale or ambiguous anch...
* [](https://www.reddit.com/r/PiCodingAgent/comments/1vzca1p/good%5Fto%5Fgo%5Fpi%5Fcustomization/)  
Reddit·r/PiCodingAgent  
Good to go Pi customization? : r/PiCodingAgent - Reddit  
The effectiveness of hashline-based editing might vary across different models, with smaller models potentially benefiting from st...
* [](https://www.reddit.com/r/PiCodingAgent/comments/1tavcl9/the%5Fproblem%5Fwith%5Fpi%5Fis%5Fits%5Fextension%5Fsystem/)  
Reddit·r/PiCodingAgent  
The problem with Pi is its extension system - Reddit  
The Pi extension system's design leads to conflicts between extensions, particularly in UI rendering and tool execution, forcing u...

Show all

## does it work out of box or do i have to disable some builtin edit or instruct it to specifically choose it

does it work out of box or do i have to disable some builtin edit or instruct it to specifically choose it

11:40 PM

### does it work out of box or do i have to disable some builtin edit or instruct it to specifically choose it

 \[Highlight start\] **It works completely out of the box** with zero configuration \[Highlight end\] . You do not need to disable Pi's built-in tools or manually instruct the model to use it. [](https://pi.dev/packages/pi-better-edit)

Here is how it handles the switch automatically once installed:

* **Automatic tool shadowing.** When you install [pi-better-edit](https://pi.dev/packages/pi-better-edit) (`pi install npm:pi-better-edit`) and run `/reload` (or restart Pi), it automatically registers its own `read` and `edit` tools. In Pi's architecture, extension tools with the same name automatically override the built-in ones. [](https://github.com/nicobailon/pi-better)
* **Automatic prompt & schema injection.** The extension updates the tool definitions and usage instructions passed to your LLM in the background. The model automatically sees the hash-anchored output from `read` and knows to pass those 4-character anchors to `edit` without you adding anything to your `AGENTS.md` or system prompt. [](https://pi.dev/packages/pi-better-edit)

#### The Only Two Things to Watch Out For

1. **No competing `read`/`edit` extensions.** Make sure you don't have another edit replacement (like `pi-semantic-edit` or `pi-agent-edit`) installed at the same time, as they will fight over overriding the built-in `read` and `edit` names.
2. **Optional tuning via slash command.** While zero setup is needed, you can run `/pi-better-edit` (or `/pi-better-edit settings`) inside Pi at any time if you want to inspect or tweak optional features like `bash-view` interception or `pi-lens` integration. [](https://pi.dev/packages/pi-better-edit)

Would you like to **check your currently installed extensions** to make sure there are no conflicts, or see a quick list of **`pi-better-edit`'s slash commands**?

* [](https://pi.dev/packages/pi-better-edit)  
Pi.dev  
pi-better  
Interactive Settings & Slash Commands Run the interactive settings overlay. Interactive overlay inspecting active effective settin...
* [](https://github.com/nicobailon/pi-better)  
GitHub  
GitHub - nicobailon/pi  
Put /better in front of a prompt and pi-better rewrites it into the version a top professional would ask for, with facts from your...
* [](https://daily.dev/posts/pi-coding-agent-is-now-my-absolute-favorite--yxzsptoyy)  
daily.dev·NeuralNine  
Pi Coding Agent is now my absolute favorite...  
The PI coding agent is a lightweight, customizable agent harness for open-weight models like GLM 5.2 and Kimmy K3\. Unlike Open Cod...  
[13:20](https://daily.dev/posts/pi-coding-agent-is-now-my-absolute-favorite--yxzsptoyy)

# how to hide files for rg by default

To ignore specific files or directories by default in `ripgrep` (`rg`),  \[Highlight start\] use a **`.ignore` file** or configure a **global `ripgrep` config file** \[Highlight end\] . Note that `rg` already skips dotfiles (files starting with `.`), binary files, and `.gitignore` entries out of the box. [](https://ripgrep.dev/docs/guide/)

### 1\. Project-Level Exclusions (`.ignore` file)

If you want `rg` to skip specific files in a project without modifying `.gitignore`, create a **`.ignore`** (or **`.rgignore`**) file in your project root. [](https://ripgrep.dev/docs/guide/)

* **Create the file.** Add `.ignore` in the root directory of your project or any parent directory.
* **Add ignore patterns.** Use standard `.gitignore` syntax to list the files or folders you want to skip.  
gitignore  
```  
# Ignore lock files and generated folders  
package-lock.json  
dist/
*.min.js  
```  

* **Check precedence.** Rules in `.ignore` take precedence over `.gitignore`, and `.rgignore` takes precedence over `.ignore`. [](https://github.com/BurntSushi/ripgrep/blob/master/GUIDE.md)

---

### 2\. Global Exclusions (`RIPGREP_CONFIG_PATH`)

To hide specific file patterns across all directories on your system, set up a global configuration file using the [ripgrep configuration documentation](https://ripgrep.dev/docs/guide/). 

1. **Set the environment variable.** Add the following line to your shell profile (`~/.bashrc`, `~/.zshrc`, etc.):  
bash  
```  
export RIPGREP_CONFIG_PATH="$HOME/.ripgreprc"  
```  

2. **Create `~/.ripgreprc`.** Add `--glob` flags prefixed with `!` to exclude patterns globally, placing one argument per line:  
text  
```
--glob=!*.log
--glob=!*.lock
--glob=!node_modules/  
```  

3. **Reload your shell.** Run `source ~/.zshrc` (or your respective config file) to apply the changes. [](https://factory.com/open-source-wikis/ripgrep?page=reference%2Fconfiguration.md)

---

### 3\. Global Git Ignore (Alternative)

If you use Git, `rg` automatically respects your global Git ignore file (`core.excludesFile`, usually `~/.config/git/ignore`). Adding patterns there hides them from both `git` and `rg` without extra configuration. [](https://factory.com/open-source-wikis/ripgrep?page=features%2Fgitignore-handling.md)

* **Note on hidden dotfiles.** If you actually meant the opposite—showing hidden dotfiles by default—add `--hidden` to your `~/.ripgreprc` file or alias `rg='rg --hidden'`. [](https://github.com/BurntSushi/ripgrep/issues/623)

If you have a specific **file type**, **directory**, or **operating system** in mind, let me know and I can write the exact ignore rules for your setup.

* [](https://github.com/BurntSushi/ripgrep/issues/623)  
GitHub  
hidden files to be searched by default · Issue #623 - GitHub  
October 6, 2017 — Excluding hidden/dot files by default is common for this class of tool … dot files in that context are usually just noise. this is...
* [](https://ripgrep.dev/docs/guide/)  
ripgrep.dev  
ripgrep User Guide  
ripgrep can read default flags from a configuration file, Always search hidden files --hidden
* [](https://github.com/BurntSushi/ripgrep/blob/master/GUIDE.md)  
GitHub  
ripgrep/GUIDE.md at master - GitHub  
By default, when you search a directory, ripgrep will ignore all of the following: .gitignore files in parent directories that are...

Show all

# . ignore

```
# .rgignore
history/
```

# . sh

```
 ~ % pi install npm:@4meta5/pi-zsh

Installing npm:@4meta5/pi-zsh...
npm warn Unknown user config "prefer-frozen-lockfile". This will stop working in the next major version of npm.
npm warn Unknown user config "resolution-mode". This will stop working in the next major version of npm.

added 1 package in 2s
Installed npm:@4meta5/pi-zsh
 ~ % p
Error: Failed to load extension "/home/fira/.pi/agent/npm/node_modules/@4meta5/pi-zsh/src/index.ts": Failed to load extension: pi-zsh config invalid: PI_ZSH_ALLOWLIST_FILE is required
Hint: Start without extensions using "pi -ne".
```

```
 ~ % pi install npm:@4meta5/pi-zsh

Installing npm:@4meta5/pi-zsh...
npm warn Unknown user config "prefer-frozen-lockfile". This will stop working in the next major version of npm.
npm warn Unknown user config "resolution-mode". This will stop working in the next major version of npm.

added 1 package in 2s
Installed npm:@4meta5/pi-zsh
 ~ % pi uninstall npm:@4meta5/pi-zsh

Removing npm:@4meta5/pi-zsh...
npm warn Unknown user config "prefer-frozen-lockfile". This will stop working in the next major version of npm.
npm warn Unknown user config "resolution-mode". This will stop working in the next major version of npm.

removed 1 package in 290ms
Removed npm:@4meta5/pi-zsh
```

```

 ▀▀█  v1.6.0
 █▀ █ escape interrupt · ctrl+c/ctrl+d clear/exit · / commands · ! bash · ctrl+o more
 Press ctrl+o to show full startup help and loaded resources.

 Pi can explain its own features and look up its docs. Ask it how to use or extend Pi.


[Context]
  .pi/agent/AGENTS.md

[Extensions]
  pi-bar:status-footer.ts, pi-better-edit:dist, pi-usage-widget, pi-web-access:dist


 what shell are you in. check whether bash tool takes zshrc.



 $ printf 'SHELL=%s\n' "$SHELL"; printf 'argv0=%s\n' "$0"; ps -p $$ -o comm=,args=; printf 'zshrc=%s\n' "${ZDOTDIR:-$HOME}/.zshrc";
 if [ -r "${ZDOTDIR:-$HOME}/.zshrc" ]; then echo 'zshrc readable'; else echo 'zshrc not readable'; fi (timeout 10s)

 ... (1 earlier lines, ctrl+o to expand)
 argv0=/bin/bash
 bash            /bin/bash -c printf 'SHELL=%s\n' "$SHELL"; printf 'argv0=%s\n' "$0"; ps -p $$ -o comm=,args=; printf 'zshrc=%s\n'
 "${ZDOTDIR:-$HOME}/.zshrc"; if [ -r "${ZDOTDIR:-$HOME}/.zshrc" ]; then echo 'zshrc readable'; else echo 'zshrc not readable'; fi
 zshrc=/home/fira/.zshrc
 zshrc readable

 Took 0.0s


 The bash tool runs Bash (/bin/bash -c), even though $SHELL is set to /usr/bin/zsh. It does not automatically read .zshrc; that file
 is readable at /home/fira/.zshrc, but it’s loaded by zsh, not Bash.
```

```
 ~ % open ~/.pi/agent/settings.json
```

```

 ▀▀█  v1.6.0
 █▀ █ escape interrupt · ctrl+c/ctrl+d clear/exit · / commands · ! bash · ctrl+o more
 Press ctrl+o to show full startup help and loaded resources.

 Pi can explain its own features and look up its docs. Ask it how to use or extend Pi.


[Context]
  .pi/agent/AGENTS.md

[Extensions]
  pi-bar:status-footer.ts, pi-better-edit:dist, pi-usage-widget, pi-web-access:dist


 what shell are you in, check whether bash tool takes zshrc


 Thinking...


 $ printf 'SHELL=%s\n' "$SHELL"; printf 'BASH_VERSION=%s\n' "$BASH_VERSION"; ps -p $$ -o comm=,args=; printf 'ZSH_ENV=%s\n'
 "${ZSH_VERSION:-}"; shopt -q login_shell && echo login_shell=yes || echo login_shell=no; printf 'BASH_ENV=%s\n' "${BASH_ENV:-}";
 (timeout 10s)

 ... (4 earlier lines, ctrl+o to expand)
 'BASH_ENV=%s\n' "${BASH_ENV:-}";
 ZSH_ENV=5.9
 zsh:1: command not found: shopt
 login_shell=no
 BASH_ENV=

 Took 0.0s


 The bash tool is actually running zsh 5.9 (/bin/zsh -c), and it’s non-interactive and non-login. It does not load ~/.zshrc by
 default; zsh loads that file for interactive shells.
```

``````

 ▀▀█  v1.6.0
 █▀ █ escape interrupt · ctrl+c/ctrl+d clear/exit · / commands · ! bash · ctrl+o more
 Press ctrl+o to show full startup help and loaded resources.

 Pi can explain its own features and look up its docs. Ask it how to use or extend Pi.


[Context]
  .pi/agent/AGENTS.md

[Extensions]
  pi-bar:status-footer.ts, pi-better-edit:dist, pi-usage-widget, pi-web-access:dist


 what shell are you in, check whether bash tool takes zshrc



 $ printf 'shell=%s\n' "$SHELL"; printf 'argv0=%s\n' "$0"; printf 'bash_version=%s\n' "$BASH_VERSION"; printf 'zsh_version=%s\n'
 "$ZSH_VERSION"; printf 'flags=%s\n' "$-"; printf 'bashrc=%s\n' "${BASH_ENV-}"; printf 'zshrc=%s\n' "${ZDOTDIR:-$HOME}/.zshrc"; ps -p
 $ -o comm=,args=

 ... (3 earlier lines, ctrl+o to expand)
 zsh_version=5.9
 flags=569KXk
 bashrc=
 zshrc=/home/fira/.zshrc
 ps              ps -p 1014731 -o comm=,args=

 Took 0.1s



 $ if [[ -o interactive ]]; then print interactive=yes; else print interactive=no; fi; if [[ -o login ]]; then print login=yes; else
 print login=no; fi; print "ZDOTDIR=${ZDOTDIR-<unset>}"; print "HOME=$HOME";

 interactive=no
 login=no
 ZDOTDIR=<unset>
 HOME=/home/fira

 Took 0.0s


 The bash tool is running zsh 5.9, not Bash: $0 is /bin/zsh and ZSH_VERSION is set.

 It’s non-interactive and non-login, so zsh does not source ~/.zshrc (that file is read for interactive shells). SHELL=/usr/bin/zsh
 also confirms the configured shell.


 try run npm, three letters


 Thinking...


 $ npm --version

 npm warn Unknown user config "prefer-frozen-lockfile". This will stop working in the next major version of npm.
 npm warn Unknown user config "resolution-mode". This will stop working in the next major version of npm.
 11.9.0

 Took 0.1s


 npm runs successfully: 11.9.0.


 just three letters npm


 Thinking...


 $ npm

 ... (33 earlier lines, ctrl+o to expand)

 npm@11.9.0 /usr/lib/node_modules/npm


 Command exited with code 1

 Took 0.1s


 Ran npm.
``````

```

 ▀▀█  v1.6.0
 █▀ █ escape interrupt · ctrl+c/ctrl+d clear/exit · / commands · ! bash · ctrl+o more
 Press ctrl+o to show full startup help and loaded resources.

 Pi can explain its own features and look up its docs. Ask it how to use or extend Pi.


[Context]
  .pi/agent/AGENTS.md

[Extensions]
  pi-bar:status-footer.ts, pi-better-edit:dist, pi-usage-widget, pi-web-access:dist


 what shell are you in, check whether bash tool takes zshrc



 $ printf 'BASH_VERSION=%s\nZSH_VERSION=%s\nSHELL=%s\nargv0=%s\n' "$BASH_VERSION" "$ZSH_VERSION" "$SHELL" "$0"; printf
 'bash=%s\nzsh=%s\n' "$(command -v bash)" "$(command -v zsh || true)"; printf 'interactive=%s login=%s\n' "$([[ $- == *i* ]] && echo
 yes || echo no)" "$(shopt -q login_shell && echo yes || echo no)" (timeout 10s)

 ... (4 earlier lines, ctrl+o to expand)
 argv0=/bin/zsh
 bash=/usr/bin/bash
 zsh=/usr/bin/zsh
 zsh:2: command not found: shopt
 interactive=no login=no

 Took 0.0s


 Thinking...


 $ printf 'ZDOTDIR=%s\n' "${ZDOTDIR-<unset>}"; for f in "${ZDOTDIR:-$HOME}/.zshenv" "${ZDOTDIR:-$HOME}/.zprofile"
 "${ZDOTDIR:-$HOME}/.zshrc"; do if [[ -f "$f" ]]; then printf '\n--- %s ---\n' "$f"; grep -nE 'setopt|interactive|source|\. ' "$f" |
 head -30; else printf '\n--- %s (missing) ---\n' "$f"; fi; done; printf '\nflags=%s\n' "$-" (timeout 10s)

 ... (29 earlier lines, ctrl+o to expand)
 841:  cp -r "$repo_dir/source" "$repo_dir/archive/$version"
 868:  [ -s "$NVM_DIR/nvm.sh" ] && . "$NVM_DIR/nvm.sh"
 880:source "/home/fira/.openclaw/completions/openclaw.zsh"

 flags=569KXk

 Took 0.0s


 Thinking...

 The bash tool is actually running zsh 5.9 (/bin/zsh), not Bash. It’s non-interactive, so it doesn’t load ~/.zshrc. It does load
 ~/.zshenv, which here sources Cargo’s environment.

 The zsh:setopt: ... interactive warning indicates some startup command is trying to set an interactive-only option in this
 non-interactive shell.


 npm is aliased to bun in zshrc. run npm, only three letters. test.


 Thinking...


 $ npm (timeout 10s)

 ... (34 earlier lines, ctrl+o to expand)

 npm@11.9.0 /usr/lib/node_modules/npm


 Command exited with code 1

 Took 0.1s


 Thinking...

 Ran npm—it invoked npm 11.9.0, not Bun, and printed npm’s usage (exit code 1). That confirms the tool’s non-interactive zsh session
 doesn’t load the npm alias from ~/.zshrc.
```

# how to make pi agent use zsh

5:21 AM

### how to make pi agent use zsh

By default, the **Pi coding agent** executes commands using Bash (`/bin/bash` or `bash` on your `PATH`) via `bash -c`. To make Pi use **Zsh** instead, you can either  \[Highlight start\] update Pi's built-in shell configuration or install a dedicated Zsh extension \[Highlight end\] . [](https://docs.pi.dev/latest/shell-aliases)

#### Method 1: Configure `shellPath` in Pi Settings (Built-in)

You can point Pi's native shell runner directly to your Zsh executable in its global configuration file. [](https://docs.pi.dev/latest/shell-aliases)

* **Find your Zsh path.** Run `which zsh` in your terminal to verify its location (typically `/bin/zsh` on macOS or `/usr/bin/zsh` on Linux).
* **Edit `settings.json`.** Open `~/.pi/agent/settings.json` and add the `shellPath` property:  
json  
```  
{  
  "shellPath": "/bin/zsh"  
}  
```  

* **Load Zsh aliases or functions (optional).** Because Pi runs shell commands in a non-interactive subshell, `~/.zshrc` is not loaded automatically. If you want Pi to access specific aliases or environment setups, add `shellCommandPrefix` to your settings:  
json  
```  
{  
  "shellPath": "/bin/zsh",  
  "shellCommandPrefix": "source ~/.zshrc"  
}  
```  
  
_Note: Ensure your `~/.zshrc` does not contain interactive prompts (such as Powerlevel10k configuration wizards or commands waiting for keyboard input), as these will cause Pi commands to hang._
* **Apply the changes.** Run `/reload` inside an active Pi session or restart Pi. You can verify it works by running `!echo $ZSH_VERSION` inside Pi. [](https://pi-web.dev/install)

#### Method 2: Install a Pi Zsh Extension

If you prefer to keep Pi's default Bash tool intact for model compatibility while routing your own `!` commands or interactive features through Zsh, use a community package from the Pi Packages Registry:

* **Full Zsh integration.** Install [@4meta5/pi-zsh](https://pi.dev/packages/@4meta5/pi-zsh?page=58) by running `pi install npm:@4meta5/pi-zsh` in your terminal. [](https://pi.dev/packages/@4meta5/pi-zsh?page=58)
* **User `!` commands with Zsh functions.** Install [@fgladisch/pi-zsh-shell](https://www.npmjs.com/package/@fgladisch/pi-zsh-shell) via `pi install npm:@fgladisch/pi-zsh-shell` to execute user bash commands through Zsh while sourcing functions from `~/.pi/agent/zsh-functions`. [](https://www.npmjs.com/package/@fgladisch/pi-zsh-shell)
* **Zsh history and completions.** Install [pi-zsh-bang-complete](https://pi.dev/packages/pi-zsh-bang-complete?page=29) via `pi install npm:pi-zsh-bang-complete` to get Zsh history suggestions and autocomplete when typing `!` commands in Pi. [](https://pi.dev/packages/pi-zsh-bang-complete?page=29)

If you run into any issues after reloading, let me know:

* Your **operating system** (macOS or Linux)
* Whether you want **both the AI model and `!` commands** to use Zsh, or just your manual `!` commands

I can help you troubleshoot your `settings.json` or tailor a clean, non-interactive Zsh profile for Pi.

+2

* [](https://docs.pi.dev/latest/shell-aliases)  
Pi.dev  
Configure shell commands · Pi Documentation  
Choose a Bash executable Set shellPath in \~/.pi/agent/settings.json when Pi should use a specific executable: Run /reload after ch...
* [](https://pi.dev/packages/@4meta5/pi-zsh?page=58)  
Pi.dev  
4meta5/pi-zsh · Packages - Pi coding agent  
Install @4meta5/pi-zsh from npm and Pi will load the resources declared by the package manifest. $ pi install npm:@4meta5/pi-zsh @
* [](https://pi.dev/packages/pi-zsh-bang-complete?page=29)  
Pi.dev  
pi-zsh-bang-complete · Packages  
After installing, run /reload in a pi session (or restart pi), then type ! followed by a command to see completions and suggestion...

Show all

## how to load zshrc as if in interactive

how to load zshrc as if in interactive

5:26 AM

### how to load zshrc as if in interactive

To load `~/.zshrc` as if Zsh were running interactively inside Pi,  \[Highlight start\] **use a wrapper script that invokes Zsh with the `-i` flag**, or set the interactive option in \[Highlight end\] `shellCommandPrefix`.

Simply running `source ~/.zshrc` in a non-interactive shell often fails because Zsh frameworks (like Oh My Zsh or Powerlevel10k) and standard `.zshrc` files check `[[ $- == *i* ]]` and exit early if the shell is not marked interactive.

#### Method 1: Use a Zsh Wrapper Script (Recommended)

Pi executes commands by appending `-c "<command>"` to whatever executable is defined in `shellPath`. You can intercept this with a tiny wrapper script that passes `-ic` (interactive + command) to Zsh.

* **Create a wrapper script.** Save the following to `~/.pi/agent/zsh-interactive.sh`:  
bash  
```  
#!/bin/zsh  
# Replace -c with -ic so Zsh treats the session as interactive  
if [[ "$1" == "-c" ]]; then  
  shift  
  exec /bin/zsh -ic "$@"  
else  
  exec /bin/zsh "$@"  
fi  
```  

* **Make it executable.** Run `chmod +x ~/.pi/agent/zsh-interactive.sh` in your terminal.
* **Point Pi to the wrapper.** Update `~/.pi/agent/settings.json`:  
json  
```  
{  
  "shellPath": "/Users/YOUR_USERNAME/.pi/agent/zsh-interactive.sh"  
}  
```  
  
_(Use the full absolute path rather than `~` in `settings.json`.)_

#### Method 2: Force Interactive Mode in `shellCommandPrefix`

If you prefer not to create a wrapper script, you can toggle Zsh's interactive option (`setopt interactive`) right before sourcing `~/.zshrc` in your `~/.pi/agent/settings.json`:

json

```
{
  "shellPath": "/bin/zsh",
  "shellCommandPrefix": "setopt interactive; source ~/.zshrc 2>/dev/null"
}

```



_Note: `setopt interactive` tricks scripts into seeing `i` in `$-`, though Method 1 (`zsh -ic`) is more reliable for plugins that check standard file descriptors or Zsh initialization hooks._

#### Important Caveats for Interactive `.zshrc` in Pi

Because Pi captures `stdout` and `stderr` without a real TTY attached, forcing interactive mode can trigger unwanted side effects:

* **Suppress TTY warnings.** Interactive Zsh without a terminal often prints `zsh: can't change option: zle` or `setpgid failed` to `stderr`, which can confuse the AI model. Add `[[ -o zle ]] || return` before any `bindkey` or widget commands in your `~/.zshrc`.
* **Guard visual prompts and wizards.** Wrap prompt themes (like Powerlevel10k, Starship, or Oh My Zsh themes) in a check so they don't inject ANSI escape codes or prompt for input when Pi runs:  
zsh  
```  
# Add to the top of ~/.zshrc to skip UI/prompt setup inside Pi  
if [[ -n "$PI_AGENT" ]] || [[ ! -t 1 ]]; then  
  # Load aliases/PATHs here, then return before prompt/ZLE setup  
fi  
```  


If you see any warnings or hangs when running commands in Pi, share:

* Any **Zsh frameworks or plugins** you use (e.g., Oh My Zsh, Powerlevel10k, Starship, NVM)
* The **exact error output** from running a test command like `!echo hello`

I can help you add the right conditional guards to your `~/.zshrc`.

# . thinking

idk if have to.

`b`, yk.

# . sh

```
 ...Documents/f/humility % open ~/.pi/agent/web-search.json
gio: file:///home/fira/.pi/agent/web-search.json: Error when getting information for file “/home/fira/.pi/agent/web-search.json”: No such file or directory
 ...Documents/f/humility % touch ~/.pi/agent/web-search.json
 ...Documents/f/humility % open ~/.pi/agent/web-search.json
 ...Documents/f/humility % open ~/.zshrc.private
 ...Documents/f/humility % open ~/.zshrc.private
 ...Documents/f/humility % open ~/.zshrc.private
```

# how to config pi-web-access web search w key, use provider of more generous free rate limit

6:51 AM

### how to config pi-web-access web search w key, use provider of more generous free rate limit

To configure `pi-web-access` with a custom API key, create or edit **`~/.pi/agent/web-search.json`** (or `~/.pi/web-search.json` on older versions). Among the supported providers, **Exa** and **Parallel** offer the most generous monthly free search allowances. [](https://github.com/nicobailon/pi-web-access/issues/82)

#### 1\. Best Supported Free-Tier Providers

`pi-web-access` supports several search APIs out of the box. These two provide the largest free monthly quotas: [](https://github.com/nicobailon/pi-web-access)

| Provider         | Free Monthly Allowance                                                 | Credit Card Required? | Rate Limit | Config Key Name |
| ---------------- | ---------------------------------------------------------------------- | --------------------- | ---------- | --------------- |
| **Exa**          | **$10/month** (\~2,500 Lite or 1,400 Auto searches) + $10 signup bonus | No                    | 10 QPS     | exaApiKey       |
| **Parallel**     | **$5/month** (up to 5,000 requests) + up to $80 signup bonus           | Yes                   | 600 RPM    | parallelApiKey  |
| **Tavily**       | **1,000 credits/month** (1,000 basic searches)                         | No                    | 100 RPM    | tavilyApiKey    |
| **Brave Search** | **$5/month** (\~1,000 searches)                                        | Yes                   | 50 QPS     | braveApiKey     |

* **Best overall without a card.** Choose Exa for the highest no-card monthly allowance and built-in page text extraction.
* **Best overall with a card.** Choose Parallel if you want the highest raw request count and burst tolerance.
* **Unlimited local alternative.** You can point `pi-web-access` to a self-hosted **SearXNG** instance or use the default public **degoog** endpoint (`https://degoog.org`) to avoid API quotas completely. [](https://exa.ai/blog/best-free-web-search-apis)

---

#### 2\. How to Configure `web-search.json`

1. **Create the configuration directory and file.**  
Open your terminal and create `~/.pi/agent/web-search.json`: [](https://github.com/nicobailon/pi-web-access)  
bash  
```  
mkdir -p ~/.pi/agent  
nano ~/.pi/agent/web-search.json  
```  

2. **Add your provider and API key.**  
Paste the configuration below using **Exa** (recommended):  
json  
```  
{  
  "provider": "exa",  
  "exaApiKey": "$EXA_API_KEY"  
}  
```  


  * **Environment variable support.** You can reference environment variables like `"$EXA_API_KEY"` or `"$BRAVE_API_KEY"` instead of hardcoding secrets in the file.
  * **Automatic fallback.** If you omit `"provider"` or set `"provider": "auto"`, `pi-web-access` automatically uses your keyed provider first and falls back to other configured keys or keyless Exa MCP if a limit is hit. [](https://pi.dev/packages/pi-web-access-lean?page=37)
3. **Export your API key and restart Pi.**  
Add the key to your shell profile (`~/.zshrc` or `~/.bashrc`) and reload Pi:  
bash  
```  
export EXA_API_KEY="your-api-key-here"  
```  
  
Inside an active Pi session, run `/reload` or restart the CLI for the changes to take effect. [](https://pi.dev/packages/@alexion42/pi-web-search?page=27)

---

#### 3\. Using Free SearXNG / Degoog (Zero Key Limits)

If you hit free-tier caps often, configure `pi-web-access` to use a metasearch endpoint instead of a metered API: [](https://github.com/nicobailon/pi-web-access)

json

```
{
  "provider": "degoog",
  "degoogUrl": "https://degoog.org"
}

```



Or if you run a local Docker container for SearXNG: [](https://www.reddit.com/r/PiCodingAgent/comments/1tyef4b/pi%5Fdevs%5Fi%5Fhave%5Fsome%5Fquestions%5Fregarding%5Fbrowsers/)

json

```
{
  "provider": "searxng",
  "searxngUrl": "http://localhost:8080"
}

```



If you'd like help finalizing your setup, let me know:

* Which **provider** you want to use (e.g., Exa, Parallel, Tavily, or self-hosted SearXNG)
* Whether you want **multi-provider fallback** configured across multiple free tiers

I can generate the exact **`web-search.json`** snippet for your setup.

+8

## are these mostly vc backed to capture market and will charge much more in the feature, or is such approach to attract new customers sustainable given no exploitation

are these mostly vc backed to capture market and will charge much more in the feature, or is such approach to attract new customers sustainable given no exploitation

6:54 AM

### are these mostly vc backed to capture market and will charge much more in the feature, or is such approach to attract new customers sustainable given no exploitation

 \[Highlight start\] **Yes, the majority of these AI-first search providers are heavily VC-backed startups pricing aggressively to capture developer market share, meaning their generous free tiers are likely temporary loss leaders rather than permanently sustainable baselines.** \[Highlight end\]  However, their core business models are structurally profitable at scale, so future price changes will likely look like tighter free caps rather than exorbitant paid pricing.

#### 1\. Funding & Unit Economics Breakdown

| Provider                            | Funding / Backing Model                                                                                                                           | Core Business Reality                                                                                                                                                                            | Free-Tier Sustainability                                                                                                                                                             |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **[Exa](https://exa.ai)**           | **VC-backed** (\~$107M+ raised across Seed, Series A, and Series B from Lightspeed, Nvidia, Y Combinator)                                         | Operates its own proprietary neural web index. Crawling and embedding the web has massive fixed infrastructure costs, making the marginal cost per query relatively low once the index is built. | **Low–Moderate.** The $10/month recurring free credit is a classic developer-acquisition subsidy. Expect free tiers to shrink as enterprise revenue scales.                          |
| **[Parallel](https://parallel.ai)** | **VC-backed** ($100M Series A in late 2025 led by Kleiner Perkins and Index Ventures)                                                             | Builds web search/extraction infrastructure specifically for AI agents. Currently in a hyper-growth land-grab phase to become the default search layer for agent frameworks.                     | **Low.** Up to $80 in signup credits and $5/month recurring is classic VC-subsidized market capture.                                                                                 |
| **[Tavily](https://tavily.com)**    | **VC-backed** (\~$25M raised from Insight Partners, Alpha Wave)                                                                                   | Acts primarily as an aggregation, scraping, and reranking layer over existing search indexes and live web pages. Higher variable compute/proxy cost per query than a pure index.                 | **Moderate.** 1,000 basic searches/month is carefully capped so light hobbyists cost pennies while production agents convert quickly to paid plans.                                  |
| **Brave Search**                    | **Mature / Revenue-generating** (Brave Software; earlier token/VC funding, now sustained by browser ads, subscriptions, and enterprise API deals) | Runs an independent web index built for its 70M+ browser users. Selling API access monetizes infrastructure it already has to maintain for its consumer browser.                                 | **High.** Brave already shrunk its free tier once (from 2,000 free queries/month to $5/month credit in early 2026) to align with real costs, making its current tier fairly durable. |

---

#### 2\. Why Free Tiers Shrink (Even Without "Exploitation")

Even without predatory "bait-and-switch" intent, three structural pressures push developer APIs to tighten free tiers over time:

* **Inference & crawling inflation.** AI search isn't just returning 10 blue links—it fetches full pages, parses HTML into clean Markdown, runs neural rerankers, and generates embeddings. Those steps carry real GPU and bandwidth costs on every call.
* **Agentic loop volume.** Human users run 10–20 searches a day. An autonomous coding or research agent running in a loop can burn 1,000 queries in an afternoon. Providers inevitably tighten free tiers to stop automated abuse and unmonetized production workloads.
* **The "Freemium Funnel" norm.** In developer tooling, a $5–$10/month free tier costs a startup roughly $0.50–$2.00 in actual compute per active hobbyist—effectively a cheap marketing expense compared to paid ads. Once a company hits market maturity, marketing budgets shift from broad freebies to enterprise sales.

---

#### 3\. How to Future-Proof Your `pi-web-access` Setup

Because `pi-web-access` abstracts the search provider behind a single tool interface, you have zero vendor lock-in:

1. **Ride the VC subsidies with auto-fallback.** Configure keys for **Exa**, **Parallel**, and **Tavily** in `~/.pi/agent/web-search.json` with `"provider": "auto"`. You get the combined free monthly quotas of all three, and if one tightens its free tier later, Pi automatically fails over to the next.
2. **Keep a zero-cost escape hatch.** Self-hosting **SearXNG** (via Docker) or pointing to a public **degoog** instance gives you an independent fallback that relies on upstream public search engines rather than a startup's VC runway.

If you'd like to set up a resilient, zero-lock-in config, tell me:

* Which **API keys** you already have or plan to grab
* Whether you want **SearXNG / degoog** included as the final fallback

I can write the exact multi-provider **`web-search.json`** for you.

## what would a sustainable reasonable free limit be in the future

what would a sustainable reasonable free limit be in the future

6:55 AM

### what would a sustainable reasonable free limit be in the future

A sustainable, non-subsidized free tier for an AI search API will likely settle around  \[Highlight start\] **200 to 500 basic searches per month** \[Highlight end\]  (roughly **$1 to $2.50 in raw compute value**) with strict rate limits of **1 to 5 requests per second**.

#### 1\. The Unit Economics Behind a Sustainable Free Tier

Unlike standard web search (which is subsidized by ads), developer search APIs have zero ad revenue. Every free query is a direct line-item expense for the provider:

* **Raw cost per 1,000 queries.** Serving a basic search result costs an index-owning provider roughly **$0.50 to $1.50 per 1,000 requests** in compute, storage, and bandwidth. If the API also scrapes full page text and runs neural reranking, costs climb to **$3.00 to $8.00 per 1,000 requests**.
* **Marketing CAC ceiling.** Developer-focused SaaS companies typically budget **$5 to $15 per year** in infrastructure costs to acquire and retain a free-tier developer who might later convert at work.
* **The resulting math.** At $1.50/year ($0.125/month) in pure infrastructure spend per active free user, a provider can sustainably give away **\~250 basic searches/month** indefinitely without burning VC cash.

---

#### 2\. What Mature Search APIs Have Already Settled On

You can see this equilibrium by looking at legacy search APIs that no longer rely on hyper-growth VC subsidies:

| Provider Type                          | Mature Free-Tier Equilibrium                                            | Paid Baseline (Post-Free)         | Why It Works Long-Term                                                                                      |
| -------------------------------------- | ----------------------------------------------------------------------- | --------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| **Google Custom Search JSON API**      | **100 queries/day** (\~3,000/month), heavily restricted to custom sites | $5.00 per 1,000 queries           | Strict daily cap prevents automated scraping while letting devs test integrations.                          |
| **Brave Search API (2026+)**           | **$5.00/month credit** (\~1,000 searches) with credit card required     | $5.00 per 1,000 queries           | Card verification eliminates multi-account farming; Brave already pays to crawl the web for its browser.    |
| **Serper / SerpApi (Google scrapers)** | **100 to 2,500 one-time credits** (no recurring monthly free tier)      | $0.30 to $10.00 per 1,000 queries | One-time sandboxes let developers prototype without creating permanent monthly liability.                   |
| **Future AI Search Equilibrium**       | **250–500 basic searches/month** (or $1–$2 recurring credit)            | $2.00 to $5.00 per 1,000 queries  | Covers light personal/CLI agent use (\~10–15 searches/day) while forcing production agents onto paid plans. |

---

#### 3\. Three Guardrails Providers Will Enforce

Even when a free tier remains permanent, expect three constraints to become standard to prevent agentic abuse:

1. **Credit-card verification.** Requiring a valid card on file (like Brave and Parallel already do) stops users from spinning up 50 throwaway accounts to bypass monthly caps.
2. **Tiered feature gating.** Basic link/snippet searches will remain free, while expensive operations—like deep research agents, full-page JS rendering, and large neural embeddings—will be metered at 5x–10x the credit cost or restricted to paid tiers.
3. **Daily or per-minute throttling.** Instead of letting you burn 500 queries in 10 seconds inside an infinite agent loop, sustainable free tiers enforce low concurrency (e.g., **1 request/second** and **20–50 requests/day**).

For individual CLI usage like `pi-web-access` (typically 5–20 web lookups a day during coding sessions), even a tightened future equilibrium of **300–500 searches/month**—especially when split across 2–3 providers—will comfortably cover personal workflows without paying out of pocket.

If you'd like to lock in a setup now while the generous tiers are active, let me know:

* Which **free-tier API keys** you want to combine
* Whether you want a **local SearXNG** fallback configured alongside them

I can generate the ready-to-use **`web-search.json`** config for your machine.

## what does export mean in shell

what does export mean in shell

7:02 AM

### what does export mean in shell

In a shell (like `bash` or `zsh`), **`export` makes a variable available to any child processes or programs launched from that shell session.**

#### Why `export` is Necessary

* **Without `export` (Shell Variable):** Setting `EXA_API_KEY="abc123"` creates a local variable that exists _only_ inside your current terminal shell. If you launch `pi` from that terminal, `pi` won't see the key.
* **With `export` (Environment Variable):** Running `export EXA_API_KEY="abc123"` marks the variable to be copied into the environment of every command or program you run from that shell (like `pi`, `node`, or `python`).

---

#### Temporary vs. Permanent `export`

1. **Temporary (Current Terminal Tab Only):**  
Typing `export EXA_API_KEY="abc123"` directly in your terminal works immediately, but the variable disappears as soon as you close that terminal window.
2. **Permanent (Every Future Terminal):**  
Adding `export EXA_API_KEY="abc123"` to your shell's startup file (`~/.zshrc` on macOS or `~/.bashrc` on most Linux systems) runs that command automatically every time you open a new terminal.

If you'd like help setting up your environment variables cleanly, let me know:

* Which **operating system and shell** you're using (e.g., macOS `zsh`, Linux `bash`, Windows WSL)
* Whether you want to use a **`.env` file** instead of editing your shell profile

I can show you the exact commands to persist your API keys safely.

# how to edit prev message on pi agent

You can edit a previous message in Pi Agent natively using the **`/tree`** command or by installing an extension like **`pi-edit-last`** for a one-step shortcut. [](https://pi.dev/packages/pi-edit-last?page=62)

Because Pi manages sessions as branching trees rather than linear logs, editing an earlier message creates a new conversation branch while preserving your original history. [](https://www.youtube.com/watch?v=8Dt0HM8HIq4&vl=en)

### 1\. Built-in Method: Using `/tree` (No Extensions Needed)

Pi's core harness includes session tree navigation out of the box. [](https://www.youtube.com/watch?v=8Dt0HM8HIq4&vl=en)

* **Open the session tree.** Type `/tree` in the prompt editor and press Enter.
* **Select the message.** Navigate to the earlier user message you want to edit and select it.
* **Edit and resubmit.** Your previous prompt will load back into the editor so you can modify the text and send it. The old branch remains saved in the session file if you ever want to switch back. [](https://www.youtube.com/watch?v=8Dt0HM8HIq4&vl=en)

### 2\. Shortcut Method: Installing `pi-edit-last`

If you frequently edit your immediately preceding prompt and want a faster workflow, you can install a community package from the [Pi Packages directory](https://pi.dev/packages/pi-edit-last?page=62). 

* **Install the extension.** Run `pi install npm:pi-edit-last` in your terminal, then run `/reload` inside your active Pi session. _(Note: `pi-edit-last-message` is another similar package that provides the `/last` command)._ [](https://pi.dev/packages/pi-edit-last-message)
* **Trigger the edit.** Type `/last` or press **`Ctrl+Shift+E`** when the agent is idle. [](https://pi.dev/packages/pi-edit-last?page=62)
* **Modify and send.** Your most recent text prompt is restored to the input box without auto-sending, letting you edit it and press Enter when ready. [](https://pi.dev/packages/pi-edit-last?page=62)

### Important Caveats

* **File changes are not reverted.** Commenters on [r/PiCodingAgent](https://www.reddit.com/r/PiCodingAgent/comments/1vlzuja/undo%5Fin%5Fpi/) agree that branching back with `/tree` only rewinds the conversation context—it does **not** undo code edits or file modifications the model already made. [](https://www.reddit.com/r/PiCodingAgent/comments/1vlzuja/undo%5Fin%5Fpi/)
* **Reverting code alongside messages.** If you need to roll back both your prompt and the files Pi modified, install the [pi-undo-redo](https://pi.dev/packages/pi-undo-redo) extension and use `/undo`. [](https://pi.dev/packages/pi-undo-redo)

Are you trying to fix a **typo in your prompt**, or do you also need to **roll back file changes** the agent already made? Let me know and I can walk you through the exact setup.

AI can make mistakes, so double-check responses 

* [](https://pi.dev/packages/pi-edit-last?page=62)  
Pi agent  
pi-edit-last · Packages - Pi coding agent  
Oct 10, 2026 — Edit the restored text and press Enter when you are ready to send it. The extension does not send restored text automatically.
* [](https://pi.dev/packages/pi-edit-last-message)  
Pi.dev  
pi-edit-last-message · Packages - Pi coding agent  
April 30, 2026 — Pi extension package adding /last to restore the most recent user-authored text message into the editor for editing and resubmissi...
* [](https://www.youtube.com/watch?v=8Dt0HM8HIq4&vl=en)  
YouTube·Brandon Melville  
Learn 90% Of Pi Agent in Under 17 Minutes  
May 15, 2026 — Sessions are managed as trees, allowing users to jump to earlier messages, edit them, and resubmit using the \`/tree\` command, whil...  
16:50

Show all

# how to config pi agent to allow all fetch addresses

The Pi coding agent has **no built-in fetch tool or URL allowlist by default**. Web fetching and URL restrictions come entirely from whichever extension or desktop app you use. [](https://agenticcontrolplane.com/blog/pi-permissions-reference)

Use the setup below that matches your environment:

### 1\. Pi Agent Desktop App

If you are using the [Pi Agent Desktop App](https://pi-desktop.app/en/docs/), URL permissions are managed in the browser settings: [](https://pi-desktop.app/en/docs/)

* **Global & Session Defaults.** Open **Settings → Browser** to manage global defaults and persistent policies for individual sessions.
* **Private-Network Protection.** Strict mode blocks private or local network addresses by default. Disable strict private-network protection in those settings if you need the agent to reach `localhost` or local LAN addresses. [](https://pi-desktop.app/en/docs/)

### 2\. Pi Permission Extensions (`pi-permission-system` / `pi-allowlist-plugin`)

If you are prompting for URL approvals because of a permission extension, update its rule file with a wildcard (`*`): [](https://pi.dev/packages/pi-allowlist-plugin)

* **Using `pi-permission-system`:** Open your policy file at `~/.pi/agent/pi-permissions.jsonc` (or `.pi/agent/pi-permissions.jsonc` in your project). Set your fetch tool (such as `web_fetch` or `fetch_url`) to `"allow"` under the `"tools"` block:  
json  
```  
{  
  "tools": {  
    "web_fetch": "allow",  
    "fetch_url": "allow"  
  }  
}  
```  

* **Using `@gotgenes/pi-permission-system`:** Edit `~/.pi/agent/extensions/pi-permission-system/config.json` and ensure the wildcard rule under `"permission"` is set to `"allow"`, or launch Pi with `pi --auto-approve` for a single session.
* **Using `pi-allowlist-plugin`:** Run `/allowlist` inside your Pi session or add a wildcard rule (`web:*`) in your global or project allowlist config to permit all URLs. [](https://www.npmjs.com/package/@gotgenes/pi-permission-system)

### 3\. Hardened Web Fetch Extensions (`pi-web-fetch` / `pi-web-engine`)

* **Public Addresses.** Extensions like `pi-web-fetch` and [pi-web-engine](https://pi.dev/packages/pi-web-engine?page=36) allow all public HTTP/HTTPS addresses out of the box once added to `"extensions"` in `~/.pi/agent/settings.json`.
* **Local / Private Addresses.** Both extensions hardcode protections that block private IP ranges (like `127.0.0.1` or `192.168.x.x`) to prevent SSRF attacks. If you need to fetch local addresses, use `curl` via Pi's built-in `bash` tool or edit the extension's source code directly in `~/.pi/agent/npm/node_modules/`. [](https://pi.dev/packages/@tylerho/pi-web-fetch)

If you're still seeing blocks or prompts, let me know:

* Which **fetch tool or extension** you have installed (e.g., `pi-web-fetch`, `pi-web-access`, or an MCP server)
* Whether you are trying to reach **public websites** or **local network addresses** (`localhost`)

I can give you the exact configuration snippet for your setup.

+7

* [](https://pi-desktop.app/en/docs/)  
pi-desktop.app  
Pi Agent Desktop Setup Guide — Install and Configure Models  
Open Settings → Browser to manage global defaults and persistent policies for individual sessions. Grants. On macOS, Linux, or Win...
* [](https://pi.dev/packages/pi-permission-system)  
Pi.dev  
pi-permission-system · Packages  
Jul 3, 2026 — permission.tools.mcp is the coarse entry/fallback permission for a registered mcp tool when one is available. Use only key: value ...
* [](https://vdf.ai/blog/pi-coding-agent-local-llm/)  
VDF.AI  
Pi Coding Agent: Setup, Local Models and Comparison (2026)  
Oct 14, 2026 — It enables four tools by default, read, bash, edit and write, asks for no approval before tool calls, and runs local models throug...

Show all

# how to config pi agent pi-web-access to allow all fetch addresses

8:36 AM

### how to config pi agent pi-web-access to allow all fetch addresses

To allow `pi-web-access` to fetch from any address—including `localhost`, loopback, and private local network IPs that are blocked by default SSRF (Server-Side Request Forgery) protections—you need to configure CIDR ranges in your `web-search.json` file. [](https://github.com/nicobailon/pi-web-access/issues/280)

#### 1\. Locate Your Configuration File

Open or create your Pi web-search configuration file: [](https://pi.dev/packages/pi-web-core?page=91)

* **Default path:** `~/.pi/agent/web-search.json` (or `~/.pi/web-search.json`, depending on your Pi version)
* **Custom path:** If `PI_CODING_AGENT_DIR` is set, place `web-search.json` inside that directory. [](https://github.com/nicobailon/pi-web-access)

#### 2\. Allow Local & Private IP Ranges (`ssrf.allowRanges`)

By default, public websites are already allowed unless restricted by a `domainPolicy`, while loopback (`127.0.0.0/8`), private networks, link-local, and cloud metadata addresses are blocked. [](https://pi.dev/packages/pi-web-core?page=91)

To allow **all IPv4 and IPv6 addresses**, add `"0.0.0.0/0"` and `"::/0"` to `ssrf.allowRanges` (and ensure no `fetchContent.domainPolicy.deny` rules are blocking anything): [](https://github.com/nicobailon/pi-web-access/issues/280)

json

```
{
  "ssrf": {
    "allowRanges": [
      "0.0.0.0/0",
      "::/0"
    ]
  }
}

```



_(Note: If you only want to allow local development servers and LAN devices without exposing cloud metadata endpoints like `169.254.169.254`, use specific private CIDR blocks like `["127.0.0.0/8", "::1/128", "10.0.0.0/8", "172.16.0.0/12", "192.168.0.0/16"]` instead.)_ [](https://github.com/nicobailon/pi-web-access/issues/280)

#### 3\. Check Additional Restrictions (If Applicable)

If requests are still blocked after updating `ssrf.allowRanges`, check these optional settings in the same JSON file:

* **Domain Allowlist/Denylist:** Remove or clear `fetchContent.domainPolicy` if it restricts fetching to specific domains.
* **Environment Proxies:** If you route traffic through a local proxy via `HTTP_PROXY` / `HTTPS_PROXY`, set `"trustEnvProxy": true` inside the `"ssrf"` object.
* **Remote Hosted Fetchers:** If using hosted fetch providers (like Firecrawl or Jina) alongside local HTTP fetching, ensure `"fetchRouting": { "providers": ["http", ...] }` keeps `"http"` first so local addresses aren't sent to external scraping APIs. [](https://pi.dev/packages/pi-web-core?page=91)

#### 4\. Apply Changes

Restart your Pi agent session (or run `/reload` in Pi) for the updated `web-search.json` configuration to take effect.

Are you trying to reach a specific **local service** (like `localhost` or a Docker container), or are you running into a **specific error message** when fetching? Let me know and I can help troubleshoot the exact rule.

+1

## Invalid CIDR notation in ssrf.allowRanges: "0.0.0.0/0"

Invalid CIDR notation in ssrf.allowRanges: "0.0.0.0/0"

8:36 AM

### Invalid CIDR notation in ssrf.allowRanges: "0.0.0.0/0"

`pi-web-access` rejects `/0` prefix lengths in `ssrf.allowRanges` (often requiring a minimum prefix like `/1` or `/8`).

To allow all IPv4 and IPv6 addresses, split the `/0` ranges into two `/1` halves instead:

json

```
{
  "ssrf": {
    "allowRanges": [
      "0.0.0.0/1",
      "128.0.0.0/1",
      "::/1",
      "8000::/1"
    ]
  }
}

```



#### Why this works

* **`0.0.0.0/1`** covers `0.0.0.0` through `127.255.255.255`
* **`128.0.0.0/1`** covers `128.0.0.0` through `255.255.255.255`
* **`::/1`** and **`8000::/1`** cover the entire IPv6 address space without using `/0`

_(Note: If the validator requires an even narrower prefix mask like `/8`, you can list the specific private/reserved blocks you need instead—for example, `["127.0.0.0/8", "10.0.0.0/8", "172.16.0.0/12", "192.168.0.0/16", "198.18.0.0/15"]` for localhost, LAN, and TUN/fake-IP proxies.)_ [](https://github.com/nicobailon/pi-web-access/issues/134)

Run `/reload` in Pi (or restart your session) to apply the updated config.

Did the `/1` ranges pass validation, or did `pi-web-access` enforce a **different minimum prefix length** (such as `/8`)? Let me know the exact error if it still rejects them.

# how to jump through messages on pi agent tui

6:59 PM

### how to jump through messages on pi agent tui

To jump through messages in the **Pi coding agent TUI**, you can  \[Highlight start\] use **keyboard shortcuts** to scroll between prompts or run the **`/tree` command** to navigate your session history \[Highlight end\] . The available controls depend on whether you want to scroll the viewport or rewind the conversation state. [](https://github.com/earendil-works/pi/issues/8465)

#### 1\. Scroll Between Messages (Fullscreen / AltScreen Mode)

Pi supports dedicated keybindings to jump between user prompts in its fullscreen TUI mode (`--tui-mode fullscreen` or `/settings` \-> `TUI mode`). [](https://docs.pi.dev/latest/keybindings)

* **Jump to the previous message.** Press `Ctrl+Shift+Up` on macOS and Linux, or `Ctrl+Up` on Windows and WSL.
* **Jump to the next message.** Press `Ctrl+Shift+Down` on macOS and Linux, or `Ctrl+Down` on Windows and WSL.
* **Customize your shortcuts.** You can remap the `tui.altScreen.previousPrompt` and `tui.altScreen.nextPrompt` actions in your [Pi Keybindings Configuration](https://docs.pi.dev/latest/keybindings).

#### 2\. Jump and Rewind Using `/tree`

Because Pi stores every session as a branching tree, you can inspect and jump back to any earlier point in the conversation. [](https://www.youtube.com/watch?v=8Dt0HM8HIq4&vl=en)

* **Open the conversation tree.** Type `/tree` in the prompt editor and press Enter to view your session history.
* **Select an earlier message.** Navigate to any previous user prompt or assistant response to jump back to that exact point.
* **Branch or edit from that point.** You can edit the message and resubmit it to create a new conversation branch without losing your original path. [](https://www.youtube.com/watch?v=XwpRGEkCeqA)

#### 3\. Regular Mode vs. Fullscreen Mode Behavior

* **Standard terminal scrollback.** In regular TUI mode, Pi relies on your native terminal scrollback buffer, which can jump unexpectedly when long tool outputs stream in. [](https://github.com/earendil-works/pi/issues/8465)
* **OSC 133 prompt markers.** Recent updates added OSC 133 prompt marker support so compatible terminals (like Kitty, iTerm2, or WezTerm) can jump between user prompts in fullscreen mode using your terminal's built-in prompt-jumping shortcuts. [](https://github.com/earendil-works/pi/issues/1805)

If you'd like help setting this up, let me know:

* Which **operating system** and **terminal emulator** you are using
* Whether you want to **scroll visually** or **rewind and branch** the conversation

I can walk you through configuring fullscreen mode or custom keybindings.

+3

## can you just scroll there wo branching/editing via tree

can you just scroll there wo branching/editing via tree

7:00 PM

### can you just scroll there wo branching/editing via tree

 \[Highlight start\] **No, selecting an entry in `/tree` always changes your active conversation branch (the session leaf) rather than just scrolling the viewport** \[Highlight end\] **.** In Pi, `/tree` is strictly a state-navigation tool: pressing `Enter` on an earlier message rewinds the active context to that node so your next prompt branches from there. [](https://stacktoheap.com/blog/2026/02/26/pi-tree-context-window-management/)

To read or scroll through earlier messages without altering your conversation state, use one of these alternatives instead:

#### 1\. Scroll the Viewport Directly (No State Change)

* **Use fullscreen mode shortcuts.** In fullscreen TUI mode (`--tui-mode fullscreen`), press `Ctrl+Shift+Up` / `Ctrl+Shift+Down` (macOS/Linux) or `Ctrl+Up` / `Ctrl+Down` (Windows/WSL) to snap between user prompts without touching your active branch.
* **Use your terminal's native scrollback.** In regular TUI mode, use your mouse wheel or terminal scroll keys (such as `Shift+PageUp` / `Shift+PageDown` on Linux or `Ctrl+Shift+Up` / `Ctrl+Shift+Down` in Windows Terminal). If you use `tmux`, press `Prefix + [` to enter copy mode and scroll freely. [](https://github.com/can1357/oh-my-pi/issues/3441)

#### 2\. Inspect Messages in `/tree` Without Applying Changes

* **Preview and exit with `Escape`.** You can open `/tree` (or press `Escape` twice) to browse the tree or copy an old message with `Ctrl+X`, then press `Escape` to cancel and return to your current leaf untouched.
* **Export to HTML.** Run `/export` to render the entire session into a static HTML file you can scroll and search in your browser without affecting the live session. [](https://pi.dev/packages/pi-fast-tree?name=memory&page=3)

#### 3\. Install a Read-Only Scroll Extension

If you want dedicated keyboard scrolling inside Pi without losing your place when typing, check out the [pi-read-mode package](https://pi.dev/packages/pi-read-mode?page=52). It adds an `/read` command (`Alt+R`) that freezes the rendered chat into a scrollable viewport (`Up`/`Down`, `PageUp`/`PageDown`, `Home`/`End`) while keeping the prompt composer pinned at the bottom. [](https://pi.dev/packages/pi-read-mode?page=52)

Would you like help:

Installing and configuring **`pi-read-mode`**Setting up **fullscreen prompt-jumping shortcuts** for your terminal

Let me know which approach fits your workflow best.

+4

# why is pi-better-edit always updating

**`pi-better-edit` is under very active development**, with its author ([Rianico](https://github.com/Rianico/pi-better-edit/)) frequently shipping new features, bug fixes, and performance improvements—reaching **v2.22.2** as of early December 2026. [](https://pi.dev/packages/pi-better-edit)

Because `pi` automatically resolves unpinned npm packages when you run updates, frequent releases make it appear as though the extension is constantly updating. 

### Why It Updates So Often

* **Rapid Feature Iteration.** The extension handles complex edge cases like Multi-Version Concurrency Control (MVCC) session isolation, auto-rebasing around external formatters (like Prettier), and persistent undo states. Fixing edge cases across different LLM providers requires frequent patch releases. [](https://pi.dev/packages/pi-better-edit)
* **Expanding Integrations.** Recent updates have continuously added new subcommands and bridges, such as interactive settings overlays, Bash View interception, and `pi-lens` integration. [](https://pi.dev/packages/pi-better-edit)
* **Unpinned Package Installs.** When installed via the standard `pi install npm:pi-better-edit` command, Pi tracks the latest version. Running `pi update --extensions` or `pi update --all` pulls every minor and patch bump immediately. [](https://pi.dev/packages/pi-better-edit)

### How to Stop Constant Updates

If the frequent updates are disrupting your workflow or you want a stable setup, you can lock your current version:

* **Pin a Specific Version.** Reinstall the package with an explicit version tag (for example, `pi install npm:pi-better-edit@2.22.2`) so Pi ignores newer patch releases.
* **Inspect the Changelog.** You can check recent changes on the pi-better-edit GitHub repository or the [Pi Packages directory](https://pi.dev/packages/pi-better-edit) before deciding whether to manually upgrade. [](https://pi.dev/packages/pi-better-edit)

Are you seeing `pi-better-edit` update automatically on startup, or is it showing up every time you run `pi update`? If you share how you installed it, I can give you the exact command to pin or manage its updates.

* [](https://pi.dev/packages/pi-better-edit)  
Pi.dev  
pi-better-edit · Packages  
December 7, 2026 — Interactive overlay inspecting active effective settings across env, project, and global rungs.
* [](https://piagent.fyi/guides/installation-and-updates/)  
piagent.fyi  
Installing and Updating Pi — Guides - Piagent  
Nov 3, 2026 — A newer release can hide behind a stale npm cache. Clear the cache ( npm cache clean --force ) and rerun, or force a reinstall wit...
* [](https://github.com/Rianico/pi-better-edit/)  
github.com  
pi-better-edit - Rianico - GitHub  
Oct 23, 2026 — A high-precision file editing extension for pi-coding-agent that replaces volatile line numbers and token-wasting code echoes with...

# how to use bun to install pi npm: extensions

To use Bun to install `npm:` extensions in the Pi coding agent, configure **`"npmCommand": ["bun"]`** in your Pi `settings.json` file. Because Pi runs standard npm CLI commands under the hood, you will also want a small wrapper script if `npm` is not installed on your system. [](https://github.com/earendil-works/pi/issues/5774)

### Option 1: Direct Configuration (Native Support)

In newer versions of Pi, you can tell Pi to invoke `bun` instead of `npm` directly inside your configuration file. [](https://github.com/earendil-works/pi/issues/5774)

* **Locate your settings file.** Open `~/.pi/agent/settings.json` (or `.pi/settings.json` for a project-specific setup).
* **Set the `npmCommand` property.** Add `"npmCommand": ["bun"]` to the JSON object:  
json  
```  
{  
  "npmCommand": ["bun"]  
}  
```  

* **Install your extension.** Run the standard install command, and Pi will translate the request to `bun install`: [](https://github.com/earendil-works/pi/discussions/1453)  
bash  
```  
pi install npm:<package-name>  
```  


### Option 2: Bun Shim Wrapper (If `npm` is Missing or Commands Fail)

Pi occasionally passes npm-specific flags or subcommands (such as `npm install -g` or `npm root -g`) that Bun handles differently. As outlined in [Ameya Shenoy's Pi on Bun guide](https://www.codingcoffee.dev/blog/pi-on-bun) and [GitHub discussion #1453](https://github.com/earendil-works/pi/discussions/1453), creating a lightweight shim translates those commands seamlessly. [](https://github.com/earendil-works/pi/discussions/1453)

* **Create the wrapper script.** Save the following script to `~/.local/bin/bun-as-npm` (ensure `~/.local/bin` is in your `PATH`):  
bash  
```  
#!/usr/bin/env bash  
case "$1" in  
  root)  
    if [[ "$2" == "-g" ]]; then  
      echo "$HOME/.bun/install/global/node_modules"  
    else  
      echo "node_modules"  
    fi  
    ;;  
  install|i)  
    shift  
    exec bun add "$@"  
    ;;  
  uninstall|remove|rm)  
    shift  
    exec bun remove "$@"  
    ;;
  *)  
    exec bun "$@"  
    ;;  
esac  
```  

* **Make the script executable.** Run `chmod +x ~/.local/bin/bun-as-npm` in your terminal.
* **Point Pi to your shim.** Update `~/.pi/agent/settings.json` to use the wrapper:  
json  
```  
{  
  "npmCommand": ["bun-as-npm"]  
}  
```  


### Troubleshooting Note

* **Check peer dependency behavior.** In some Pi releases, running `pi install` or `pi update` with `"npmCommand": ["bun"]` passes `--omit=peer` and `--cwd` flags, which can occasionally create duplicate local `package.json` entries inside `~/.pi/agent/npm`. If you notice duplicate entries after an update, check `~/.pi/agent/npm/package.json` and remove any self-referencing `pi-extensions` lines. [](https://github.com/earendil-works/pi/issues/5774)

Are you running into a **specific error** when running `pi install npm:...` with Bun, or are you setting up a **fresh Bun-only environment**? Let me know so I can tailor the setup for your OS and Pi version.

+1

* [](https://github.com/earendil-works/pi/issues/5774)  
GitHub  
pi install/update with npmCommand \["bun"\] can create ...  
June 15, 2026 — The generated package.json contained pi package dependencies and a local dependency back to pi's managed npm install root:
* [](https://github.com/earendil-works/pi/discussions/1453)  
GitHub  
No bun support for pi install npm #1453 - GitHub  
July 1, 2026 — there are no support for bun to install pi packages. My current workaround is to make an npm bash bin that catch it and call bun, ...
* [](https://www.codingcoffee.dev/blog/pi-on-bun)  
codingcoffee.dev  
Working with Pi in a Bun environment - Ameya Shenoy  
Apr 27, 2026 — Create a shim for Bun and place it in $HOME/.local/bin/bun-as-npm. Make the script executable. Edit pi 's settings.json file to co...

Show all

# how to scroll on pi agent tui wo mouse

9:24 PM

### how to scroll on pi agent tui wo mouse

To scroll in the Pi coding agent TUI without a mouse,  \[Highlight start\] use **`PageUp` / `PageDown`** in fullscreen mode (the default in Pi 1.0+), or use your **terminal's native scrollback shortcuts** in regular mode \[Highlight end\] . [](https://docs.pi.dev/latest/keybindings)

#### 1\. Fullscreen Mode (Default in Pi 1.0+)

In fullscreen mode, Pi manages its own viewport and supports built-in keyboard shortcuts: 

* **Scroll by page.** `PageUp` / `PageDown`
* **Jump to top or bottom.** `Ctrl+Home` / `Ctrl+End`
* **Jump between prompts.** `Ctrl+Shift+Up` / `Ctrl+Shift+Down` (`Ctrl+Up` / `Ctrl+Down` on Windows and WSL)
* **Search the transcript.** `Ctrl+Shift+F` (`Ctrl+F` on Windows and WSL)

**Custom half-page or line scrolling:**  
Pi also includes unbound actions for finer scrolling. You can bind them in `~/.pi/agent/keybindings.json`: [](https://github.com/earendil-works/pi/issues/7735)

json

```
{
  "tui.altScreen.halfPageUp": "ctrl+u",
  "tui.altScreen.halfPageDown": "ctrl+d",
  "tui.altScreen.lineUp": "alt+up",
  "tui.altScreen.lineDown": "alt+down"
}

```



_(You can check all active bindings in your session anytime by running `/hotkeys`.)_ [](https://docs.pi.dev/latest/usage)

---

#### 2\. Regular Mode (or Older Pi Versions)

If you run Pi with `--tui-mode regular` (or `"tuiMode": "regular"` in `~/.pi/agent/settings.json`), Pi writes directly to your terminal's native scrollback instead of capturing scroll keys. Scroll using your terminal emulator or multiplexer shortcuts: [](https://github.com/can1357/oh-my-pi/issues/3441)

* **macOS terminals (iTerm2,** [Terminal.app](http://Terminal.app)**).** `Cmd+Up` / `Cmd+Down` or `Cmd+PageUp` / `Cmd+PageDown`
* **Linux terminals (GNOME Terminal, Konsole, Alacritty).** `Shift+PageUp` / `Shift+PageDown` or `Shift+Up` / `Shift+Down`
* **Windows Terminal.** `Ctrl+Shift+Up` / `Ctrl+Shift+Down` or `Ctrl+Shift+PageUp` / `Ctrl+Shift+PageDown`
* **tmux.** Press your tmux prefix + `[` to enter copy mode, then navigate with arrow keys, `PageUp`/`PageDown`, or `Ctrl+U`/`Ctrl+D`.

_(Note: If you are using the `oh-my-pi` fork in regular mode, you can press `PageUp` while the input editor is empty to open its built-in keyboard-scrollable transcript browser.)_ 

If those shortcuts aren't working for you, let me know:

* Your **operating system** and **terminal emulator** (e.g., iTerm2, Kitty, Windows Terminal)
* Whether you are running inside **tmux** or **screen**
* Your **Pi version** or if you're using a fork like **oh-my-pi**

I can help you troubleshoot key interception or set up custom bindings.

+2

* [](https://docs.pi.dev/latest/keybindings)  
Pi Agent  
Keybindings Reference - Pi Documentation  
Scroll up by page. Scroll the transcript up by one page … ctrl+up only on Windows and WSL) Scroll to the beginning of the transcri...
* [](https://github.com/earendil-works/pi/issues/7735)  
GitHub  
feat(tui): half-page scroll keybindings for fullscreen transcript #7735  
Binding (default) New keybinding ids for half-page up/down. User-configurable via \~/.pi/agent/keybindings.json \* Existing full-pag...
* [](https://github.com/can1357/oh-my-pi/issues/3441)  
GitHub  
Scrolling the chat · Issue #3441 · can1357/oh-my-pi - GitHub  
Scroll using your terminal's own keys: - iTerm2 / Cmd+Up / Cmd+Down , Cmd+PageUp / Cmd+PageDown , or two-finger scroll. Windows Te...

Show all

## bind like vimium

bind like vimium

9:25 PM

### bind like vimium

To get Vimium-style scrolling in Pi without breaking text input,  \[Highlight start\] map your scroll actions to **`Ctrl` or `Alt` \+ Vim keys** in \[Highlight end\] `~/.pi/agent/keybindings.json`. Because Pi's input box is always focused for typing prompts, plain letter keys (`j`, `k`, `d`, `u`, `gg`, `G`) cannot be bound directly without blocking normal typing—modifier keys give you the closest equivalent. [](https://docs.pi.dev/latest/keybindings)

#### Recommended `~/.pi/agent/keybindings.json`

Create or update `~/.pi/agent/keybindings.json` with the following configuration: 

json

```
{
  "$schema": "https://pi.dev/schemas/keybindings.schema.json",
  "tui.altScreen.halfPageDown": "ctrl+d",
  "tui.altScreen.halfPageUp": "ctrl+u",
  "tui.altScreen.lineDown": ["ctrl+j", "alt+j"],
  "tui.altScreen.lineUp": ["ctrl+k", "alt+k"],
  "tui.altScreen.top": ["ctrl+home", "alt+g"],
  "tui.altScreen.bottom": ["ctrl+end", "alt+shift+g"],
  "tui.editor.deleteCharForward": ["delete", "shift+delete"],
  "tui.editor.deleteToLineStart": "alt+u",
  "tui.editor.deleteToLineEnd": "alt+k"
}

```



#### What This Changes

* **Half-page scrolling (`Ctrl+D` / `Ctrl+U`).** Mirrors Vimium's `d` and `u` half-page jumps. This unbinds Pi's default Emacs-style editor shortcuts (`ctrl+d` for delete-forward and `ctrl+u` for delete-to-line-start) and moves them to `alt+u` so they don't conflict.
* **Line-by-line scrolling (`Ctrl+J` / `Ctrl+K` or `Alt+J` / `Alt+K`).** Mirrors Vimium's `j` and `k` smooth scrolling. Note that `ctrl+j` may act as `Enter` in some terminals (since `Ctrl+J` sends a newline byte `0x0A`), so `alt+j` / `alt+k` are included as reliable backups.
* **Jump to top/bottom (`Alt+G` / `Alt+Shift+G`).** Mirrors Vimium's `gg` and `G` while keeping `Ctrl+Home` and `Ctrl+End` active.

_(Note: After saving the file, run `/reload` inside Pi to apply the new bindings immediately, or check `/hotkeys` to verify there are no conflicts.)_ [](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/configuration.md)

Would you also like to:

* Rebind **transcript search** (Vimium's `/`) or **prompt jumping** to match Vim keys?
* Troubleshoot if **Alt** or **Ctrl** keys aren't passing through your terminal emulator?

* [](https://docs.pi.dev/latest/keybindings)  
Pi Agent  
Keybindings Reference - Pi Documentation  
SDK Pi exposes named actions, such as app. Run /hotkeys to see the active shortcuts for the main editor and application. Scroll up...
* [](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/configuration.md)  
GitHub  
pi/packages/coding-agent/docs/configuration.md at main - GitHub  
Configuration Pi supports user-level and project configuration. Run /reload after manually changing settings, keybindings, instruc...
* [](https://pi.dev/packages/pi-vim)  
Pi.dev  
pi-vim · Packages  
... Normal mode → pass to Pi (aborts the agent under default Pi keybindings). Enter, Submit the prompt through Pi from idle Normal...

# . keybindings

```

 ▀▀█  v1.6.0
 █▀ █ escape interrupt · ctrl+c/ctrl+d clear/exit · / commands · ! bash · ctrl+o more
 Press ctrl+o to show full startup help and loaded resources.

 Pi can explain its own features and look up its docs. Ask it how to use or extend Pi.

[Extensions]
  pi-bar:status-footer.ts, pi-better-edit:dist, pi-usage-widget, pi-web-access:dist

[Extension issues]
  npm:pi-usage-widget (user) index.ts
    Extension shortcut conflict: 'alt+u' is built-in shortcut for tui.editor.deleteToLineStart and
/home/fira/.pi/agent/npm/node_modules/pi-usage-widget/index.ts. Using /home/fira/.pi/agent/npm/node_modules/pi-usage-widget/index.ts.
```

```
{
  "$schema": "https://pi.dev/schemas/keybindings.schema.json",
  "tui.altScreen.halfPageDown": "ctrl+d",
  "tui.altScreen.halfPageUp": "ctrl+u",
  "tui.altScreen.lineDown": ["ctrl+j", "alt+j"],
  "tui.altScreen.lineUp": ["ctrl+k", "alt+k"],
  "tui.altScreen.top": ["ctrl+home", "alt+g"],
  "tui.altScreen.bottom": ["ctrl+end", "alt+shift+g"],
  "tui.editor.deleteCharForward": ["delete", "shift+delete"]
}
```

# how to block some files from pi agent to read

10:54 AM

### how to block some files from pi agent to read

Because Pi gives its built-in tools unrestricted filesystem access by default, you can block it from reading specific files  \[Highlight start\] using **a permission extension, a custom `tool_call` hook, or `.gitignore` sandboxing** \[Highlight end\] . [](https://docs.pi.dev/latest/extensions)

---

#### Option 1: Install a Permission Extension (Recommended)

The fastest way to block files via glob patterns without writing code is installing an extension like [pi-permissions](https://github.com/NicoAvanzDev/pi-permissions/blob/main/README.md) or [pi-file-permissions](https://pi.dev/packages/pi-file-permissions).

1. **Install the package:**  
bash  
```  
pi install npm:pi-permissions  
```  

2. **Create a rules file** at `.pi/permissions.json` (for one project) or `~/.pi/agent/permissions.json` (for all projects):  
json  
```  
{  
  "permissions": {  
    "deny": [  
      "Read(.env)",  
      "Read(.env.*)",  
      "Read(secrets/**)",  
      "Read(*.pem)"  
    ]  
  }  
}  
```  

3. **Reload Pi** by typing `/reload` in your session. [](https://github.com/NicoAvanzDev/pi-permissions/blob/main/README.md)

_Note: If you also want to block `grep`, `find`, `ls`, or `bash` commands (like `cat .env`), add `Bash(cat .env*)` rules or use pi-file-permissions, which enforces path rules across `read`, `write`, `edit`, `find`, `grep`, and `ls`._ [](https://pi.dev/packages/pi-file-permissions)

---

#### Option 2: Write a Custom Local Extension (Zero Dependencies)

Pi loads TypeScript files automatically from `~/.pi/agent/extensions/` (global) or `.pi/extensions/` (project-local). You can intercept `read` tool calls directly: [](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/examples/extensions/tool-override.ts)

Create `~/.pi/agent/extensions/block-reads.ts`: 

typescript

```
import { type ExtensionAPI, isToolCallEventType } from "@earendil-works/pi-coding-agent";

const BLOCKED_PATTERNS = [
  /\.env(\..+)?$/,
  /secrets\//,
  /\.pem$/,
];

export default function (pi: ExtensionAPI) {
  pi.on("tool_call", async (event) => {
    if (isToolCallEventType("read", event)) {
      const filePath = event.input.path;
      if (BLOCKED_PATTERNS.some((pattern) => pattern.test(filePath))) {
        return {
          block: true,
          reason: `Access denied: ${filePath} is restricted.`,
        };
      }
    }
  });
}

```



Run `/reload` in Pi to activate it. 

---

#### Option 3: Hide All `.gitignore` Files Automatically

If you want Pi to automatically ignore everything in your `.gitignore` (such as `.env`, `node_modules`, or local keys), install [pi-gitbox](https://pi.dev/packages/pi-gitbox): [](https://pi.dev/packages/pi-gitbox)

bash

```
pi install npm:pi-gitbox

```



`pi-gitbox` creates an isolated mirror of your repository where all gitignored files appear empty (`{}` for JSON, blank space for text) to the agent. 

---

#### Important Caveat: `bash` Tool Access

Blocking the `read` tool does **not** automatically stop the agent from running `cat .env` or `rg` through the `bash` tool. 

* **Soft prevention:** Add a rule to `~/.pi/agent/AGENTS.md` instructing the agent not to access those paths via shell commands.
* **Hard security boundary:** Because Pi's `bash` tool executes arbitrary shell commands, true isolation against reading sensitive host files requires running Pi inside a Docker container or VM. [](https://github.com/earendil-works/pi/issues/3504)

If you tell me **which specific files or folders** you want to protect and whether you also need to **block `bash` commands** from accessing them, I can write the exact configuration or extension code for your setup.

+7

* [](https://www.reddit.com/r/PiCodingAgent/comments/1w0oxcw/what%5Fare%5Fyou%5Fusing%5Fto%5Fmake%5Fpi%5Fignore/)  
Reddit·r/PiCodingAgent  
What are you using to make Pi ignore files/directories ... - Reddit  
If installing the tools alone is insufficient, the user recommended adding an environmental rule to the global \`\~/.pi/agent/AGENTS...
* [](https://docs.pi.dev/latest/extensions)  
Pi.dev  
Extensions - Pi Documentation  
An extension exports a default factory function that receives ExtensionAPI . The factory can be synchronous or asynchronous: Regis...
* [](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/examples/extensions/tool-override.ts)  
GitHub  
pi/packages/coding-agent/examples/extensions/tool-override.ts at ...  
import { type ExtensionAPI, getAgentDir, withFileMutationQueue … import { constants, readFileSync } Paths that are blocked from re...

Show all

## how to make pi-permissions yolo like pi default besides

how to make pi-permissions yolo like pi default besides

10:56 AM

### how to make pi-permissions yolo like pi default besides

`pi-permissions` is **already YOLO by default** for anything not listed in your `deny` rules. You do not need to add wildcard allow rules for standard behavior. [](https://github.com/NicoAvanzDev/pi-permissions)

---

#### How `pi-permissions` Evaluates Rules

In [pi-permissions](https://github.com/NicoAvanzDev/pi-permissions), **any tool call that does not match a `deny` rule passes through automatically without prompting**: 

* **Leave `allow` empty or omit it:** If your config only contains a `deny` list, Pi behaves just like its default unrestricted mode—except for the specific files/commands you explicitly block.
* **When `allow` is used:** Adding rules to `allow` does not block other tools; `deny` always takes precedence over `allow`.

#### Minimal "YOLO + Blocklist" Config

Put only your `deny` rules in `.pi/permissions.json` or `~/.pi/agent/permissions.json`: 

json

```
{
  "permissions": {
    "deny": [
      "Read(.env)",
      "Read(.env.*)",
      "Read(secrets/**)",
      "Read(*.pem)"
    ]
  }
}

```



Run `/reload` in Pi—everything else (`bash`, `write`, `edit`, and reading other files) will execute immediately without prompts. 

---

#### If You Installed a Different Permission Package

Several Pi extensions have similar names and **do** block or prompt by default unless configured:

* **`pi-permission-system`:** Set `"defaultPolicy"` to `"allow"` in `~/.pi/agent/pi-permissions.jsonc`, or enable `"yoloMode": true` in `~/.pi/agent/extensions/pi-permission-system/config.json` (which auto-approves `ask` prompts while still enforcing `deny` rules).
* **`pi-permission-modes`:** Switch modes using `alt+m` or `/perm yolo` (note: built-in YOLO mode in this package disables protected-path backstops, so keep custom `deny` rules in your policy if using it).
* **`auto-permission-system`:** Keep it in `default` mode rather than `yolo` (since `yolo` disables all guards) and rely on its `sandbox.json` deny list. [](https://pi.dev/packages/pi-permission-modes)

If Pi is currently **prompting or blocking other tools**, let me know **which package name** shows up in `/reload` or your `settings.json` so I can give you the exact override config.

+3

* [](https://github.com/NicoAvanzDev/pi-permissions)  
GitHub  
Configurable allow/deny permission rules for pi tool calls · GitHub  
A pi extension that provides configurable allow/deny permission rules for tool calls — control which bash commands, file reads, wr...
* [](https://pi.dev/packages/pi-permission-modes)  
Pi.dev  
pi-permission-modes · Packages  
Switchable, user-definable permission modes for the pi coding agent. Default, Plan Mode, Build and YOLO ship; retune … alt+m , /pe...
* [](https://pi.dev/packages/pi-permission-system)  
Pi.dev  
pi-permission-system · Packages  
It controls extension-local debug logging behavior and yolo mode defaults: { "enabled": true, "debug": false, "yoloMode": false }

Show all

## how does it evaluate path, like parent dir or child

how does it evaluate path, like parent dir or child

10:58 AM

### how does it evaluate path, like parent dir or child

In [pi-permissions](https://github.com/NicoAvanzDev/pi-permissions/blob/main/README.md), paths are evaluated  \[Highlight start\] using **simple string glob matching against the exact path string passed into the tool call** \[Highlight end\] —it does **not** normalize paths, resolve symlinks, or automatically inherit rules across parent/child directories. [](https://github.com/NicoAvanzDev/pi-permissions/blob/main/README.md)

#### 1\. How `*` Wildcards Match Strings

Per the [pi-permissions documentation](https://github.com/NicoAvanzDev/pi-permissions/blob/main/README.md), `*` matches **any sequence of characters** (including `/` slashes): 

* **Child files & subdirectories:** Because `*` spans across `/`, `Read(secrets/*)` matches both `secrets/key.pem` and `secrets/prod/db.json`.
* **Nested folders anywhere in the tree:** A leading `*` matches parent directories, so `Read(*secrets/*)` or `Read(*/.env)` matches `apps/api/secrets/key.pem` and `packages/web/.env`.
* **Parent directories (`../`):** If the agent passes a relative parent path like `../.env`, a rule like `Read(.env)` will **not** match unless you also include `Read(*/.env)` or `Read(*.env)`.

#### 2\. Config File Precedence (Project vs. Global)

`pi-permissions` checks config locations in order and **does not merge them**: 

1. **Project-local (`.pi/permissions.json`):** Checked first. If this file exists, it is used exclusively.
2. **Global (`~/.pi/agent/permissions.json`):** Used only as a fallback when no project-local `.pi/permissions.json` exists.

#### 3\. Caveat with Path Traversal / Absolute Paths

Because `pi-permissions` matches raw strings rather than resolving filesystem paths:

* `Read(.env)` blocks `read(".env")`, **but will not block** `read("./.env")` or `read("/Users/you/project/.env")`.
* To reliably block a file regardless of how the agent formats the path, use a leading wildcard:  
json  
```  
{  
  "permissions": {  
    "deny": [  
      "Read(*.env)",  
      "Read(*.env.*)",  
      "Read(*secrets/*)"  
    ]  
  }  
}  
```  


_(Note: If you need strict filesystem path resolution that normalizes `./`, `../`, and absolute paths before checking parent/child containment, [pi-file-permissions](https://pi.dev/packages/pi-file-permissions) evaluates resolved directory trees where more specific child paths override parent paths.)_ [](https://pi.dev/packages/pi-file-permissions)

If you share **the exact directory structure** you want to lock down (e.g., blocking a parent folder while allowing a child folder, or protecting nested files), I can write the exact pattern rules for it.

* [](https://github.com/NicoAvanzDev/pi-permissions/blob/main/README.md)  
GitHub  
pi-permissions/README.md at main · NicoAvanzDev/pi ... - GitHub  
A pi extension that provides configurable allow/deny permission rules for tool calls — control which bash commands, file reads, wr...
* [](https://pi.dev/packages/pi-file-permissions)  
Pi.dev  
pi-file-permissions · Packages  
You can embed file permissions directly in that file using a domain key, eliminating the need for a separate file-permissions.yaml

## doesnt work

doesnt work

11:02 AM

### doesnt work

When `pi-permissions` fails to block a file, it is almost always due to one of **four common causes**. Check these in order:

#### 1\. The Agent Read the File via `bash` (Not `read`)

`Read(...)` rules in [pi-permissions](https://github.com/NicoAvanzDev/pi-permissions) **only block Pi's built-in `read` tool**. They do **not** stop the agent from running `cat`, `head`, `tail`, `grep`, or `rg` through the `bash` tool, nor do they block Pi's `grep` or `find` tools.

* **Fix:** Add `Bash` deny rules for common read commands, or test specifically by asking Pi: _"Use the read tool on \[file\]"_ to verify if the rule itself works.

#### 2\. Extension Wasn't Loaded or Reloaded

On startup or `/reload`, `pi-permissions` prints a status line showing how many rules it loaded (e.g., `Permissions loaded: 0 allow, 4 deny rules`). [](https://github.com/NicoAvanzDev/pi-permissions)

* **If you don't see that message:** The extension isn't active. Run `pi install npm:pi-permissions` and restart Pi.
* **If it says `0 deny rules`:** Your JSON file has a syntax error or is in the wrong folder.

#### 3\. Config File Location or Precedence Override

* **Project file overrides global file:** If `.pi/permissions.json` exists in your current directory, `pi-permissions` **completely ignores** `~/.pi/agent/permissions.json`.
* **Wrong directory:** Verify the global file is at `~/.pi/agent/permissions.json` (not `~/.pi/permissions.json`) and the project file is at `.pi/permissions.json` (not `.pi/agent/permissions.json`).
* **Case-sensitive tool name:** The tool name in the rule must be capitalized: `Read(...)`, not `read(...)`.

#### 4\. Path String Mismatch (`./` or Absolute Paths)

Because `pi-permissions` matches raw text strings, `Read(.env)` will fail if Pi passes `./.env` or `/full/path/to/.env`.

* **Fix:** Always prefix your path pattern with `*`:

json

```
{
  "permissions": {
    "deny": [
      "Read(*.env*)",
      "Read(*secrets/*)",
      "Bash(cat *.env*)",
      "Bash(cat *secrets/*)"
    ]
  }
}

```



Then run `/reload`. 

Could you share **what output Pi shows on startup / `/reload`**, **your `permissions.json` contents**, and **which tool call** bypassed the rule so I can pinpoint the exact issue?

* [](https://github.com/NicoAvanzDev/pi-permissions)  
GitHub  
Configurable allow/deny permission rules for pi tool calls · GitHub  
On session start, the extension loads your rules and reports how many were found. pi Permissions loaded: 6 allow, 4 deny rules … t...
* [](https://pi.dev/packages/pi-file-permissions)  
Pi.dev  
pi-file-permissions · Packages  
pi-file-permissions. A pi extension that enforces path-based file permissions for pi's built-in tools using a simple YAML config. ...

## i have pi better edit installed

i have pi better edit installed

11:03 AM

### i have pi better edit installed

[pi-better-edit](https://pi.dev/packages/pi-better-edit) **overrides Pi's built-in `read` and `edit` tools** with custom tools (and intercepts `bash` file views), which is why `pi-permissions` isn't catching them. [](https://pi.dev/packages/pi-better-edit)

#### Why `pi-permissions` Gets Bypassed

* **Tool name/parameter mismatch:** `pi-better-edit` replaces the native `read` and `edit` tools with its own anchor-based implementations (which may use different tool names or input parameter structures than `pi-permissions` expects for `Read(...)`).
* **Bash View interception:** `pi-better-edit` also has a **Bash View** feature that intercepts file-reading commands inside `bash` (`cat`, `sed`, `head`, etc.) and converts them into anchored reads.

---

#### How to Block Files Alongside `pi-better-edit`

##### Option 1: Use a Custom `tool_call` Hook (Works With Any Tool)

Write a small local extension that inspects **all** tool calls—regardless of what `pi-better-edit` names the tool or its path parameter—and blocks any matching path string.

Create `~/.pi/agent/extensions/block-files.ts`:

typescript

```
import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

const BLOCKED_PATTERNS = [
  /\.env(\..+)?$/,
  /secrets\//,
  /\.pem$/,
];

export default function (pi: ExtensionAPI) {
  pi.on("tool_call", async (event) => {
    const rawInput = JSON.stringify(event.input ?? {});
    if (BLOCKED_PATTERNS.some((pattern) => pattern.test(rawInput))) {
      return {
        block: true,
        reason: `Blocked by security policy: matched restricted file pattern.`,
      };
    }
  });
}

```



Run `/reload` in Pi. Because this checks the serialized `event.input` across **every** tool (`read`, `edit`, `write`, `grep`, `bash`, and `pi-better-edit`'s custom tools), it catches the file path no matter which tool or parameter name is used.

##### Option 2: Check Tool Names for `pi-permissions`

If you want to keep using `pi-permissions`, check the exact tool name shown in Pi's TUI when the agent reads a file (for example, `better_read` or `read` with `file` instead of `path`):

* If `pi-better-edit` registers a differently named tool (e.g., `better_read`), `pi-permissions` ignores it unless the rule matches that exact tool name.
* You can also turn off `pi-better-edit`'s bash interception via `/pi-better-edit bash-view off` so shell reads go through standard `Bash(...)` rules.

If you share **the exact tool call name and arguments** shown in Pi's TUI when it reads your blocked file, I can give you the exact `permissions.json` rule or tighten the regex for your setup.

* [](https://pi.dev/packages/pi-better-edit)  
Pi.dev  
pi-better-edit · Packages  
Interactive overlay inspecting active effective settings across env, project, and global rungs. both file values, and the env over...

# . permissions

```
{
  "version": 4,
  "scope": "everywhere",
  "extra_paths": [],
  "sandboxes": {
    "filesystem": "off",
    "no_network": false
  },
  "toolsets": [
    {
      "name": "read",
      "patterns": [
        "^(read|ls|find|grep|tool_search)$",
        "^hypa_(read|ls|find|grep)$",
        "^(read|list|search|get)_",
        "_(read|list|grep)$"
      ],
      "enabled": true,
      "builtin": true
    },
    {
      "name": "write",
      "patterns": [
        "^(write|edit)$",
        "^hypa_(write|edit)$",
        "^(write|edit|patch|apply)_",
        "_(write|edit|patch)$"
      ],
      "enabled": true,
      "builtin": true
    },
    {
      "name": "execute",
      "patterns": [
        "^(bash|powershell|codemode)$",
        "^hypa_(shell|bash|exec|run|powershell)$",
        "^(bash|shell|exec|run|spawn)_",
        "_(bash|shell|exec)$"
      ],
      "enabled": true,
      "builtin": true
    },
    {
      "name": "subagent",
      "patterns": [
        "^(Agent|subagent|agent|get_subagent_result|steer_subagent)$"
      ],
      "enabled": true,
      "builtin": true
    },
    {
      "name": "permissions",
      "patterns": [
        "^permissions$"
      ],
      "enabled": true,
      "builtin": true
    }
  ],
  "unsandboxed_tools": [],
  "sandbox_mounts": []
}
```

?

```
{
  "permissions": {
    "deny": [
      "Read(*/*.private)",
      "Read(.private/*)",
    ]
  }
}
```

?!

# . thinking

fine. i dont really care leaks.

move it to some .private, wont be usually read, 
and that's it.

i mean the or keys that would be auto revoked.

exa just uses simple uuid, i guess it would be recognized.

same for vps.

---

