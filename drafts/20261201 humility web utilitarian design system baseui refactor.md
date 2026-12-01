# how to let coding agents know how to use mui baseui

11:06 PM

### how to let coding agents know how to use mui baseui

To teach coding agents (like Cursor, Claude Code, Copilot, or Windsurf) how to use **MUI Base UI** (`@base-ui/react`), the most effective method is adding explicit rules to your project's **`AGENTS.md`** (or `.cursorrules` / `CLAUDE.md`) file. [](https://github.com/mui/base-ui/issues/4042)

Because Base UI is newer and differs significantly from Radix UI and older `@mui/base` packages, models frequently hallucinate Radix patterns (`asChild`) or outdated imports unless explicitly corrected. [](https://www.infoq.com/news/2026/02/baseui-v1-accessible/)

#### 1\. Add a Rule Block to `AGENTS.md`

Unlike agent "skills" which must be triggered manually or discovered, instructions in `AGENTS.md` are injected into every prompt automatically. Add the following snippet to the root `AGENTS.md` file in your repository: [](https://github.com/mui/base-ui/issues/4042)

markdown

```
## UI Components (Base UI)
- This project uses **Base UI** (`@base-ui/react`). Do NOT use `@mui/base` or `@base-ui-components/react` (both are deprecated/old package names).
- **Documentation:** Always consult `https://base-ui.com/llms.txt` before building or modifying UI components to ensure accurate API usage.
- **No Radix Patterns:** Base UI does NOT use the `asChild` prop. Instead, use the `render` prop for composition (see `https://base-ui.com/react/handbook/composition.md`).
- **Styling:** Base UI components are completely unstyled. Apply styles via Tailwind CSS, CSS Modules, or data attributes (e.g., `data-[open]`, `data-[disabled]`) documented in the Base UI specs.

```



#### 2\. Point Agents to Base UI's `llms.txt`

Base UI maintains an official LLM-friendly documentation index at base-ui.com/llms.txt. [](https://github.com/mui/base-ui/issues/4042)

* **Fetch on Demand.** If your coding agent has web-browsing or URL-fetching capabilities (such as Claude Code or Cursor), referencing `https://base-ui.com/llms.txt` in your rules prompts the agent to pull the exact component markdown docs before writing code. [](https://github.com/mui/base-ui/issues/4042)
* **Local Context Indexing.** In editors like Cursor, you can also add `https://base-ui.com/llms.txt` under **Settings > Features > Docs** so you can tag `@Base UI` directly in your chat prompts.

#### 3\. Enforce Key Guardrails

When prompting or writing rules, explicitly highlight the three biggest mistakes LLMs make with Base UI: [](https://mui.com/base-ui/getting-started/usage/)

* **Package Imports.** Remind the agent to import from `@base-ui/react` (e.g., `import { Popover } from '@base-ui/react';`) rather than legacy Material UI or alpha Base UI paths.
* **Composition via `render`.** Explicitly forbid `asChild` and require the `render` prop (e.g., `<Menu.Trigger render={<button />}>`).
* **Existing Examples.** Keep 2–3 well-structured reference components in your codebase. Agents heavily weight existing files in your workspace when generating new components. [](https://github.com/mui/base-ui/issues/4042)

#### 4\. Optional: Use Dedicated Agent Skills

If you use Claude Code or an agent that supports `.agents/skills/`, you can install or create a `SKILL.md` file for specialized workflows—such as the [Using Base UI with Material UI skill](https://agentarea.ai/skills/siriwatknp-mui-treasury-data-using-base-ui-with-material-ui/) if you are combining Base UI logic with Material UI styling. Keep core API rules in `AGENTS.md` so they are never skipped. [](https://github.com/mui/base-ui/blob/master/AGENTS.md)

If you'd like to tailor this setup, let me know:

* Which **coding agent or IDE** you use (e.g., Claude Code, Cursor, Windsurf, Copilot)
* Your **styling setup** (e.g., Tailwind CSS, CSS Modules, Material UI)

I can generate a complete, copy-pasteable configuration file tailored to your stack.

+3

* [](https://github.com/mui/base-ui/issues/4042)  
GitHub  
Base UI Skills · Issue #4042 - GitHub  
AGENTS.md was found to be more effective than skills because it forcefully injects the notice/knowledge on every request, whereas ...
* [](https://www.infoq.com/news/2026/02/baseui-v1-accessible/)  
infoq.com  
MUI Releases Base UI 1 with 35 Accessible Components  
The package rename in the release went from @base-ui-components/react to @base-ui/react . This breaking change requires developers...
* [](https://github.com/mui/base-ui/blob/master/AGENTS.md)  
GitHub  
base-ui/AGENTS.md at master - GitHub  
Claude Code discovers the same shared skill through . The review skill is opt-in: Do not trigger it from a generic review request ...

Show all

## where are docs and codebase, how to pull llm txt and referenced guides locally

where are docs and codebase, how to pull llm txt and referenced guides locally

11:07 PM

### where are docs and codebase, how to pull llm txt and referenced guides locally

The official Base UI codebase is hosted on GitHub at **mui/base-ui**, and the live documentation (including raw Markdown endpoints) lives at **[base-ui.com](https://base-ui.com/react/overview/quick-start)**.

To give your coding agents instant, offline access to the exact documentation without relying on web browsing or risking rate limits, you can pull `llms.txt` and all its referenced Markdown guides directly into a local folder in your project.

#### 1\. Where the Docs & Codebase Live

* **GitHub Repository:** [github.com/mui/base-ui](https://github.com/mui/base-ui) (The raw documentation MDX files also live in the repo under the `/docs` directory, and MUI even keeps its own internal agent rules under `.agents/skills` and `.claude`).
* **Documentation Site:** [base-ui.com](https://base-ui.com/react/overview/quick-start) (Every page on the site supports appending `.md` to its URL—or clicking "View as Markdown"—to get clean, LLM-ready text).
* **LLM Index:** `https://base-ui.com` (Lists every handbook guide and component API Markdown URL).

---

#### 2\. How to Pull `llms.txt` & All Guides Locally

You can download `llms.txt` and automatically mirror every referenced `.md` guide into a local directory (e.g., `.docs/base-ui/`) using a quick terminal command or script.

##### Option A: One-liner using `curl` \+ `grep` (macOS / Linux)

Run this from your project root to fetch `llms.txt` and download every linked Markdown guide while preserving its folder structure:

bash

```
mkdir -p .docs/base-ui && cd .docs/base-ui
curl -s https://base-ui.com -o llms.txt

# Extract all ://base-ui.com URLs and download them into matching subfolders
grep -oE 'https://base-ui\.com/[^)]+\.md' llms.txt | while read -r url; do
  rel_path="${url#https://base-ui.com/}"
  mkdir -p "$(dirname "$rel_path")"
  curl -s "$url" -o "$rel_path"
  echo "Downloaded: $rel_path"
done

```



##### Option B: Cross-platform Node.js script (`scripts/sync-base-ui-docs.mjs`)

If you want a script your team can re-run whenever `@base-ui/react` updates (for example, via `npm run docs:sync`):

javascript

```
import fs from 'node:fs/promises';
import path from 'node:path';

const OUT_DIR = '.docs/base-ui';
const INDEX_URL = 'https://base-ui.com';

await fs.mkdir(OUT_DIR, { recursive: true });
const llmsTxt = await (await fetch(INDEX_URL)).text();
await fs.writeFile(path.join(OUT_DIR, 'llms.txt'), llmsTxt);

const urls = [...llmsTxt.matchAll(/https:\/\/base-ui\.com\/([^\s)]+\.md)/g)];

for (const [fullUrl, relPath] of urls) {
  const dest = path.join(OUT_DIR, relPath);
  await fs.mkdir(path.dirname(dest), { recursive: true });
  const content = await (await fetch(fullUrl)).text();
  await fs.writeFile(dest, content);
  console.log(`Saved ${relPath}`);
}

```



_(Tip: Add `.docs/` to your `.gitignore` if you don't want to commit third-party docs to version control, while keeping it visible to your local coding agent)._

---

#### 3\. Point Your Agent to the Local Folder

Once the files are saved locally, update your **`AGENTS.md`** (or `.cursorrules` / `CLAUDE.md`) so the agent reads from disk instead of guessing or hitting the network:

markdown

```
## Base UI Documentation (Local)
- This project uses `@base-ui/react`.
- Local documentation is mirrored in `.docs/base-ui/`.
- Before creating or modifying any Base UI component, read `.docs/base-ui/llms.txt` to find the relevant local Markdown guide (e.g., `.docs/base-ui/react/components/popover.md` or `.docs/base-ui/react/handbook/composition.md`) and follow its exact props and data attributes.
- Use the `render` prop for composition; never use `asChild`.

```



If you'd like help automating this further, let me know:

* Whether you want to **bundle everything into a single `llms-full.txt` file** for one-shot context loading
* Which **package manager or build tool** you use so I can wire up an automatic sync hook

## where is the docs codebase, i guess it's some github repo wo requiring web scraping

where is the docs codebase, i guess it's some github repo wo requiring web scraping

11:08 PM

### where is the docs codebase, i guess it's some github repo wo requiring web scraping

The docs codebase lives directly inside the main **mui/base-ui** repository under the **`/docs`** directory. [](https://github.com/mui/base-ui?ref=scratchdb.com)

You do not need any web scraping—you can pull just the `/docs` folder (and even MUI's own `.agents/skills` or `CLAUDE.md` files) directly via **Git sparse-checkout** or **degit**. 

#### 1\. Pull Only the `/docs` Folder via Git (No Full Clone Needed)

Instead of cloning the entire monorepo history, use Git's sparse-checkout to download only the `docs/` directory:

bash

```
git clone --depth 1 --filter=blob:none --sparse https://github.com/mui/base-ui.git .docs/base-ui
cd .docs/base-ui
git sparse-checkout set docs

```



_(Bonus: If you also want MUI's own internal agent skills and conventions from the repo, run `git sparse-checkout set docs .agents CLAUDE.md` instead)._ 

#### 2\. Alternatively, Use `npx degit` (Zero `.git` Metadata)

If you just want a clean snapshot of the raw MDX documentation files without any Git tracking files:

bash

```
npx degit mui/base-ui/docs .docs/base-ui

```



#### 3\. What's Inside `/docs`

Once pulled, you'll find:

* **MDX Guides & Component Pages:** Located under `.docs/base-ui/src/app/(docs)/` (or `.docs/base-ui/data/`), containing every component guide, prop reference, and demo snippet in plain Markdown/MDX.
* **Live Code Demos:** Actual working React + Tailwind/CSS examples for every component state, which coding agents can read directly as implementation patterns.

#### 4\. Point Your Agent to the Local Repo Folder

Update your **`AGENTS.md`** (or `CLAUDE.md` / `.cursorrules`) so your agent searches that directory directly:

markdown

```
## Base UI Reference Docs
- This project uses `@base-ui/react`.
- The official Base UI documentation source and component demos are located locally in `.docs/base-ui/docs/`.
- Before implementing or modifying any Base UI component, search `.docs/base-ui/docs/` for the corresponding component `.mdx` file and demo examples to verify exact imports, props, and `data-*` attributes.
- Always use the `render` prop for composition; never use `asChild`.

```



If you'd like to keep this synced automatically, let me know:

* Whether you want a **Git submodule** or an **npm script** to update `.docs/base-ui` on demand
* Which **AI coding tool** you're configuring so I can tailor the path globs or ignore rules

* [](https://github.com/mui/base-ui)  
GitHub  
GitHub - mui/base-ui: Unstyled UI components for building accessible web apps and design systems. From the creators of Radix, Floating UI, and Material UI. · GitHub  
Base UI is an unstyled UI component library for building accessible user interfaces.
* [](https://github.com/mui/base-ui?ref=scratchdb.com)  
GitHub  
mui/base-ui at scratchdb.com  
\# Folders and files | Name | Name | Name | Last commit message | .agents/skills .codex/environments ・ docs | docs | docs | | | | e...

## is there llms txt inside docs

is there llms txt inside docs

11:09 PM

### is there llms txt inside docs

**Yes**, `llms.txt` lives directly inside the `docs/` folder in the mui/base-ui repository as a static file. [](https://github.com/mui/base-ui/issues/5182)

#### Where It Lives in the Repo

* **Index File:** `docs/public/llms.txt` (in Next.js, static files in `public/` are served directly at `https://base-ui.com/llms.txt`).
* **Source Pages:** The documentation pages referenced inside `llms.txt` live right alongside it in `docs/src/app/(docs)/` as `.mdx` files (the `.md` URLs on the live site are dynamically generated from these MDX sources at build/request time). [](https://base-ui.com/react/overview/quick-start)

#### How to Use It Without Fetching from the Web

If you clone or `degit` the `docs/` folder locally:

1. **Use `docs/public/llms.txt` as your table of contents.** Note that the links inside `llms.txt` point to `https://base-ui.com`.
2. **Map paths to local `.mdx` files in `AGENTS.md`.** Tell your coding agent that any `https://base-ui.com/react/<section>/<page>.md` path in `docs/public/llms.txt` corresponds directly to `docs/src/app/(docs)/react/<section>/<page>/page.mdx` on disk. [](https://github.com/mui/base-ui/issues/4042)

_(Alternatively, if you run `pnpm --filter docs build` inside the cloned `docs/` directory, Next.js will output the compiled static files locally)._

If you'd like, I can provide:

* A **ready-to-paste `AGENTS.md` snippet** that maps the `llms.txt` URLs to the local `.mdx` file structure
* A **one-line shell script** to rewrite the `https://base-ui.com/...` URLs inside `llms.txt` to relative local file paths

* [](https://github.com/mui/base-ui/issues/5182)  
GitHub  
"llms.txt" search result navigates to a 404 · Issue #5182 - GitHub  
Codex says that it is indexing a static file as a docs route/page and hence it is not found. llms.txt is a static file, not a docs...
* [](https://base-ui.com/react/overview/quick-start)  
Base UI  
Quick start - Base UI  
For those of you working with LLMs, each docs page has a “View as Markdown” link at the top, AI chat assistants to help them under...
* [](https://github.com/mui/base-ui/issues/4042)  
GitHub  
Base UI Skills · Issue #4042 - GitHub  
Its documentation can be found at https://base-ui.com/llms.txt. Base UI components do not have the same API as Radix UI; this incl...

## double check

double check

11:09 PM

### double check

Good catch—double-checking the repository structure shows a slight correction:

**`llms.txt` is NOT committed as a static file in `docs/public/llms.txt`.** Instead, it is **auto-generated at build time** by a script defined in `docs/package.json` (`generate-llms`, powered by MUI's `docs-infra` package). [](https://deepwiki.com/mui/base-ui)

Here is the exact verified layout in mui/base-ui: 

#### 1\. What Is Actually Committed in `/docs`

* **Source Pages:** `docs/src/app/(docs)/react/.../page.mdx` (All handbook guides and component pages live here as `.mdx` files).
* **Build Script (`generate-llms`):** Defined in `docs/package.json`, which parses those `.mdx` routes and outputs `llms.txt` and the standalone `.md` files during the docs build. [](https://deepwiki.com/mui/base-ui)

#### 2\. How to Get `llms.txt` & `.md` Files Locally Without Web Scraping

You have two clean options depending on whether you want the raw source or the generated `llms.txt` output:

##### Option A: Pull `/docs` and run the official generator script (Zero HTTP requests to `base-ui.com`)

If you sparse-checkout `/docs` from GitHub, you can run MUI's own `generate-llms` script locally—though note it requires installing workspace dependencies (`pnpm install`):

bash

```
git clone --depth 1 --filter=blob:none --sparse https://github.com .docs/base-ui
cd .docs/base-ui
git sparse-checkout set docs packages
pnpm install
pnpm --filter docs generate-llms

```



##### Option B: Pull only `/docs` (`degit`) and skip `llms.txt`

Since `docs/src/app/(docs)/react/` already mirrors the exact URL structure (`handbook/`, `components/`, `overview/`, `utils/`), your coding agent doesn't actually need `llms.txt` to navigate the folder tree:

bash

```
npx degit mui/base-ui/docs .docs/base-ui

```



Your agent can simply list or search `.docs/base-ui/src/app/(docs)/react/` directly (e.g., `components/popover/page.mdx`, `handbook/composition/page.mdx`).

_(Note: If you specifically want the clean, post-processed `.md` files without MDX JSX tags or demo imports, fetching from `https://base-ui.com` via the Node/curl script is much lighter than installing the full monorepo dependencies)._

If you'd like, let me know:

* Whether you prefer **raw `.mdx` \+ demo files** (via `degit`) or **compiled plain `.md` files**
* Which **AI coding tool** you use so I can format the local directory instructions for it

+1

* [](https://github.com/nirholas/extract-llms-docs)  
GitHub  
Extract llms.txt documentation from any docs site for AI agents ...  
Extract llms.txt documentation from any docs site for AI agents, with an MCP server and a Next.js web app. - nirholas/extract-llms...
* [](https://github.com/mui/base-ui)  
GitHub  
GitHub - mui/base-ui: Unstyled UI components for building accessible web apps and design systems. From the creators of Radix, Floating UI, and Material UI. · GitHub  
Base UI is an unstyled UI component library for building accessible user interfaces. \* Documentation To get started, check out the...
* [](https://deepwiki.com/mui/base-ui)  
deepwiki.com  
mui/base-ui | DeepWiki  
Internal validation handled by docs-infra docs/package.json10-12; MDX pages located in docs/src/app/(docs)/react/ . ... json8; Gen...

Show all

## well, it seems llms.txt is exactly a copy on node\_modules/@base-ui/react/docs/index.md

well, it seems llms.txt is exactly a copy on node\_modules/@base-ui/react/docs/index.md

11:11 PM

### well, it seems llms.txt is exactly a copy on node\_modules/@base-ui/react/docs/index.md

**That is a great catch—MUI actually ships the generated Markdown docs directly inside the published `@base-ui/react` npm package.**

As seen in the mui/base-ui root `package.json`, the release build (`release:build`) automatically runs `pnpm docs:generate-llms` with `BASE_UI_PUBLISH_DOCS=1` before packaging. That means whenever you install [@base-ui/react from npm](https://www.npmjs.com/package/@base-ui/react?activeTab=readme), you already have the exact `llms.txt` index and every referenced Markdown guide sitting locally in `node_modules`—no `git clone`, `degit`, or web scraping required. [](https://github.com/mui/base-ui/blob/master/package.json)

#### What Is Already in `node_modules/@base-ui/react/docs/`

* **Index File:** `node_modules/@base-ui/react/docs/index.md` (matches `llms.txt` and matches your exact installed library version).
* **Component & Handbook Guides:** All individual `.md` guides referenced by the index are bundled right alongside it in `node_modules/@base-ui/react/docs/`.

#### Update Your `AGENTS.md` to Point Directly to `node_modules`

Because many coding agents ignore `node_modules/` by default unless explicitly instructed to read a specific path, add this rule to your **`AGENTS.md`** (or `CLAUDE.md` / `.cursorrules`):

markdown

```
## Base UI Documentation (Local)
- This project uses `@base-ui/react`.
- **Offline Docs:** Complete version-matched Markdown documentation is bundled inside `node_modules/@base-ui/react/docs/`.
- Before building or modifying any Base UI component, read `node_modules/@base-ui/react/docs/index.md` to locate the relevant component or handbook `.md` file in that directory and follow its exact API and `data-*` attributes.
- **Composition:** Always use the `render` prop for composition; never use `asChild`.

```



_(Note: If you use Cursor or an editor with `.cursorignore`, make sure `!nodemodules/@base-ui/react/docs/**` is allowed if the agent's file-search tool filters out `nodemodules`—though direct file-read tools like Claude Code's `Read` work on `nodemodules` out of the box)._

If you'd like help verifying your editor's ignore rules, let me know which **AI coding tool** you use (e.g., Cursor, Claude Code, Copilot, Windsurf) and I can share the exact ignore/allow config so it never skips `node_modules/@base-ui/react/docs/`.

* [](https://github.com/mui/base-ui/blob/master/package.json)  
GitHub  
base-ui/package.json at master  
\# File metadata and controls "deduplicate": BASE\_UI\_PUBLISH\_DOCS=1 lerna run --concurrency 8 --no-private build
* [](https://base-ui.com/react/overview/quick-start)  
Base UI  
Quick start - Base UI  
A quick guide to getting started with Base UI. View as Markdown. Install the library. Install Base UI using a package manager. Ins...
* [](https://www.npmjs.com/package/@base-ui/react?activeTab=readme)  
NPM  
@base-ui/react - npm  
UI is a library of unstyled React components. You gain. Install the package in your project directory with: npm install @base-ui/r...

# should i use mui baseui

11:11 PM

 \[Highlight start\] **Yes, you should use Base UI (`@base-ui/react`) if you want accessible, unstyled React primitives with complete control over your CSS** \[Highlight end\] **.** It is the stable, actively maintained successor to the deprecated `@mui/base` package. [](https://mui.com/base-ui/getting-started/)

Built by contributors from MUI, Radix, and Floating UI, Base UI reached its v1.0 release in late 2025 and serves as a strong foundation for modern custom design systems. [](https://github.com/mui/base-ui/issues/3579)

### When to Choose Base UI

* **Custom design systems.** Base UI handles complex accessibility, focus management, and keyboard navigation without imposing Material Design styles. You can style components cleanly using Tailwind CSS, CSS Modules, or any CSS-in-JS solution. [](https://www.infoq.com/news/2026/02/baseui-v1-accessible/)
* **Richer out-of-the-box primitives.** Compared to alternatives like Radix UI, Base UI includes more built-in components such as native multi-select, autocomplete, number fields, and meters. [](https://www.youtube.com/shorts/NjTjF1V61xs)
* **Modern ecosystem support.** It is actively maintained by a dedicated team and is supported as the default underlying primitive layer for newer shadcn/ui projects. [](https://hextaui.com/blog/ui-sdk-vs-base-ui-vs-radix)

### When to Skip Base UI

* **You want pre-styled components fast.** Base UI ships with zero default styles or icons. If you do not have a designer or want to ship a standard interface quickly, use a styled library like Material UI or copy-paste styled templates from shadcn/ui. [](https://github.com/mkoskim/mawejs/discussions/440)
* **Legacy React versions.** Base UI targets modern React environments. If you are maintaining an older codebase stuck on React 16, Radix Primitives is a safer fallback. [](https://www.youtube.com/watch?v=9vtSp7pL27w)
* **Concern over past MUI pivots.** One user on [Reddit](https://www.reddit.com/r/reactjs/comments/1lcp02k/should%5Fi%5Fnot%5Fuse%5Fmui/) pointed out that MUI has a history of shifting styling strategies and pausing side projects like Joy UI. While Base UI is now a mature v1+ library backed by key Radix and Floating UI creators, teams that prefer strict independence from MUI's ecosystem often opt for React Aria Components instead. [](https://www.reddit.com/r/reactjs/comments/1lcp02k/should%5Fi%5Fnot%5Fuse%5Fmui/)

### Quick Comparison

| Feature                   | Base UI (@base-ui/react)                             | Material UI (@mui/material)            | Radix Primitives                          |
| ------------------------- | ---------------------------------------------------- | -------------------------------------- | ----------------------------------------- |
| **Styling**               | Unstyled (bring your own CSS)                        | Pre-styled (Material Design)           | Unstyled (bring your own CSS)             |
| **Bundle & Dependencies** | Lightweight, minimal dependencies                    | Heavier, includes Emotion style engine | Lightweight, modular packages             |
| **Component Breadth**     | 35+ primitives (includes Autocomplete, Number Field) | Full suite of UI components and icons  | \~28 core primitives                      |
| **Best For**              | Custom design systems and Tailwind apps              | Rapid internal tools and dashboards    | Proven stability and legacy React support |

_(Note: Make sure to install **`@base-ui/react`** rather than the deprecated `@mui/base` package or Uber's unrelated `baseui` package.)_ [](https://www.untitledui.com/blog/untitled-ui-vs-base-ui)

If you'd like tailored advice, let me know:

* Your **styling setup** (Tailwind CSS, CSS Modules, styled-components?)
* Whether you are starting a **new project** or migrating an existing app

I can help you map out the best setup or compare Base UI directly against React Aria or shadcn/ui for your stack.

* [](https://github.com/mui/base-ui/issues/3579)  
GitHub  
Is base-ui a reliable choice for enterprise frontend libraries? · Issue #3579 · mui/base-ui  
Base UI: Here to stay for years; technical … built by team including people from Radix and Floating UI. focus mainly on Base UI. E...
* [](https://mui.com/base-ui/getting-started/)  
MUI  
MUI Base - Overview  
MUI Base @mui/base has been deprecated and has been replaced by Base UI. We strongly recommend using the new package instead.
* [](https://www.reddit.com/r/reactjs/comments/1lcp02k/should%5Fi%5Fnot%5Fuse%5Fmui/)  
Reddit·r/reactjs  
Should I not use MUI? : r/reactjs - Reddit  
MUI Project Management: MUI has exhibited issues with communication and long-term vision, characterized by frequent changes in rec...

Show all

# what does mui baseui do to make accessible

11:12 PM

### what does mui baseui do to make accessible

**Base UI** (formerly MUI Base) makes React components accessible by  \[Highlight start\] providing **built-in WAI-ARIA compliance, full keyboard navigation, automated focus management, and screen reader support** out of the box \[Highlight end\] . Because it is a headless (unstyled) library built by the creators of Material UI, Radix, and Floating UI, it handles all complex accessibility logic under the hood while giving you complete control over styling. [](https://mui.com/base-ui/getting-started/accessibility/)

#### Core Built-In Accessibility Features

* **WAI-ARIA Roles and Attributes.** Components automatically apply and update the required ARIA roles, states, and properties. For example, a `Select` component manages `aria-expanded` and assigns the `combobox` role without manual wiring.
* **Standardized Keyboard Navigation.** Interactive elements follow WAI-ARIA Authoring Practices Guide patterns so users can operate them entirely without a mouse. Users can move between controls with `Tab`, browse menus or lists using `Arrow` keys, jump with `Home` and `End`, and dismiss popups with `Escape`. [](https://base-ui.com/)
* **Typeahead Selection.** List-based components like `Select` and `Menu` allow users to jump directly to matching options by typing alphanumeric characters. [](https://mui.com/base-ui/getting-started/accessibility/)
* **Automated Focus Management.** Overlays like dialogs and modals include built-in focus trapping so keyboard users do not accidentally tab into background content. Focus order follows the visual layout and returns cleanly when overlays close.
* **Screen Reader Announcements.** Components use proper semantic markup, live regions, and descriptive state attributes so assistive technologies accurately announce dynamic changes.
* **State-Aware Data Attributes.** Instead of forcing CSS classes, [Base UI](https://base-ui.com/) exposes clean state attributes (such as `data-open` or `data-disabled`) and render props. This makes it easy to style accessible states like focus rings and active selections without breaking semantics. [](https://www.infoq.com/news/2026/02/baseui-v1-accessible/)

#### What Developers Still Need to Provide

Because Base UI is unstyled, it cannot enforce visual accessibility on its own. To meet WCAG 2.2 standards in production, you still need to supply a few elements: [](https://mui.com/base-ui/getting-started/accessibility/)

* **Visible Focus Indicators.** You must write CSS for `:focus-visible` states so keyboard users can see which element is active.
* **Color Contrast.** Because you own the stylesheet, you are responsible for ensuring sufficient contrast ratios between text, borders, and backgrounds.
* **Accessible Labels.** You must pass descriptive text, `aria-label`, or associated `<label>` elements to form inputs, icon buttons, and dialogs. [](https://mui.com/base-ui/getting-started/)

Are you looking to implement a **specific Base UI component** (like a Dialog, Combobox, or Menu), or comparing it against another headless library like **Radix UI** or **React Aria**? Let me know and I can share code examples or a detailed breakdown.

+5

* [](https://mui.com/base-ui/getting-started/)  
MUI  
MUI Base - Overview  
MUI Base has no built-in styling solution. This means you have complete control over your app's CSS.
* [](https://mui.com/base-ui/getting-started/accessibility/)  
MUI  
Accessibility - MUI Base  
This page highlights the most common actions ensure that your app is accessible to users who require assistive technologies. WAI-A...
* [](https://www.infoq.com/news/2026/02/baseui-v1-accessible/)  
infoq.com  
MUI Releases Base UI 1 with 35 Accessible Components - InfoQ  
Base UI components come completely unstyled, allowing teams to implement their own design systems without fighting against default...

Show all

## when might it cause friction if you customize deeply wo compliance requirement

when might it cause friction if you customize deeply wo compliance requirement

11:13 PM

### when might it cause friction if you customize deeply wo compliance requirement

When you customize a headless library like Base UI deeply without strict accessibility compliance requirements, **the library's rigid semantic structure and automated behaviors often collide with unconventional UI patterns.** Because Base UI hardcodes WAI-ARIA rules into its component architecture, bending a component to act like something else creates technical friction.

#### 1\. Rigid Component Composition and DOM Structure

Base UI requires specific parent-child hierarchies (such as `Select.Root` \-> `Select.Trigger` \-> `Select.Positioner` \-> `Select.Popup`) to wire up ARIA IDs and focus logic automatically.

* **Custom Layouts:** If a design calls for placing a trigger or menu item in an unusual DOM location—like rendering a floating action button inside a header while its menu lives in a distant sidebar—you have to fight the library's context providers or manually manage portals.
* **Element Swapping (`render` prop):** When replacing default elements with custom components, you must forward refs and spread internal props accurately. Forgetting to merge an `onKeyDown` handler or `ref` breaks the component's built-in state machine, causing weird bugs like menus refusing to close or triggers failing to open.

#### 2\. Aggressive Event Interception and Keyboard Hijacking

To meet strict keyboard standards, Base UI attaches listeners that intercept `Space`, `Enter`, `Escape`, `Tab`, and `Arrow` keys.

* **Nested Interactive Elements:** Putting a custom text input, drag-and-drop handle, or mini-toolbar inside a `Menu.Item` or `Accordion.Trigger` causes conflicts. Base UI's typeahead search or arrow-key navigation will intercept keystrokes meant for your custom inner control.
* **Non-Standard Gestures:** If you are building a creative canvas, game-like UI, or custom spreadsheet where `Arrow` keys or `Escape` should trigger custom app shortcuts instead of closing a popover, you have to actively override or stop propagation on Base UI's event handlers.

#### 3\. Opinionated Focus Trapping and Dismissal

Overlays (Dialogs, Popovers, Menus) aggressively manage focus and "click outside" behavior to keep screen reader and keyboard users from getting lost.

* **Multi-Window or Floating Toolbars:** If you want a non-modal floating palette where users can freely click and type in the background page while the popover stays open, Base UI's default focus restoration and outside-press dismissal will constantly close your UI or yank the user's cursor back to the trigger button.
* **Custom Animation Timings:** Base UI coordinates unmounting with focus return. If you build complex, multi-stage exit animations (like a drawer sliding out while a backdrop fades) without properly hooking into its `data-ending-style` or transition states, focus might jump abruptly or the element might unmount mid-animation.

#### 4\. Unnecessary Bundle and Abstraction Overhead

* **Over-Engineering Simple UI:** If you do not care about screen readers or keyboard navigation and just want a visually wild, mouse-driven dropdown, Base UI's floating positioning engine, focus guards, and ARIA state managers add unnecessary code complexity and bundle weight compared to a simple `useState` toggle and a `<div>`.

Are you running into a **specific customization roadblock** right now (like a custom dropdown, nested inputs, or floating toolbar), or deciding **whether to use a headless library** for an upcoming project? Let me know the UI pattern and I can show you how to work around it or suggest a lighter approach.

## what does baseui do for screen readers

what does baseui do for screen readers

11:15 PM

### what does baseui do for screen readers

For screen readers,  \[Highlight start\] **Base UI builds an invisible semantic layer directly into your components so assistive technologies like VoiceOver, NVDA, and JAWS can understand, navigate, and announce your UI accurately.** \[Highlight end\]  Because a screen reader cannot "see" visual styling, Base UI translates visual states into standardized accessibility trees under the hood.

#### 1\. Semantic Roles & Landmark Mapping

Screen readers rely on HTML tags and ARIA roles to tell the user _what_ an element is before they interact with it.

* **Component Identification:** Base UI automatically injects the right roles (e.g., `role="dialog"`, `role="combobox"`, `role="menu"`, `role="tablist"`, `role="slider"`). Even if you render a component using generic `<div>` or `<span>` elements via the `render` prop, Base UI ensures the screen reader still announces it as a button, switch, or menu item.
* **Structural Grouping:** For complex widgets like `Select` or `RadioGroup`, it wraps items in `role="listbox"` or `role="radiogroup"` so the screen reader announces list boundaries and item counts (e.g., _"Menu, 5 items"_ or _"Option 2 of 5"_).

#### 2\. Automatic Relationship Linking (ID Wiring)

Complex UI elements often live in separate parts of the DOM (for instance, a popup rendered in a React Portal at the bottom of `<body>`). Base UI generates unique, matching IDs to keep them connected for screen readers:

* **Triggers to Popups (`aria-controls`):** Links a trigger button to its floating menu or popover so the screen reader knows which popup belongs to which button.
* **Labels & Descriptions (`aria-labelledby` & `aria-describedby`):** Automatically binds sub-components like `Dialog.Title` and `Dialog.Description` to the main dialog container. When a modal opens, the screen reader immediately reads the title and description aloud without you writing manual IDs.
* **Form Fields:** In `Field` components, it links `Field.Label`, `Field.Control`, and `Field.Error` so validation errors are read out as soon as an input is focused or marked invalid.

#### 3\. Dynamic State Announcements

When a user interacts with a component, Base UI updates ARIA state attributes in real time, prompting the screen reader to announce the change:

* **Open/Close States:** Toggles `aria-expanded="true/false"` on accordions, dropdowns, and popovers.
* **Selection & Toggles:** Updates `aria-checked`, `aria-selected`, or `aria-pressed` on checkboxes, switches, tabs, and select options so the user hears _"Selected"_ or _"Checked"_.
* **Validation & Limits:** Sets `aria-invalid`, `aria-disabled`, `aria-valuemin`, `aria-valuemax`, and `aria-valuenow` on inputs, sliders, and progress bars.

#### 4\. Virtual Cursor & Background Isolation (`aria-hidden` / `inert`)

Screen readers use a "virtual cursor" that allows users to read every piece of text on a page sequentially, even non-interactive text.

* **Background Hiding:** When a modal `Dialog` opens, Base UI hides the rest of the background application from the accessibility tree (using `aria-hidden` or `inert` behavior on sibling nodes). This prevents a screen reader user from accidentally arrowing out of a modal and reading the page behind it.
* **Decorative Element Hiding:** Purely visual helpers—like custom scroll arrows, backdrop overlays, or focus guard spans—are automatically marked `aria-hidden="true"` so screen readers skip over them instead of reading meaningless clutter.

#### 5\. Focus Routing for Announcements

Screen readers typically announce whatever element currently holds DOM focus.

* When you open a `Menu` or `Dialog`, Base UI automatically shifts focus to the first interactive item (or the dialog container itself) so the screen reader immediately begins reading the new context.
* When you press `Escape` to close it, Base UI returns focus to the exact trigger button that opened it, ensuring the user doesn't lose their place on the page.

Are you testing a **specific Base UI component with a screen reader** (like VoiceOver or NVDA) and noticing unexpected announcements, or trying to **customize how a component gets announced**? Let me know which component and screen reader you're using and I can help troubleshoot or provide a code snippet.

## will all these cause friction for my app, when or when not

will all these cause friction for my app, when or when not

11:16 PM

### will all these cause friction for my app, when or when not

 \[Highlight start\] **No, most of these screen reader features run completely invisibly in the background and will not cause any friction for your app.** \[Highlight end\] 

ARIA attributes, semantic roles, and automatic ID linking are passive metadata—visual users and mouse events never interact with them. Friction only happens when a screen reader feature **actively modifies the DOM, blocks background interaction, or forces specific sub-components.**

#### When It Causes Zero Friction (90% of Features)

You can safely ignore these—they require zero effort and never interfere with custom styling or layout:

* **ARIA Roles & State Attributes (`role`, `aria-expanded`, `aria-selected`):** These are just HTML attributes. They do not affect CSS layout, flexbox/grid rendering, or mouse clicks.
* **Automatic ID Wiring (`aria-controls`, `aria-labelledby`):** Base UI generates and attaches these IDs silently. Unless you are manually hardcoding conflicting `id` attributes on those exact elements, you will never notice them.
* **Decorative Hiding (`aria-hidden="true"` on backdrops/arrows):** Only hides elements from assistive tech; your visual UI remains untouched.

#### When It _Will_ Cause Friction

Friction occurs only in specific edge cases where Base UI alters how the page behaves to protect screen reader users:

| Feature                                                  | When It Causes Friction                                                                                                                                                                                                      | When It Does _Not_ Cause Friction                                                                                                |
| -------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| **Background Isolation (inert / aria-hidden on <body>)** | You want a **non-modal floating UI** (like a persistent chat widget, floating inspector, or picture-in-picture player) where users can still click or interact with the main page while the popup is open.                   | Standard **modal dialogs**, confirmation alerts, or slide-over drawers where the background _should_ be blocked until dismissed. |
| **Required Semantic Sub-Components**                     | You omit a required child like Dialog.Title because your design has no visible header. Base UI will log console warnings or leave the dialog unnamed unless you visually hide the title with CSS (sr-only).                  | Standard UI patterns that naturally include titles, labels, and descriptions.                                                    |
| **Focus Routing on Open/Close**                          | You want a popover to open silently on hover or background event **without** stealing keyboard focus from whatever input the user is currently typing into.                                                                  | Standard click-to-open menus, dropdowns, and modals where the user expects to interact with the newly opened UI immediately.     |
| **Strict Role Expectations**                             | You nest complex interactive widgets inside simple ones (e.g., putting a clickable delete button _inside_ a Select.Item or Accordion.Trigger), which breaks ARIA parent-child rules and causes erratic click/focus behavior. | Standard lists, menus, tabs, and accordions where items represent a single action or value.                                      |

#### Rule of Thumb

* **Stick with Base UI** if your custom components still behave like standard web patterns (buttons, dropdowns, modals, tabs, tooltips)—even if they look wildly creative visually.
* **Skip Base UI** (or use a lighter primitive like Floating UI alone) if you are building non-standard spatial interfaces—like a drag-and-drop canvas, node editor, video timeline, or floating multi-window workspace—where global focus trapping and background isolation will actively fight your UX.

What **kind of app or interface** are you building (e.g., a standard SaaS dashboard, a creative canvas/editor, or a mobile-style web app)? Share a bit about your layout or tricky UI elements and I can tell you right away if Base UI will help or get in the way.

## will all these, i mean all baseui impl for accessibility, cause friction for my app, when or when not

will all these, i mean all baseui impl for accessibility, cause friction for my app, when or when not

11:16 PM

### will all these, i mean all baseui impl for accessibility, cause friction for my app, when or when not

 \[Highlight start\] **Most of Base UI's accessibility implementation will cause zero friction** \[Highlight end\] , even with heavy visual customization. Out of all the features Base UI bundles together, roughly **80% are completely passive** and only **20% actively control browser behavior**—which is the only place friction can ever happen.

Here is the complete breakdown of the entire accessibility stack, sorted by whether it affects your app's runtime behavior or stays completely out of your way.

#### 1\. Zero Friction: Passive Metadata (Never Interferes)

These features only attach HTML attributes or inspect component state. They never hijack events, move focus, or alter your layout.

* **ARIA Roles & States** (`role="menu"`, `aria-expanded`, `aria-checked`, `aria-disabled`)
* **Automatic ID Linking** (`aria-labelledby`, `aria-describedby`, `aria-controls`)
* **State Data Attributes** (`data-open`, `data-selected`, `data-focus-visible`)
* **Form Association & Validation Attributes** (`aria-invalid`, `aria-required`)
* **Screen Reader Hiding on Decorative Nodes** (`aria-hidden="true"` on backdrops/arrows)

**Verdict:** You can style components however you want—3D transforms, custom animations, wild CSS Grid layouts—and none of these will ever break or slow down your app.

#### 2\. Situational Friction: Active Behavioral Controls (Only Interferes in Specific UI Patterns)

These features take over keyboard events, DOM focus, or pointer blocking to satisfy accessibility specs. They only cause friction when your UX intentionally breaks standard web conventions.

| Accessibility Feature                                                                                          | When It Causes **No Friction**                                                    | When It **Will Cause Friction**                                                                                                                                                      |
| -------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Keyboard Navigation & Typeahead** (Arrow keys, Space, Enter, typing letters to jump to items)                | Standard menus, dropdowns, tabs, radio groups, and sliders.                       | You put a **text input, search box, or custom shortcut handler** inside a menu item, tab, or accordion header—Base UI will intercept keystrokes meant for your inner input.          |
| **Focus Trapping & Focus Return** (Locking Tab inside a modal and snapping focus back to the trigger on close) | Standard confirmation modals, drawers, and dropdown menus.                        | You want **non-modal floating panels** (e.g., a floating tool palette or chat window) where users can click and type in the main page while the panel stays open.                    |
| **Background Isolation** (inert / aria-hidden applied to the rest of the page when a modal opens)              | Full-screen overlays or blocking dialogs where the background should be inactive. | You have **multiple independent overlays** open at once (like a global toast notification or floating widget that must remain clickable while a dialog is open).                     |
| **Outside-Click & Escape Dismissal** (Auto-closing popups when clicking outside or pressing Esc)               | Standard popovers, tooltips, and context menus.                                   | You are building **complex multi-step workflows** inside a popover where accidental outside clicks wipe out user progress, or Esc is already bound to a canvas/editor shortcut.      |
| **Strict DOM Hierarchy & Ref Forwarding** (Requiring Root \-> Trigger \-> Popup structure and merged refs)     | Standard component composition with custom Tailwind/CSS classes.                  | You split a trigger and its popup across **completely unrelated React trees** without shared context, or wrap elements in third-party libraries that swallow ref or onKeyDown props. |

#### The Bottom Line

* **You will experience ZERO friction** if you are building a standard web app (SaaS, e-commerce, dashboards, content sites) where you just want **100% custom visual design** on top of familiar UI controls (buttons, selects, modals, tabs, tooltips).
* **You WILL experience friction** if you are building a **spatial, canvas-based, or desktop-style multi-window app** (like Figma, a video editor, a node graph, or an IDE) where focus, keyboard shortcuts, and floating panels do not follow standard document rules.

If you share **one or two specific UI components or interactions** you're planning to build (for example, a custom multi-select dropdown, a floating toolbar, or a draggable card), I can tell you immediately if Base UI will handle it smoothly or if you'll hit one of those friction points.

## can i use baseui easily anyway for complex apps, like if you use primitive components when needed

can i use baseui easily anyway for complex apps, like if you use primitive components when needed

11:21 PM

### can i use baseui easily anyway for complex apps, like if you use primitive components when needed

 \[Highlight start\] **Yes, you can easily use Base UI for complex apps by mixing its high-level components with low-level primitives—or stepping down to Floating UI—only where your custom UX needs it.** \[Highlight end\] 

Base UI is built modularly on top of Floating UI, so you are never forced into an all-or-nothing architecture. You can let Base UI handle 90% of your app's standard UI while using escape hatches for the 10% that behaves unconventionally.

#### 1\. Use Base UI's Built-in Escape Hatches

Before abandoning a Base UI component for a complex feature, check its built-in configuration props—many "friction" behaviors can be toggled off directly:

* **Non-Modal Overlays (`modal={false}`):** On `Dialog` and `Popover`, setting `modal={false}` disables background `inert` locking and focus trapping. Users can keep interacting with your main workspace, canvas, or background controls while the panel stays open.
* **Controlled State (`open` & `onOpenChange`):** Instead of letting Base UI auto-close on outside clicks or `Escape`, you can intercept `onOpenChange` and inspect the `reason` argument (e.g., `'escape-key'`, `'outside-press'`) to ignore dismissals that would interrupt a user's workflow.
* **Custom Focus Targets (`initialFocus` / `finalFocus`):** You can pass refs or callbacks to override where focus lands when an overlay opens or closes, preventing focus from jumping unexpectedly during complex transitions.

#### 2\. Drop Down to Lower-Level Primitives for Custom Widgets

When a component's built-in state machine is too opinionated (for example, a searchable command palette with nested buttons, or a multi-pane floating inspector), you can drop down a layer without leaving the ecosystem:

* **Use `Popover` instead of `Menu` or `Select`:** `Menu` and `Select` enforce strict arrow-key navigation and typeahead rules. If you want a dropdown containing text inputs, drag handles, or custom layouts, wrap them in a `Popover` instead—it gives you positioning and open/close logic without hijacking inner keystrokes.
* **Drop down to `@floating-ui/react` directly:** Because Base UI uses Floating UI under the hood for all its positioning, you can use Floating UI directly for completely bespoke spatial UI (like canvas context menus, node tooltips, or custom drag-and-drop overlays) while sharing the exact same positioning engine and bundle dependencies.

#### 3\. Hybrid Architecture Pattern for Complex Apps

In large or complex applications (like design tools, IDEs, or data-heavy dashboards), a clean, low-friction setup looks like this:

* **Standard App Chrome -> Base UI Components:** Use `Dialog`, `Tabs`, `Select`, `Switch`, `Tooltip`, and `Accordion` for settings modals, sidebars, forms, and navigation. You get rock-solid accessibility and keyboard polish for free.
* **Custom Workspace / Canvas -> Lightweight Primitives:** Use `Popover` (with `modal={false}`) or raw Floating UI hooks (`useFloating`, `useInteractions`) for floating toolbars, inspector palettes, and canvas overlays where you own the keyboard shortcuts and focus rules.

Would you like to see a quick **code example of overriding Base UI's dismissal/modal behavior** (like `modal={false}` or intercepting `onOpenChange`), or are you planning a **specific complex widget** where we can map out which layer to use?

# . sh

interesting

```
 ...f/humility/source % cd ..
 ...Documents/f/humility % link contributing.md docs/contributing.md
 ...Documents/f/humility % link contributing.md ./docs/contributing.md
 ...Documents/f/humility % cd docs
 ...f/humility/docs % link ../contributing.md contributing.md
```


