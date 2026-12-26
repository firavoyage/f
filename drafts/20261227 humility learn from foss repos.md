# how to convert a foss app into a spec and reproduce everything

### how to convert a foss app into a spec and reproduce everything

 \[Highlight start\] **Use an AI-assisted reverse-engineering workflow to extract a clean-room functional specification from the codebase, then rebuild it from scratch using spec-driven development.** \[Highlight end\]  This approach avoids copy-pasting code—which helps if you are changing tech stacks or avoiding specific open-source license obligations (like GPL)—while ensuring every feature, edge case, and data structure is preserved.

Here is the step-by-step workflow I recommend:

#### 1\. Flatten and Map the Codebase

Before an LLM can write a specification, it needs to understand the architecture without hitting context limits or getting lost in boilerplate.

* **Pack the repository:** Use a CLI tool like **Repomix** or **Code2Prompt** to bundle the repository into a single structured text/XML file, stripping out lockfiles, assets, and `node_modules`.
* **Isolate core layers:** If the app is large, pack it in logical chunks: database schemas/models first, backend API/business logic second, and UI components last.

#### 2\. Extract a "Clean-Room" Specification

Feed the packed codebase into a large-context reasoning model (like Claude 3.7 Sonnet, Gemini 2.5 Pro, or o3) with strict instructions to describe **behavior, not implementation**. Use a multi-pass prompting strategy:

* **Pass 1: System Architecture & Data Models**
  * _Prompt goal:_ Extract entity-relationship diagrams, database schemas, state management flows, and external API integrations.
* **Pass 2: Functional Requirements & User Flows**
  * _Prompt goal:_ Document every screen, user action, input validation rule, and expected output in plain English (e.g., Given/When/Then acceptance criteria).
* **Pass 3: Edge Cases & Non-Functional Rules**
  * _Prompt goal:_ Scan error handlers, regex patterns, and conditional branches to capture hidden business logic, rate limits, permissions, and failure states.

_(Tip: Save these outputs as modular Markdown files—e.g., `01-architecture.md`, `02-data-schema.md`, `03-features.md`—inside a `/specs` folder in your new project.)_

#### 3\. Capture the UI/UX Visuals

Text specs often miss layout nuances, spacing, and interactive states.

* **Run the original app locally** and take screenshots of every view, modal, and error state.
* **Export design tokens:** Extract the CSS variables, color palettes, typography, and icons from the original repo so your new build matches the visual feel without copying layout code.

#### 4\. Reproduce Everything via Spec-Driven Development

Once your `/specs` folder is complete, close the original repository so you don't accidentally bleed old code or dependencies into the new build.

1. **Scaffold the new stack:** Set up your target framework, database, and linter.
2. **Generate an implementation plan:** Feed your `/specs` folder to an AI coding agent (like Cursor, Claude Code, or Windsurf) and ask it to break the spec into a phased task checklist (`PLAN.md`).
3. **Build and verify in vertical slices:** Have the agent implement one feature slice at a time (Database -> API -> UI), writing automated end-to-end tests (e.g., Playwright) against your acceptance criteria from Pass 2 to verify parity with the original app.

#### Important Caveat on Licensing

If your goal is to change the software's license (e.g., turning a GPL app into a proprietary or MIT-licensed app), **do not feed the source code directly to an LLM to rewrite it.** Under copyright law, AI-generated translations of copyrighted code can still be considered derivative works. For strict legal clean-room reproduction, one person must write the functional spec while looking at the code, and a separate person (or isolated AI session with zero access to the original repo) must write the new code solely from that spec.

If you share a bit more context, I can tailor the exact prompts and tools for your workflow:

* **Approximate size/language** of the FOSS app (e.g., small Python CLI, full-stack React/Node web app)
* **Your goal** (e.g., porting to a new tech stack, learning how it works, or creating a legally clean-room rewrite)



