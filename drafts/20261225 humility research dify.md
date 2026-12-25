# what do ppl say on langgenius/dify

10:33 PM

### what do ppl say on langgenius/dify

Users generally view **[langgenius/dify](https://github.com/langgenius/dify)** \[Highlight start\]   **as one of the strongest open-source platforms for rapidly building and shipping visual LLM workflows and RAG pipelines** \[Highlight end\] , though developers note clear trade-offs around customization and licensing. [](https://github.com/langgenius/dify/discussions/31943)

#### What People Praise

* **Speed from prototype to production.** Users highlight that Dify bridges the gap between no-code visual experimentation and production deployment. One commenter on [Reddit](https://www.reddit.com/r/LocalLLaMA/comments/1jub56b/if%5Fyou%5Fhad%5Fto%5Fpick%5Fone%5Fopensource%5Fagent%5Fframework/) noted it covers roughly 80% of standard LLM app needs out of the box with built-in frontends and API endpoints, allowing teams to assemble working proofs-of-concept in hours. [](https://www.reddit.com/r/LocalLLaMA/comments/1jub56b/if%5Fyou%5Fhad%5Fto%5Fpick%5Fone%5Fopensource%5Fagent%5Fframework/)
* **All-in-one workspace.** Reviewers on [G2](https://www.g2.com/products/dify-ai/reviews) and [Reddit](https://www.reddit.com/r/n8n/comments/1q1dgg3/can%5Fanyone%5Fcompare%5Fn8n%5Fvs%5Flangflow%5Fvs%5Fdify%5Fvs/) appreciate having prompt engineering, RAG knowledge bases, agent tool-calling, observability, and model management unified under a single collaborative interface. [](https://www.g2.com/products/dify-ai/reviews)
* **Self-hosting and enterprise readiness.** Teams value the ability to self-host the Community Edition via Docker while having a clear upgrade path for compliance features like SSO and RBAC.

#### Common Criticisms & Trade-offs

* **Opinionated structure vs. code flexibility.** Several developers point out that while Dify's visual canvas is fast, it can feel restrictive for complex edge cases. A user on [Reddit](https://www.reddit.com/r/AI%5FAgents/comments/1i6cuok/what%5Fare%5Fyour%5Fthoughts%5Fon%5Futilizing%5Fdify%5Fas%5Fthe/) advised teams with strong engineering resources to consider code-first frameworks like LangGraph or PydanticAI if they expect heavy custom logic down the road.
* **License restrictions.** Tech reviewers frequently flag that Dify does not use a pure Apache 2.0 license. The "Dify Open Source License" restricts running it as a commercial multi-tenant SaaS offering without a commercial agreement and requires keeping Dify branding intact.
* **Monolithic scaling and rapid release bugs.** Because the project moves fast with frequent updates, users in [GitHub Discussions](https://github.com/langgenius/dify/discussions/31943) and [GitHub Issues](https://github.com/langgenius/dify/issues) occasionally report version upgrade bugs, plugin daemon errors, and concerns over Python/Celery bottlenecks under heavy concurrent load. [](https://github.com/langgenius/dify/issues)

Are you evaluating Dify for a **specific project** (like a customer support bot, internal RAG tool, or multi-agent workflow) or comparing it against **alternatives like n8n or Flowise**? Let me know your use case and team setup so I can help weigh if it's the right fit.

+8

* [](https://github.com/langgenius/dify/issues)  
GitHub  
Issues · langgenius/dify - GitHub  
Missing workspace role and RBAC checks on API-Based Extensions, Workspace Customization, Website Crawl, and Agent Composer endpoin...
* [](https://github.com/langgenius/dify/discussions/31943)  
GitHub  
Thoughts on long-term architecture and scalability #31943  
Dify feels like one of the strongest and most well-thought-out ones. evolving into a fairly large monolith … could make it harder ...
* [](https://www.reddit.com/r/n8n/comments/1q1dgg3/can%5Fanyone%5Fcompare%5Fn8n%5Fvs%5Flangflow%5Fvs%5Fdify%5Fvs/)  
Reddit·r/n8n  
Can anyone compare n8n vs. Langflow vs. Dify vs. SimAI & Flowise?  
Dify as a comprehensive LLM application platform—combining prompts, workflows, RAG, tools, deployment, and team features—that is i...

Show all

## what do ppl say on its future

what do ppl say on its future

10:34 PM

### what do ppl say on its future

Observers and developers generally view [Dify](https://dify.ai/)**’s future as strong and increasingly enterprise-oriented**, backed by massive open-source adoption (over 150,000 GitHub stars) and the sunsetting of key competitors like Flowise. However, the community also highlights growing pains as the platform shifts from simple prototypes to heavy production workloads. [](https://github.com/langgenius/dify/discussions/categories/general)

#### Key Future Directions & Optimism

* **Consolidating market share.** Following Flowise's acquisition by Workday and subsequent end-of-life archival in August 2026, analysts and builders view Dify—alongside n8n and Langflow—as one of the primary surviving pillars of visual AI orchestration.
* **Agent-centric RAG and AI-assisted building.** According to the [Dify Public Roadmap](https://roadmap.dify.ai/roadmap) and recent commits on [GitHub](https://github.com/langgenius/dify), the team is overhauling its knowledge base into an agent-first RAG platform and rolling out **Dify App Builder**, an integrated AI assistant that generates, modifies, and debugs workflows via natural language. [](https://github.com/langgenius/dify)
* **Enterprise governance and human-in-the-loop (HITL).** Upcoming features focus heavily on corporate operations, including HITL approval workflows inside Slack and Microsoft Teams, scoped workspace/personal access tokens for CI/CD pipelines, and emergency runtime controls for enterprise admins. [](https://roadmap.dify.ai/roadmap)
* **Performance architecture.** Looking toward Dify 2.0, technical guides note a push toward a queue-driven graph execution engine to strengthen parallel processing and throughput.

#### Concerns & Open Questions

* **Infrastructure weight vs. agile competitors.** Technical comparisons point out that Dify has become heavy to self-host—requiring around 15 running Docker containers out of the box—leading some developers on [Reddit](https://www.reddit.com/r/AI%5FAgents/comments/1tntkzh/switched%5Four%5Fagent%5Fstack%5Ffrom%5Fdify%5Fto%5Fopenagent/) to migrate toward lighter, API-first alternatives when they do not need Dify's full visual suite.
* **Code-first agent frameworks.** As autonomous coding agents and Python-native libraries mature, some engineers question whether visual node-based canvases will remain the preferred way to build complex, multi-step agents or if they will mainly serve non-technical business teams and rapid internal tooling.
* **Enterprise feature gating.** Because features like official Kubernetes support and multi-tenant commercial hosting are locked behind paid Enterprise tiers, self-hosters in [GitHub Discussions](https://github.com/langgenius/dify/discussions/categories/general) closely watch how much core infrastructure remains free in the Community Edition.

Are you trying to decide whether to **invest your team's stack into Dify long-term** or **migrate off another tool** (like Flowise or LangChain)? Let me know your deployment scale and infrastructure preferences so I can help map out the risks.

+5

* [](https://wz-it.com/en/blog/dify-flowise-langflow-n8n-comparison/)  
WZ-IT  
Dify vs Flowise vs Langflow vs n8n: Comparison 2026  
Platform for LLM applications with workflow, knowledge base and agents | Visual builder for agents and LLM workflows … heaviest pa...
* [](https://github.com/langgenius/dify)  
GitHub  
GitHub  
introduce Dify App Builder (#47022) | 3 weeks ago | | dify-agent-runtime … up the agent and web image builds (#49204)
* [](https://www.reddit.com/r/AI%5FAgents/comments/1tntkzh/switched%5Four%5Fagent%5Fstack%5Ffrom%5Fdify%5Fto%5Fopenagent/)  
Reddit·r/AI\_Agents  
Switched our agent stack from Dify to OpenAgent. Here's why we ...  
Commenters highlight straightforward APIs as a major advantage for production, a direct REST and Server-Sent Events … visual canva...

Show all

## what do ppl say on the future of such workflow based middleware tools

what do ppl say on the future of such workflow based middleware tools

10:35 PM

### what do ppl say on the future of such workflow based middleware tools

Developers and industry analysts view the future of visual workflow middleware (such as Dify, n8n, and Langflow) as  \[Highlight start\] **shifting from "how to build" to "how to govern"**, squeezed between smarter foundational models and AI coding agents on one side, and strict enterprise compliance needs on the other \[Highlight end\] . [](https://www.mindstudio.ai/blog/n8n-vs-agentic-workflows-when-to-use-each)

#### 1\. The Bear Case: "The Bitter Lesson" & Coding Agents

Many engineers argue that complex node-and-edge canvases are a temporary bridge that will shrink as underlying AI improves:

* **Models absorbing orchestration.** On [Hacker News](https://news.ycombinator.com/item?id=46494722), multiple commenters point out that intricate multi-step prompt chains and manual context-routing nodes often become obsolete every time a stronger foundational model is released. [](https://news.ycombinator.com/item?id=46494722)
* **Coding agents replacing drag-and-drop.** With tools like Claude Code and Codex able to write, test, and deploy Python or TypeScript services in minutes, developers on [Reddit](https://www.reddit.com/r/n8n/comments/1r5akr6/coding%5Fvs%5Fn8n%5Fin%5F2026%5Ffeeling%5Fthe%5Fhype%5Ffade%5Fwhat/) increasingly question spending hours dragging boxes on a canvas when raw code is faster to generate, easier to version-control in Git, and free of middleware abstractions. [](https://www.reddit.com/r/n8n/comments/1r5akr6/coding%5Fvs%5Fn8n%5Fin%5F2026%5Ffeeling%5Fthe%5Fhype%5Ffade%5Fwhat/)
* **Security & sandbox risks.** Security researchers (such as [Endor Labs](https://www.endorlabs.com/learn/how-ai-orchestration-platforms-ship-rce-by-design)) warn that self-hosted visual workflow platforms often execute custom Python/JavaScript nodes in shared processes, creating remote code execution (RCE) and credential-exposure risks that make enterprise security teams hesitant.

#### 2\. The Bull Case: Deterministic Guardrails & Visual Governance

Despite the skepticism from pure software engineers, industry consensus holds that workflow middleware will survive by evolving into **deterministic safety rails** around autonomous agents: 

* **Agents still need predictable rails.** Pure autonomous agents are non-deterministic—they can loop endlessly, burn token budgets, or fail silently. Practitioners note that production systems increasingly use a hybrid model: deterministic workflow engines handle triggers, retries, API authentication, and data routing, while LLMs are called only inside bounded steps requiring judgment.
* **The "Shared Language" for non-engineers.** Even when engineers use coding agents to generate workflow JSON under the hood, a visual graph remains the easiest way for product managers, operations teams, and compliance auditors to inspect business logic and approve changes without reading code. [](https://community.n8n.io/t/workflow-tools-vs-agents-in-vs-code/238350)
* **Market consolidation into enterprise control planes.** The market is rapidly consolidating (e.g., Flowise's archival after its Workday acquisition, and OpenAI retiring its visual Agent Builder). Surviving platforms are pivoting away from being simple "prompt stitchers" toward becoming enterprise governance layers—offering audit logs, human-in-the-loop approval gates, cost metering, and standardized MCP (Model Context Protocol) tool registries. [](https://thedefiant.io/news/infrastructure/ai-agent-builders-visual-versus-code-first-tools)

#### Summary Outlook

Visual middleware is unlikely to be the primary way **software engineers** build core AI products going forward. Instead, its long-term home is **internal enterprise operations and cross-functional teams**—serving as a governed, auditable control plane where deterministic business rules wrap around increasingly autonomous AI models. 

Are you looking at this from the perspective of **choosing a tech stack for an upcoming product**, **deciding what skills to invest in**, or **evaluating enterprise tooling** for a larger team? Let me know your context so we can focus on the most relevant trade-offs.

+11

* [](https://www.mindstudio.ai/blog/n8n-vs-agentic-workflows-when-to-use-each)  
MindStudio  
n8n vs Agentic Workflows: When to Use Drag-and-Drop vs Claude ...  
n8n is a workflow automation tool where you define every step in advance using a visual editor. n8n is better for structured, repe...
* [](https://www.reddit.com/r/n8n/comments/1r5akr6/coding%5Fvs%5Fn8n%5Fin%5F2026%5Ffeeling%5Fthe%5Fhype%5Ffade%5Fwhat/)  
Reddit·r/n8n  
Coding vs n8n in 2026 — feeling the hype fade… what are ... - Reddit  
developers can combine the strengths of both approaches by using AI tools like Claude Code and Codex to generate and debug n8n wor...
* [](https://community.n8n.io/t/workflow-tools-vs-agents-in-vs-code/238350)  
n8n Community  
Workflow Tools vs Agents in vs code - Questions - n8n Community  
You need integrations, triggers, retries, scheduling, logging, etc. out of the box. Other people (non-coders) need to view and mai...

Show all