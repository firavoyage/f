# Dify Features

research notes on langgenius/dify, its feature set, information architecture and interaction design, use cases, user sentiment, the outlook for visual workflow middleware, and how it compares to alternatives.

## What it is

Dify is a source-available LLM application platform from LangGenius, Inc. It combines a visual workflow canvas, a RAG pipeline, an agent runtime, a prompt IDE, model management, and observability into one workspace, and it gives every app it builds an API. The pitch is moving from prototype to production without rebuilding the stack.

Three product shapes:

- **Dify Cloud** - managed hosted service.
- **Dify Enterprise** - self-hosted or VPC deployment with SSO, RBAC, audit logs, multi-workspace management, and support.
- **Dify Community Edition** - self-hosted via Docker Compose, single workspace, full agent runtime and workflow editor.

The repo is one of the most-starred AI projects on GitHub (reports ranged from ~159k to ~162k stars through late 2026, with a release cadence of roughly every two to three weeks).

## Core feature set

- **Workflow** - build and test AI workflows on a visual canvas with nodes for model calls, retrieval, conditions, tools, and human input.
- **Comprehensive model support** - hundreds of proprietary and open-source models from dozens of providers, plus any OpenAI-compatible endpoint and self-hosted models.
- **Prompt IDE** - craft prompts, compare model behavior, and add features like text-to-speech to chat apps.
- **RAG pipeline** - document ingestion through retrieval: extraction from PDFs, PPTs, and other formats, cleaning, chunking, indexing, retrieval, and reranking.
- **Agent** - autonomous agents with their own sandbox. They run commands, install software, and handle files. You can describe the agent you want and it builds itself, or configure it by hand. Skills, tools from the Dify Marketplace, MCP servers, or your own APIs can be attached. An agent runs as a chat app or as a node inside a workflow.
- **LLMOps** - monitor and analyze logs and performance over time, and improve prompts, datasets, and models from production data and annotations. Observability integrations include Opik, Langfuse, and Arize Phoenix.
- **Backend-as-a-Service** - every offering has a corresponding API, so Dify can be embedded in your own business logic.
- **Triggers** - workflows can start on a schedule, a webhook, or external events, not only from a user.

## App types and key concepts

Dify's Studio builds agentic apps that publish as API, web app, embed, or MCP server. The app types run on the same workflow engine underneath:

- **Workflow** - single-turn tasks, good for batch execution. Starts from user input or a trigger.
- **Chatflow** - a workflow triggered each turn of a conversation. Adds conversation variables, memory in LLM nodes, and streaming text, images, and files mid-run. Always starts from user input.
- **Chatbot**, **Agent**, and **Text Generator** - three simpler legacy app types built on the same engine.

Other concepts:

- **Dify DSL** - YAML describing an app: nodes, prompts, variables, and settings, but not logs or knowledge bases. Exporting writes the DSL; importing rebuilds the app. Since 1.18.0 export produces an app package (`.ifpkg`) that bundles the DSL with icons and agent skills/files. This is how apps are shared, published as templates, and moved between instances.
- **Variables** - labeled containers referenced by name. Conversation variables exist only in Chatflow and persist across turns of one conversation, useful for a running to-do list or token cost.
- **Agent skills** - a skill is a procedure for one specific task, distinct from the prompt that sets the agent's overall role. Skills are uploaded as a `.zip` or `.skill` package with a `SKILL.md` inside.
- **Agent sandbox** - roughly 20 GB of storage where the agent runs commands and handles files while it works.

### Building agents by chat

A notable recent interaction: an agent can be built by describing it in Build mode. You talk to the live agent, it edits its own configuration panel, and you Apply or Discard. It writes its setup into a `build_note.md` that it reads back at the start of every conversation, which doubles as memory across build chats. The model and tools still have to be set by hand. During published runs, anything the agent adds is temporary, so a run cannot mutate the agent itself.

## Architecture sketch

Dify is not a single conversation loop. The pieces are deliberately separated, which is a large part of its product character:

