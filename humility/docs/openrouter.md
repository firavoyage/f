# openrouter

notes on the openrouter chat completions api payload.

source: `https://openrouter.ai/docs/api/api-reference/chat/create-a-chat-completion` and `https://openrouter.ai/docs/api_reference/parameters`.
base url: `https://openrouter.ai/api/v1`
endpoint: `POST /chat/completions`
auth: `Authorization: Bearer <api_key>`
content type: `application/json`

openrouter is openai-compatible and adds extra fields. when a sampling parameter is absent, openrouter omits it upstream so the provider applies its own default. the defaults below are conventional, not injected.

## request body

`messages` is the only required field.

```
type ChatRequest = {
  // required
  messages: ChatMessage[]

  // model selection
  model?: string                     // single model slug
  models?: string[]                  // fallback list

  // sampling
  temperature?: number | null        // 0..2, default 1.0
  top_p?: number | null              // 0..1, default 1.0
  top_k?: number | null              // >=0, default 0 (disabled)
  min_p?: number | null              // 0..1, default 0.0
  top_a?: number | null              // 0..1, default 0.0
  frequency_penalty?: number | null  // -2..2, default 0.0
  presence_penalty?: number | null   // -2..2, default 0.0
  repetition_penalty?: number | null // 0..2, default 1.0
  seed?: number | null               // integer
  logit_bias?: Record<number, number> | null  // token id -> -100..100
  logprobs?: boolean | null
  top_logprobs?: number | null       // 0..20, needs logprobs

  // output length
  max_tokens?: number | null             // deprecated, use max_completion_tokens
  max_completion_tokens?: number | null  // 1..context_length

  // stop
  stop?: string | string[] | null    // up to 4

  // reasoning
  reasoning?: {
    effort?: 'max'|'xhigh'|'high'|'medium'|'low'|'minimal'|'none'|null
    max_tokens?: number | null       // reasoning budget, mutually exclusive with effort
    enabled?: boolean                // inferred from effort/max_tokens when absent
    exclude?: boolean                // hide reasoning from response, default false
    summary?: 'auto'|'concise'|'detailed'|null
    mode?: 'standard'|'pro'|null     // pro = deeper reasoning, some models
    context?: 'auto'|'all_turns'|'current_turn'|null
  }
  reasoning_effort?: 'max'|'xhigh'|'high'|'medium'|'low'|'minimal'|'none'|null  // shorthand for reasoning.effort

  // structured output
  response_format?:
    | { type: 'text' }
    | { type: 'json_object' }
    | { type: 'json_schema', json_schema: { name: string, strict?: boolean, schema: object, description?: string } }
    | { type: 'grammar', grammar: string }
    | { type: 'python' }

  // tools
  tools?: ChatTool[]
  tool_choice?: 'none' | 'auto' | 'required'
    | { type: 'function', function: { name: string } }
    | { type: string }                       // server tool by name, e.g. openrouter:web_search
  parallel_tool_calls?: boolean | null       // default true
  max_tool_calls?: number | null             // server-tool agent loop step cap, default 30

  // modalities and media
  modalities?: ('text'|'image'|'audio')[]
  image_config?: Record<string, string|number|any[]>

  // streaming
  stream?: boolean                           // default false
  stream_options?: { include_usage?: boolean } | null  // include_usage has no effect

  // caching
  prompt_cache_key?: string | null
  prompt_cache_options?: { mode: 'explicit', ttl?: string | null } | null
  cache_control?: { type: 'ephemeral', ttl?: '5m'|'1h' }

  // routing / provider
  provider?: ProviderPreferences | null
  route?: 'fallback' | 'sort' | null         // deprecated, use provider.sort.partition

  // metadata
  metadata?: Record<string, string>          // max 16 pairs, 64-char keys, 512-char values
  user?: string
  session_id?: string                        // <=256 chars, sticky routing key
  trace?: {
    trace_id?: string
    trace_name?: string
    span_name?: string
    generation_name?: string
    parent_span_id?: string
  }
  service_tier?: 'auto'|'default'|'fast'|'flex'|'priority'|'scale'|'ultrafast'|null

  // plugins
  plugins?: Plugin[]

  // server tool loop
  stop_server_tools_when?: StopCondition[]

  // deferred tools
  deferred_tools?: {
    protocol: 'v1'
    profile: 'portable' | 'universal'
    validation: 'runtime'
    search: { type: 'regex'|'bm25'|'custom', ... }
    interface?: 'wrappers' | 'code_mode'
    scope?: 'all' | 'mcp'
    min_deferred_tools?: number
    hint?: string
    announce_catalog_changes?: boolean
    cascade_mode?: 'keywords' | 'native'
  }

  // debugging (streaming only)
  debug?: { echo_upstream_body?: boolean }
}
```

