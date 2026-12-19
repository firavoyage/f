# what do ppl write in a prd for coding agents

9:19 PM

### what do ppl write in a prd for coding agents

A Product Requirements Document (PRD) for coding agents—like Cursor, Claude Code, Devin, or GitHub Copilot Workspace—differs from a traditional PRD. Because AI agents lack institutional context and will readily hallucinate or over-engineer ambiguous instructions, these PRDs focus heavily on  \[Highlight start\] **machine-readable constraints, explicit file paths, and deterministic verification steps** \[Highlight end\]  rather than business rationale.

#### Core Sections of an Agent-Ready PRD

* **High-Level Goal & Non-Goals:** A 2–3 sentence summary of what is being built, followed by an explicit "Out of Scope" list. Coding agents love to refactor adjacent files; strict non-goals prevent them from breaking unrelated code.
* **Tech Stack & Environment Context:** Exact versions of frameworks, libraries, package managers, and runtime environments (e.g., `Next.js 15 App Router, TypeScript strict mode, Tailwind v4, pnpm`).
* **File & Architecture Map:** Explicit paths of files to create, modify, or use as reference patterns (e.g., _"Follow the exact schema pattern in `src/db/schema/users.ts`"_).
* **Step-by-Step Implementation Plan:** Small, atomic tasks ordered sequentially (e.g., 1\. Database migration -> 2\. API route -> 3\. UI component). Agents perform vastly better when executing discrete milestones rather than one massive prompt.
* **Data Models & Interfaces:** Exact TypeScript types, Zod schemas, SQL DDL, or JSON payloads. Providing the exact shape of inputs and outputs eliminates guesswork.
* **Edge Cases & Error Handling:** Explicit instructions on what should happen when things fail (e.g., _"If the external API returns a 429, retry twice with exponential backoff, then return a 503 error"_).
* **Verification & Acceptance Criteria:** Executable commands the agent can run to prove its work is done (e.g., _"Run `pnpm test src/auth` and `pnpm typecheck`. Both must exit with code 0"_).

---

#### Traditional PRD vs. Coding Agent PRD

| Section             | Traditional Human PRD                            | Coding Agent PRD                                         |
| ------------------- | ------------------------------------------------ | -------------------------------------------------------- |
| **Context**         | User personas, market research, business KPIs    | Repo structure, exact file paths, existing code patterns |
| **Requirements**    | User stories (_"As a user, I want to..."_)       | Technical specs, TypeScript interfaces, API contracts    |
| **Boundaries**      | Future roadmap phases                            | Strict "Do Not Touch" files and anti-patterns            |
| **Success Metrics** | Conversion rates, user adoption, latency targets | Passing unit tests, zero linter/type errors, CLI outputs |

Traditional PRD vs. Coding Agent PRD

---

#### Best Practices When Writing for Agents

* **Save it as Markdown in the repo:** Developers typically store these as `PRD.md` or `.cursor/plans/feature.md` so the agent can reference it continuously as it checks off tasks.
* **Include a "Checklist" format:** Using `- [ ]` checkboxes allows the agent to track its own state across long context windows or multi-step sessions.
* **Reference existing files instead of explaining style:** Instead of writing five paragraphs on how to write clean React components, point the agent to one golden example file already in your codebase.

If you're building a feature right now, tell me:

* **Which coding agent** you are using (e.g., Cursor, Claude Code, Windsurf, Devin)
* **What you are building** and your tech stack

I can generate a tailored PRD template or draft the spec for you.

## what about spec

what about spec

9:19 PM

### what about spec

In AI-assisted coding workflows, the **PRD defines _what_ to build and the _why/constraints_, while the Technical Spec (`SPEC.md`) defines _how_ to engineer it at the code level.**

Many developers use a two-step workflow: they feed a `PRD.md` to a reasoning model to generate a `SPEC.md`, and then hand that `SPEC.md` to the coding agent to execute. Because a spec is the final blueprint before code is written, it eliminates nearly all architectural guesswork.

#### What Goes Into a Coding Agent Spec (`SPEC.md`)

* **System Architecture & Data Flow:** A concise ASCII diagram or bulleted trace showing how data moves from the UI/client through middleware, services, and the database.
* **Exact File & Directory Tree:** A visual tree showing every file to be created (`[NEW]`) or edited (`[MODIFY]`), preventing the agent from putting files in the wrong folders.
* **Concrete Contracts & Schemas:** Full code blocks of TypeScript interfaces, Zod validation schemas, SQL migrations, or GraphQL/OpenAPI definitions.
* **Function Signatures & Logic Rules:** Exact function names, parameters, return types, and step-by-step pseudocode for complex business logic (e.g., _"In `calculateProration()`, if `daysRemaining <= 0`, return `0` immediately"_).
* **State Management & Caching:** How client or server state is updated, invalidated, or persisted (e.g., _"Call `queryClient.invalidateQueries({ queryKey: ['users'] })` on mutation success"_).
* **Security & Performance Guardrails:** Explicit checks the agent might otherwise skip (e.g., _"Verify `session.user.id === resource.ownerId` before querying; add a composite index on `(tenantid, createdat)`"_).
* **Test Cases & Verification Matrix:** Specific unit and integration test scenarios written as input/output pairs, plus the exact terminal commands required to verify them.

