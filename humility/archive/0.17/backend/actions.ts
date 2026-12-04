import {
  hide,
  mutate_thread,
  read_thread,
  thread_index,
  update_thread,
  update_thread_index,
} from 'action'
import { clients, broadcast } from './websocket'
import { monotonic, now } from 'lib/time'
import { append_message, build_context, empty_thread } from 'utility/thread'
import { random_id } from 'lib/random'
import { resolve_model_config, generate_stream_openai } from 'utility/generate'
import { get_model_list, record_model_usage } from 'utility/model_list'
import { call_tool, list_tool_names, list_tools } from 'backend/tools'
// registers the naive tools, then the *_better ones with the same names, so better wins.
import 'extension'

type active_generation = {
  controller: AbortController
  is_aborted: boolean
  current_message_id?: id
  finish_aborted?: fn
}

let active_generations: Record<id, active_generation> = {}
export const non_mutative_actions: action[] = ['subscribe', 'unsubscribe']

// thread_id -> clients
export let subscribers: Record<id, Set<WebSocket>> = {}

export const actions: Record<action, fn> = {
  models() {
    let config = handle(() => resolve_model_config())
    return get_model_list(is_error(config) ? undefined : config.key)
  },
  subscribe({ thread_id, client }) {
    subscribers[thread_id] ??= set()

    subscribers[thread_id].add(client)

    broadcast('set_thread', { thread: read_thread(thread_id) }, client)

    broadcast('set_active', {
      thread_id,
      is_active: Boolean(active_generations[thread_id]),
    }, client)
  },
  unsubscribe({ thread_id, client }) {
    subscribers[thread_id]?.delete?.(client)
  },
  init({ thread_id, thread = empty_thread(), title, folder }) {
    let thread_index = update_thread_index((thread_index) => {
      thread_index[thread_id] = {
        title,
        folder,
        creation_time: now().timestamp,
      }
    })

    broadcast('set_thread_index', { thread_index }, clients)

    update_thread(thread_id, thread)
  },
  move_thread({ thread_id, folder }) {
    let thread_index = update_thread_index((thread_index) => {
      thread_index[thread_id].folder = folder
    })

    broadcast('set_thread_index', { thread_index }, clients)
  },
  append_message({ thread_id, message }) {
    let thread = update_thread(thread_id, (thread) => {
      append_message(thread, message)
    })

    broadcast('set_thread', { thread_id, thread })
  },
  list_tools() {
    return list_tool_names()
  },
  async generate({ thread_id, model, tools: enabled_tools = [] }) {
    if (active_generations[thread_id]) return

    let active: active_generation = {
      controller: new AbortController(),
      is_aborted: false,
    }
    active_generations[thread_id] = active
    set_thread_active(thread_id, true)

    try {
      while (!active.is_aborted) {
        let message_id = random_id()
        let model_config = resolve_model_config(model)
        let context = build_context(read_thread(thread_id))
        let thread = update_thread(thread_id, (thread) => {
          append_message(thread, { role: 'assistant', content: '', reasoning: '' }, message_id)
        })
        active.current_message_id = message_id
        active.finish_aborted = () =>
          finish_generation_error(thread_id, message_id, { type: 'aborted', message: 'aborted' })
        broadcast('set_thread', { thread_id, thread })

        try {
          await generate_stream_openai(
            {
              messages: context,
              ...model_config,
              tools: list_tools(enabled_tools),
              signal: active.controller.signal,
            },
            (delta) => {
              if (active.is_aborted) return
              mutate_thread(thread_id, (thread) => {
                let message = thread.messages[message_id]
                message.content += delta.content ?? ''
                message.reasoning += delta.reasoning ?? ''
              })
              broadcast('append_message', { thread_id, message_id, delta })
            },
            (message) => {
              if (active.is_aborted) return
              record_model_usage(model_config.model, message.perf)
              update_thread(thread_id, (thread) => {
                thread.messages[message_id] = message
              })
              broadcast('finish_message', { thread_id, message_id, message })
              active.finish_aborted = undefined
            },
          )
        } catch (error) {
          if (!active.is_aborted) finish_generation_error(thread_id, message_id, error)
          break
        }

        if (active.is_aborted) break
        let assistant = read_thread(thread_id).messages[message_id]
        let calls = assistant?.tool_calls ?? []
        if (!calls.length) break

        for (let tool_call of calls) {
          if (active.is_aborted) break
          let name = tool_call.function?.name
          let tool_message_id = random_id()
          let tool_thread = update_thread(thread_id, (thread) => {
            append_message(
              thread,
              {
                role: 'tool',
                content: '',
                tool_call_id: tool_call.id,
                name,
              },
              tool_message_id,
            )
          })
          active.current_message_id = tool_message_id
          broadcast('set_thread', { thread_id, thread: tool_thread })

          let is_finished = false
          let complete_tool: fn = () => {}
          let tool_done = new Promise<void>((resolve) => (complete_tool = resolve))
          let finish_tool = (result: any = {}) => {
            if (is_finished) return
            is_finished = true
            let message = update_thread(thread_id, (thread) => {
              let current = thread.messages[tool_message_id]
              thread.messages[tool_message_id] = {
                ...current,
                ...result,
                role: 'tool',
                tool_call_id: tool_call.id,
                name,
              }
            }).messages[tool_message_id]
            broadcast('finish_message', { thread_id, message_id: tool_message_id, message })
            active.finish_aborted = undefined
            complete_tool()
          }

          active.finish_aborted = () =>
            finish_tool({ error: { type: 'aborted', message: 'aborted' } })

          let append_tool = (delta: { content: string }) => {
            if (is_finished || active.is_aborted) return
            mutate_thread(thread_id, (thread) => {
              thread.messages[tool_message_id].content += delta.content ?? ''
            })
            broadcast('append_message', { thread_id, message_id: tool_message_id, delta })
          }

          try {
            let options = JSON.parse(tool_call.function?.arguments || '{}')
            Promise.resolve(call_tool(name, options, append_tool, finish_tool)).catch((error) =>
              finish_tool({ content: String(error), error }),
            )
          } catch (error) {
            finish_tool({ content: String(error), error })
          }
          await tool_done
          if (active.is_aborted) break
        }
      }
    } finally {
      if (active_generations[thread_id] == active) {
        delete active_generations[thread_id]
        set_thread_active(thread_id, false)
      }
    }
  },
  abort({ thread_id }) {
    let active = active_generations[thread_id]
    if (!active) return false
    active.is_aborted = true
    active.controller.abort()
    active.finish_aborted?.()
    return true
  },
  list() {
    return thread_index
  },
  hide,
  set_focus({ thread_id, parent, focus }) {
    let thread = update_thread(thread_id, (thread) => {
      thread.tree[parent].focus = focus
    })

    broadcast('set_tree', { thread_id, tree: thread.tree })
  },
  edit({ thread_id, parent, message }) {
    let thread = update_thread(thread_id, (thread) => {
      handle(() => {
        thread.tree[parent].focus = nil
      })

      append_message(thread, message)
    })

    broadcast('set_thread', { thread_id, thread })
  },
  modify({ thread_id, message_id, message }) {
    let thread = update_thread(thread_id, (thread) => {
      thread.messages[message_id] = message
    })

    broadcast('set_thread', { thread_id, thread })
  },
}

function set_thread_active(thread_id: id, is_active: boolean) {
  broadcast('set_active', { thread_id, is_active })
}

function finish_generation_error(thread_id: id, message_id: id, error: any) {
  let message = update_thread(thread_id, (thread) => {
    let current = thread.messages[message_id]
    thread.messages[message_id] = {
      ...current,
      error,
      end_time: monotonic(),
    }
  }).messages[message_id]
  broadcast('finish_message', { thread_id, message_id, message })
}

