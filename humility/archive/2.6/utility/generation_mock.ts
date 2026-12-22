// a mock generator streaming a canned reply like a generation.

import type {
  generate_listeners,
  generated_message,
} from 'utility/generation'
import { format, now } from 'utility/time'

let lorem = `Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.`

export type generate_mock_options = {
  messages?: { role: string; content: any }[]
  [key: string]: any
}

export async function generate_mock(
  options: generate_mock_options,
  listeners: generate_listeners = {},
  abort_signal?: AbortSignal,
): Promise<generated_message> {
  let created_at = now()
  let start_time = performance.now()
  let first_delta_time: number | undefined
  let message_count = options.messages?.length ?? 0
  let full = `${message_count} messages\n${format(created_at)}\n\n${lorem}`
  let content = ''

  let chunks = full.match(/\S+\s*/g) ?? [full]

  for (let chunk of chunks) {
    if (abort_signal?.aborted) break
    first_delta_time ??= performance.now()
    content += chunk
    listeners.stream_message?.({ content: chunk })
    await delay(15)
  }

  let finished_at = now()
  let duration = performance.now() - (first_delta_time ?? start_time)

  let message: generated_message = {
    role: 'assistant',
    content,
    reasoning: '',
    model: 'mock',
    created_at,
    finished_at,
    usage: { prompt_tokens: 0, completion_tokens: 0, total_tokens: 0 },
    perf: {
      duration,
      tokens_per_second: 0,
      time_to_first_token: first_delta_time ? first_delta_time - start_time : duration,
    },
  }

  listeners.update_message?.(message)

  return message
}

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}