- **Next.js console** and public service API both hit the Flask app.
- **Workflow runtime** uses `graphon` (`Graph`, `GraphEngine`, `VariablePool`) with Dify layers for tenant, app, user, quota, files, and persistence on top. Dify adds agent, datasource, knowledge retrieval/index, and trigger nodes.
- **Celery workers** absorb long-running work: workflow execution, dataset indexing, RAG pipeline runs, triggers, schedules, mail, plugin checks, retention cleanup. Slow work stays off the API request thread.
- **RAG** lives in `api/core/rag` split into extractor, splitter, index processor (paragraph, parent-child, QA), datasource with keyword and vector backends, retrieval, reranking, and pipeline. Vector backends are discovered by entry point (Qdrant, Weaviate, pgvector, Milvus, and more), which keeps vendor dependencies out of core.
- **Plugin daemon** runs models, tools, datasources, agent strategy, trigger providers, and OAuth in its own Docker service, called over HTTP. This isolates a fast-moving, failure-prone surface from the core API.
- **MCP both ways** - Dify apps can be exposed as MCP tools, and Dify consumes MCP servers. A separate `dify-agent` package (with `agenton`, a FastAPI server, and a Redis run store) looks like an experimental space for the agent layer.

## Information architecture and interaction design

The top-level workspace model is organized around a build-connect-ship-monitor loop:

- **Orchestrate** - workflows and chatflows on the canvas, plus agents, chatbots, and more.
- **Knowledge** - import documents and data so apps can retrieve and cite them.
- **Publish** - ship as a web app, website embed, API, or MCP server.
- **Monitor** - usage, latency, cost, errors, logs, and annotations.
- **Integrations** - model providers, tools, data sources, and external services, largely from a Marketplace.

The design intent is a low learning cost, visual logic you can inspect and hand off, and team-readiness through shared workspaces, roles, and activity logs. It explicitly supports three levels of engagement: no-code (start from a template, edit the prompt), low-code (forms for inputs, variables between steps), and code (drop into a code node for custom logic).

Practitioner observations about the interaction:

- The canvas is praised for a clean, well-segmented design, a readable execution path, and a minimap for large flows.
- The visual abstraction has a ceiling. Once a workflow needs real conditional logic, loops with dynamic exit conditions, or state management, the canvas starts to feel like a constraint, and teams fall back to a code node.
- Debugging is consistently described as the weak point. Logs exist, but tracing which node produced a bad output is hard; error messages like "node execution failed" are vague. Several teams pipe outputs into LangSmith or Helicone as a workaround.
- Onboarding is heavier than the marketing implies. Non-engineers usually need an engineer involved for anything beyond a prototype.

## Editions and pricing

Cloud plans (prices exclude tax; monthly and annual are different billing choices):

- **Sandbox** - free. One member, up to 5 apps, 200 AI credits total, 50 knowledge documents, 50 MB vector storage, 500 app runs/month announced, 30-day logs.
- **Professional** - $59/workspace/month or $590/year. Three members, up to 50 apps, 5,000 AI credits/month, 500 knowledge documents, 5 GB vector storage, no monthly app run limit, real-time canvas collaboration, version control, custom web app branding.
- **Team** - $159/workspace/month or $1,590/year. 50 members, up to 200 apps, 10,000 AI credits/month, 5,000 knowledge documents, 20 GB vector storage, unlimited triggers, top-priority processing.

Self-hosted:

- **Community** - free software, single workspace, you supply infrastructure and operations.
- **Enterprise** - custom quote. Multiple workspaces, SSO/SAML, RBAC, audit logs, admin API, enterprise management, and support.

Announced per-minute request limits on Cloud: 50 (Sandbox), 300 (Professional), 600 (Team).

## Use cases

- **Document Q&A / knowledge chatbot** - the most common entry point. A "hands-off" knowledge-base assistant, often wrapping a membership site later.
- **Internal AI platform** - a company-wide builder for non-engineers.
- **Batch and single-turn tasks** - classification, extraction, translation, content pipelines via Workflow apps.
- **Agentic workflows** - multi-step processes combining model calls, retrieval, conditions, tools, and human input.
- **Embedded AI backend** - call Dify from your own product through its API or expose it as an MCP tool.
- **Automation glue** - combine with n8n, which can call a Dify workflow over HTTP to put an AI step inside a larger business process.

### Adoption examples

