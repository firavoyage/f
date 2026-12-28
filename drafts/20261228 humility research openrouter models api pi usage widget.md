# openrouter models api

11:25 AM

### openrouter models api

The [OpenRouter Models API](https://openrouter.ai/docs/api%5Freference/overview) lets you programmatically list, filter, and inspect hundreds of AI models across providers using a single `GET` request. [](https://openrouter.ai/docs/api/api-reference/models/list-all-models-and-their-properties)

You can query the catalog at `https://openrouter.ai/api/v1/models` to retrieve pricing, context lengths, modalities, and supported parameters. For full technical details on endpoints, parameters, and routing suffixes, check the [OpenRouter Models API Reference](https://openrouter.ai/docs/api%5Freference/models). 

#### Core Endpoint & Request Example

By default, the endpoint returns text-generation models without requiring an API key, though passing a `Bearer` token includes your account presets. [](https://openrouter.ai/docs/guides/overview/models)

bash

```
curl "https://openrouter.ai/api/v1/models" \
  -H "Authorization: Bearer $OPENROUTER_API_KEY"

```



#### Common Query Filters & Sorting

You can pass query parameters to narrow down the catalog instead of downloading the entire list: [](https://openrouter.ai/docs/api%5Freference/models)

* **`output_modalities`**. Filters by output type (`text`, `image`, `embeddings`, `decisions`, or `all`). Defaults to `text`.
* **`supported_parameters`**. Finds models supporting specific API features like `tools` (function calling) or reasoning.
* **`sort`**. Orders results by `pricing-low-to-high`, `newest`, or `throughput-high-to-low`.
* **`min_price` / `max_price`**. Filters models by token cost.
* **`limit` / `offset`**. Paginates results (`limit` defaults to 500, max 1,000). [](https://openrouter.ai/openrouter/free)

#### Special Pricing & Routing Notes

* **Free models (`0`)**. Models ending in `:free` (or routed via `openrouter/free`) set prompt and completion prices to `0`.
* **Dynamic routers (`-1`)**. Meta-models like `openrouter/auto` or `openrouter/auto-code` return `-1` for pricing because cost depends on the downstream model chosen at runtime. To explore specific routers and their context specs, see the [OpenRouter Models Comparison](https://openrouter.ai/openrouter). [](https://openrouter.ai/openrouter)

#### Running Inference on a Model

Once you grab a model `id` from the list, send requests to OpenRouter's OpenAI-compatible chat endpoint: 

bash

```
curl https://openrouter.ai/api/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $OPENROUTER_API_KEY" \
  -d '{
    "model": "openrouter/auto",
    "messages": [{"role": "user", "content": "Hello!"}]
  }'

```



For a visual walkthrough on setting up your environment and fetching the model list in Python, watch this tutorial:

26s

[](https://www.youtube.com/watch?v=l-JZm60cpUU&t=328)

Accessing Multiple AI Models With the OpenRouter API

1.6K views · 6 months ago

YouTube · Real Python

Are you looking to **filter models for a specific task** (such as tool calling, vision, or free endpoints), or do you need **SDK integration code** in Python or TypeScript?

+3

* [](https://openrouter.ai/docs/api/api-reference/models/list-all-models-and-their-properties)  
OpenRouter  
List all models and their properties - OpenRouter | Documentation  
OpenRouter Models API: GET /api/v1/models with returns model pricing, context length, modalities, supported parameters, and preset...
* [](https://openrouter.ai/docs/guides/overview/models)  
OpenRouter  
OpenRouter Models - Unified Access to 400+ AI Models  
Filter models by the API parameters they support. For example, to find models that support tool calling: TypeScript Python. Combin...
* [](https://openrouter.ai/openrouter)  
OpenRouter  
OpenRouter API and Models | OpenRouter  
Free Models Router (openrouter/free, Models: agentic, coding, multimodal, reasoning, and cloaked/alpha models (8K to 1.84M context...

Show all

## other models api on openrouter

other models api on openrouter

11:26 AM

### other models api on openrouter

Beyond the general catalog endpoint, [OpenRouter](https://openrouter.ai/) provides **dedicated discovery endpoints for specific modalities, user-filtered catalogs, and individual provider inspection**. [](https://openrouter.ai/docs/api%5Freference/models)

All endpoints listed below use the `https://openrouter.ai` base URL and accept `GET` requests. You can browse the complete schema details in the [OpenRouter Models API Reference](https://openrouter.ai/docs/api%5Freference/models). [](https://openrouter.ai/docs/quickstart)

#### Account & Inspection Endpoints

* **`GET /api/v1/models/user`**. Returns only the models accessible to your specific API key, accounting for your workspace guardrails, privacy settings, and provider preferences (requires `Authorization: Bearer` header).
* **`GET /api/v1/model/{author}/{slug}`**. Fetches the detailed metadata record for a single model and automatically resolves aliases or variants.
* **`GET /api/v1/models/{author}/{slug}/endpoints`**. Lists every upstream provider serving a specific model along with per-provider quantization, pricing, context limits, and live availability.
* **`GET /api/v1/models/count`**. Returns the total count of available models (optionally filtered by `output_modalities`) without downloading the full JSON catalog.
* **`GET /api/v1/endpoints/zdr`**. Lists provider endpoints that enforce Zero Data Retention (ZDR) policies. [](https://openrouter.ai/docs/api/api-reference/models/get-total-count-of-available-models)

#### Modality-Specific Model Lists

Instead of filtering `/api/v1/models` with query parameters, you can call these lightweight endpoints to get smaller payloads with capability-specific fields: [](https://openrouter.ai/docs/guides/overview/models)

| Modality / Task          | Discovery Endpoint                      | Corresponding Inference Endpoint             |
| ------------------------ | --------------------------------------- | -------------------------------------------- |
| **Embeddings**           | GET /api/v1/embeddings/models           | POST /api/v1/embeddings                      |
| **Image Generation**     | GET /api/v1/images/models               | POST /api/v1/images (or /images/generations) |
| **Video Generation**     | GET /api/v1/videos/models               | POST /api/v1/videos                          |
| **Reranking**            | GET /api/v1/rerank/models               | POST /api/v1/rerank                          |
| **Text-to-Speech (TTS)** | GET /api/v1/audio/speech/models         | POST /api/v1/audio/speech                    |
| **Speech-to-Text (STT)** | GET /api/v1/audio/transcriptions/models | POST /api/v1/audio/transcriptions            |

Modality-Specific Model Lists

_(Note: For structured **Decisions** and **Extractions** models, use the main endpoint with `?outputmodalities=decisions` or `?endpoints=/api/alpha/extractions`.)_ [](https://openrouter.ai/docs/api%5Freference/overview)

Would you like to see **request and response payloads** for one of these modality endpoints (like embeddings, images, or audio), or **code examples** for querying provider-level pricing?

+4

* [](https://openrouter.ai/docs/api/api-reference/models/list-all-models-and-their-properties)  
OpenRouter  
List all models and their properties  
\# Query Parameters \* input\_modalities string Filter models by input modality. Comma-separated list of: text, image, audio, file. E...
* [](https://openrouter.ai/docs/guides/overview/models)  
OpenRouter  
OpenRouter Models - Unified Access to 400+ AI Models  
For a smaller, modality-specific catalog response, you can also call the dedicated catalog endpoints directly (for example, GET /a...
* [](https://openrouter.ai/docs/api%5Freference/overview)  
OpenRouter  
OpenRouter API Reference - Complete Documentation  
Endpoints by modality and task. Decisions (typed choice , noul , score , box , multi\_choice judgments with probabilities, and extr...

Show all

## does /models give all

does /models give all

11:27 AM

### does /models give all

 \[Highlight start\] **No—by default, `GET /api/v1/models` only returns text-output models, not the entire catalog** \[Highlight end\] **.** [](https://openrouter.ai/docs/api/api-reference/models/list-all-models-and-their-properties)

To actually get **all** models across every modality (text, image, video, audio, embeddings, rerank, decisions, etc.), you must pass the `output_modalities=all` query parameter: 

bash

```
curl "https://openrouter.ai/api/v1/models?output_modalities=all"

```



#### Key Caveats to Know

* **Modality filtering (`output_modalities`).** Without this parameter, OpenRouter defaults to `output_modalities=text`, silently hiding image generators, embedding models, TTS/STT endpoints, and video models.
* **Pagination limits (`limit` and `offset`).** When both `limit` and `offset` are omitted, the endpoint returns the full matching catalog. If you specify `limit`, it defaults to **500** and caps at **1,000** records per request.
* **Category truncation (`category`).** Passing a `category` parameter (e.g., `?category=programming`) switches the endpoint into a usage shortlist mode that returns **only the top 20 models** by past-week token volume rather than all models in that category.
* **Account restrictions.** Even with `output_modalities=all`, `/api/v1/models` shows the _public_ catalog. If your organization or API key has provider blocklists, privacy guardrails, or regional routing rules enabled, some returned models may fail at runtime unless you query `GET /api/v1/models/user?output_modalities=all` instead. [](https://openrouter.ai/docs/api%5Freference/models)

For full details on query parameters and pagination rules, see the [OpenRouter Models Endpoint Documentation](https://openrouter.ai/docs/api/api-reference/models/list-all-models-and-their-properties). 

Are you trying to **sync the full catalog** into an application, or **filter down to specific capabilities** (like free models, vision, or tool use)?

+3

* [](https://openrouter.ai/docs/guides/overview/models)  
OpenRouter  
OpenRouter Models - Unified Access to 400+ AI Models  
Models. Copy pageCopy page. One API for hundreds of models. Copy pageCopy page. Explore and browse 400+ models and providers on ou...
* [](https://openrouter.ai/docs/api/api-reference/models/list-all-models-and-their-properties)  
OpenRouter  
List all models and their properties - OpenRouter | Documentation  
An unfiltered call returns every text-output model (often several hundred KB of JSON or more; call GET /api/v1/model/{author}/{slu...
* [](https://openrouter.ai/docs/api%5Freference/models)  
OpenRouter  
Models API Reference - List, Filter, and Sort AI Models on OpenRouter  
For a smaller, modality-specific payload with typed capability fields, Every model across all modalities (image, video, text, spee...

Show all

## like perf ttft tps

like perf ttft tps

11:28 AM

### like perf ttft tps

[OpenRouter](https://openrouter.ai/) exposes **live rolling TTFT (latency) and TPS (throughput) percentiles** through its model endpoints API, server-side sorting parameters, and post-request generation stats.

#### 1\. Live Provider-Level TTFT & TPS (`GET /endpoints`)

While the main `/api/v1/models` list does not include raw speed numbers in its JSON payload, querying a specific model's endpoints returns **rolling 30-minute percentile metrics (`p50`, `p75`, `p90`, `p99`)** for every upstream provider hosting it: [](https://openrouter.ai/blog/insights/evaluate-llm-provider-performance/)

bash

```
curl "https://openrouter.ai/api/v1/models/meta-llama/llama-3.3-70b-instruct/endpoints"

```



Each provider object in `data.endpoints` includes:

* **`latency_last_30m`**. Time to First Token (TTFT) in seconds across percentiles (`p50`, `p75`, `p90`, `p99`).
* **`throughput_last_30m`**. Generation speed in tokens per second (TPS) across percentiles (`p50`, `p75`, `p90`, `p99`).
* **`uptime_last_30m`**. Provider availability percentage over the same window. [](https://openrouter.ai/openai/gpt-5)

You can inspect the full schema in the [OpenRouter Model Endpoints Documentation](https://openrouter.ai/docs/api/api-reference/endpoints/list-all-endpoints-for-a-model). [](https://openrouter.ai/docs/api/api-reference/endpoints/list-all-endpoints-for-a-model)

#### 2\. Sorting Catalog Models by Speed

You can ask OpenRouter to rank models by recent median performance directly on the main catalog endpoint: [](https://openrouter.ai/docs/api/api-reference/models/list-all-models-and-their-properties)

* **Lowest TTFT**. `GET /api/v1/models?sort=latency-low-to-high`
* **Highest TPS**. `GET /api/v1/models?sort=throughput-high-to-low`

#### 3\. Per-Request Stats (`GET /api/v1/generation`)

To inspect the exact TTFT, total latency, and TPS of a request you just ran, pass the response's generation ID (`gen-...`) to the generation stats endpoint: [](https://openrouter.ai/docs/api%5Freference/overview)

bash

```
curl "https://openrouter.ai" \
  -H "Authorization: Bearer $OPENROUTER_API_KEY"

```



#### 4\. Routing Requests for Speed

If you want OpenRouter to automatically route your inference calls based on live TTFT and TPS, configure the `provider` object in `/api/v1/chat/completions` (see the [OpenRouter Latency and Performance Guide](https://openrouter.ai/docs/guides/best-practices/latency-and-performance)): 

| **Goal**             | **Request Body Configuration**                                     | **Behavior**                                                 |
| -------------------- | ------------------------------------------------------------------ | ------------------------------------------------------------ |
| **Max TPS**          | "model": "author/slug:nitro" or "provider": {"sort": "throughput"} | Routes to the provider with the highest live tokens/sec.     |
| **Lowest TTFT**      | "provider": {"sort": "latency"}                                    | Routes to the provider with the fastest time to first token. |
| **Cap Tail Latency** | "provider": {"preferred\_max\_latency": {"p90": 2.5}}              | Avoids providers whose p90 TTFT exceeds 2.5 seconds.         |
| **Enforce Min TPS**  | "provider": {"preferred\_min\_throughput": {"p90": 40}}            | Filters out slow providers below 40 tok/s at p90.            |

4\. Routing Requests for Speed

Would you like a **Python or TypeScript script** that fetches the fastest provider for a given model using `latency_last_30m` and `throughput_last_30m`, or help **tuning provider routing rules** for a specific latency budget?

+4

* [](https://openrouter.ai/docs/guides/best-practices/latency-and-performance)  
OpenRouter  
Latency and Performance | Minimizing Gateway Latency  
Below are drop-in request configurations for common developer. See the provider routing guide for the full API reference. OpenRout...
* [](https://openrouter.ai/blog/insights/evaluate-llm-provider-performance/)  
OpenRouter  
How to Evaluate LLM Provider Performance - OpenRouter  
We track latency and throughput metrics for each model and provider using percentile statistics over a rolling 5-minute window. Th...
* [](https://openrouter.ai/docs/api/api-reference/endpoints/list-all-endpoints-for-a-model)  
OpenRouter  
List all endpoints for a model - OpenRouter | Documentation  
Returns a list of endpoints. List of available endpoints for a model. can solve difficult problems with greater accuracy.",

Show all

## what can you sort by

what can you sort by

11:29 AM

### what can you sort by

On `GET /api/v1/models` (and `GET /api/v1/models/user`), you can pass the **`sort`** query parameter to order models server-side by **price, context length, speed, popularity, release date, or benchmark scores**. [](https://openrouter.ai/docs/api%5Freference/models)

Models missing data for the selected dimension (for example, unbenchmarked models or models without throughput telemetry) are automatically placed at the bottom of the list. [](https://openrouter.ai/docs/guides/overview/models)

#### Supported `sort` Values

| Category             | sort Value                   | Ordering Logic                                                        |
| -------------------- | ---------------------------- | --------------------------------------------------------------------- |
| **Pricing**          | pricing-low-to-high          | Lowest average prompt/completion token price first.                   |
|                      | pricing-high-to-low          | Highest average prompt/completion token price first.                  |
| **Performance**      | throughput-high-to-low       | Highest recent median tokens per second (TPS) first.                  |
|                      | latency-low-to-high          | Lowest recent median Time to First Token (TTFT) first.                |
| **Capabilities**     | context-high-to-low          | Largest context window length first.                                  |
|                      | newest                       | Most recently added models by creation date first.                    |
| **Usage**            | most-popular                 | Overall platform popularity.                                          |
|                      | top-weekly                   | Highest token volume processed over the past 7 days.                  |
| **Benchmarks & ELO** | intelligence-high-to-low     | Artificial Analysis Intelligence Index score (highest first).         |
|                      | design-arena-elo-high-to-low | Highest Design Arena ELO score across arenas.                         |
|                      | decision                     | Ranks decision models (requires output\_modalities=decisions or all). |

Supported sort Values

_(Note: `coding-high-to-low` and `agentic-high-to-low` are accepted for backward compatibility, but Artificial Analysis retired those indexes, so they fall back to sorting by canonical slug and variant.)_ [](https://openrouter.ai/docs/api/api-reference/models/list-all-models-and-their-properties)

#### Example Usage

You can combine `sort` with filters like `supported_parameters`, `min_price`, or `endpoints` in a single request: 

bash

```
curl "https://openrouter.ai"

```



For the full schema and SDK enum definitions, see the [OpenRouter Models Endpoint Documentation](https://openrouter.ai/docs/api/api-reference/models/list-all-models-and-their-properties). 

Are you looking to **combine sorting with specific filters** (like `min_price` or `supported_parameters` to exclude `-1` routers and `$0` free tiers), or do you need help **sorting providers inside a `/chat/completions` request**?

+3

* [](https://openrouter.ai/docs/guides/overview/models)  
OpenRouter  
OpenRouter Models  
Models without data for the requested sort dimension (e.g. no pricing, no throughput heuristics) sort last. Omitting sort preserve...
* [](https://openrouter.ai/docs/api%5Freference/models)  
OpenRouter  
Models API Reference - List, Filter, and Sort AI Models on OpenRouter  
GET /api/v1/models Optional Public catalog with server-side filtering, sorting, and pagination. filtered to models accessible by y...
* [](https://openrouter.ai/docs/api/api-reference/models/list-all-models-and-their-properties)  
OpenRouter  
List all models and their properties - OpenRouter | Documentation  
Sort the returned models server-side. full list and sorting client-side. Options: pricing-low-to-high, The decision sort ranks dec...

Show all

## can you get all the sorting params wo sorting

can you get all the sorting params wo sorting

11:29 AM

### can you get all the sorting params wo sorting

**Partially—static metadata like pricing, context length, and creation date are returned directly in the JSON payload, while dynamic metrics like live speed, popularity, and benchmark scores are not included as raw fields**. [](https://openrouter.ai/docs/api/api-reference/models/list-all-models-and-their-properties)

When you call `GET /api/v1/models` without a `sort` parameter, you can sort client-side using the fields embedded in each model object, though you must rely on server-side `sort` (or separate endpoints) for telemetry and rankings. [](https://openrouter.ai/docs/client-sdks/typescript/models/modelresponse)

#### What You Can Sort Locally (Included in `/models` JSON)

Each model object in the `data` array exposes these static fields directly: 

* **Pricing (`pricing.prompt`, `pricing.completion`, `pricing.image`, `pricing.request`)**. Returned as strings representing cost per token/unit, allowing you to calculate and sort by cost locally.
* **Context length (`context_length`)**. Returned as an integer (e.g., `8192`).
* **Release / addition date (`created`)**. Returned as a Unix timestamp integer (e.g., `1692901234`).

#### What You Cannot Sort Locally (Missing from `/models` JSON)

[OpenRouter](https://openrouter.ai/) computes these signals internally or pulls them from external leaderboards, omitting the raw numbers from the `/models` response: 

* **Speed (`throughput-high-to-low`, `latency-low-to-high`)**. Live TPS and TTFT are not included in `/models`. To get raw speed numbers without using `sort`, you must query `GET /api/v1/models/{author}/{slug}/endpoints` per model to inspect `latency_last_30m` and `throughput_last_30m`.
* **Usage & popularity (`most-popular`, `top-weekly`)**. Platform token volume and popularity counts are not exposed as numeric fields in the API.
* **Benchmarks (`intelligence-high-to-low`, `design-arena-elo-high-to-low`)**. Artificial Analysis Intelligence Index and Design Arena ELO scores are not returned in the JSON schema.

#### Workaround to Capture Rankings Without Re-Sorting

If you want to preserve OpenRouter's rankings locally without calling the API repeatedly, call `GET /api/v1/models?sort=<metric>` once and record each model's **array index** (`0, 1, 2...`) as its rank for that metric. For full field details, see the [OpenRouter Models API Reference](https://openrouter.ai/docs/api%5Freference/models). [](https://openrouter.ai/docs/api%5Freference/models)

Are you building a **local model cache or database** to filter and rank models offline, or trying to **combine multiple sorting criteria** (like cheapest models above a certain intelligence or speed threshold)?

* [](https://openrouter.ai/docs/api/api-reference/models/list-all-models-and-their-properties)  
OpenRouter  
List all models and their properties - OpenRouter | Documentation  
Lists the models available to the caller with their pricing, context length, modalities, and supported parameters, plus presets wh...
* [](https://openrouter.ai/docs/client-sdks/typescript/models/modelresponse)  
OpenRouter  
ModelResponse  
Information about an AI model available on OpenRouter “context\_length”: is a large multimodal model that can solve difficult probl...
* [](https://openrouter.ai/docs/api%5Freference/models)  
OpenRouter  
Models API Reference - List, Filter, and Sort AI Models on OpenRouter  
Options: text , image , video , speech , transcription , audio , embeddings , rerank , decisions , all. API paths the model must s...

## how to get them anyway

how to get them anyway

11:30 AM

### how to get them anyway

You can reconstruct almost every missing metric—including raw speed, usage rank, and benchmark scores—by **combining** [OpenRouter](https://openrouter.ai/)**'s endpoints API, parallel `sort=` snapshots, and upstream benchmark sources**.

#### 1\. Get Raw Speed Numbers (TPS & TTFT) via Endpoints

While `/api/v1/models` hides speed numbers, `GET /api/v1/models/{author}/{slug}/endpoints` exposes exact rolling 30-minute percentiles (`p50`, `p75`, `p90`, `p99`) for every provider hosting that model.

To harvest raw speed for the entire catalog:

1. Fetch the model list from `GET /api/v1/models`.
2. Concurrently query `GET /api/v1/models/{id}/endpoints` for each model (using a semaphore/worker pool of \~10–20 concurrent requests to avoid rate limits).
3. Extract `throughput_last_30m.p50` (TPS) and `latency_last_30m.p50` (TTFT) across each model's active providers.

#### 2\. Extract Exact Rankings via Parallel `sort=` Calls

Because OpenRouter returns models in strict rank order when `sort` is passed—and places models lacking telemetry at the bottom—you can capture ordinal ranks (`1, 2, 3...`) for every metric in parallel:

* `GET /api/v1/models?sort=most-popular` → Gives exact platform popularity rank.
* `GET /api/v1/models?sort=top-weekly` → Gives exact 7-day token volume rank.
* `GET /api/v1/models?sort=intelligence-high-to-low` → Gives exact Artificial Analysis Intelligence rank.
* `GET /api/v1/models?sort=design-arena-elo-high-to-low` → Gives exact Design Arena ELO rank.

_(Tip: Compare the `sort=intelligence-high-to-low` array against the default unsorted array—any model whose position stops changing near the tail has no benchmark score.)_

#### 3\. Pull Raw Benchmark & Usage Data from Upstream / Internal Endpoints

If you need actual numeric scores rather than ordinal ranks:

* **Artificial Analysis Intelligence Index**. OpenRouter pulls `intelligence-high-to-low` directly from Artificial Analysis. You can fetch the exact numeric index scores from the [Artificial Analysis API](https://artificialanalysis.ai/documentation) and join them on model slug/name.
* **Frontend / Internal JSON Endpoints**. OpenRouter's web UI powers its model directory and rankings charts via internal JSON routes (such as `https://openrouter.ai` or `https://openrouter.ai`), which often include extra fields like `permaslug`, `endpoint` stats, and weekly usage metrics used to render the [OpenRouter Models Directory](https://openrouter.ai/models). Note that internal frontend routes are undocumented and may change without notice.

#### Example: Merging Ranks & Raw Speeds in Python

python

```
import asyncio
import httpx

BASE = "https://openrouter.ai"
SORTS = ["most-popular", "top-weekly", "intelligence-high-to-low", "design-arena-elo-high-to-low"]

async def fetch_catalog_metrics():
    async with httpx.AsyncClient(timeout=30) as client:
        # 1. Fetch base catalog + sorted rank lists in parallel
        tasks = [client.get(f"{BASE}/models")] + [
            client.get(f"{BASE}/models", params={"sort": s}) for s in SORTS
        ]
        responses = await asyncio.gather(*tasks)
        
        models = {m["id"]: m for m in responses[0].json()["data"]}
        for sort_name, resp in zip(SORTS, responses[1:]):
            for rank, m in enumerate(resp.json()["data"], start=1):
                if m["id"] in models:
                    models[m["id"]][f"rank_{sort_name}"] = rank

        # 2. Fetch raw TTFT & TPS per model via /endpoints
        sem = asyncio.Semaphore(15)
        async def add_perf(model_id):
            async with sem:
                r = await client.get(f"{BASE}/models/{model_id}/endpoints")
                if r.status_code == 200:
                    eps = r.json().get("data", {}).get("endpoints", [])
                    models[model_id]["endpoints_perf"] = [
                        {
                            "provider": ep.get("provider_name"),
                            "ttft_p50": (ep.get("latency_last_30m") or {}).get("p50"),
                            "tps_p50": (ep.get("throughput_last_30m") or {}).get("p50"),
                        }
                        for ep in eps
                    ]

        await asyncio.gather(*(add_perf(mid) for mid in models))
        return list(models.values())

catalog = asyncio.run(fetch_catalog_metrics())

```



Would you like help **inspecting the exact schema of OpenRouter's internal `/api/frontend/models` endpoint**, or **combining these metrics into a weighted scoring formula** (e.g., intelligence per dollar + minimum TPS)?

## how to get all in batch wo iterating, and get raw data instead of index

how to get all in batch wo iterating, and get raw data instead of index

11:30 AM

### how to get all in batch wo iterating, and get raw data instead of index

To get **raw performance, usage, and benchmark numbers in bulk without looping over individual models**, use [OpenRouter](https://openrouter.ai/)'s **Data API** alongside its **internal frontend catalog endpoint** (`GET /api/frontend/models`), which returns raw telemetry and benchmark metrics in a single batch response.

#### 1\. Single-Request Bulk Catalog with Raw Metrics (`GET /api/frontend/models`)

While the public `/api/v1/models` endpoint strips out telemetry, OpenRouter's web directory powers its tables via an internal JSON route that returns the entire model catalog with embedded endpoint stats and benchmark metadata in one call:

bash

```
curl "https://openrouter.ai"

```



Each item in `data` includes the top-level model metadata plus an embedded `endpoint` object (for the default/primary provider) containing raw numbers:

* **Raw speed & uptime (`endpoint.stats`)**. Returns exact numeric averages/percentiles such as `p50_throughput` (tokens/sec), `p50_latency` (TTFT in ms), and `uptime`.
* **Benchmark & ELO metadata**. Includes raw benchmark figures and `permaslug` identifiers used to render the [OpenRouter Models Directory](https://openrouter.ai/models).
* _(Caveat: `/api/frontend/*` is an undocumented internal route used by the web UI, so its schema can change without notice.)_

#### 2\. Official Bulk Usage & Benchmark Datasets (`/api/v1/datasets/*`)

[OpenRouter](https://openrouter.ai/) provides an official **Data API** (authenticated with any standard API key) that returns bulk raw numbers rather than ordinal ranks: [](https://openrouter.ai/docs/cookbook/administration/data-api)

* **Raw Daily Token Usage (`GET /api/v1/datasets/rankings-daily`)**. Returns raw token counts (`prompt_tokens + completion_tokens`) per `(date, model_permaslug)` for the top 50 models each day over up to 366 days in a single call:  
bash  
```  
curl "https://openrouter.ai" \
  -H "Authorization: Bearer $OPENROUTER_API_KEY"  
```  

* **Raw Benchmark Scores (`GET /api/v1/datasets/benchmarks`)**. Exposes the underlying benchmark datasets used on OpenRouter's rankings and comparison pages.

For exact query parameters and rate limits (30 req/min, 500 req/day), see the [OpenRouter Data API Documentation](https://openrouter.ai/docs/cookbook/administration/data-api). 

#### 3\. Bulk ZDR Endpoints with Speed Telemetry (`GET /api/v1/endpoints/zdr`)

If you only need Zero Data Retention (ZDR) models, `GET /api/v1/endpoints/zdr` returns all ZDR-compliant provider endpoints across the entire catalog in **one flat list**, including raw `latency_last_30m`, `throughput_last_30m`, and `uptime_last_30m` objects for every endpoint without per-model iteration. [](https://www.withone.ai/knowledge/open-router/conn%5Fmod%5Fdef%3A%3AGJ57klRyLGs%3A%3Al-9FKcyUSy-zWgdlqxhFjw)

Would you like to see the **exact JSON field paths** inside `/api/frontend/models` or `/api/v1/datasets/benchmarks` to parse out specific metrics like TTFT, TPS, and Intelligence Index?

* [](https://openrouter.ai/docs/cookbook/administration/data-api)  
OpenRouter  
Data API - Rankings, Benchmarks, App Analytics, and ... - OpenRouter  
The Data API exposes the same datasets that power the public rankings page and apps marketplace as JSON, so you can republish, ana...
* [](https://openrouter.ai/docs/batch-quickstart)  
OpenRouter  
Batch API Quickstart - OpenRouter  
This guide submits a batch, waits for it with a webhook or by polling, reads the results, cancels a running batch, and deletes the...
* [](https://www.withone.ai/knowledge/open-router/conn%5Fmod%5Fdef%3A%3AGJ57klRyLGs%3A%3Al-9FKcyUSy-zWgdlqxhFjw)  
www.withone.ai  
OpenRouter API: List Endpoints Affected by ZDR | One - WithOne.ai  
Returns a list of OpenRouter endpoints and metadata to preview the impact of ZDR (Zero Data Retention) on the available endpoints.

## does frontend api exist

does frontend api exist

11:32 AM

### does frontend api exist

 \[Highlight start\] **Yes, `/api/frontend/models` exists as an unofficial internal route used by** [OpenRouter](https://openrouter.ai/)**'s web UI** \[Highlight end\] , though it is undocumented and subject to breaking changes without notice.

#### Key Details About `/api/frontend/*`

* **Primary endpoint (`GET https://openrouter.ai`)**. Serves the data for the [OpenRouter Models Directory](https://openrouter.ai/models), returning the model catalog alongside embedded primary-provider endpoint statistics (`p50_throughput`, `p50_latency`, `uptime`) and UI display fields like `permaslug`.
* **Search/filter variant (`GET https://openrouter.ai`)**. Supports frontend filtering and sorting queries used when interacting with the web directory's filters.
* **No SLA or versioning**. Unlike the official `/api/v1/*` endpoints, `/api/frontend/*` is not part of OpenRouter's public API contract—field names, structures, or access rules can change whenever OpenRouter updates its website.

#### Recommended Official Alternatives

If you are building a production integration and want guaranteed stability instead of relying on `/api/frontend/*`:

* **Bulk usage & benchmarks**. Use the official **Data API** (`GET /api/v1/datasets/rankings-daily` and `GET /api/v1/datasets/benchmarks`) with a standard API key.
* **Catalog & capabilities**. Use `GET /api/v1/models?output_modalities=all` as outlined in the [OpenRouter Models Documentation](https://openrouter.ai/docs/guides/overview/models). [](https://openrouter.ai/docs/guides/overview/models)

Would you like a **quick `curl` or Python snippet** to inspect the exact JSON keys currently returned by `/api/frontend/models` vs. `/api/v1/datasets/benchmarks`?

* [](https://openrouter.ai/docs/guides/overview/models)  
OpenRouter  
OpenRouter Models - Unified Access to 400+ AI Models  
Extractions is served by text models and decisions models alike, so output\_modalities cannot select it; when endpoints … models of...
* [](https://openrouter.ai/openrouter)  
OpenRouter  
OpenRouter API and Models  
How do I use OpenRouter models through the OpenRouter API? OpenRouter serves 26 OpenRouter models behind one OpenAI-compatible API...

## do you need api key for data api

do you need api key for data api

11:32 AM

### do you need api key for data api

 \[Highlight start\] **Yes, the Data API (`/api/v1/datasets/*`) requires a valid** [OpenRouter](https://openrouter.ai/) **API key** \[Highlight end\] , though it does not cost any credits to query. [](https://openrouter.ai/docs/api/api-reference/datasets/daily-token-totals-for-top-50-models)

#### Authentication & Access Details

* **Header format**. Pass any standard OpenRouter API key (the same key used for inference) in the `Authorization: Bearer <OPENROUTER_API_KEY>` header.
* **Free to call**. Endpoints like `/api/v1/datasets/rankings-daily` and `/api/v1/datasets/app-rankings` are free to access with an account key—you don't need a paid balance to pull the datasets, though requests are rate-limited to **30 requests/minute** per key and **500 requests/day** per account.
* **Key creation**. You can generate a free key with a `$0` spending limit in your account settings on [OpenRouter Keys](https://openrouter.ai/settings/keys) if you only want read access for catalog and dataset queries. [](https://openrouter.ai/docs/api%5Freference/authentication)

#### Comparison: Auth Requirements Across Endpoints

| Endpoint                                     | API Key Required? | Notes                                                       |
| -------------------------------------------- | ----------------- | ----------------------------------------------------------- |
| GET /api/v1/models                           | **No** (Optional) | Public catalog; adding a key applies account presets.       |
| GET /api/v1/models/{author}/{slug}/endpoints | **No**            | Public provider TTFT, TPS, and pricing telemetry.           |
| GET /api/frontend/models                     | **No**            | Unofficial UI route with embedded stats/benchmarks.         |
| GET /api/v1/datasets/\* (Data API)           | **Yes**           | Required for rate limiting (30/min, 500/day); free to call. |
| GET /api/v1/models/user                      | **Yes**           | Required to filter by your workspace guardrails.            |

Comparison: Auth Requirements Across Endpoints

For more examples, see the [OpenRouter Data API Documentation](https://openrouter.ai/docs/cookbook/administration/data-api).

Would you like help **setting up a zero-spend API key** for read-only dataset queries, or **writing a script** to pull and cache these endpoints?

+3

* [](https://openrouter.ai/docs/cookbook/administration/data-api)  
OpenRouter  
Data API - Rankings, Benchmarks, App Analytics, and Task ...  
... the public rankings page and apps marketplace as JSON, so you can republish, analyse, or visualise them in your own tools. All...
* [](https://openrouter.ai/docs/api%5Freference/authentication)  
OpenRouter  
API Authentication - Secure Access to OpenRouter  
The key contains characters that can't be sent in an HTTP header, often invisible characters picked up during copy-paste.
* [](https://openrouter.ai/docs/api/api-reference/datasets/daily-token-totals-for-top-50-models)  
OpenRouter  
Daily token totals for top 50 models - OpenRouter | Documentation  
Returns the top 50 public models per day by total token usage on OpenRouter, Authenticate with any valid OpenRouter API key (same ...

Show all

## does frontend api exist, what's the exact url

does frontend api exist, what's the exact url

11:33 AM

### does frontend api exist, what's the exact url

 \[Highlight start\] **Yes,** [OpenRouter](https://openrouter.ai/)**'s frontend API exists, though the legacy**  \[Highlight end\] **`/api/frontend/models` route was deprecated and moved to `/api/frontend/v1/models/find`.** [](https://github.com/jsoncode/dsh-model-list)

Because these are internal Next.js routes powering the [OpenRouter Models Directory](https://openrouter.ai/models), they have changed paths over time: 

#### Active Frontend Endpoints (Exact URLs)

* **Full Directory & Cards (`GET`)**. `https://openrouter.ai/api/frontend/v1/models/find?active=true&fmt=cards`
  * Returns the full active model catalog with embedded endpoint stats, pricing, and weekly token usage in a single unpaginated response.
  * Supports query parameters matching the web UI filters, such as `&order=newest`, `&variant=standard` (or `free`), `&max_price=0`, and `&output_modalities=text`.
* **Recent Usage Rankings (`GET`)**. `https://openrouter.ai/api/frontend/stats/recent`
  * Returns the live usage rankings data rendered on the OpenRouter rankings charts. [](https://blog.csdn.net/weixin%5F42186387/article/details/166725807)
* **All Providers Policy (`GET`)**. `https://openrouter.ai`
  * Returns metadata and data-retention policies for all upstream providers. [](https://app.schole.ai/sub-processors)

#### Deprecated / Older Paths

* `https://openrouter.ai/api/frontend/models` and `https://openrouter.ai/api/frontend/models/find` (without `/v1/`) were older versions of the route that OpenRouter later migrated under `/api/frontend/v1/`.

_(Note: When querying `/api/frontend/v1/*` programmatically, include a standard `Accept: application/json` and `User-Agent` header, as internal frontend routes sometimes reject bare default HTTP client headers.)_ [](https://docs.rs/rig-extra/latest/src/rig%5Fextra/get%5Fopenrouter%5Fmodel%5Flist.rs.html)

Would you like to see the **exact JSON structure** returned by `/api/frontend/v1/models/find`, or a **Python/Node snippet** with the required headers to fetch and parse it?

+6

* [](https://openrouter.ai/docs/quickstart)  
OpenRouter  
OpenRouter API Quickstart: API Key, Base URL & First Request  
Call hundreds of AI models through one API. Create an OpenRouter API key, use the https://openrouter.ai/api/v1 base URL and send y...
* [](https://github.com/jsoncode/dsh-model-list)  
GitHub  
jsoncode/dsh-model-list: OpenRouter free-models browser ... - GitHub  
dsh-model-list is a DeepSeek Harness (DSH) plugin that browses OpenRouter's model directory … adds any model — free variants inclu...
* [](https://gist.github.com/dubiao/7cfcf2bb4c47ba9bff3d4fee6768db53)  
GitHub  
List all free models on openrouter.ai - GitHub Gist  
'/api/frontend/models/find?max\_price=0&order=pricing-low-to-high&fmt=cards&output\_modalities=text', supported\_parameters: model.en...

Show all

## what can you get

what can you get

11:35 AM

### what can you get

The active frontend endpoint `GET https://openrouter.ai` returns a single JSON object (`data.models`) containing the **entire model catalog enriched with live endpoint telemetry, usage metrics, provider policies, and UI metadata** in one call.

#### Data Available in `/api/frontend/v1/models/find`

* **Core Model Metadata & Capabilities**.
  * `slug`, `permaslug`, `name`, `short_name`, `author`, `description`, `created_at`, and `context_length`.
  * `input_modalities`, `output_modalities`, `tokenizer`, `instruct_type`, and `supported_parameters`.
  * `reasoning_config` (supported reasoning efforts, defaults, and mandatory flags).
* **Embedded Primary Endpoint & Raw Performance (`endpoint`)**.
  * **Pricing & Limits**. `pricing` (prompt, completion, image, request, web search, internal reasoning), `max_completion_tokens`, `max_prompt_tokens`, and `supported_parameters` for the primary provider.
  * **Live Speed & Uptime (`endpoint.stats`)**. Raw numeric telemetry including `p50_throughput` (tokens/sec), `p50_latency` (TTFT in ms), and `uptime` percentage, alongside `status` (operational/degraded).
  * **Provider & Privacy Details**. `provider_name`, `provider_display_name`, `quantization` (e.g., `fp8`, `bf16`), `is_zdr` (Zero Data Retention status), `data_policy` (training, retention, and logging flags), and `is_moderated`.
* **Usage & Directory Metadata**.
  * `group` / category tags (e.g., `programming`, `roleplay`), `warning_message`, `variant` (`standard`, `free`, `extended`), and weekly usage/ranking indicators used to power the [OpenRouter Models Directory](https://openrouter.ai/models).

#### What Is _Not_ Included (Use Official Data API Instead)

* **All-Provider Breakdown**. `/models/find` embeds stats for the **single default/top endpoint** per model. To see every upstream host's speed and quantization for a model, query `GET /api/v1/models/{author}/{slug}/endpoints`.
* **Multi-Source Benchmark Scores**. Raw third-party benchmark scores (Artificial Analysis, Design Arena ELO, legal/engineering evals) are served separately through the official [OpenRouter Data API](https://openrouter.ai/docs/cookbook/administration/data-api) at `GET /api/v1/benchmarks` and historical daily token counts at `GET /api/v1/datasets/rankings-daily`. [](https://openrouter.ai/docs/cookbook/administration/data-api)

Would you like a **Python or Node.js snippet** to fetch `/api/frontend/v1/models/find` and extract the raw `p50_throughput`, `p50_latency`, and pricing into a clean table or JSON file?

* [](https://openrouter.ai/docs/cookbook/administration/data-api)  
OpenRouter  
Data API - Rankings, Benchmarks, App Analytics, and ... - OpenRouter  
The /api/v1/benchmarks endpoint provides a unified interface to benchmark data from multiple sources. Filter by source to select a...

## popularity and usage

popularity and usage

11:39 AM

### popularity and usage

To get raw **popularity and usage numbers** (such as daily/weekly token volume, request counts, and market share) from [OpenRouter](https://openrouter.ai/), you have two main endpoints—one official and one internal frontend route.

#### 1\. Official Data API: Daily Token Usage (`GET /api/v1/datasets/rankings-daily`)

The official [OpenRouter Data API](https://openrouter.ai/docs/cookbook/administration/data-api) returns **raw daily token totals** (`prompt_tokens + completion_tokens`) for the top 50 models per day across up to 366 days in a single call.

bash

```
curl "https://openrouter.ai" \
  -H "Authorization: Bearer $OPENROUTER_API_KEY"

```



* **What you get**. Exact daily token counts (`total_tokens`, `prompt_tokens`, `completion_tokens`), `model_permaslug`, and daily rank.
* **Auth**. Requires a free OpenRouter API key (`Authorization: Bearer`).

#### 2\. Frontend Usage Endpoint: Multi-Window Usage & Market Share

[OpenRouter](https://openrouter.ai/)'s public rankings page pulls live usage statistics from its internal frontend stats endpoint without requiring an API key:

bash

```
curl "https://openrouter.ai" \
  -H "Accept: application/json"

```



* **What you get**. Raw recent token volume, request counts, and percentage market share across time windows (e.g., past 24 hours, 7 days, and 30 days) for models and categories displayed on [OpenRouter Rankings](https://openrouter.ai/rankings).
* **Caveat**. Like `/api/frontend/v1/models/find`, `/api/frontend/stats/recent` is an internal web UI route and may change schema without notice.

#### Summary Comparison

| **Goal**                             | **Best Endpoint**                   | **Raw Metrics Returned**                              | **API Key?**   |
| ------------------------------------ | ----------------------------------- | ----------------------------------------------------- | -------------- |
| **Historical daily token volume**    | GET /api/v1/datasets/rankings-daily | Exact daily prompt/completion tokens (up to 366 days) | **Yes** (Free) |
| **Live weekly/monthly market share** | GET /api/frontend/stats/recent      | Recent token counts, request counts, and share %      | **No**         |
| **Simple popularity order only**     | GET /api/v1/models?sort=top-weekly  | Pre-sorted catalog array (no raw token numbers)       | **No**         |

Summary Comparison

Would you like a **Python script** that fetches and joins these raw usage numbers with the model catalog's pricing and speed stats?

## frontend find gives data for each provider hash, how do you know latency throughput when you go default

frontend find gives data for each provider hash, how do you know latency throughput when you go default

11:55 AM

### frontend find gives data for each provider hash, how do you know latency throughput when you go default

When you call [OpenRouter](https://openrouter.ai/) using a bare model slug without specifying a provider (default routing), **OpenRouter does not pick a single static provider—it probabilistically distributes traffic across a "competitive edge" of top providers based on price, TTFT, TPS, and error rates**. [](https://openrouter.ai/blog/announcements/how-we-rebuilt-provider-routing/)

Because of this, there is no single fixed latency or throughput figure for "default," though you can estimate or lock it down in three ways:

#### 1\. How Default Routing Picks Providers

As detailed in [OpenRouter's Traffic Routing Guide](https://openrouter.ai/docs/guides/providers/traffic-routing) and their [Provider Routing Update](https://openrouter.ai/blog/announcements/how-we-rebuilt-provider-routing/): [](https://openrouter.ai/docs/guides/providers/traffic-routing)

* **Competitive Edge Weighting**. OpenRouter scores every operational provider on effective price, TTFT, end-to-end TPS, and error/429 rates. Endpoints sitting on the Pareto "competitive edge" (fastest/cheapest) receive the lion's share of traffic (roughly 90%+ split across the top 2–3 balanced/fast/budget hosts), while slower endpoints get a tiny fraction (\~1–2%) for exploration.
* **Sticky Caching**. Once the first turn of a conversation lands on a provider, subsequent turns in that session stay pinned to that same provider while the prompt cache is warm.

#### 2\. How to Estimate Expected Speed from Frontend Data

If you are looking at the per-provider hashes in `/api/frontend/v1/models/find` (or `/api/v1/models/{author}/{slug}/endpoints`): [](https://openrouter.ai/docs/api%5Freference/models)

* **Use the top Pareto-optimal providers**. Filter out providers with degraded status (`status != 0`) or high prices/slow speeds; your default traffic will overwhelmingly land on the 1–3 endpoints offering the best combination of **lowest price + highest `p50_throughput` \+ lowest `p50_latency`**.
* **Check the model's `endpoint` field**. In `/api/frontend/v1/models/find`, the top-level `endpoint` object attached to each model represents OpenRouter's primary/featured endpoint for that model, giving a reliable baseline for typical default performance. [](https://openrouter.ai/skills/openrouter-models)

#### 3\. How to Make Default Speed Predictable

If you want deterministic speed instead of probabilistic routing: [](https://openrouter.ai/docs/guides/routing/provider-selection)

* **Force a specific sort**. Pass `"provider": {"sort": "latency"}` (or `"throughput"` / `"price"`) in your request body, or append `:nitro` (fastest) or `:floor` (cheapest) to the model slug.
* **Set a speed floor/ceiling**. Add `"preferred_max_latency": {"p90": 2.0}` or `"preferred_min_throughput": {"p90": 50}` so OpenRouter excludes slow tail providers.
* **Inspect what actually served your request**. Every `/chat/completions` response includes a `"provider"` field naming the exact upstream host used, and `GET /api/v1/generation?id=<gen_id>` returns the exact realized TTFT and TPS for that call.

Would you like a **code snippet to calculate the Pareto-optimal ("competitive edge") providers** from the `/models/find` endpoint hashes, or help **configuring `provider` routing rules** for your latency/cost targets?

+6

* [](https://openrouter.ai/docs/guides/routing/provider-selection)  
OpenRouter  
Provider Routing - Smart Multi-Provider Request Management  
Routing weighs time to first token much more heavily than price, and still accounts for reliability, rate limits, and quality the ...
* [](https://openrouter.ai/blog/announcements/how-we-rebuilt-provider-routing/)  
OpenRouter  
How we rebuilt provider routing for better, faster inference  
Set provider.sort to price in the request body, append :floor to the model slug, or set your default provider sort to price in acc...
* [](https://openrouter.ai/blog/insights/model-routing/)  
OpenRouter  
How OpenRouter Model Routing Works  
Do Append :nitro to optimize a model for speed, :floor to optimize for cost. They're shortcuts for provider. :floor admits flex ti...

Show all

## how does it decide session

how does it decide session

11:56 AM

### how does it decide session

[OpenRouter](https://openrouter.ai/) identifies a session in two ways: either  \[Highlight start\] by **using an explicit `session_id` you pass in the request**, or automatically by **hashing the opening messages of your conversation** \[Highlight end\] . [](https://openrouter.ai/blog/tutorials/prompt-caching-sticky-routing/)

Sticky routing is tracked **per account, per model, and per conversation** so follow-up turns hit the same upstream provider where your prompt cache lives. [](https://openrouter.ai/docs/guides/best-practices/prompt-caching)

#### 1\. Explicit Session ID (Recommended for Agents & Dynamic Prompts)

You can explicitly declare a session using one of three fields (checked in this priority order): 

* **`session_id` (Request Body)**. Top-level string (up to 256 characters).
* **`x-session-id` (HTTP Header)**. Used if `session_id` is omitted from the body.
* **`prompt_cache_key` (Request Body)**. OpenAI-compatible fallback key used if neither `session_id` nor `x-session-id` is provided.

**How it behaves**. When an explicit key is set, sticky routing activates **immediately after the first successful request**—even before a cache hit is detected. This prevents provider drift if your agent rewrites its system prompt, compacts history, or updates tool schemas mid-run. 

#### 2\. Automatic Fallback (Opening-Message Hash)

If you do not pass a session key, OpenRouter infers the conversation automatically: 

* **Fingerprint calculation**. OpenRouter hashes your **first `system` (or `developer`) message** combined with your **first non-system message** (typically the initial user turn).
* **Activation trigger**. Unlike explicit `session_id`, automatic sticky routing only engages **after a request actually triggers a prompt cache read/write** (and only when that provider's cache-read pricing is cheaper than standard input tokens).
* **Why it breaks**. If your code modifies, summarizes, or injects dynamic timestamps into the very first system or user message on turn two, the hash changes and OpenRouter treats it as a brand-new session.

#### 3\. Expiration & Override Rules

* **Inactivity timeout**. Sticky pins stay active for up to **60 minutes** of inactivity (resetting on each successful turn).
* **Provider errors & failover**. If the pinned provider fails, times out, or returns an error, OpenRouter releases the pin and fails over to the next-best provider.
* **Manual overrides**. Setting `provider.order` in your request disables automatic sticky routing so your explicit provider priority list always wins.

For full configuration details, see the [OpenRouter Prompt Caching & Sticky Routing Guide](https://openrouter.ai/docs/guides/best-practices/prompt-caching).

Are you seeing **cache misses across turns in an agent loop**, or looking to **verify cache hit rates** in the API response payload?

+3

* [](https://openrouter.ai/docs/guides/best-practices/prompt-caching)  
OpenRouter  
Prompt Caching - Optimize AI Model Costs with Smart Caching  
Sticky routing only activates when the provider's cache read pricing is cheaper than regular prompt pricing, ensuring you always b...
* [](https://openrouter.ai/blog/tutorials/prompt-caching-sticky-routing/)  
OpenRouter  
OpenRouter Prompt Caching: What Cached Tokens Cost  
The fix is an explicit session\_id . With session\_id , sticky routing kicks in after the first successful request, before any cache...
* [](https://openrouter.ai/docs/guides/routing/provider-selection)  
OpenRouter  
Provider Routing - Smart Multi-Provider Request Management  
For each model in your request, OpenRouter picks a provider by comparing what a good response would actually cost you at each one,

Show all

# how does pi-usage work

12:03 PM

### how does pi-usage work

[pi-usage](https://pi.dev/packages/pi-usage?page=34) \[Highlight start\]   **is an extension for the Pi Coding Agent that monitors your AI provider rate limits, subscription quotas, and local token consumption via a `/usage` command.** \[Highlight end\]  Because several community forks exist under the `pi-usage` name (such as `@mtrojnar/pi-usage`, `@narumitw/pi-usage`, and `@porche/pi-usage`), the exact feature set depends on which package you install, though they all follow the same underlying mechanics. [](https://github.com/mtrojnar/pi-usage)

#### How It Works Under the Hood

* **Credential reuse.** The extension reads the same OAuth logins (`/login`) and API keys stored in your Pi agent configuration (`~/.pi/agent/auth.json`) or shell environment variables, requiring no separate account setup.
* **Zero-token quota endpoints.** For subscription plans like Claude Pro/Max, OpenAI Codex, Kimi Coding, and [Z.AI](http://Z.AI), it queries dedicated provider usage endpoints directly to read 5-hour rolling limits, weekly percentages, and reset countdowns without burning model tokens.
* **Passive header reading and minimal probes.** For providers without public quota endpoints (like GitHub Copilot or certain token plans), it passively reads rate-limit headers from your normal API responses or sends a minimal 1-token check on a low-cost model to verify availability.
* **Local session parsing.** To track historical spend and token counts across providers that don't expose account limits (like Google Gemini), it parses the local `.jsonl` session history files stored in `~/.pi/agent/sessions/`. [](https://www.youtube.com/watch?v=gTeujlv8qK0&t=1032)

#### Common Usage & Commands

Once installed (e.g., via `pi install npm:@mtrojnar/pi-usage` followed by `/reload` inside Pi), you interact with it directly in the terminal UI: [](https://github.com/aporcelli/pi-usage)

* **`/usage`.** Displays a color-coded terminal panel with progress bars for your active provider's remaining quota, reset times, and current session token usage.
* **`/usage <provider>`.** Queries limits for a specific configured provider (such as `anthropic`, `openai-codex`, `github-copilot`, or `openrouter`).
* **`/usage local`.** Bypasses external APIs to compute 24-hour, 7-day, and 30-day token consumption directly from your local session logs.
* **Status bar / footer integration.** Many versions also display a compact, passive indicator in Pi's footer that updates automatically as you work. [](https://github.com/timm-u/pi-usage)

If you'd like help setting it up or troubleshooting, let me know:

* Which **AI providers** you use (e.g., Claude, Codex, Copilot, Gemini)
* Which specific **`pi-usage` package** you installed or want to compare

I can give you the exact configuration steps and supported commands for your setup.

+8

* [](https://github.com/mtrojnar/pi-usage)  
GitHub  
mtrojnar/pi-usage: Usage and rate-limit monitor for pi coding agent ...  
Uses the same GitHub Copilot OAuth token that pi uses. timm-u/pi-usage, this fork at mtrojnar/pi-usage: \* Via pi install from npm ...
* [](https://www.npmjs.com/package/@narumitw/pi-usage)  
NPM  
@narumitw/pi-usage - npm  
Check Provider Usage, API Balance, and Codex Fast Mode Inspect usage and DeepSeek API balance for Pi's active provider account, qu...
* [](https://github.com/aporcelli/pi-usage)  
GitHub  
aporcelli/pi-usage - GitHub  
local Bypasses provider APIs completely and calculates historical token usage (24h, 7d, 30d) directly from your Pi session files.

Show all

# how does npm:pi-usage-widget work

12:04 PM

### how does npm:pi-usage-widget work

[npm:pi-usage-widget](https://pi.dev/packages/pi-usage-widget) is a local usage-tracking extension for the Pi Coding Agent that parses your session logs to display real-time token consumption and API costs directly in your terminal. [](https://pi.dev/packages/pi-usage-widget)

#### 1\. Local Data Parsing (Privacy-First)

* **Log scanning.** Rather than pinging external billing APIs, the widget recursively reads local JSONL session logs stored in `~/.pi/agent/sessions/` (including nested subagent runs like `run-0/`).
* **Deduplication.** If a session branches and duplicates assistant messages across files, the widget deduplicates entries using a combination of `timestamp + total tokens` so your totals aren't inflated.
* **Fresh token math.** It tracks USD cost from API responses alongside token counts, intentionally excluding `cacheRead` from the main `Tokens` and `↑In` totals so repeated cache hits don't distort your billed work metrics.

#### 2\. Automatic Refresh & Live UI

* **Event-driven updates.** The widget automatically refreshes within \~1 second after an assistant message finishes.
* **Background polling.** It also polls every 30 seconds to pick up token usage from background subagents or other active Pi terminal windows.
* **Theme inheritance.** Colors are mapped directly to your active Pi theme roles (e.g., `accent`, `warning`, `muted`) with fallback overrides, meaning it adapts automatically when you switch themes.

#### 3\. Interactive Controls & Views

You can interact with the widget using slash commands or keyboard shortcuts: 

* **Interactive dashboard (`/usage`).** Opens a full breakdown with two toggleable views (`v` key): a **Table** view (stats broken down by provider and model) and an **Insights** view (highlights patterns like parallel sessions, long-running sessions over 8 hours, or large uncached prompts).
* **Quick cycling.** Press `Ctrl+Alt+U` (`/cycle-usage-mode`) to switch display layouts, or `Alt+U` (`/cycle-usage-scope`) to toggle between time periods.
* **Live settings (`/usage-settings`).** Opens an interactive configuration menu with a live preview pane to customize column colors, default time scopes, and enabled modes. Preferences save locally to `~/.pi/agent/config/pi-usage-widget-settings.json`.

If you'd like help setting it up or customizing it, let me know:

* Whether you need the **installation command**
* Which **display metrics or layout** you want to configure

* [](https://pi.dev/packages/pi-usage-widget)  
Pi.dev  
pi-usage-widget · Packages · Pi  
\## 1\. Installation \* Insight thresholds Insight Threshold Parallel sessions ≥ 4 sessions active within an exact ±2 min window Larg...

## how fast is it

how fast is it

12:04 PM

### how fast is it

**It is virtually instantaneous during normal use**, with zero impact on your AI model's response speed. [](https://pi.dev/packages/pi-usage-widget)

Because [pi-usage-widget](https://pi.dev/packages/pi-usage-widget) runs locally without external network calls or dependencies, its performance comes down to local file reading: 

* **Zero LLM latency.** It never makes network requests to external billing APIs or runs extra LLM tokens to calculate stats. Everything is read directly from your local disk.
* **\~1-second UI refresh.** After an assistant message finishes, the widget uses a debounced update to refresh your totals within roughly 1 second.
* **30-second background sync.** To catch activity from background subagents or other open terminal tabs without slowing down your typing, it runs a lightweight background poll every 30 seconds.
* **Zero dependencies.** The package itself is lightweight (around 1 MB) and has 0 external runtime dependencies, keeping startup overhead minimal.

**The only potential bottleneck:** If you have accumulated tens of thousands of large `.jsonl` session files in `~/.pi/agent/sessions/` over many months, recursive file scanning when switching time scopes (e.g., jumping to "All Time") may introduce a brief disk-read pause depending on your drive speed. 

If you're experiencing lag or want to optimize it, let me know:

* Approximately **how many session files** you have stored
* Whether the slowdown happens **on startup** or **during active chats**

* [](https://pi.dev/packages/pi-usage-widget)  
Pi.dev  
pi-usage-widget · Packages · Pi  
A live widget appears above the editor whenever Pi is running. It gives at-a-glance cost tracking without interrupting your workfl...
* [](https://pi.dev/packages/pi-live-speed)  
pi.dev  
pi-live-speed · Packages  
pi-live-speed footer showing live token speed. Live speed: refreshes every 250 ms, even when the stream pauses. Live waiting time:

## does it cache

does it cache

12:05 PM

### does it cache

Depending on whether you mean **internal data caching** (how the widget stores its own parsed stats) or **LLM prompt caching** (how it tracks provider cache tokens), the behavior differs:

#### 1\. Internal State Caching (No Disk Cache File)

* **In-memory only.** Unlike some other Pi extensions that write a separate summary cache file to `~/.cache/` or `~/.pi/agent/usage-cache.json`, [pi-usage-widget](https://pi.dev/packages/pi-usage-widget) does **not** maintain a persistent disk cache.
* **Direct log parsing.** It parses the raw JSONL session files in `~/.pi/agent/sessions/` directly in memory and refreshes on a \~1-second debounce after assistant turns plus a 30-second background poll.
* **Why it stays fast without disk caching.** Because it only saves a tiny configuration file (`~/.pi/agent/config/pi-usage-widget-settings.json`), you never have to worry about stale cache files getting out of sync or needing a manual cache clear. [](https://pi.dev/packages/pi-usage-widget)

#### 2\. LLM Prompt Cache Tracking (Yes, Tracked Separately)

If you are asking how it handles **Anthropic/OpenAI prompt caching tokens**, it tracks them explicitly while keeping your billed metrics clean: 

* **`Cache` column.** Displays the combined `cacheRead + cacheWrite` tokens as a dimmed, informational metric.
* **Excluded from `Tokens` and `↑In`.** It intentionally leaves `cacheRead` out of your main `Tokens` and `↑In` columns so repeated prompt cache hits don't artificially inflate your fresh/billed prompt work.

If you're looking to optimize your actual LLM prompt cache hit rates in Pi, I can share extensions built specifically for that—just let me know:

* Which **LLM provider** you use (e.g., Anthropic, OpenAI)
* Whether you want **cache hit-rate monitoring** or **automatic context compaction**

* [](https://pi.dev/packages/pi-usage-widget)  
Pi.dev  
pi-usage-widget · Packages · Pi  
Repeated cache hits don't swell the dashboard totals — those numbers reflect the fresh / billed prompt work.
* [](https://pi.dev/packages/@subaud-tools/pi-usage)  
Pi.dev  
subaud-tools/pi-usage · Packages  
Caches results on disk. Pushes a compact usage summary into the statusline, refreshed automatically with retry/backoff. The cache ...
* [](https://www.npmjs.com/package/@juanibiapina/pi-usage)  
NPM  
@juanibiapina/pi-usage  
State uses the OS user cache directory: \* Linux: ${XDG\_CACHE\_HOME:-$HOME/.cache}/pi-usage \* macOS: $HOME/Library/Caches/pi-usage \*

## how fast can it be to read all sessions to derive everything from all messages

how fast can it be to read all sessions to derive everything from all messages

12:06 PM

### how fast can it be to read all sessions to derive everything from all messages

 \[Highlight start\] **In Node.js/TypeScript on a modern SSD, reading and parsing every message across all your Pi sessions typically takes between 5 milliseconds and 200 milliseconds.** \[Highlight end\] 

Because Pi runs on Node.js (V8) and session logs are structured JSONL files, full-history parsing stays fast until your log directory grows massive. Here is how the math and I/O work under the hood:

#### 1\. Real-World Speed by Log Size

* **Typical usage (50–500 sessions / \~5–20 MB of JSONL).** Takes roughly **5–30 ms**. V8's `JSON.parse()` processes \~300–500 MB/s of JSON text, and modern NVMe SSDs read small files in microseconds.
* **Heavy usage (2,000–5,000 sessions / \~100–250 MB of JSONL).** Takes roughly **100–400 ms**. Most of that time is spent on filesystem `readdir` / `stat` system calls rather than parsing the JSON itself.
* **Extreme archive (10,000+ sessions / 1+ GB of JSONL).** Can reach **1–3+ seconds** on cold disk reads (the first scan before the OS caches the files in RAM), especially on Windows NTFS where opening thousands of small files has higher overhead than macOS APFS or Linux ext4.

#### 2\. Why Full Scans Stay Fast (and Where They Slow Down)

* **OS page cache.** After the first scan, your operating system keeps recently read session files in RAM. Subsequent 30-second polls read from memory instead of hitting the physical SSD.
* **Short-circuiting lines.** To derive metrics, a parser only needs `assistant` message entries containing `usage` metadata (`input`, `output`, `cacheRead`, `cacheWrite`, `cost`). Large tool outputs or massive file diffs inside `toolResult` lines don't need deep processing.
* **The trade-off vs. incremental readers.** Unlike tools that checkpoint byte offsets (like [pi-dashboard](https://www.reddit.com/r/PiCodingAgent/comments/1yrambh/pidashboard%5Flocal%5Fanalytics%5Ffor%5Fyour%5Fpi%5Fomp%5Fagent/)) or backfill into a SQLite database (like [pi-tracker](https://pi.dev/packages/pi-tracker)), [pi-usage-widget](https://pi.dev/packages/pi-usage-widget) trades a tiny bit of CPU every 30 seconds for **zero state drift**—it never gets out of sync if you delete, edit, or branch session files.

#### 3\. When You Would Notice a Delay

* **Switching to "All Time" scope.** Daily/weekly scopes can skip files whose filesystem `mtime` (last-modified timestamp) is older than the cutoff window, whereas "All Time" must read every file.
* **Main-thread blocking.** If file reads are done synchronously (`fs.readFileSync`), a multi-second scan on a massive directory will momentarily freeze terminal typing; asynchronous (`fs.promises`) reads avoid blocking input.

If you want to benchmark your exact setup or explore alternatives for massive histories, let me know:

* Roughly **how big your `~/.pi/agent/sessions` folder** is (e.g., `du -sh ~/.pi/agent/sessions`)
* Whether you want a **one-line shell command** to time your disk read speed or **extensions that use incremental indexing**
