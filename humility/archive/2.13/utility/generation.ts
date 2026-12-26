// generate an assistant reply from an openrouter chat completions endpoint.

let { parse, stringify } = JSON

export type reasoning_effort =
  | 'max'
  | 'xhigh'
  | 'high'
  | 'medium'
  | 'low'
  | 'minimal'
  | 'none'

export type modality = 'text' | 'image' | 'audio'

export type cache_control = {
  type: 'ephemeral'
  ttl?: '5m' | '1h'
}

export type video_input = {
  url: string
  start_offset?: string
  end_offset?: string
  fps?: number
  processing?: 'agentic' | 'static'
}

// a content part carries text, a url, or an already serialized payload like base64.
// this module neither reads files nor encodes binaries, it passes parts through.
export type content_part =
  | {
      type: 'text'
      text: string
      cache_control?: cache_control
      prompt_cache_breakpoint?: { mode: 'explicit'; ttl?: string }
    }
  | {
      type: 'image_url'
      image_url: { url: string; detail?: 'auto' | 'low' | 'high' | 'original' }
    }
  | { type: 'input_audio'; input_audio: { data: string; format: string } }
  | { type: 'video_url'; video_url: video_input }
  | { type: 'input_video'; video_url: video_input }
  | {
      type: 'file'
      file: { file_data?: string; file_id?: string; filename?: string }
    }

export type message_content = string | content_part[]

export type tool_call = {
  id: string
  type: 'function'
  function: { name: string; arguments: string }
}

export type tool_call_delta = {
  index?: number
  id?: string
  type?: 'function'
  function?: { name?: string; arguments?: string }
}

export type tool_schema = {
  type: 'function'
  function: {
    name: string
    description?: string
    parameters?: Record<string, any>
    strict?: boolean | null
  }
}

export type server_tool = {
  type: string
  parameters?: Record<string, any>
}

export type openrouter_tool = tool_schema | server_tool

export type tool_choice =
  | 'none'
  | 'auto'
  | 'required'
  | { type: string; function?: { name: string } }

export type response_format =
  | { type: 'text' }
  | { type: 'json_object' }
  | {
      type: 'json_schema'
      json_schema: {
        name: string
        schema: Record<string, any>
        strict?: boolean | null
        description?: string
      }
    }
  | { type: 'grammar'; grammar: string }
  | { type: 'python' }

export type provider_preferences = {
  order?: string[]
  only?: string[]
  ignore?: string[]
  allow_fallbacks?: boolean | null
  require_parameters?: boolean | null
  data_collection?: 'deny' | 'allow' | null
  zdr?: boolean | null
  sort?: string | { by?: string; partition?: 'model' | 'none' }
  [key: string]: any
}

export type plugin = { id: string; enabled?: boolean; [key: string]: any }

export type openrouter_message =
  | { role: 'system'; content: message_content; name?: string }
  | { role: 'user'; content: message_content; name?: string }
  | { role: 'developer'; content: message_content; name?: string }
  | {
      role: 'assistant'
      content?: message_content | null
      name?: string
      model?: string
      reasoning?: string | null
      tool_calls?: tool_call[]
    }
  | { role: 'tool'; content: message_content; tool_call_id: string }

export type usage = {
  prompt_tokens: number
  completion_tokens: number
  total_tokens: number
  cost?: number | null
}

export type perf = {
  duration: number
  tokens_per_second: number
  time_to_first_token: number
}

export type stream_delta = {
  content?: string
  reasoning?: string
  tool_calls?: tool_call_delta[]
}

export type generated_message = {
  role: 'assistant'
  content: string
  reasoning: string
  tool_calls?: tool_call[]
  model?: string
  created_at: number
  finished_at: number
  usage: usage
  perf: perf
}