- **Maersk** replaced an in-house AI platform with Dify Enterprise after a head-to-head evaluation. One app shipped 16x faster (1 person × 2 weeks vs 4 people × 4 months). Around 90 production apps and 25,000 active users by late 2025, with apps for customer experience, email auto-resolution, and tariff audit.
- **Kakaku.com** rolled out Dify Enterprise company-wide on GKE with Helm, Azure AD SSO, multi-workspace per team, and BigQuery/Looker for usage analytics. Within a month 30% of employees had accounts and 70 apps; later nearly 950 internal apps with 75% of employees registered.
- **ETS** runs Dify Enterprise as its internal AI platform for ~2,000 staff with a 12-person platform team supporting 50-60 production apps, and reports about 30 minutes from business discussion to deployable prototype.
- **A consumer-electronics company** built 200+ apps in a month-long trial, 60 in active use; a voice-of-customer workflow cut analysis time from 8 hours to 3 per task and tripled review throughput.
- **Yamashita**, a Japanese care-equipment rental firm, used Dify for a no-code sales coaching chatbot, improving training efficiency by around 60%.

## User sentiment

Aggregate ratings are decent but not glowing. G2 sits around 4.1/5 from a small review base. A Reddit sample over 2024-2026 found roughly 40% positive, 40% neutral, 20% negative across the most-discussed threads, with a net positive lean.

**What people like**

- Fast first prototype, often under an hour for a basic chatbot over a small knowledge base.
- Well-thought-out design and clean separation between flows.
- Good fit for simple, hands-off knowledge bases and low-code classifier pipelines.
- Model-agnostic setup and easy API/web app publishing.

**Recurring complaints**

- **Debugging and observability** - the loudest theme. Tracing a bad output through a complex workflow is painful compared to code.
- **Visual abstraction breaks down** - real branching, dynamic loops, and state push users back into code.
- **Plugin ecosystem depth** - marketplace is growing but thin for enterprise systems; teams write custom HTTP nodes instead.
- **Upgrade friction** - aggressive release cadence brings breaking changes between minor versions and sometimes thin migration docs; self-hosters learn to freeze versions and stage upgrades.
- **Cloud limits** - low variable size limits, no hidden input variables at chat start, no simple membership tests, and blunt support responses were called out in a harsh G2 review.
- **Onboarding** - non-developers need more hand-holding than advertised.
- **Flowchart critique** - some developers argue a flowchart GUI undermines the point of autonomous agents ("flowcharts kill the whole point of agents"), reflected in parts of r/ClaudeAI and r/LocalLLaMA.

One community framing sums up the arc: a great demo, a mediocre prototype tool, and a real production tool only if you commit to learning its internals.

## Comparison with alternatives

The maintained contest is mainly Dify, Langflow, and n8n. Flowise's repository was archived in 2026 and its core team wound down, so it is a migration question rather than a live competitor.

| | Dify | Langflow | n8n | Flowise |
| --- | --- | --- | --- | --- |
| Focus | LLM app platform: visual workflows, RAG, agents, API | Python-friendly canvas, editable components, flows as API/MCP | Workflow automation with an AI agent layer; triggers and connectors | Visual builder for LLM apps and agents (archived) |
| Knowledge / RAG | Knowledge base, knowledge pipeline, external knowledge via API | Embedding models, vector stores, knowledge bases; strong RAG breadth | Vector stores and embeddings as nodes | Document stores and vector DBs as nodes |
| Agents | Agent node, agents with own sandbox and skills | Multi-agent orchestration | AI Agent node with tools and memory | Assistant, Chatflow, Agentflow |
| MCP | Client (HTTP) and server | Client and server | Server built in, client node, server trigger | Client and server |
| Human-in-the-loop | Human Input node | Pause and approve | Approval before tool call | Approval per tool or node |
| Code | Python and JavaScript in a sandbox | Python in every component | JavaScript and Python | Custom code and expressions |
| Triggers | Schedule, webhook, integrations | Webhook, API | Webhook, schedule, queues, many apps | Prediction API |
| Publishing | Web app, API, embed, MCP | API, embed, MCP, `/api/v1/responses` | Chat Hub, webhooks, embedded chat | Embed widget, share, API |
| Integrations | Plugins and marketplace | Hundreds of prebuilt components | 2,000+ listed | 100+ sources/tools/vector DBs |
| Status | Active, frequent releases | Active (owned by IBM via DataStax) | Active | Archived, end of life |

Also relevant: **Coze Studio** (open-source Go backend, agents/apps/workflows, modest hardware, smaller community, quiet since mid-2026), **Activepieces**, and **Sim**.

**Rules of thumb**