## messages

`messages` is an array of role-discriminated messages. min length 1.

```
type ChatMessage =
  | ChatSystemMessage
  | ChatUserMessage
  | ChatDeveloperMessage
  | ChatAssistantMessage
  | ChatToolMessage
```

### system

```
{
  role: 'system'
  content: string | ChatContentText[]
  name?: string
  configuration_update?: { reasoning: { effort: 'max'|'xhigh'|'high'|'medium'|'low'|'minimal'|'none' } } | null
}
```

`configuration_update` is an openrouter extension. it changes reasoning effort from that point onward without invalidating the prompt cache for preceding turns. place it on a content-less system message (`content: ""`) directly before the target user message and keep that position in later requests.

### user

```
{
  role: 'user'
  content: string | ChatContentItems[]
  name?: string
}
```

### developer

```
{
  role: 'developer'
  content: string | ChatContentText[]
  name?: string
  configuration_update?: ... | null
}
```

### assistant

```
{
  role: 'assistant'
  content?: string | ChatContentItems[] | null
  name?: string
  model?: string                     // model that generated the message
  reasoning?: string | null
  reasoning_details?: ReasoningDetailUnion[]
  refusal?: string | null
  tool_calls?: ChatToolCall[]
  images?: { image_url: { url: string } }[]
  audio?: ChatAudioOutput
}
```

`model` on a prior assistant message is read by the `auto-router` plugin when `pin_model` is true, to reuse the same model on later turns.

### tool

```
{
  role: 'tool'
  content: string | ChatContentItems[]
  tool_call_id: string
}
```

### content parts

`ChatContentItems` is discriminated on `type`:

```
type ChatContentItems =
  | { type: 'text', text: string, cache_control?: AnthropicCacheControl, prompt_cache_breakpoint?: { mode: 'explicit', ttl?: string } }
  | { type: 'image_url', image_url: { url: string, detail?: 'auto'|'low'|'high'|'original' } }
  | { type: 'input_audio', input_audio: { data: string, format: string } }   // base64 + wav/mp3/flac/m4a/ogg/aiff/aac/pcm16/pcm24
  | { type: 'video_url', video_url: VideoInput }
  | { type: 'input_video', video_url: VideoInput }                            // deprecated alias
  | { type: 'file', file: { file_data?: string, file_id?: string, filename?: string } }
```

`original` image detail is an openrouter extension; it downgrades to `high` where the provider lacks an original-resolution tier.

video input:

```
type VideoInput = {
  url: string
  start_offset?: string   // seconds with s suffix, e.g. "10s"
  end_offset?: string     // e.g. "40s"
  fps?: number            // >0, <=24
  processing?: 'agentic' | 'static'
}
```

### cache control

```
type AnthropicCacheControl = { type: 'ephemeral', ttl?: '5m' | '1h' }
```

at the top level this applies automatic caching to the last cacheable block. on a content block it marks an explicit breakpoint. openrouter converts between anthropic-style `cache_control` and openai-style `prompt_cache_breakpoint` to match the serving provider.

## tools

```
type ChatTool =
  | {
      type: 'function'
      function: {
        name: string            // a-z A-Z 0-9 _ -, max 64
        description?: string
        parameters?: object     // json schema
        strict?: boolean | null
        defer_loading?: boolean
      }
      defer_loading?: boolean
      cache_control?: AnthropicCacheControl
    }
  | { type: 'openrouter:web_search', parameters?: WebSearchConfig }
  | { type: 'openrouter:web_fetch', parameters?: WebFetchConfig }
  | { type: 'openrouter:datetime', parameters?: { timezone?: string } }
  | { type: 'openrouter:bash', parameters?: object }
  | { type: 'openrouter:files', parameters?: object }
  | { type: 'openrouter:advisor', parameters?: object }
  | { type: 'openrouter:subagent', parameters?: object }
  | { type: 'openrouter:fusion', parameters?: object }
  | { type: 'openrouter:image_generation', parameters?: object }
  | { type: 'openrouter:experimental__search_models', parameters?: object }
  | { type: string, parameters?: object }   // generic envelope
```

