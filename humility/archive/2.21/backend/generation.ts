// the generation loop, one active run per chat.

import { randomUUID } from 'node:crypto'
import { push } from 'backend/websocket'
import * as storage from 'backend/chat_storage'
import { preferences } from 'backend/action/preferences'
import { build_context, fold_events, type chat_event, type chat_config, type live_message, type tool_call } from 'shared/chat'
import { generate_openrouter } from 'utility/generation'
import { now } from 'utility/time'
import { run_tool, tool_schemas } from 'backend/tool'
import { runs, type live_run } from 'backend/live'

export function is_generating(chat: string) {
  return chat in runs
}

function resolve_provider(config: chat_config) {
  let providers = preferences.providers ?? []
  let provider = providers.find((entry) => entry.id == config.provider) ?? providers[0]
  if (!provider) throw new Error('no provider configured')
  return provider
}

function normalize_tool_calls(raw?: any[]): tool_call[] {
  return (raw ?? []).map((call) => ({
    id: call.id ?? randomUUID(),
    name: call.function?.name ?? '',
    args: call.function?.arguments ?? '{}',
  }))
}

export async function append_event(chat: string, event: Partial<chat_event>) {
  let full = {
    id: randomUUID(),
    parent: '',
    created_at: now(),
    finished_at: 0,
    type: 'message',
    data: {},
    ...event,
  } as chat_event

  await storage.append_chat(chat, full)
  push('chat.event', { chat, events: [full] })

  return full
}

async function find_user_child(chat: string, parent: string) {
  let events = await storage.read_events(chat)
  let candidates = events.filter(
    (event) => event.type == 'message' && event.parent == parent && event.data?.role == 'user',
  )
  return candidates.at(-1)
}

export function start_generation(chat: string, placeholder: string) {
  let run: live_run = {
    controller: new AbortController(),
    live: { message: placeholder, content: '', reasoning: '' },
  }

  runs[chat] = run

  run_loop(chat, placeholder, run)
    .catch(() => {})
    .finally(() => {
      if (runs[chat] == run) delete runs[chat]
    })

  return run
}

export function abort_generation(chat: string) {
  let run = runs[chat]
  if (!run) return false
  run.controller.abort()
  return true
}

async function run_loop(chat: string, placeholder: string, run: live_run) {
  let turn = placeholder

  try {
    while (true) {
      let item = storage.get_chat(chat)
      if (!item) throw new Error('chat missing')

      let events = await storage.read_events(chat)
      let state = fold_events(item, events)
      let config = state.config
      let provider = resolve_provider(config)
      let model = config.model ?? provider.models?.[0]
      let messages = build_context(state, turn)

      run.live = { message: turn, content: '', reasoning: '' }

      let result = await generate_openrouter(
        {
          base_url: provider.base_url,
          key: provider.key,
          model,
          messages,
          ...(config.tools?.length ? { tools: tool_schemas(config.tools) } : {}),
          ...(config.reasoning ? { reasoning_effort: config.reasoning as any } : {}),
        },
        {
          stream_message(delta) {
            if (delta.content) run.live.content += delta.content
            if (delta.reasoning) run.live.reasoning += delta.reasoning
            push('chat.stream', { chat, message: turn, delta })
          },
        },
        run.controller.signal,
      )

      let tool_calls = normalize_tool_calls(result.tool_calls)

      await append_event(chat, {
        type: 'message update',
        parent: turn,
        finished_at: now(),
        data: {
          id: turn,
          patch: {
            content: result.content,
            reasoning: result.reasoning,
            ...(tool_calls.length ? { tool_calls } : {}),
            usage: result.usage,
          },
        },
      })

      if (tool_calls.length) {
        let last = turn

        for (let call of tool_calls) {
          let output = await run_tool(call)
          let tool_event = await append_event(chat, {
            type: 'message',
            parent: last,
            created_at: now(),
            finished_at: now(),
            data: { role: 'tool', content: output, tool_call_id: call.id },
          })
          last = tool_event.id
        }

        let next = await append_event(chat, {
          type: 'message',
          parent: last,
          data: { role: 'assistant', content: '' },
        })

        turn = next.id
        continue
      }

      let steer = await find_user_child(chat, turn)

      if (steer && steer.data?.mode != 'queue') {
        let next = await append_event(chat, {
          type: 'message',
          parent: steer.id,
          data: { role: 'assistant', content: '' },
        })

        turn = next.id
        continue
      }

      await append_event(chat, {
        type: 'generation finish',
        parent: turn,
        finished_at: now(),
        data: { message: turn, reason: 'stop', usage: result.usage },
      })

      if (steer) {
        let next = await append_event(chat, {
          type: 'message',
          parent: steer.id,
          data: { role: 'assistant', content: '' },
        })

        await append_event(chat, {
          type: 'generation start',
          parent: next.id,
          data: { message: next.id },
        })

        turn = next.id
        continue
      }

      break
    }
  } catch (error) {
    let aborted = run.controller.signal.aborted

    await append_event(chat, {
      type: 'message update',
      parent: turn,
      finished_at: now(),
      data: {
        id: turn,
        patch: { content: run.live.content, reasoning: run.live.reasoning },
      },
    })

    await append_event(chat, {
      type: 'generation finish',
      parent: turn,
      finished_at: now(),
      data: {
        message: turn,
        reason: aborted ? 'abort' : 'error',
        ...(aborted ? {} : { error: String(error) }),
      },
    })
  }
}
