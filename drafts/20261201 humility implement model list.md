# what are the llm catalogs

2:51 AM

An **LLM catalog** is  \[Highlight start\] a curated directory or governance system used to discover, compare, access, and manage large language models \[Highlight end\] . Depending on your needs, the term refers to public model directories, cloud marketplaces, or internal enterprise governance tools. [](https://nhimg.org/glossary/llm-catalog/)

### 1\. Public Directories & Comparison Catalogs

These open websites track thousands of proprietary and open-weight models so developers can compare pricing, context windows, and capabilities. [](https://www.requesty.ai/models)

* **Hugging Face Hub:** The largest open-source repository for discovering, testing, and downloading model weights and datasets. [](https://aimagazine.com/news/what-is-an-ai-marketplace-aws-hugging-face-openrouter)
* **[LLM Catalog by Jidoka Labs](https://llmcatalog.dev/about):** A public database tracking over 10,000 models across hundreds of providers, detailing modalities, context limits, and published API prices.
* **OpenRouter & [Requesty](https://www.requesty.ai/models):** Unified API marketplaces and catalogs that let developers compare benchmarks and route prompts across hundreds of models using a single API. [](https://aimagazine.com/news/what-is-an-ai-marketplace-aws-hugging-face-openrouter)
* **[LM Studio Model Catalog](https://lmstudio.ai/models):** A curated directory of local and cloud models optimized for running on personal hardware or edge devices. [](https://lmstudio.ai/models)

### 2\. Cloud Provider Model Catalogs

Major cloud platforms maintain built-in catalogs that let businesses deploy frontier and open-source models within their existing cloud security and billing boundaries. [](https://aimagazine.com/news/what-is-an-ai-marketplace-aws-hugging-face-openrouter)

* **Microsoft Azure AI Foundry Model Catalog:** Houses over 11,000 models—including OpenAI models and verified Hugging Face weights—ready for enterprise deployment.
* **AWS Bedrock & [SageMaker](https://aws.amazon.com/ai/hugging-face/):** Provides access to over 100 foundation models from Anthropic, Meta, Mistral, DeepSeek, and Amazon through a single managed API.
* **Google Cloud Vertex AI Model Garden:** A central hub to discover, fine-tune, and deploy Google's Gemini models alongside third-party and open-source models. [](https://huggingface.co/docs/microsoft-azure/foundry/introduction)

### 3\. Enterprise Governance Catalogs

Within a company, an internal LLM catalog acts as a control layer rather than just a reference list. [](https://www.truefoundry.com/blog/what-is-model-catalog)

* **Purpose:** Unlike a _model registry_ (which tracks custom models your team trains from scratch), an enterprise _model catalog_ governs the third-party APIs and open models your employees are approved to consume. [](https://www.truefoundry.com/blog/what-is-model-catalog)
* **Key Controls:** Platforms like [TrueFoundry](https://www.truefoundry.com/blog/what-is-model-catalog) or internal ML gateways attach policies—such as team budgets, rate limits, data residency rules, and safety guardrails—directly to approved model names. [](https://www.truefoundry.com/blog/what-is-model-catalog)

If you are looking for a specific type of catalog, let me know:

* Your **primary goal** (comparing API prices, downloading open weights, or setting up enterprise governance)
* Your **deployment environment** (local machine, AWS, Azure, Google Cloud, or multi-provider API)

I can recommend the best catalog or platform for your workflow.

* [](https://tech.walmart.com/content/walmart-global-tech/en%5Fus/blog/post/using-llms-to-manage-product-catalogs.html)  
Walmart Global Tech  
How Walmart uses LLMs to manage its massive product ...  
How Walmart uses LLMs to manage its massive product catalogs. Binwei Yang, Distinguished Data Scientist. Binwei Yang. Distinguishe...
* [](https://lmstudio.ai/models)  
LM Studio  
Model Catalog - LM Studio  
Covers Cloud (US-hosted, ZDR) and Local models from providers including Moonshot AI, Thinking Machines Lab, Liquid AI, Reflection,
* [](https://aimagazine.com/news/what-is-an-ai-marketplace-aws-hugging-face-openrouter)  
AI Magazine  
What is an AI Marketplace? AWS, Hugging Face & OpenRouter  
Bedrock remains AWS's flagship gen AI service, giving developers a single API to access more than 100 foundation models from provi...

Show all

# what llm catalogs can you use to fetch metadata

2:52 AM

### what llm catalogs can you use to fetch metadata

You can fetch LLM metadata—such as token pricing, context window limits, supported modalities, and tool-calling capabilities—from several open-source JSON registries, unified gateway APIs, and language-specific libraries.

#### 1\. Open-Source Static JSON Registries

If you want to pull raw, machine-readable JSON files directly into your application or CI/CD pipeline without needing an API key, use these community-maintained registries:

* **LiteLLM Model Cost Map.** The LiteLLM model\_prices\_and\_context\_window.json file is one of the most widely adopted open-source datasets. It maps hundreds of models across major providers to exact input/output token prices, max context limits, and supported features, and you can also browse it via the LiteLLM Models Directory. [](https://github.com/BerriAI/litellm/blob/main/model%5Fprices%5Fand%5Fcontext%5Fwindow.json)
* **ModelScan Registry.** Available through the [ModelScan Registry on GitHub](https://github.com/modelscan/registry), this project compiles model identity, authorship, modalities, lifecycle status, and commercial rate limits into a single `models.json` file with source provenance.
* **LLMRing Registry.** The [LLMRing Registry](https://llmring.github.io/registry/) provides daily-updated, provider-separated JSON files (such as `openai/models.json` and `anthropic/models.json`) using a standardized schema for token limits and pricing. [](https://llmring.github.io/registry/)

#### 2\. Live Gateway & Aggregator APIs

If you prefer querying a live REST endpoint that continuously updates as providers release new models or change pricing, unified router APIs serve as comprehensive catalogs:

* **OpenRouter Models API.** You can query the [OpenRouter Models API](https://openrouter.ai/docs/api%5Freference/models) (`GET https://openrouter.ai/api/v1/models`) to retrieve normalized metadata for over 400 models. It lets you filter dynamically by input/output modalities, supported parameters, pricing, and context length. [](https://openrouter.ai/docs/guides/overview/models)
* **LLM Registry REST API.** The [LLM Registry API](https://llm-registry.com/api-docs) offers lightweight, pre-generated static JSON endpoints per model (under 1 KB per request) so you do not have to download a massive catalog file just to check one model's specs.

#### 3\. Language-Specific Packages & Local Databases

If you want offline-first lookups with typed structs or classes baked into your codebase, consider dedicated registry packages:

* **LLM DB (Elixir).** The [agentjido/llmdb package](https://github.com/agentjido/llmdb) (showcased at [LLMCatalog.dev](https://llmcatalog.dev/)) ships a validated, refreshable snapshot of provider and model metadata. It supports capability-aware queries and architecture filtering (such as MoE vs. dense models) with zero network latency at runtime.
* **LLM Registry (Python).** Available on [PyPI as llm-registry](https://pypi.org/project/llm-registry/), this library provides a local Python API and CLI to query built-in model definitions for token costs, context limits, and streaming or tool support while allowing custom local overrides. [](https://github.com/yamanahlawat/llm-registry)

#### Summary Comparison

| Catalog                   | Format               | Auth Required         | Best For                                                              |
| ------------------------- | -------------------- | --------------------- | --------------------------------------------------------------------- |
| **LiteLLM Cost Map**      | Single GitHub JSON   | No                    | Broadest provider coverage and granular multimodal pricing            |
| **OpenRouter API**        | Live REST API        | Optional (Public GET) | Real-time parameter support, routing endpoints, and dynamic filtering |
| **ModelScan**             | Single GitHub JSON   | No                    | Tracking model lifecycle status and verified source provenance        |
| **LLM DB / LLM Registry** | Elixir / Python SDKs | No                    | Fast, offline-first typed lookups inside application code             |

_(Note: If you are instead looking for **enterprise data catalogs** that use LLMs to extract metadata from your own databases—such as DataHub, Atlan, OpenMetadata, or AWS Glue—let me know and I can cover those platforms.)_ [](https://aws.amazon.com/blogs/big-data/enrich-your-aws-glue-data-catalog-with-generative-ai-metadata-using-amazon-bedrock/)

If you'd like, let me know:

* Your **programming language** or tech stack
* Which **metadata fields** matter most (pricing, context limits, supported parameters, or benchmarks)
* Whether you need **live API updates** or an **offline JSON snapshot**

I can share a quick code snippet to fetch and parse the right catalog for your setup.

+13

## what about models.dev

what about models.dev

2:53 AM

### what about models.dev

Yes,  \[Highlight start\] **Models.dev is a comprehensive open-source database of AI model specifications, pricing, and features** built by OpenCode \[Highlight end\] , offering direct unauthenticated JSON APIs, an offline-capable JavaScript/TypeScript SDK, and provider/lab SVG logos.

#### How to Fetch Metadata from Models.dev

##### 1\. Direct JSON API Endpoints

You can pull live or cached metadata directly without an API key using three main JSON endpoints (appending `?type=all` ensures specialized model types—like embeddings, image, video, or TTS models—are included):

* **Combined Catalog (`https://models.dev`):** Fetches the complete dataset combining both providers and canonical models.
* **Provider-Specific Data (`https://models.dev`):** Returns metadata organized by inference providers and the specific models they serve.
* **Canonical Models (`https://models.dev`):** Returns provider-agnostic model specifications grouped by canonical model ID (e.g., `openai/gpt-5.4` or `google/gemini-3.1-pro-preview`).

##### 2\. Type-Safe SDK (`@opencode-ai/models`)

For JavaScript and TypeScript projects, you can install their official package:

bash

```
npm install @opencode-ai/models

```



It provides type-safe queries against the API and exports the latest catalog snapshot so you can run offline lookups with zero runtime network latency.

##### 3\. Provider & Lab Logos

If you are building a UI or model switcher, you can dynamically fetch vector logos using their IDs:

* **Provider logos:** `https://models.dev{provider}.svg` (e.g., `/logos/anthropic.svg`)
* **Lab logos:** `https://models.dev{lab}.svg`

#### Available Metadata Fields

Models.dev tracks granular attributes across hundreds of open- and closed-weight models, including:

* **Token Limits:** Max context window (`Context`) and max output tokens (`Output`).
* **Capabilities & Parameters:** Support for `Reasoning`, `Tool Call`, `Structured` outputs, `Temperature`, and input/output modalities.
* **Pricing & Licensing:** Input/output token pricing (`Price`), open vs. closed weights (`Weights`), and the number of hosting `Providers` per canonical model.
* **Release Tracking:** Official `Release` date and last `Updated` timestamp, backed by community-editable TOML files on GitHub.

#### How It Compares to LiteLLM & OpenRouter

* **Canonical vs. Provider Separation:** Unlike LiteLLM's flat JSON map, Models.dev cleanly separates **canonical models** (by lab) from **provider-specific endpoints** (e.g., seeing all 41 providers hosting a specific model and their individual prices).
* **Built-in Assets & Offline SDK:** Unlike OpenRouter's REST API, Models.dev bundles SVG logos and ships a dedicated npm package (`@opencode-ai/models`) with an offline snapshot out of the box.

If you'd like, let me know:

* Whether you want a **code snippet** to parse `models.json` or `catalog.json`
* Which **specific metadata fields** (e.g., pricing, context window, tool calling) you are filtering for
* Your **target language** (Python, TypeScript/JS, Go, etc.)

I can write a ready-to-use script to ingest and query the Models.dev catalog.

# what model catalog does pi agent use

2:53 AM

### what model catalog does pi agent use

**Pi Coding Agent uses its own built-in model catalog** (hosted online at  \[Highlight start\] [pi.dev/models](https://pi.dev/models) \[Highlight end\] ). Rather than relying on an external catalog like LiteLLM or OpenRouter's directory directly, Pi ships with a bundled registry of providers and model metadata—such as context limits, capabilities, and per-token pricing—that dynamically updates from its official endpoint. [](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/models.md)

#### How the Catalog Works

* **Bundled Base + Online Overlay.** Pi starts with a static, pre-packaged model list inside its codebase and automatically overlays newer catalog updates fetched from pi.dev. [](https://spark.entire.vc/skills/ag-pi-custom-model)
* **Offline Caching & Manual Updates.** Fetched catalog data is cached locally so Pi remains fully usable offline. You can force a refresh of the latest model definitions at any time by running `pi update --models`. [](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/models.md)
* **Extensive Provider Coverage.** Out of the box, the catalog includes hundreds of models across **40+ built-in providers**. This spans major API gateways (Anthropic, OpenAI, Google Gemini, AWS Bedrock, DeepSeek, Groq, xAI, OpenRouter) as well as subscription OAuth logins (Claude Pro/Max, ChatGPT Plus, GitHub Copilot). [](https://www.youtube.com/watch?v=04EL2%5FLlenc)
* **Custom Local Models (`models.json`).** You can extend or override the catalog locally by editing `~/.pi/agent/models.json`. This lets you register custom OpenRouter routing variants (like `:nitro` or `:exacto`) or connect local inference servers such as Ollama, LM Studio, llama.cpp, and vLLM. [](https://vdf.ai/blog/pi-coding-agent-local-llm/)

#### Helpful Catalog Commands

* **`pi --list-models`**. Prints all currently registered providers and model IDs in your local catalog.
* **`/model` or `Ctrl + P`**. Opens the interactive model picker inside a Pi session to switch between models available to your configured keys or subscriptions.
* **`pi update --models`**. Pulls the latest model metadata and pricing tiers from the remote Pi registry. [](https://www.youtube.com/watch?v=N30XGyPrr6I&vl=en&t=212)

If you are looking to configure a specific setup, let me know:

* Which **provider or local runner** (e.g., OpenRouter, Ollama, AWS Bedrock) you want to connect
* Any **specific model ID** you are trying to add or troubleshoot

I can walk you through the exact `models.json` configuration for it.

+6

## is it @earendil-works/pi-ai

is it @earendil-works/pi-ai

3:05 AM

### is it @earendil-works/pi-ai

 \[Highlight start\] **Yes, `@earendil-works/pi-ai` is the exact npm package that houses Pi's unified LLM API and built-in model catalog** \[Highlight end\] . [](https://www.npmjs.com/package/@earendil-works/pi-ai)

In the `earendil-works/pi` monorepo, responsibilities are split across a few modular packages: [](https://github.com/earendil-works/pi)

* **`@earendil-works/pi-ai`.** Contains the unified multi-provider LLM client, provider factories, and the generated `MODELS` registry (`models.generated.ts`). New releases of `pi-ai` are specifically how updated model IDs, pricing, and compatibility metadata ship to the ecosystem. [](https://github.com/deepseek-ai/deepseek-harness/discussions/7660)
* **`@earendil-works/pi-agent-core`.** Built on top of `pi-ai`, handling the agent loop, tool calling, and state management. [](https://deepwiki.com/earendil-works/pi)
* **`@earendil-works/pi-coding-agent`.** The interactive CLI package (`pi`) that consumes both `pi-agent-core` and `pi-ai`, and adds the live `pi.dev` catalog overlay and local `~/.pi/agent/models.json` support on top of `pi-ai`'s bundled registry. [](https://github.com/earendil-works/pi)

If you are building your own TypeScript/JavaScript app or custom agent harness, you can install `@earendil-works/pi-ai` standalone to use its model catalog and provider routing directly without pulling in the full CLI. [](https://www.npmjs.com/package/@earendil-works/pi-ai)

Are you looking to **import `@earendil-works/pi-ai` into your own project**, or are you trying to **inspect/extend the catalog inside the Pi CLI**? Let me know and I can share the relevant code examples or configuration steps.

+1

# what model catalog does deepseek harness use

2:53 AM

**DeepSeek Harness (`dsh`)** does not rely on a single static model list. Instead, it combines a  \[Highlight start\] **built-in `@earendil-works/pi-ai` provider catalog** for third-party models \[Highlight end\]  with **live remote discovery (`GET /models`)** for official DeepSeek routes and custom overrides. [](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/user/guide/providers.md)

Because DeepSeek Harness uses a modular plugin architecture (powered by Cordis), its model catalog is resolved across three distinct sources: [](https://github.com/deepseek-ai/deepseek-harness)

### 1\. Third-Party Catalog (`@earendil-works/pi-ai`)

* **Bundled Upstream Registry.** For non-DeepSeek providers, `dsh` embeds the model catalog from the `@earendil-works/pi-ai` package inside its `@deepseek-ai/dsh-llm-pi-ai` adapter. [](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/llm/llm-pi-ai/README.md)
* **Preconfigured Providers.** Selecting a built-in third-party provider—such as `anthropic`, `openai`, `google`, `moonshotai` (Kimi), `zai` (GLM), Amazon Bedrock, or OpenRouter—automatically supplies the endpoints, API protocols, context windows, and model lists bundled in `pi-ai`. [](https://deepinfra.com/blog/deepseek-harness-review)
* **Static Snapshot Behavior.** Because this catalog is tied to the installed version of `@earendil-works/pi-ai`, newly released third-party models only appear automatically when `dsh` bumps its `pi-ai` dependency unless you manually add them. [](https://github.com/deepseek-ai/deepseek-harness/discussions/7660)

### 2\. Official DeepSeek Catalog (Live Discovery + Bundled Fallback)

* **Dynamic API Fetching.** Both the direct DeepSeek API adapter (`dsh-llm-deepseek`) and the signed-in DeepSeek Account adapter (`llm-deepseek-account`) dynamically query `GET /models` at runtime to pull the latest available models and metadata. [](https://github.com/deepseek-ai/deepseek-harness/blob/master/.agents/notes/implemented/architecture/2026-09-24-deepseek-account-remote-model-catalog.md)
* **Background Refresh.** When using a DeepSeek API key with the default endpoint, `dsh` fetches the published list on first use and refreshes it in the background roughly every 10 minutes. [](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/user/guide/providers.md)
* **Version Gating & Fallback.** If the remote endpoint cannot be reached, `dsh` falls back to its built-in DeepSeek model definitions (such as `deepseek-flash` / V4.1 Flash and `deepseek-v4-pro`). For signed-in accounts, models declaring a `min_version` higher than your current harness build are gated and return a `CLIENT_UPGRADE_REQUIRED` error if requested. [](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/user/guide/providers.md)

### 3\. Custom Providers & Local Overrides (`cordis.patch.yml`)

* **Manual Overrides.** You can customize model parameters (such as context window, max output tokens, reasoning levels, and image input modalities) or define completely custom OpenAI-compatible/Anthropic-compatible endpoints in the **Settings → Models** UI.
* **Declarative Config.** All UI edits write directly to `$DSH_HOME/profiles/<profile>/cordis.patch.yml`. Defining an explicit `models` list on a `pi-ai` provider replaces its inherited catalog, while using `modelOverrides` on `llm-deepseek-account` patches individual fields on top of the remote catalog. [](https://deepseek-harness.github.io/deepseek-harness/en/guide/providers)

If you're looking to configure a specific setup, let me know:

* Which **model provider** or **local server** (e.g., Ollama, OpenRouter, vLLM) you want to connect
* Whether you are configuring via the **Web/Desktop UI** or **`cordis.patch.yml`**

I can provide the exact configuration snippet or setup steps for your environment.

* [](https://github.com/deepseek-ai/deepseek-harness)  
GitHub  
DeepSeek Harness: Everything is a Plugin. - GitHub  
DeepSeek Harness ( dsh ) is an open-source agent harness developed by DeepSeek AI. It is built on an everything-is-a-plugin archit...
* [](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/user/guide/providers.md)  
GitHub  
deepseek-harness/docs/user/guide/providers.md at master  
Configure request-compatibility switches, headers, timeouts, and retry policy in $DSH\_HOME/profiles//cordis.
* [](https://github.com/deepseek-ai/deepseek-harness/blob/master/.agents/notes/implemented/architecture/2026-09-24-deepseek-account-remote-model-catalog.md)  
GitHub  
2026-09-24-deepseek-account-remote-model-catalog.md - GitHub  
Listed capabilities replace bundled ones field by field; modelOverrides applies last and reuses the models entry fields and valida...

Show all

# what does model list of @earendil-works/pi-ai provide

2:57 AM

### what does model list of @earendil-works/pi-ai provide

The model list in **`@earendil-works/pi-ai`** provides  \[Highlight start\] a **typed, multi-provider catalog and runtime registry** that maps model IDs to their specific API protocols, capabilities, and metadata \[Highlight end\] . It lets you look up, filter, and invoke models across major AI vendors and local servers through a single interface. [](https://deepwiki.com/earendil-works/pi/3.2-model-registry-and-credential-resolution)

#### 1\. Model Categories & Typed Shapes

Rather than treating every model as a generic text endpoint, the model list separates entries by operational type in `packages/ai/src/types.ts`: [](https://github.com/earendil-works/pi/blob/main/packages/ai/src/types.ts)

* **Chat & Reasoning Models (`Model<Api>`).** Standard text, tool-calling, and multi-modal completion models returned by `getModels()`.
* **Image-Generation Models (`ImageModel<ImageApi>`).** Models restricted to `generateImages()`, tagged with supported output modalities (`"image"` and optionally `"text"`).
* **Structured Classifier Models (`ClassifierModel<ClassifierApi>`).** Models built for `classify()` calls, carrying their own `contextWindow` limits. [](https://www.npmjs.com/package/@earendil-works/pi-ai)

#### 2\. Model Metadata & API Routing

Each entry in the catalog acts as a self-contained routing descriptor: [](https://deepwiki.com/earendil-works/pi)

* **Provider & Protocol Mapping.** Links a `provider` and `modelId` to the underlying wire format (such as `anthropic-messages`, `openai-responses`, `openai-completions`, `bedrock-converse-stream`, or `mistral-conversations`).
* **Type-Safe Option Narrowing.** Using guards like `hasApi(model, 'anthropic-messages')`, the model object unlocks provider-specific request options (like `thinkingEnabled` or `thinkingBudgetTokens`) with full TypeScript autocomplete.
* **Compatibility & Limits.** Includes hardware/API limits like `contextWindow`, request headers, and custom endpoint compatibility flags. [](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/src/core/model-registry.ts)

#### 3\. Supported Providers (Static & Dynamic)

The model list supports both bundled static catalogs (`models.generated.ts`) and live dynamic discovery: [](https://www.npmjs.com/package/@earendil-works/pi-ai?activeTab=versions)

* **Major Cloud & API Vendors.** Includes built-in definitions for Anthropic, OpenAI, Google (Gemini & Vertex AI), Amazon Bedrock, Azure OpenAI, Mistral, Groq, Cerebras, xAI, Qwen, and Hugging Face. [](https://github.com/earendil-works/pi/blob/main/packages/ai/src/types.ts)
* **Aggregators & Routers.** Supports mixed-API or gateway providers like OpenRouter, GitHub Copilot, OpenCode Zen, and Cloudflare Workers AI / AI Gateway. [](https://developers.cloudflare.com/agents/models/pi-ai/)
* **Dynamic & Local Endpoints.** Local runners like `llama.cpp` or Ollama—as well as dynamic catalogs like OpenRouter and Radius—can populate their model lists at runtime via `await models.refresh()`. [](https://www.npmjs.com/package/@earendil-works/pi-ai?activeTab=versions)

#### 4\. Registry & Lookup Capabilities

You can consume the model list either via static catalog exports (for autocomplete on known IDs) or through a `Models` collection (`createModels()` or `builtinModels()`): [](https://www.npmjs.com/package/@earendil-works/pi-ai)

* **Synchronous Lookups.** Methods like `models.getModel(provider, modelId)` and `getAll()` resolve model descriptors synchronously without network overhead.
* **Tree-Shaking Control.** Importing from `@earendil-works/pi-ai/providers/all` loads the full catalog, while registering individual provider factories keeps bundle sizes small.
* **Credential Binding.** Each provider entry in the registry ties into the `CredentialStore` to automatically resolve API keys, ambient cloud credentials (like AWS profiles or `gcloud` ADC), and OAuth token refreshes. [](https://www.npmjs.com/package/@earendil-works/pi-ai)

If you are integrating `@earendil-works/pi-ai` into a project, let me know:

* Which **specific providers** (e.g., Anthropic, OpenRouter, local `llama.cpp`) you plan to use
* Whether you need **static tree-shaken imports** or **dynamic runtime model fetching**

I can share a targeted TypeScript setup snippet for your use case.

+5

## what metadata does it provide or not

what metadata does it provide or not

2:58 AM

### what metadata does it provide or not

In `@earendil-works/pi-ai`, each model entry is a **plain data object** (`BaseModel` extended into `Model`, `ImageModel`, or `ClassifierModel` in [packages/ai/src/types.ts](https://github.com/earendil-works/pi/blob/main/packages/ai/src/types.ts)) focused strictly on **routing, token limits, pricing, and wire-level compatibility**. [](https://github.com/earendil-works/pi/blob/main/packages/ai/src/types.ts)

#### Metadata It Provides

* **Identity & Routing.** `id` (canonical model ID), `name` (human-readable display name), `provider` (`ProviderId`), `api` (wire protocol like `anthropic-messages` or `openai-responses`), `baseUrl`, and optional custom `headers`. [](https://deepwiki.com/earendil-works/pi/3.2-model-registry-and-credential-resolution)
* **Token & Context Limits.** `contextWindow` (maximum input/total context tokens) and `maxTokens` (maximum output completion tokens). [](https://ai-sdk.dev/providers/ai-sdk-harnesses/pi)
* **Pricing Tiers (`cost`).** Per-million-token rates broken down into `input`, `output`, `cacheRead`, and `cacheWrite` so `pi-ai` can compute exact turn costs. [](https://deepwiki.com/earendil-works/pi/3.2-model-registry-and-credential-resolution)
* **Modalities & Preprocessing Limits.** `input` (supported input modalities like `["text"]` or `["text", "image"]`), `output` (for image models), and `inputLimits` (provider input constraints and cache-safe preprocessing rules). [](https://github.com/earendil-works/pi/blob/main/packages/ai/src/types.ts)
* **Reasoning & Caching Controls.** `reasoning` (boolean flag), `thinkingLevelMap` (maps Pi's unified reasoning levels to vendor-specific budgets/efforts or `null` if unsupported), and `cacheRetention` lifetimes per tier. [](https://github.com/earendil-works/pi/blob/main/packages/ai/src/types.ts)
* **Wire Compatibility (`compat`).** Protocol quirks for OpenAI-compatible endpoints (such as `supportsMessageThreads`, `supportsDeveloperRole`, `supportsStore`, or `maxTokensField`). [](https://github.com/earendil-works/pi/blob/main/packages/ai/README.md)

---

#### Metadata It Does _Not_ Provide

Because `@earendil-works/pi-ai` is designed as a lightweight runtime execution and routing layer rather than a model-discovery directory, it intentionally omits:

* **Marketing & Editorial Descriptions.** No prose summaries, release dates, deprecation/sunset schedules, or knowledge-cutoff dates.
* **Benchmarks & Quality Scores.** No ELO ratings, coding/math benchmark scores, or latency/throughput telemetry (tokens per second, time-to-first-token).
* **Fine-Grained Capability Flags.** No explicit booleans for JSON schema adherence, structured outputs, or maximum tool count (tool-calling is assumed across chat models unless overridden via `compat`).
* **Live Availability or Quota State.** No real-time rate-limit headers, regional server health, or account-level entitlement checks (unknown dynamic IDs fall back to safe defaults like `128,000` context / `8,192` max tokens and `0` cost).
* **Architectural Specs.** No parameter counts, active MoE sizes, quantization formats, or license types. [](https://developers.cloudflare.com/agents/models/pi-ai/)

If you are building model selection logic or a custom provider, let me know:

* Whether you need to **override metadata** (like pricing or context limits) via `models.json` or `modelOverrides`
* Or if you want to inspect the exact **TypeScript schema** for `ImageModel` or `ClassifierModel`

I can walk through the exact configuration structure.

+3

# what model metadata does @opencode-ai/models provide or not

2:59 AM

**`@opencode-ai/models`** provides structured specifications, pricing, capabilities, and provider routing metadata sourced from the Models.dev database, while omitting runtime metrics, benchmark scores, and live account entitlements. [](https://www.npmjs.com/package/@opencode-ai/models)

The package acts as a TypeScript/JavaScript client (plus a bundled offline snapshot updated roughly every 24 hours) for three endpoints: `providers()` (`/api.json`), `models()` (`/models.json`), and `catalog()` (`/catalog.json`). [](https://www.npmjs.com/package/@opencode-ai/models)

### What Metadata It Provides

The catalog separates inherent model traits from provider-specific hosting details: [](https://www.verdent.ai/guides/agent/models-dev-opencode-model-metadata)

* **Identity and Lineage.** Includes `id`, display `name`, `family`, `type` (such as `chat`, `embedding`, `image`, `video`, `realtime`, `transcription`, or `decision`), `release_date`, `knowledge` (training cutoff), and `canonical_model_id` (mapping provider-specific IDs back to the originating lab). [](https://opencode.ai/docs/providers/)
* **Token Limits.** Provides `limit.context` (maximum context window), `limit.input` (input caps when restricted), and `limit.output` (maximum generation length). [](https://opencode.ai/docs/console/api/models/)
* **Pricing and Cost Structure.** Lists USD costs per 1 million tokens under `cost`. This breaks down into input tokens, output tokens, cached reads, cached writes, and optional time-based `cost.multipliers`. [](https://www.npmjs.com/package/@opencode-ai/models)
* **Capabilities and Modalities.** Tracks boolean and structured feature flags under `capabilities` (such as tool calling, structured outputs, temperature support, and reasoning effort levels) alongside accepted input and output MIME types under `modalities` (e.g., `text`, `image/png`, `application/pdf`). [](https://opencode.ai/docs/models/)
* **Provider and SDK Routing.** Exposes provider-level metadata including the AI SDK package name (`npm`), required authentication environment variables (`env`), documentation URLs (`doc`), `base_url`, and protocol mappings (`chat-completions`, `responses`, `messages`, `generate-content`, `embeddings`). [](https://github.com/anomalyco/models.dev)

### What Metadata It Does Not Provide

Because `@opencode-ai/models` is a static/catalog specification layer rather than a telemetry or benchmarking platform, it does not include:

* **Quality Benchmarks or Eval Scores.** It does not track coding pass rates, MMLU/GPQA scores, or community leaderboards.
* **Live Runtime Performance.** It does not report real-time latency, time-to-first-token (TTFT), throughput (tokens per second), or provider uptime/outage status.
* **Model Architecture Weights Details.** It does not standardize parameter counts, active MoE parameter ratios, quantization formats, or model weight licenses.
* **User Account Entitlements or Quotas.** Unlike authenticated [OpenCode Console API](https://opencode.ai/docs/console/api/models/) endpoints, the public package does not know your workspace permissions, remaining credits, or subscription rate limits.
* **Local Self-Hosted Hardware Specs.** While it catalogs open-weight models, it does not calculate VRAM requirements or auto-discover local Ollama / vLLM instances running on your machine.
* **Opt-In OAuth Providers by Default.** Experimental providers requiring client-managed OAuth (such as `openai-codex` and `openai-chatgpt`) are excluded from standard v1 catalog endpoints unless explicitly requested via v2 `include` parameters. [](https://github.com/anomalyco/models.dev)

If you are integrating this package into an application, let me know:

* Whether you are using the **standard client**, the **Effect service**, or the **offline snapshot**
* Which **specific fields** (like pricing calculation or capability filtering) you need to query

I can provide a typed TypeScript snippet tailored to your setup.

* [](https://www.npmjs.com/package/@opencode-ai/models)  
NPM  
@opencode-ai/models - npm  
USD per 1M tokens const models = await client.models() Models.Service and Models.layer(options?) are provided:
* [](https://opencode.ai/docs/providers/)  
OpenCode  
Providers - OpenCode  
Add or override models in a provider's models map. The map key is the model ID used by OpenCode; modelID changes the ID sent to th...
* [](https://opencode.ai/docs/models/)  
OpenCode  
Models | OpenCode  
OpenCode Models: Select via \`/models\` (session), Free Models & Local: custom OpenAI-compatible servers. Customization: Configure \`

Show all

# what model metadata does openrouter.ai/api/v1/models provide or not

3:01 AM

### what model metadata does openrouter.ai/api/v1/models provide or not

Based on the uploaded response from `openrouter.ai/api/v1/models`, the endpoint returns a JSON object containing a `data` array of model objects, a `total_count` integer, and a `links` pagination object.

Here is a breakdown of the model metadata that the endpoint **provides** and what it **omits or leaves incomplete**.

---

#### Metadata Provided per Model

Each object inside the `data` array includes the following fields:

* **Core Identifiers:** `id`, `canonical_slug`, `name`, `hugging_face_id` (string or `null`), `created` (Unix timestamp), and `description`.
* **Routing & Lifecycle:** `alias_target` (present on routing aliases like `~google/gemini-flash-latest` to show target `name` and `slug`), `knowledge_cutoff` (date string or `null`), and `expiration_date` (date string or `null`).
* **Architecture & Modalities:** `context_length` and an `architecture` object detailing `modality`, `input_modalities`, `output_modalities`, `tokenizer`, and `instruct_type`.
* **Pricing:** A `pricing` object listing per-token or per-unit rates as strings (e.g., `prompt`, `completion`, `image`, `audio`, `image_output`, `audio_output`, `web_search`, `internal_reasoning`, `input_cache_read`, `input_cache_write`, `input_cache_write_1h`) along with dynamic `overrides` (e.g., tiered pricing after a `min_prompt_tokens` threshold or time-based UTC discounts).
* **Provider & Endpoints:** `top_provider` (`context_length`, `max_completion_tokens`, `is_moderated`), `per_request_limits`, `links.details` (pointing to the model's `/endpoints` sub-route), and supported API `endpoints` (such as `/api/v1/chat/completions`, `/api/v1/batches`, `/api/v1/images`, or `/api/v1/videos`).
* **Parameters & Reasoning:** `supported_parameters` (an array of accepted API flags), `default_parameters`, `supported_voices`, and a `reasoning` object (`mandatory`, `default_enabled`, `supported_efforts`, `default_effort`, `supports_max_tokens`).
* **Benchmarks (Optional):** A `benchmarks` object containing `design_arena` scores (arena, category, ELO, win rate, rank) and `artificial_analysis` domain indexes (intelligence, engineering, finance, legal, medical, cyber, openness, multilingual).

---

#### Metadata NOT Provided (or Frequently Empty)

* **Specific Hosting Providers:** The list endpoint only summarizes the `top_provider`. It does not list all underlying infrastructure providers hosting the model, their individual uptime/latency metrics, or data retention/privacy policies (which require querying the individual `links.details` `/endpoints` URL).
* **Hardware & Quantization Specs:** It does not include structured fields for quantization levels (e.g., FP8, BF16, INT4), parameter counts (total vs. active parameters are only occasionally mentioned inside the free-text `description`), or GPU hardware details.
* **Live Performance Metrics:** Real-time throughput (tokens per second) and time-to-first-token (TTFT) latency metrics are absent.
* **Rate Limits:** `per_request_limits` is consistently `null` across entries, and account-level RPM/TPM (requests/tokens per minute) rate limits are not included.
* **Consistent Coverage on Secondary Fields:** Fields like `benchmarks` are completely omitted on many models (such as newly released models or aliases), while `knowledge_cutoff`, `supported_voices`, and `instruct_type` are `null` for the vast majority of entries.

Would you like help writing a script to **parse and filter** specific fields from this JSON payload (such as sorting models by **pricing**, **context length**, or **benchmark scores**)?

## where can you get live perf

where can you get live perf

3:02 AM

### where can you get live perf

You can get live throughput (tokens per second), latency, and uptime metrics for OpenRouter models through  \[Highlight start\] **OpenRouter's per-model Endpoints API (`GET /api/v1/models/{author}/{slug}/endpoints`), its Analytics API, and third-party LLM benchmarks** \[Highlight end\] . [](https://openrouter.ai/particle-ai/particle-1:free)

#### 1\. OpenRouter Programmatic APIs

* **Model Endpoints API (`GET /api/v1/models/{author}/{slug}/endpoints`):** Each model object in your JSON includes a `links.details` path pointing to this route. Querying it returns the individual provider endpoints hosting that model along with live telemetry—including **P50/P90/P99 latency, throughput (TPS), and uptime percentages**. [](https://openrouter.ai/stepfun/step-5)
* **Models List Sorting (`GET /api/v1/models`):** Even though the list payload doesn't expose raw latency numbers, you can pass query parameters to sort the returned catalog dynamically by live `throughput` or `latency`. [](https://openrouter.ai/docs/guides/overview/models)
* **Analytics API (`POST /api/v1/analytics/query`):** If you want live performance data from _your own_ production traffic rather than global averages, OpenRouter's Analytics API (requires a management key) lets you query your P50, P90, and P99 latency and throughput broken down by model, provider, and time granularity. [](https://www.truefoundry.com/blog/openrouter-usage)
* **Dynamic Routing Filters:** Instead of polling metrics yourself, you can enforce live performance constraints directly in your chat completion requests using `provider.sort` (`"throughput"` or `"latency"`), `preferred_max_latency`, `preferred_min_throughput`, or by appending `:nitro` to the model ID. [](https://openrouter.ai/blog/insights/evaluate-llm-provider-performance/)

#### 2\. Web Dashboards & Third-Party Trackers

* **OpenRouter Model Pages:** Visiting `openrouter.ai/{author}/{slug}` (e.g., [OpenRouter Step 5](https://openrouter.ai/stepfun/step-5)) displays real-time graphs for **Throughput (tok/s)**, **Latency**, **Time-to-First-Token (TTFT)**, and 24-hour provider availability.
* **Artificial Analysis ([artificialanalysis.ai](https://artificialanalysis.ai/)):** Tracks independent, continuously updated speed (tokens/sec), latency (TTFT), and price-to-performance benchmarks across major API providers.
* **OpenRouter Performance Tester ([ORPT on GitHub](https://github.com/aetheronhq/openrouter-performance-tester)):** An open-source CLI/web tool for running live multi-model benchmark suites directly against your OpenRouter API key to measure real-world TTFB, TPS, and reliability. [](https://github.com/aetheronhq/openrouter-performance-tester)

Would you like a **Python or cURL snippet** to fetch and parse the `/endpoints` telemetry for specific models from your JSON file, or an example of how to configure **latency/throughput routing** in an API request?

+5

* [](https://openrouter.ai/docs/guides/overview/models)  
OpenRouter  
OpenRouter Models - Unified Access to 400+ AI Models  
OpenRouter Models API: Access 400+ AI models and providers; Filtering & Sorting: sort by pricing, context, throughput, latency, po...
* [](https://openrouter.ai/blog/insights/evaluate-llm-provider-performance/)  
OpenRouter  
How to Evaluate LLM Provider Performance  
each endpoint can bring different infrastructure, routing behavior, quantization choices, and failure patterns. A chat UI usually ...
* [](https://openrouter.ai/stepfun/step-5)  
OpenRouter  
Step 5 - API Pricing & Providers | OpenRouter  
Throughput is how fast the model writes. OpenRouter supports reasoning-enabled models that can show their step-by-step thinking pr...

Show all

## compare w other popular model catalogs

compare w other popular model catalogs

3:03 AM

### compare w other popular model catalogs

**OpenRouter’s catalog exposes the richest commercial, routing, and benchmark metadata**, while **Hugging Face** leads on model weights/licensing and **direct providers** (OpenAI, Anthropic, Google) offer the most minimal model-list schemas.

#### Catalog Metadata Comparison

| Feature / Field                | OpenRouter (/api/v1/models)                                           | Hugging Face (/api/models)                                                        | Direct APIs (OpenAI / Anthropic / Google)                                          | LiteLLM (model\_prices\_and\_context\_window.json)          |
| ------------------------------ | --------------------------------------------------------------------- | --------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| **Pricing & Tier Overrides**   | **Yes** (per-token, media, cache, web search, & volume/UTC overrides) | No (hosts weights/inference endpoints, not unified token pricing)                 | **No** (not in /v1/models; requires scraping docs)                                 | **Yes** (community-maintained static JSON)                  |
| **Benchmarks & ELOs**          | **Yes** (Design Arena ELOs & Artificial Analysis indexes inline)      | Partial (via Model Cards / Open LLM Leaderboard, not unified in list API)         | No                                                                                 | No                                                          |
| **Supported Parameters**       | **Yes** (explicit array + default values + reasoning effort levels)   | Partial (config/generation defaults in repo files)                                | **No** (OpenAI/Anthropic omit; Google Gemini includes temperature/topP defaults)   | Partial (capability flags like supports\_function\_calling) |
| **Architecture & Weights**     | High-level (tokenizer, modality, hugging\_face\_id link)              | **Deep** (exact parameter count, tensor types, quantization, license, base model) | Minimal (Gemini lists token limits; OpenAI/Anthropic list ID & creation date only) | Basic (mode, max input/output tokens)                       |
| **Multi-Provider & Live Perf** | **Yes** (via /endpoints sub-route & :nitro routing)                   | Partial (Inference Providers status, fewer live latency percentiles)              | N/A (single first-party provider)                                                  | No (configures routing, doesn't serve live telemetry)       |
| **Deprecation / Lifecycle**    | **Yes** (expiration\_date, knowledge\_cutoff, alias\_target)          | No (manual tags/READMEs)                                                          | Partial (Anthropic includes created\_at; deprecation dates are in docs)            | Partial (deprecation\_date on select entries)               |

---

#### Key Takeaways by Catalog

* **OpenRouter (`openrouter.ai/api/v1/models`):** Built as a **live commercial router**. It is the only major API catalog that bundles real-time pricing (including cache read/write rates and token-threshold overrides), supported API parameters, reasoning controls, and third-party benchmark scores directly into its model discovery payload.
* **Direct First-Party APIs (OpenAI, Anthropic, Google Gemini):** Built strictly for **ID verification**. OpenAI's `/v1/models` returns little more than `id`, `created`, and `owned_by`. Anthropic adds `display_name` and `created_at`. Google's Gemini API (`://googleapis.com`) is slightly richer—exposing `inputTokenLimit`, `outputTokenLimit`, and `supportedGenerationMethods`—but still omits pricing and capabilities.
* **Hugging Face Hub API (`huggingface.co/api/models`):** Built for **open-weight discovery and deployment**. While it lacks unified token pricing or normalized API parameter arrays, it provides unmatched technical metadata: exact parameter counts, Safetensors metadata, quantization formats (GGUF, AWQ, FP8), licenses, and download/like metrics.
* **LiteLLM Model Cost Map (GitHub JSON):** The de facto **open-source fallback** for developers who aren't using OpenRouter. Because first-party APIs omit pricing and context windows, developers frequently pull LiteLLM's community-maintained JSON file to get normalized token costs, context limits, and feature flags (vision, tool use, prompt caching) across providers.
* **Cloud Marketplaces (AWS Bedrock, Vertex AI, Azure AI):** Focus on **enterprise governance and deployment**. Their catalog APIs emphasize regional availability, IAM/compliance certifications, provisioned throughput support, and modality support rather than cross-provider benchmarks or granular parameter schemas.

Are you building a **model router/selector** or a **cost-tracking dashboard**? Let me know your stack, and I can suggest the best way to combine these schemas.

## is live perf often instable

is live perf often instable

3:04 AM

### is live perf often instable

 \[Highlight start\] **Yes, live LLM inference performance is frequently unstable** \[Highlight end\] , especially on multi-provider routers and third-party inference hosts. Unlike traditional web APIs with predictable sub-100ms response times, LLM throughput and latency fluctuate constantly due to compute, routing, and model-level variables.

#### Primary Causes of Instability

* **Provider Queueing & GPU Contention:** Inference providers run on finite GPU clusters. When traffic spikes—such as during US business hours or right after a major model release—requests queue up, causing Time-to-First-Token (TTFT) to jump from milliseconds to several seconds.
* **Prompt Caching & KV Cache Eviction:** When your prompt hits a warm prefix cache on a specific provider's GPU, TTFT drops dramatically. If the router shifts your next request to a different provider or the cache gets evicted under heavy load, prefill latency spikes back up.
* **Variable Reasoning Token Lengths:** Modern reasoning models (like the `Gemini 4`, `GPT-6`, `Claude 5`, or `DeepSeek V4` models in your catalog) generate hidden chain-of-thought tokens before emitting an answer. Even when token-per-second (TPS) generation speed stays steady, total end-to-end latency varies wildly depending on how "hard" the model thinks about a given prompt.
* **Provider Swaps & Silent Degradation:** On aggregators like OpenRouter, a single model ID may be backed by several infrastructure providers (e.g., first-party APIs, cloud hyperscalers, and third-party GPU hosts). If the fastest provider hits a rate limit or experiences an outage, the router automatically fails over to a slower backup provider, causing sudden drops in TPS.
* **Context Length Scaling:** Requests with large contexts (e.g., 100K+ tokens) experience quadratic or near-linear slowdowns during prefill and lower generation throughput compared to short prompts, skewing global live averages if you don't filter by prompt size.

#### How to Mitigate Performance Swings

* **Rely on P90/P99 Over Averages:** Mean throughput looks smooth on dashboards, but tail latency (P90/P99) reflects what users actually experience during traffic spikes.
* **Use Dynamic Routing Constraints:** Instead of hardcoding a single model/provider based on a point-in-time benchmark, pass routing preferences per request (e.g., OpenRouter's `provider.sort: "latency"`, `preferred_max_latency`, or `preferred_min_throughput`).
* **Set Tight Timeouts & Fallbacks:** Configure aggressive TTFT timeouts (e.g., 3–5 seconds for interactive chat) so stalled requests immediately retry on a secondary provider or faster model tier rather than hanging.

Are you optimizing for **interactive real-time UX** (where TTFT matters most) or **high-volume batch processing** (where total throughput and cost matter more)? I can share specific timeout and fallback configurations for your use case.

## compare w @earendil-works/pi-ai

compare w @earendil-works/pi-ai

3:06 AM

### compare w @earendil-works/pi-ai

**`@earendil-works/pi-ai` is an in-process TypeScript SDK that bundles static, code-ready model catalogs with runtime overlays and deep provider-quirk metadata (`compat`), whereas OpenRouter’s `/api/v1/models` is a hosted HTTP gateway API focused on live pricing, routing, and benchmarks.** [](https://github.com/earendil-works/pi)

#### OpenRouter API vs. `@earendil-works/pi-ai` Catalog

| Dimension                    | OpenRouter (/api/v1/models)                                                                                                                            | @earendil-works/pi-ai ([npm](https://www.npmjs.com/package/@earendil-works/pi-ai) / [GitHub](https://github.com/earendil-works/pi))                                                           |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Delivery & Sync**          | Live REST JSON endpoint updated continuously by the gateway.                                                                                           | Bundled static JSON snapshots per provider (dist/providers/data/\*.json) inside the package, optionally overlaid at runtime from pi.dev.                                                      |
| **Architecture Role**        | **Single proxy gateway:** Every request routes through OpenRouter's servers using OpenRouter's unified schema.                                         | **Direct multi-provider SDK:** Tree-shakeable provider factories (anthropicProvider(), openrouterProvider(), etc.) lazy-load native SDKs (@anthropic-ai/sdk, openai, @google/genai) directly. |
| **Provider Quirks (compat)** | **Minimal / Normalized:** OpenRouter normalizes schemas on its backend (which can strip or alter edge-case features like native OpenAI grammar tools). | **Deep (compat metadata):** Explicitly tracks endpoint-specific quirks—e.g., supportsOpenAIGrammarTools—because direct endpoints differ from gateways.                                        |
| **Pricing & Cost Overrides** | **Granular & Live:** Includes per-token rates, media/web-search costs, cache read/write tiers, and volume/UTC discount overrides.                      | **Baseline / Static:** Stores standard per-token pricing and context limits for cost tracking, without OpenRouter's dynamic gateway routing overrides.                                        |
| **Benchmarks & Live Perf**   | **Yes:** Inline Design Arena ELOs, Artificial Analysis indexes, and live latency/throughput via /endpoints.                                            | **No:** Focuses on execution capability and API compatibility rather than leaderboards or live provider telemetry.                                                                            |
| **Auth & Credential State**  | Single OpenRouter API key.                                                                                                                             | Built-in CredentialStore abstraction managing per-provider API keys and serialized OAuth token rotation across direct accounts.                                                               |

---

#### Key Differences in Practice

* **Catalog Freshness vs. Zero-Latency Startup:** OpenRouter's HTTP catalog immediately reflects new models and price changes as soon as they launch. `@earendil-works/pi-ai` compiles provider catalogs directly into the package (with offline pins for reproducible builds like Nix) so model lookups are synchronous and work offline, relying on a background overlay from `pi.dev` or package version bumps for new model IDs. [](https://www.npmjs.com/package/@earendil-works/pi-ai)
* **Gateway Normalization vs. Native Protocol Fidelity:** Because `@earendil-works/pi-ai` talks directly to first-party APIs (and mixed-API providers like GitHub Copilot or OpenCode Zen), its catalog carries explicit `compat` flags to handle wire-level differences—such as knowing which endpoints pass through OpenAI `type: "custom"` grammar tools versus gateways like OpenRouter that normalize and mangle them. [](https://www.npmjs.com/package/@earendil-works/pi-ai)
* **Scope:** OpenRouter is strictly an inference router and marketplace. `@earendil-works/pi-ai` is the foundational LLM layer for the broader **Pi agent ecosystem** (`@earendil-works/pi-agent-core`, `pi-durable`, `pi-telemetry`), meaning its model definitions are tightly coupled to serializable cross-model `Context` objects, thinking-mode controls, and local/OAuth credential management. [](https://github.com/earendil-works/pi)

Are you evaluating **`@earendil-works/pi-ai`** as an SDK to replace direct OpenRouter calls, or looking to **sync OpenRouter's live model list** into a Pi-based setup?

+5

* [](https://github.com/earendil-works/pi)  
GitHub  
GitHub - earendil-works/pi: AI agent toolkit: unified LLM API, agent loop, TUI, coding agent CLI · GitHub  
Object runtime for apps across processes: contracts, documents, a store, links, plugins with hot reload, HTTP, workers, web and te...
* [](https://www.npmjs.com/package/@earendil-works/pi-ai)  
NPM  
@earendil-works/pi-ai  
You build a Models collection of providers and stream through it. The quickest start registers every built-in provider;
* [](https://github.com/earendil-works/pi/blob/main/packages/ai/README.md)  
GitHub  
pi/packages/ai/README.md at main - earendil-works  
Identity Credential Store Stored credentials (API keys entered interactively, OAuth tokens) live in a CredentialStore — one type-t...

Show all

## compare w @opencode-ai/models

compare w @opencode-ai/models

3:06 AM

### compare w @opencode-ai/models

**`@opencode-ai/models` is the official TypeScript client and offline snapshot package for [Models.dev](https://models.dev/), an open-source, community-maintained database of AI model specs and pricing, whereas OpenRouter’s `/api/v1/models` is a commercial inference gateway’s live routing catalog.** [](https://www.npmjs.com/package/@opencode-ai/models)

#### OpenRouter API vs. `@opencode-ai/models` (Models.dev)

| Dimension                      | OpenRouter (/api/v1/models)                                                                                | @opencode-ai/models ([npm](https://www.npmjs.com/package/@opencode-ai/models) / [GitHub](https://github.com/anomalyco/models.dev))                                                                    |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Data Source & Governance**   | Proprietary catalog maintained by OpenRouter for models hosted on its gateway.                             | Open-source, TOML-backed registry (anomalyco/models.dev) maintained by the OpenCode team and community.                                                                                               |
| **Delivery & Offline Support** | Live HTTP REST API only (GET /api/v1/models).                                                              | **Hybrid:** Live HTTP client (api.json, models.json, catalog.json) **plus** a bundled, tree-shakable @opencode-ai/models/snapshot entrypoint (updated \~24h) for offline/cold-start paths.            |
| **Data Separation**            | Blends model specs, gateway pricing, and OpenRouter-specific parameters into one object per model.         | **Cleanly split** into provider-specific endpoints/pricing (client.providers()) and canonical, provider-agnostic model facts (client.models()), or combined via client.catalog().                     |
| **Provider Scope**             | Only models and providers accessible through OpenRouter's proxy.                                           | **Broad ecosystem:** Covers direct APIs (OpenAI, Anthropic, Google), cloud hosts (Bedrock, Vertex, Azure), gateways (OpenRouter, OpenCode Zen), and OAuth tiers (openai-codex, github-copilot in v2). |
| **Pricing & Cost Tiers**       | Granular per-token, media, web-search, and cache rates, plus dynamic volume/UTC overrides.                 | Normalized USD per 1M token costs (cost.input, cost.output, cache read/write) per provider.                                                                                                           |
| **Benchmarks & Live Perf**     | **Yes:** Inline Design Arena ELOs, Artificial Analysis scores, and live latency/throughput via /endpoints. | **No:** Focuses strictly on static specifications (context/output limits, knowledge cutoff, release date, reasoning/tool/temperature flags).                                                          |
| **SDK Ergonomics**             | Raw JSON over HTTP; bring your own types and error handling.                                               | Typed TypeScript client with ModelsDevError discrimination and a first-class **Effect** integration (@opencode-ai/models/effect).                                                                     |

---

#### How It Compares to `@earendil-works/pi-ai` as Well

If you are weighing all three options for a TypeScript project:

* **Choose OpenRouter (`/api/v1/models`)** if your app routes traffic through OpenRouter and needs **live pricing overrides, benchmark ELOs, or real-time latency/throughput telemetry**.
* **Choose `@opencode-ai/models`** if you want a **pure metadata library** (zero inference SDK bloat) that cleanly separates _canonical model facts_ from _per-provider pricing/limits_, includes an offline fallback snapshot, and works natively with standard `fetch` or `Effect`. [](https://github.com/anomalyco/models.dev)
* **Choose `@earendil-works/pi-ai`** if you want an **all-in-one execution SDK** that bundles model metadata together with provider client factories, OAuth/credential storage, and wire-level compatibility (`compat`) flags for running inference directly against multiple providers.

Are you building your own **provider-agnostic LLM wrapper** (where `@opencode-ai/models` pairs well with Vercel AI SDK or native clients), or looking for a **drop-in inference + catalog SDK**?

+3

* [](https://www.npmjs.com/package/@opencode-ai/models)  
NPM  
@opencode-ai/models - npm  
A full copy of the database ships inside the. Use it for no-network runtimes, tests, cold-start-sensitive paths, or as an explicit...
* [](https://models.dev/)  
Models.dev  
Models.dev - An open-source database of AI models  
Models.dev: An open-source database of AI models. Providers and models: OpenAI (GPT-6, GPT-5, GPT-4, o3, o4-mini, o1, Whisper), Go...
* [](https://models.dev/providers/opencode)  
Models.dev  
OpenCode models, pricing, and API docs | Models.dev  
OpenCode (Models.dev): \`opencode\` provider; 150 models; package \`@ai-sdk/openai-compatible\`; API \`https://opencode.ai/inference/op...

Show all

## how well does the benchmark elos on openrouter work, or how useful, what do ppl say

how well does the benchmark elos on openrouter work, or how useful, what do ppl say

3:16 AM

### how well does the benchmark elos on openrouter work, or how useful, what do ppl say

The benchmark ELOs and index scores on OpenRouter are  \[Highlight start\] **useful as a quick, coarse filter for candidate selection, but developers widely treat them as noisy approximations rather than reliable predictors of production quality.** \[Highlight end\] 

OpenRouter’s catalog (and its dedicated [/api/v1/benchmarks](https://openrouter.ai/docs/api/api-reference/benchmarks/list-benchmarks) endpoint) pulls scores from two main external sources—**Design Arena** and **Artificial Analysis**—alongside OpenRouter's own internal evaluations. [](https://openrouter.ai/docs/api/api-reference/benchmarks/list-benchmarks)

#### How They Work Under the Hood

* **Design Arena ELOs:** Crowdsourced blind A/B preference rankings focused on visual, frontend, and interactive artifact generation (e.g., `website`, `uicomponent`, `gamedev`, `3d`, `dataviz`, `svg`, `fullstack`). Users prompt two anonymous models to build an interface or app and vote on the better result, generating standard chess-style ELO ratings and win rates. [](https://openrouter.ai/docs/client-sdks/go/models/components/modelbenchmarks)
* **Artificial Analysis (AA) Indexes:** Automated, quantitative benchmark suites aggregated into domain indexes (`intelligence_index`, `engineering_index`, `finance_and_accounting_index`, `legal_index`, `cyber_index`, etc.). Notably, OpenRouter records each model's **best score across evaluated configurations** (such as maximum reasoning effort), meaning two domain indexes on the same model card may come from different reasoning settings. [](https://openrouter.ai/docs/client-sdks/go/models/components/modelbenchmarks)
* **OpenRouter's Own Evals:** OpenRouter also runs targeted evaluations (such as provider-to-provider accuracy checks across different quantizations and router benchmarks on SWE/agentic tasks) to catch degraded endpoints. [](https://www.reddit.com/r/DeepSeek/comments/1vjil9i/127%5Fvariance%5Fbetween%5Fdeepseek%5Fproviders%5Faccording/)

---

#### What Developers & Communities Say

Community sentiment across Reddit and developer blogs is **mixed-to-skeptical**, with a clear consensus that these numbers are fine for narrowing down a shortlist of 3–5 models, but dangerous to trust blindly:

* **Convenience vs. Fragmentation:** Developers appreciate having benchmark scores, pricing, and latency in a single API payload—users on [r/LocalLLaMA](https://www.reddit.com/r/LocalLLaMA/comments/1u6edd7/i%5Fgot%5Ftired%5Fof%5Fjuggling%5Fopenrouter%5Fartificial/) note that OpenRouter’s inline integration saves them from constantly cross-referencing multiple leaderboards. [](https://www.reddit.com/r/LocalLLaMA/comments/1u6edd7/i%5Fgot%5Ftired%5Fof%5Fjuggling%5Fopenrouter%5Fartificial/)
* **Skepticism Toward Design Arena ELOs:** While users on [r/LocalLLaMA](https://www.reddit.com/r/LocalLLaMA/comments/1mkon92/half%5Fof%5Fthe%5Fmodels%5Fin%5Fthe%5Ftop%5F10%5Fon%5Fdesign%5Farena/) initially praised Design Arena for highlighting strong open-weight UI/coding models (like Qwen and DeepSeek), sentiment soured over methodological and promotional controversies. Commenters on [r/LocalLLaMA](https://www.reddit.com/r/LocalLLaMA/comments/1wkwypx/what%5Fhappened%5Fto%5Fdesign%5Farena/) criticized the platform's marketing narratives and questioned data reliability, echoing broader complaints that crowdsourced "vibe" ELOs reward flashy formatting over functional correctness. [](https://www.reddit.com/r/LocalLLaMA/comments/1oeaucp/whats%5Fthe%5Fbest%5Fand%5Fmost%5Freliable%5Fllm%5Fbenchmarking/)
* **Debate Over Artificial Analysis Indexes:** Opinions on AA's composite indexes are heavily divided:
  * **Critics** on r/DeepSeek and [r/singularity](https://www.reddit.com/r/singularity/comments/1xhc5kv/artificial%5Fanalysis%5Fintelligence%5Findex%5Fv5%5Freleased/) argue that frequent methodology updates, opaque "private" evaluation sets, and shifting benchmark weights distort rankings—claiming updates often favor proprietary frontier labs while penalizing open-weight models.
  * **Defenders** counter that rotating private datasets is necessary to prevent "benchmaxxing" (models overfitting on contaminated public test sets), and advise inspecting **individual domain indexes** rather than relying on the blended `intelligence_index`. [](https://www.reddit.com/r/LocalLLaMA/comments/1vv80xa/artificial%5Fanalysis%5Fintelligence%5Fa%5Fmeaningless/)
* **Mismatch With Real-World Workloads:** Engineering teams point out two major structural flaws in using OpenRouter's benchmark fields for automated routing:
  1. **Configuration & Quantization Drift:** A benchmark score achieved at `reasoning_effort: "xhigh"` in FP16 does not reflect the quality of the default `medium` effort or a quantized 4-bit endpoint you actually hit in production.
  2. **Task Blind Spots:** High scores on competitive coding, math, or UI generation don't reliably correlate with everyday tasks like structured JSON extraction, customer support, or RAG summarization. [](https://www.reddit.com/r/LocalLLaMA/comments/1vv80xa/artificial%5Fanalysis%5Fintelligence%5Fa%5Fmeaningless/)

#### Practical Takeaway

Use OpenRouter’s `benchmarks` object to **weed out weak models or filter by broad capability tiers** (e.g., setting a minimum threshold on `engineering_index` or `uicomponent` ELO), then validate your top 2–3 finalists on **your own eval dataset** before locking in production routing. [](https://infro.io/blog/do-router-benchmarks-predict-your-quality-and-cost-a-check)

Are you trying to use these benchmark scores for **automated model routing** (like Pareto routing) or to **pick a static default model** for a specific task?

+15

* [](https://www.reddit.com/r/LocalLLaMA/comments/1vv80xa/artificial%5Fanalysis%5Fintelligence%5Fa%5Fmeaningless/)  
Reddit·r/LocalLLaMA  
Artificial Analysis "Intelligence": A meaningless benchmark  
Benchmark Meaningfulness: There are mixed opinions on the meaningfulness of the Artificial Analysis (AA) Intelligence Index. Some ...
* [](https://www.reddit.com/r/LocalLLaMA/comments/1wcxxm8/artificial%5Fanalysis%5Fis%5Fnot%5Fbroken%5Fand%5Fthey%5Fprove/)  
Reddit·r/LocalLLaMA  
Artificial Analysis is not "broken", and they prove it. - Reddit  
Evaluating Specific Benchmarks: Commenters agree that composite intelligence metrics obscure model-specific strengths and weakness...
* [](https://www.reddit.com/r/LocalLLaMA/comments/1vhoyw1/my%5Fissue%5Fwith%5Fartificial%5Fanalysiss%5Fintelligence/)  
Reddit·r/LocalLLaMA  
My issue with Artificial Analysis's 'intelligence index' - Reddit  
AA Benchmarking Concerns: The Artificial Analysis (AA) intelligence index is perceived by many as unreliable and biased due to fre...

Show all

## what about alternative popular benches, what do ppl say

what about alternative popular benches, what do ppl say

3:18 AM

### what about alternative popular benches, what do ppl say

Outside of OpenRouter’s built-in Design Arena and Artificial Analysis metrics, developers rely on a mix of **contamination-resistant dynamic benchmarks, agentic coding suites, and crowdsourced preference arenas**—each with well-known blind spots.

#### Popular Alternative Benchmarks & Community Sentiment

| Benchmark                                                      | What It Measures                                                                                                       | What Developers & Researchers Say                                                                                                                                                                                                                                                                                                                                                                               |
| -------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **LiveBench** ([livebench.ai](https://livebench.ai))           | Monthly-refreshed math, coding, reasoning, language, and instruction-following tasks with objective automated grading. | **Widely praised as one of the cleanest general signals.** Users on [r/LocalLLaMA](https://www.reddit.com/r/LocalLLaMA/comments/1rovfbw/i%5Fmade%5Fa%5Flist%5Fof%5Fevery%5Fai%5Fbenchmark%5Fthat%5Fstill/) highlight that monthly question rotation prevents training-data contamination and eliminates LLM-as-a-judge bias.                                                                                    |
| **LMArena / Chatbot Arena** ([lmarena.ai](https://lmarena.ai)) | Blind, crowdsourced human A/B voting across general chat, coding, vision, and search.                                  | **Respected for "vibe" and UX, criticized for style bias.** Still considered the best pulse on conversational fluency, though engineers note voters systematically reward verbose, markdown-heavy, sycophantic answers over concise accuracy.                                                                                                                                                                   |
| **SWE-bench Verified / Pro / rebench**                         | Autonomous bug-fixing on real GitHub repositories (running actual test suites).                                        | **Standard for agentic coding, but plagued by saturation.** Developers on [r/LocalLLM](https://www.reddit.com/r/LocalLLM/comments/1swpv81/confirmed%5Fswe%5Fbench%5Fis%5Fofficially%5Fa%5Fbenchmaxxed/) note SWE-bench Verified is heavily "benchmaxxed" (models memorizing public GitHub PRs), pushing teams toward **SWE-bench Pro** (private repos) and **SWE-rebench** (continuously scraped fresh issues). |
| **Terminal-Bench & OSWorld**                                   | End-to-end computer use, CLI execution, environment setup, and multi-step system administration.                       | **High real-world signal for agents.** Favored by developers building CLI coding agents (like OpenCode, Claude Code, or Pi) because models can't fake shell execution, though scores depend heavily on the agent scaffold/harness used.                                                                                                                                                                         |
| **LiveCodeBench & Aider Polyglot**                             | Fresh competitive programming problems (LeetCode/AtCoder) and multi-language code editing diffs.                       | **Trusted for raw code synthesis and edit accuracy.** LiveCodeBench avoids contamination via date-filtered problems, while Aider’s leaderboard is a developer favorite because it tests whether a model can actually output clean, non-broken diffs across multiple languages.                                                                                                                                  |
| **GPQA Diamond & HLE (Humanity's Last Exam)**                  | PhD-level "Google-proof" STEM questions and ultra-hard frontier academic exams.                                        | **Useful ceiling tests for deep reasoning, less relevant for everyday apps.** GPQA Diamond is saturating at 90%+ for top reasoning models, while HLE still separates frontier reasoning tiers—though engineers warn high academic reasoning rarely translates to better JSON extraction or RAG.                                                                                                                 |
| **ARC-AGI-2 / v3**                                             | Abstract visual/interactive fluid-intelligence puzzles requiring novel rule induction.                                 | **Valued for testing genuine reasoning vs. memorization.** Resistant to brute-force pretraining recall, though expensive to run at high test-time compute budgets.                                                                                                                                                                                                                                              |

---

#### Core Themes Across Developer Discussions

* **Contamination & "Benchmaxxing" Are the #1 Complaint:** Static benchmarks (like MMLU, HumanEval, GSM8K, and even SWE-bench Verified) lose credibility within months as labs train directly on public test distributions. Continuous/rolling benchmarks (**LiveBench**, **LiveCodeBench**, **SWE-rebench**) are heavily preferred. [](https://www.reddit.com/r/LocalLLM/comments/1swpv81/confirmed%5Fswe%5Fbench%5Fis%5Fofficially%5Fa%5Fbenchmaxxed/)
* **The Agent Harness Matters as Much as the Model:** On agentic benchmarks (SWE-bench, Terminal-Bench), changing the prompt scaffold, bash tool wrapper, or retry loop often swings scores by 10–15%—making cross-lab comparisons tricky unless tested under an identical harness.
* **Aggregate Indexes Hide Trade-offs:** Consensus on [r/LocalLLaMA](https://www.reddit.com/r/LocalLLaMA/comments/1w2v97w/i%5Fcollected%5Fevery%5Fsingle%5Fllm%5Fcoding%5Fbenchmark%5Fand/) is that composite leaderboards are sensitive to arbitrary weighting formulas. Developers generally check **2–3 task-specific leaderboards** (e.g., Aider + LiveCodeBench for coding, SimpleQA for hallucination rates) rather than a single global rank. [](https://www.reddit.com/r/LocalLLaMA/comments/1rovfbw/i%5Fmade%5Fa%5Flist%5Fof%5Fevery%5Fai%5Fbenchmark%5Fthat%5Fstill/)

Which specific workload are you evaluating models for (**agentic coding/CLI**, **general chat/reasoning**, or **structured data/tool calling**)? I can point you to the single most predictive public leaderboard and open-source eval harness for that task.

+4

* [](https://www.reddit.com/r/LocalLLM/comments/1swpv81/confirmed%5Fswe%5Fbench%5Fis%5Fofficially%5Fa%5Fbenchmaxxed/)  
Reddit·r/LocalLLM  
Confirmed: SWE Bench is officially a benchmaxxed benchmark  
SWE Bench Verified, is effectively broken. they've hit a 97% pass rate on certain benchmarks—a … measuring actual engineering capa...
* [](https://www.reddit.com/r/LocalLLaMA/comments/1rovfbw/i%5Fmade%5Fa%5Flist%5Fof%5Fevery%5Fai%5Fbenchmark%5Fthat%5Fstill/)  
Reddit·r/LocalLLaMA  
I made a list of every AI benchmark that still has signal in 2025 ...  
Top models still under 70%. Probably the single best general benchmark right now. Best reasoning system hits 54% at $30/task. Aver...
* [](https://www.reddit.com/r/LocalLLaMA/comments/1s1h4fo/swerebench%5Fleaderboard%5Ffeb%5F2026%5Fgpt54%5Fqwen35/)  
Reddit·r/LocalLLaMA  
SWE-rebench Leaderboard (Feb 2026): GPT-5.4, Qwen3.5 ...  
The February 2026 SWE-rebench leaderboard is led by Claude Opus 4.6 with a 65.3% resolved rate. Other top models performing closel...

Show all

## how to get popularity of a model

how to get popularity of a model

6:22 AM

### how to get popularity of a model

To programmatically retrieve a model's popularity—both for proprietary API models and open-weight models—combine **OpenRouter's Data API** with the **Hugging Face Hub API** using the `canonical_slug` and `hugging_face_id` fields from your `models` JSON.

#### 1\. OpenRouter Data API (Real-World API Usage)

OpenRouter publishes daily token consumption data via its REST API (authenticated with a standard `Authorization: Bearer $OPENROUTER_API_KEY` header):

* **Endpoint:** `GET https://openrouter.ai`
* **What it returns:** Daily records keyed by `(date, model_permaslug)` for the top 50 public models, reporting total processed tokens (prompt + completion + reasoning).
* **How to join with your catalog:** Match `model_permaslug` from the rankings dataset against the `canonical_slug` field in your `/api/v1/models` payload (e.g., `google/gemini-4-hydrogen-20261112` or `anthropic/claude-fable-5.2-20261109`).
* **Alternative Catalog Sort:** If you only need relative ordering rather than exact token numbers, query `GET https://openrouter.ai` (or `most-popular`) to have OpenRouter return the list pre-sorted by platform traffic.

#### 2\. Hugging Face Hub API (Open-Weight Adoption)

For models in your catalog that include a non-null `hugging_face_id` (such as `deepseek-ai/DeepSeek-V4.1-Flash-1017` or `zai-org/GLM-5.3-Flash`), query Hugging Face's public metadata endpoint (no API key required for public models):

* **Endpoint:** `GET https://huggingface.co{hugging_face_id}`
* **Key popularity fields returned:**
  * `downloads`: Trailing 30-day download count.
  * `downloadsAllTime`: Cumulative historical downloads.
  * `likes`: Community upvote count.
  * `trendingScore`: Recent momentum/growth score on the Hub.

#### 3\. Practical Python Example

Here is a quick script that combines both signals for models in your uploaded JSON:

python

```
import os
import requests

OR_KEY = os.environ["OPENROUTER_API_KEY"]

# 1. Fetch OpenRouter daily token volume (Top 50)
rankings = requests.get(
    "https://openrouter.ai",
    headers={"Authorization": f"Bearer {OR_KEY}"}
).json().get("data", [])

# Aggregate latest day's tokens by canonical slug
latest_date = max(r["date"] for r in rankings)
or_tokens = {
    r["model_permaslug"]: r["total_tokens"]
    for r in rankings if r["date"] == latest_date
}

# 2. Fetch Hugging Face popularity for an open-weight model
def get_hf_popularity(hf_id: str) -> dict:
    if not hf_id:
        return {}
    res = requests.get(f"https://huggingface.co{hf_id}")
    if res.status_code != 200:
        return {}
    data = res.json()
    return {
        "downloads_30d": data.get("downloads"),
        "likes": data.get("likes"),
        "trending_score": data.get("trendingScore"),
    }

# Example lookup using fields from your file
print("OpenRouter tokens:", or_tokens.get("deepseek/deepseek-v4.1-flash-20261017"))
print("HF stats:", get_hf_popularity("deepseek-ai/DeepSeek-V4.1-Flash-1017"))

```



#### Key Caveats

* **Top-50 Cutoff on OpenRouter:** `rankings-daily` only breaks out the top 50 models per day; models outside the top 50 are grouped into an `"other"` bucket.
* **Token Volume vs. Request Count:** OpenRouter's metric is weighted by total tokens, so cheap models running inside agent loops rank much higher than expensive frontier models used for short queries.
* **OpenRouter Apps / Referrer Share:** If you want to see _which apps_ are driving a model's popularity, OpenRouter's public model pages (`openrouter.ai/{author}/{slug}/apps`) list the top third-party applications routing traffic to that model.

Would you like to **rank your uploaded `models` JSON file** right now by combining its benchmark scores, pricing, or open-weight availability, or need a **TypeScript version** of this script?