---

#### PRD vs. Spec in an Agent Workflow

| **Dimension**         | **PRD (PRD.md)**                                      | **Technical Spec (SPEC.md)**                             |
| --------------------- | ----------------------------------------------------- | -------------------------------------------------------- |
| **Primary Question**  | _What_ behavior do we want, and what is out of scope? | _How_ will the code, data, and files be structured?      |
| **Granularity**       | Feature-level requirements, edge cases, user flows    | Function-level signatures, SQL schemas, file paths       |
| **When it's written** | First, by the human (or refined with an AI)           | Second, often generated by an AI from the PRD + codebase |
| **Agent Freedom**     | Medium (agent decides internal code structure)        | Low (agent strictly implements the blueprint)            |

PRD vs. Spec in an Agent Workflow

---

#### Pro-Tips for Agent Specs

* **Keep specs scoped to one PR:** If a `SPEC.md` exceeds \~300–400 lines, coding agents start losing track of earlier constraints due to context degradation. Split large features into `SPEC-1-db.md`, `SPEC-2-api.md`, etc.
* **Use "Negative Constraints":** Explicitly state anti-patterns (e.g., _"Do NOT use `useEffect` for data fetching; use Server Actions"_ or _"Do NOT install new npm packages"_).
* **Embed copy-pasteable commands:** Put the exact build, lint, and test commands at the very top and bottom of the spec so the agent runs them automatically before finishing.

If you'd like, I can:

* Share a **copy-pasteable `SPEC.md` template**
* Show you the **prompt people use to turn a PRD into a Spec**
* Help you **draft a spec** if you share a feature idea

Let me know which would be most helpful.

## what about design doc

what about design doc

9:19 PM

### what about design doc

In coding agent workflows, a **Design Doc (** \[Highlight start\] **`DESIGN.md`) is the highest-level architectural blueprint—covering**  \[Highlight end\] **_why_ a technical approach was chosen, system-wide trade-offs, and cross-service boundaries—before breaking work down into file-level Specs.**

While developers often use "Design Doc" and "Spec" interchangeably for small features, teams building complex systems or multi-repo changes separate them so the coding agent understands **macro constraints** without getting drowned in micro implementation details (or vice versa).

#### What Goes Into an Agent-Ready Design Doc (`DESIGN.md`)

* **Context & Problem Statement:** The technical bottleneck, scaling limit, or system gap being solved, plus links to existing relevant directories or services.
* **Architectural Options & Trade-Offs:** A brief comparison of 2–3 approaches considered and _why_ the chosen one won (e.g., _"Chose Postgres `LISTEN/NOTIFY` over Redis Pub/Sub to avoid adding a new infrastructure dependency"_). This stops the agent from second-guessing or refactoring your architecture mid-task.
* **System Topology & Sequence Diagrams:** Mermaid.js or ASCII diagrams showing how microservices, queues, databases, and external APIs interact. LLMs parse Mermaid diagrams remarkably well.
* **Data Storage & Migration Strategy:** High-level schema changes, backwards-compatibility rules, and zero-downtime rollout steps (e.g., _"Expand-and-contract pattern: add nullable column first, backfill, then enforce NOT NULL"_).
* **Failure Modes & Blast Radius:** What happens when dependencies fail, retry/dead-letter policies, rate limits, and rollback procedures.
* **Cross-Cutting Concerns:** Auth/permissions model, observability (structured logging, metrics, tracing), and security boundaries.
* **Milestone Breakdown:** High-level phases that later get turned into individual `SPEC.md` files or PRs.

---

#### How PRD, Design Doc, and Spec Fit Together

| **Document**               | **Core Focus**                                                               | **Scope**         | **How the Coding Agent Uses It**                                               |
| -------------------------- | ---------------------------------------------------------------------------- | ----------------- | ------------------------------------------------------------------------------ |
| **PRD** (PRD.md)           | **Product & Behavior:** User flows, acceptance criteria, non-goals           | Feature / Epic    | Understands _what_ success looks like and what _not_ to touch                  |
| **Design Doc** (DESIGN.md) | **Architecture & Trade-offs:** System topology, data strategy, failure modes | System / Multi-PR | Understands _why_ patterns were chosen so it doesn't violate system invariants |
| **Tech Spec** (SPEC.md)    | **Code Blueprint:** Exact file paths, function signatures, types, test cases | Single PR / Task  | Executes line-by-line implementation with minimal guesswork                    |

How PRD, Design Doc, and Spec Fit Together

---

#### Practical Tip: When to Skip It

* **Skip `DESIGN.md` for standard CRUD features:** If you are adding a new endpoint or UI page using existing patterns, a `PRD.md` \+ `SPEC.md` (or just a detailed `SPEC.md`) is plenty.
* **Use `DESIGN.md` for greenfield systems or deep refactors:** When introducing a new queue, auth flow, database engine, or multi-service integration, feed `DESIGN.md` to your agent during planning mode so it generates compliant `SPEC.md` files for each phase.

Would you like to see:

A **Mermaid-friendly `DESIGN.md` template** optimized for coding agentsAdvice on **which combination of docs** fits the size of your current project