- LLM applications with a knowledge base and publishing, mixed product and engineering users: **Dify**.
- Python teams who want editable components and want flows served as API/MCP: **Langflow**.
- The AI call is one step in a larger business process with triggers and SaaS connectors: **n8n**.
- Governed agents with audit trails, SSO, and RBAC: an enterprise agent platform (Dify Enterprise or a dedicated one).
- Existing Flowise installs: fork or migrate; do not start new projects on it.

Dify and n8n are frequently combined rather than pitted against each other: Dify for the RAG assistant, n8n for the surrounding automation, with one calling the other over HTTP.

## The future of visual workflow middleware

This is the live debate of 2026, and Dify sits right in the middle of it.

**The case against the canvas.** Flowise's shutdown note argued that as reasoning models improved, developers moved to coding agents like Claude Code for complex tasks, and "the typical rigid workflow low-code approach quickly hits the limit when it comes to complexity." Supporting evidence from the automation vendors themselves: OpenAI's Agent Builder canvas launched in October 2025 and was wound down by late 2026, with replacements being code-first (Agents SDK); n8n shipped an MCP server letting an outside AI client build, validate, run, and self-repair workflows, and moved its "Build with AI" button to its own assistant; Zapier let Zaps be built from Claude, ChatGPT, or Cursor. In each case the starting point moved from drawing to describing, and the canvas became the place you inspect what a machine built. One argument frames the shift as authoring versus runtime: low-code was a workaround for expensive software, coding agents changed that price, and the durable value of these platforms is their runtime (hosting, credential storage, retries, execution logs), not the act of drawing. MCP further weakens the connector moat, though its authorization is still immature.

**The case for the canvas.** The same shutdown was widely read as one company's story, not the death of the category. n8n kept growing through the shift, on the order of six-fold user growth and ten-fold revenue growth in 2025. Visual builders remain strong for a large audience that will never open a terminal, and they make the state of an automation obvious at a glance. n8n's CEO argues for hybrid systems combining AI, code, and human checkpoints, with code when the path is known. Nodes are observability devices: the biggest risk with prompt-based agents is invisible failure, and autonomous agents bring failed API calls, credit drain, and security exposure. Zapier measured that letting a model lead orchestration cost 2.1x overall versus fixed steps with a model only where needed, and 8.3x for workflows running fewer than 30 times a month.

**The synthesis.** The workload shape decides:

- Path-mostly-knowable, deterministic, mission-critical plumbing, structured data and predictable branches: the graph wins (n8n, Dify workflow, Zapier).
- Intent-must-be-interpreted, open text, multilingual, high edge-case frequency: code-native agents win.
- A rough rule from practitioners: if a use case takes ten minutes or less in a visual builder, do it there; leave working systems alone; reach for agents on open-ended, research-heavy, or one-off work.

The likelier near-term equilibrium is not one side winning. Deterministic scripts can be written once by an agent and then run thousands of times with no further model calls, so the intelligence is needed to create the automation, not to execute it. Dify's own trajectory reflects this: it keeps deepening the runtime (sandbox, skills, MCP both ways, plugin daemon, BYO-model) while adding agentic authoring (build-by-chat, marketplace agents). Its bet is that the canvas stays as the inspection and governance surface, even while more of the design moves to description.

What would falsify the agent-first read: if model reliability on long tasks stalls, or if cost per run stays too high for everyday work, the canvas earns another decade. Today the trend points the other way, but no vendor publishes the share of automations that now start from a description, so the question stays open.

## Sources

- langgenius/dify GitHub README
- dify.ai, dify.ai/dify-cloud, dify.ai/pricing, dify.ai/llms.txt, Dify solutions pages
- Dify docs: Key Concepts, Use Dify, Build a Dify Agent
- Dify architecture analysis (MartianLee's Dev Blog, 2026-05-16)
- VDF AI, Activepieces, rework.com, wz-it.com, agentpedia.codes, menuagentic.com comparisons
- Enterprise DNA practitioner review (2026-06-23), DEV community review (2026-04-24)
- G2 Dify.AI reviews, RedditMaster Dify analysis, trustmebro.reviews Dify
- Flowise sunset announcement and postmortem.io
- solooperatorstack, aidoers.io, micheallanham.substack.com, pouladzade.substack.com, davidsoden.com on the canvas-vs-agents debate
- Dify case studies: Maersk, Kakaku.com (Tabelog tech blog), ETS, consumer electronics, Yamashita