server tools: `openrouter:bash` runs commands server-side by default for `openrouter` engine; `auto`/`native` return the call to the client. `openrouter:subagent` and `openrouter:advisor` may be configured with a name, model, instructions, temperature, reasoning, and (for subagent) nested server tools.

### tool choice

```
type ChatToolChoice =
  | 'none'      // no tool calls
  | 'auto'      // model decides
  | 'required'  // must call one or more
  | { type: 'function', function: { name: string } }   // force one function
  | { type: string }                                   // force a server tool, e.g. openrouter:web_search
```

### tool calls (assistant output)

```
type ChatToolCall = {
  id: string
  type: 'function'
  function: { name: string, arguments: string }   // arguments is a json string
}
```

## provider preferences

```
type ProviderPreferences = {
  order?: string[]              // ordered provider slugs
  only?: string[]               // allow list, merged with account settings
  ignore?: string[]             // deny list, merged with account settings
  allow_fallbacks?: boolean | null
  require_parameters?: boolean | null
  data_collection?: 'deny' | 'allow' | null
  zdr?: boolean | null          // zero data retention endpoints only
  tee?: boolean | null          // TEE endpoints only
  enforce_distillable_text?: boolean | null
  quantizations?: Quantization[] | null
  sort?: ProviderSort | ProviderSortConfig | null
  max_price?: { prompt?: string, completion?: string, image?: string, audio?: string, request?: string }
  preferred_max_latency?: number | PercentileCutoffs | null   // seconds
  preferred_min_throughput?: number | PercentileCutoffs | null // tokens/sec
  options?: ProviderOptions     // provider-specific passthrough keyed by slug
}
```

`ProviderSort` is `'price' | 'throughput' | 'latency' | 'exacto'`. `ProviderSortConfig` is `{ by?: ..., partition?: 'model' | 'none' }`.

`ProviderSort` as a bare string does not accept `partition`; the object form does. `partition: 'model'` groups endpoints by model so fallback models stay fallbacks; `'none'` sorts all endpoints together.

`Quantization` enum: `int4 int8 fp4 mxfp4 nvfp4 fp6 fp8 mxfp8 fp16 bf16 fp32 unknown`.

percentile cutoffs allow `p50 p75 p90 p99`. all specified cutoffs must be met for an endpoint to be preferred.

`options` forwards provider-specific parameters, keyed by provider slug, e.g. `{ openai: { max_tokens: 1000 } }`. an endpoint tag after `/` must match the endpoint slug exactly. unrecognized keys are dropped.

`route` is a deprecated alias for `provider.sort.partition`: `fallback` -> `model`, `sort` -> `none`.

## response format

```
type ResponseFormat =
  | { type: 'text' }
  | { type: 'json_object' }
  | { type: 'json_schema', json_schema: {
      name: string          // a-z A-Z 0-9 _ -, max 64
      schema: object        // json schema
      strict?: boolean | null
      description?: string
    } }
  | { type: 'grammar', grammar: string }   // e.g. root ::= "yes" | "no"
  | { type: 'python' }
```

for json mode, also instruct the model to produce json via a system or user message.

## plugins

`plugins` is an array discriminated on `id`:

```
type Plugin =
  | { id: 'auto-router', enabled?: boolean, allowed_models?: string[], excluded_models?: string[], cost_tier?: 'low'|'medium'|'high'|'xhigh'|'max', cost_quality_tradeoff?: 0..10 /* deprecated */, pin_model?: boolean }
  | { id: 'auto-beta-router', ... }        // same shape as auto-router without pin_model
  | { id: 'moderation' }
  | { id: 'web', enabled?, engine?, max_results?, max_uses?, mode?, search_prompt?, include_domains?, exclude_domains?, user_location?, x_search? }
  | { id: 'web-fetch', max_uses?, max_content_tokens?, allowed_domains?, blocked_domains? }
  | { id: 'file-parser', enabled?, pdf?: { engine?: 'mistral-ocr'|'native'|'cloudflare-ai'|'pdf-text' } }
  | { id: 'response-healing', enabled? }
  | { id: 'context-compression', enabled?, engine?: 'middle-out' }
  | { id: 'pareto-router', enabled?, max_price?, min_coding_score?, price_source?: 'prompt'|'weighted_avg' }
  | { id: 'fusion', enabled?, model?, analysis_models?, preset?, max_tool_calls?, tools? }
  | { id: 'switchyard-router', algorithm?, judge_model? }
  | { id: 'jev-router', models?, allowed_models?, excluded_models?, cost_tier? }
  | { id: 'alignment', ... }   // beta
  | { id: 'armor', ... }       // beta
```