export type generate_options = {
  base_url: string
  key: string
  model: string
  messages: openrouter_message[]
  reasoning_effort?: reasoning_effort
  tools?: openrouter_tool[]
  tool_choice?: tool_choice
  modalities?: modality[]
  temperature?: number | null
  top_p?: number | null
  max_completion_tokens?: number | null
  response_format?: response_format
  provider?: provider_preferences
  plugins?: plugin[]
  metadata?: Record<string, string>
  [key: string]: any
}

export type generate_listeners = {
  stream_message?: (delta: stream_delta) => any
  update_message?: (message: generated_message) => any
}

export async function generate_openrouter(
  options: generate_options,
  listeners: generate_listeners = {},
  abort_signal?: AbortSignal,
): Promise<generated_message> {
  let created_at = Date.now()
  let start_time = performance.now()
  let first_delta_time: number | undefined
  let content = ''
  let reasoning = ''
  let tool_calls: tool_call[] = []
  let usage: usage = { prompt_tokens: 0, completion_tokens: 0, total_tokens: 0 }
  let model = options.model

  let { base_url, key, model: _, messages, ...params } = options
  let url = `${base_url.replace(/\/$/, '')}/chat/completions`

  let response = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
    },
    body: stringify({
      model,
      messages,
      stream: true,
      stream_options: { include_usage: true },
      ...params,
    }),
    signal: abort_signal,
  })

  if (!response.ok) {
    throw new Error(`${response.status} ${response.statusText}`)
  }
  if (!response.body) {
    throw new Error('endpoint should send a response stream')
  }

  let reader = response.body.getReader()
  let decoder = new TextDecoder()
  let buffer = ''

  outer: while (true) {
    let { value, done } = await reader.read()
    if (done) break

    buffer += decoder.decode(value, { stream: true })

    let lines = buffer.split('\n')
    buffer = lines.pop() ?? ''

    for (let line of lines) {
      line = line.trim()
      if (!line || line.startsWith(':') || !line.startsWith('data:')) continue

      let data = line.slice(5).trim()
      if (data == '[DONE]') break outer

      let payload = parse(data)

      if (payload.error) {
        throw new Error(payload.error.message ?? 'generation failed')
      }

      if (payload.model) model = payload.model

      let delta = payload.choices?.[0]?.delta ?? {}
      let new_content = delta.content ?? ''
      let new_reasoning = delta.reasoning ?? ''
      let new_tool_calls: tool_call_delta[] = delta.tool_calls ?? []

      if (new_content || new_reasoning || new_tool_calls.length) {
        first_delta_time ??= performance.now()
        content += new_content
        reasoning += new_reasoning

        for (let partial of new_tool_calls) {
          let tool_call = (tool_calls[partial.index ?? 0] ??= {
            id: '',
            type: 'function',
            function: { name: '', arguments: '' },
          })
          if (partial.id) tool_call.id += partial.id
          if (partial.function?.name) tool_call.function.name += partial.function.name
          if (partial.function?.arguments) tool_call.function.arguments += partial.function.arguments
        }

        listeners.stream_message?.({
          content: new_content,
          reasoning: new_reasoning,
          tool_calls: new_tool_calls,
        })
      }

      if (payload.usage) {
        usage = {
          prompt_tokens: payload.usage.prompt_tokens ?? 0,
          completion_tokens: payload.usage.completion_tokens ?? 0,
          total_tokens: payload.usage.total_tokens ?? 0,
          cost: payload.usage.cost,
        }
      }
    }
  }

  let finished_at = Date.now()
  let duration = performance.now() - (first_delta_time ?? start_time)

  let message: generated_message = {
    role: 'assistant',
    content,
    reasoning,
    ...(tool_calls.length ? { tool_calls } : {}),
    model,
    created_at,
    finished_at,
    usage,
    perf: {
      duration,
      tokens_per_second: usage.total_tokens / duration,
      time_to_first_token: first_delta_time ? first_delta_time - start_time : duration,
    },
  }

  listeners.update_message?.(message)

  return message
}
