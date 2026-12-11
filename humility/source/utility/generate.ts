// generate an assistant reply from an oai compatible endpoint.

export type generate_options = {
  base_url: string
  key: string
  model: string
  messages: plain_message[]
  tools?: tool_schema[]
}

export type generate_listeners = {
  append?: (delta: delta) => any
  finish: (message: message) => any
  append_raw?: (payload: any) => any
  finish_raw?: (text: string) => any
}

export type generate_abort = {
  current?: () => void
}

let { parse, stringify } = JSON

export async function generate_openai_stream(
  { base_url, key, model, messages, tools }: generate_options,
  { append, finish, append_raw, finish_raw }: generate_listeners,
  abort: generate_abort,
): Promise<void> {
  let created_at = Date.now()
  let start_time = performance.now()
  let first_append_time: number | undefined
  let content = ''
  let reasoning = ''
  let usage: usage = { prompt_tokens: 0, completion_tokens: 0, total_tokens: 0 }
  let tool_calls: tool_call[] = []
  let raw = ''

  let controller = new AbortController()
  abort.current = () => controller.abort()

  let response = await fetch(`${base_url}/v1/chat/completions`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
    },
    body: stringify({
      model,
      messages,
      stream: true,
      ...(tools?.length ? { tools, tool_choice: 'auto' } : {}),
      stream_options: { include_usage: true },
    }),
    signal: controller.signal,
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
    let chunk = decoder.decode(value, { stream: true })
    buffer += chunk
    raw += chunk

    let lines = buffer.split('\n')
    buffer = lines.pop() ?? ''

    for (let line of lines) {
      line = line.trim()
      if (!line || line.startsWith(':') || !line.startsWith('data:')) continue
      let text = line.slice(5).trim()
      if (text == '[DONE]') break outer

      let payload = parse(text)
      append_raw?.(payload)

      let delta = payload.choices?.[0]?.delta ?? {}
      let new_content = delta.content ?? ''
      let new_reasoning = delta.reasoning ?? ''
      let new_tool_calls = delta.tool_calls ?? []

      if (new_content || new_reasoning || new_tool_calls.length) {
        first_append_time ??= performance.now()
        content += new_content
        reasoning += new_reasoning

        for (let partial of new_tool_calls) {
          let tool_call = (tool_calls[partial.index ?? 0] ??= {
            id: '',
            name: '',
            arguments: '',
          })
          if (partial.id) tool_call.id += partial.id
          if (partial.function?.name) tool_call.name += partial.function.name
          if (partial.function?.arguments) tool_call.arguments += partial.function.arguments
        }

        append?.({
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
        }
      }
    }
  }

  let finished_at = Date.now()
  let duration = performance.now() - (first_append_time ?? start_time)

  finish_raw?.(raw)
  finish({
    type: 'message',
    role: 'assistant',
    content,
    reasoning,
    ...(tool_calls.length ? { tool_calls } : {}),
    created_at,
    finished_at,
    usage,
    perf: {
      duration,
      tokens_per_second: usage.total_tokens / duration,
      time_to_first_token: first_append_time ? first_append_time - start_time : duration,
    },
    model,
  })
}
