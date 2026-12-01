import { config_file, deserialize, env_file, serialize } from 'action/index'
import { read } from 'lib/file'
import { monotonic, now, sleep } from 'lib/time'

const { parse, stringify } = JSON

export async function generate_stream_openai(
  { base_url, key, model, messages },
  append: append,
  finish: finish,
  stream?: fn,
) {
  let start_time = monotonic(),
    end_time
  let content = '',
    reasoning = ''
  let usage = {}
  let first_append_time: number

  const response = await handle(() =>
    fetch(`${base_url}/v1/chat/completions`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
      },
      body: stringify({
        model,
        messages,
        stream: true,
        stream_options: {
          include_usage: true,
        },
      }),
    }),
  )
  if (is_error(response)) {
    throw err({
      type: 'network',
      message: response.message,
    })
  }

  if (!response.ok) {
    throw err({
      type: 'endpoint',
      message: `${response.status} ${response.statusText}`,
    })
  }

  if (!response.body) {
    throw err({
      type: 'endpoint',
      message: `endpoint should send response stream`,
    })
  }

  const reader = response.body.getReader()
  const decoder = new TextDecoder()

  let stream_text = ''
  let buffer = ''

  while (true) {
    const { value, done } = await reader.read()

    if (done) break

    let current_value = decoder.decode(value, { stream: true })
    buffer += current_value
    stream_text += current_value

    const lines = buffer.split('\n')
    buffer = lines.pop() || ''

    for (let line of lines) {
      line = line.trim()

      // Ignore SSE comments and empty lines
      if (!line || line.startsWith(':')) continue

      if (!line.startsWith('data:')) continue

      const payload_text = line.slice(5).trim()

      if (payload_text == '[DONE]') {
        finish(complete())
        return stream_text
      }

      const payload = parse(payload_text)

      stream?.(payload)

      const new_content = payload.choices?.[0]?.delta?.content ?? ''
      const new_reasoning = payload.choices?.[0]?.delta?.reasoning ?? ''

      if (new_content || new_reasoning) {
        if (is(first_append_time, 'absent')) {
          first_append_time = monotonic()
        }

        content += new_content
        reasoning += new_reasoning

        let delta = {
          content: new_content,
          reasoning: new_reasoning,
        }

        append(delta)
      }

      if (payload.usage) {
        const { prompt_tokens, completion_tokens, total_tokens } = payload.usage
        usage = {
          prompt_tokens,
          completion_tokens,
          total_tokens,
        }
      }
    }
  }

  // Flush any remaining decoder data
  buffer += decoder.decode()

  finish(complete())

  function complete() {
    end_time = monotonic()

    let duration = end_time - (first_append_time ?? start_time)

    let perf = {
      duration,
      tokens_per_second: (usage?.total_tokens ?? 0) / duration,
      time_to_first_token: first_append_time - start_time,
    }

    return {
      role: 'assistant',
      content,
      reasoning,
      start_time,
      end_time,
      usage,
      perf,
      model,
    }
  }

  return stream_text
}

export async function generate_stream_openai_mock(
  { model, messages },
  append: append,
  finish: finish,
  stream?: fn,
) {
  let start_time = monotonic(),
    end_time
  let content = ''
  let first_append_time: number
  let usage = {}
  let stream_text = ''

  let response = `Lorem ipsum dolor sit amet, consectetur adipiscing elit. You sent ${messages.length} messages, and this mock response was generated at ${now().format()}. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Donec vitae sapien ut libero venenatis faucibus. Nullam quis ante, etiam sit amet orci eget eros faucibus tincidunt.`
  let parts = response.match(/\S+\s*/g) ?? []

  for (let part of parts) {
    if (is(first_append_time, 'absent')) {
      first_append_time = monotonic()
    }

    content += part
    append({ content: part, reasoning: '' })
    emit({
      choices: [
        {
          index: 0,
          delta: { content: part },
          finish_reason: null,
        },
      ],
    })

    await sleep(0.08)
  }

  usage = {
    prompt_tokens: Math.ceil(JSON.stringify(messages).length / 4),
    completion_tokens: Math.ceil(content.length / 4),
    total_tokens:
      Math.ceil(JSON.stringify(messages).length / 4) +
      Math.ceil(content.length / 4),
  }

  emit({
    choices: [{ index: 0, delta: {}, finish_reason: 'stop' }],
  })
  emit({ choices: [], usage })
  stream_text += 'data: [DONE]\n\n'

  finish(complete())
  return stream_text

  function emit(payload) {
    stream?.(payload)
    stream_text += `data: ${stringify(payload)}\n\n`
  }

  function complete() {
    end_time = monotonic()
    let duration = end_time - (first_append_time ?? start_time)

    return {
      role: 'assistant',
      content,
      reasoning: '',
      start_time,
      end_time,
      usage,
      perf: {
        duration,
        tokens_per_second: (usage?.total_tokens ?? 0) / duration,
        time_to_first_token: first_append_time - start_time,
      },
      model,
    }
  }
}

export function resolve_model_config(model_override?: string) {
  let config = deserialize(read(config_file))
  let env = deserialize(read(env_file))
  let { provider, model: default_model } = config.default_model
  let { base_url, key = { env: provider } } = config.providers[provider]

  if (has(key, 'env')) {
    key = env[key.env]
  }

  log({
    base_url,
    key,
    provider,
    model: model_override || default_model,
  })

  return {
    base_url,
    key,
    provider,
    model: model_override || default_model,
  }
}