web search engine: `native | exa | firecrawl | parallel | perplexity` (plus `auto` shorthand). mode: `instant fast auto deep-lite deep deep-reasoning turbo basic advanced`. `search_context_size`: `low | medium | high`.

## server tool stop conditions

`stop_server_tools_when` is an array; any condition firing halts the server-tool agent loop (or logic), overriding `max_tool_calls`.

```
type StopCondition =
  | { type: 'step_count_is', step_count: number }
  | { type: 'has_tool_call', tool_name: string }
  | { type: 'max_tokens_used', max_tokens: number }
  | { type: 'max_cost', max_cost_in_dollars: number }
  | { type: 'finish_reason_is', reason: string }
```

when a condition fires while the model is still emitting tool calls, pending calls execute and one final turn runs with tool calls disabled so the response ends in natural language.

## response

non-streaming:

```
type ChatResult = {
  id: string
  object: 'chat.completion'
  created: number
  model: string
  system_fingerprint: string | null
  service_tier?: string | null
  choices: {
    index: number
    finish_reason: 'tool_calls'|'stop'|'length'|'content_filter'|'error'|null
    message: ChatAssistantMessage
    logprobs?: ChatTokenLogprobs
  }[]
  usage: ChatUsage
  openrouter_metadata?: OpenRouterMetadata
  safeguard_results?: (AnthropicSafeguardResult | ArmorSafeguardResult)[]
  alignment?: Alignment
}
```

streaming: `text/event-stream` of `ChatStreamChunk`, sentinel `[DONE]`. each chunk has `id`, `object: 'chat.completion.chunk'`, `created`, `model`, and `choices` with `delta` (`ChatStreamDelta`), `finish_reason`, `index`, `logprobs`. tool call deltas carry an `index`. the final chunk carries `usage`.

### usage

```
type ChatUsage = {
  prompt_tokens: number
  completion_tokens: number
  total_tokens: number
  cost?: number | null
  is_byok?: boolean
  prompt_tokens_details?: { cached_tokens?, cache_write_tokens?, audio_tokens?, video_tokens? }
  completion_tokens_details?: { reasoning_tokens?, accepted_prediction_tokens?, rejected_prediction_tokens?, audio_tokens? }
  cost_details?: { upstream_inference_prompt_cost, upstream_inference_completions_cost, upstream_inference_cost?, upstream_inference_request_cost?, server_tool_cost? }
  server_tool_use_details?: { tool_calls_requested?, tool_calls_executed?, web_search_requests? }
  deferred_tools_details?: { turns, prompt_tokens, completion_tokens, total_tokens }
}
```

## reasoning details

`reasoning_details` on an assistant message is an array discriminated on `type`:

- `reasoning.summary` — `{ summary }`
- `reasoning.text` — `{ text?, signature? }`
- `reasoning.encrypted` — `{ data }`
- `reasoning.server_tool_call` — `{ tool_name, arguments, result, tool_call_id? }` (rehydrate a prior server tool call into a later turn)

## metadata header

`X-OpenRouter-Metadata: enabled` surfaces routing metadata under `openrouter_metadata` on the response. legacy header `X-OpenRouter-Experimental-Metadata` is accepted too.

## error responses

errors use `{ error: { code, message, metadata? }, openrouter_metadata?, user_id? }`.

status codes: `400` invalid request, `401` unauthenticated, `402` insufficient credits, `403` forbidden or guardrail block, `404` not found, `408` timeout, `413` payload too large, `422` unprocessable, `429` rate limited, `500` internal, `502` provider error, `503` unavailable, `524` edge timeout, `529` provider overloaded.

`metadata.error_type` on a stream error chunk uses canonical types such as `context_length_exceeded`, `max_tokens_exceeded`, `rate_limit_exceeded`, `provider_overloaded`, `invalid_request`, `content_policy_violation`.
