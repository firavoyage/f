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
import { resolve_model_config, generate_stream_openai, generate_stream_openai_mock } from 'utility/generate'
import { get_model_list, record_model_usage } from 'utility/model_list'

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
  send({ thread_id, message }) {
    let thread = update_thread(thread_id, (thread) => {
      append_message(thread, message)
    })

    broadcast('set_thread', { thread_id, thread })
  },
  generate({ thread_id, model }) {
    let message_id = random_id()

    let context = build_context(read_thread(thread_id))
    let model_config = resolve_model_config(model)

    let thread = update_thread(thread_id, (thread) => {
      append_message(
        thread,
        {
          role: 'assistant',
          content: '',
          reasoning: '',
        },
        message_id,
      )
    })

    broadcast('set_thread', { thread_id, thread })

    let generation = handle(() =>
      generate_stream_openai(
        {
          messages: context,
          ...model_config,
        },
        (delta) => {
          const { content, reasoning } = delta

          mutate_thread(thread_id, (thread) => {
            thread.messages[message_id].content += content
            thread.messages[message_id].reasoning += reasoning
          })

          broadcast('append_message', { thread_id, message_id, delta })
        },
        (message) => {
          record_model_usage(model_config.model, message.perf)
          update_thread(thread_id, (thread) => {
            thread.messages[message_id] = message
          })

          broadcast('finish_message', { thread_id, message_id, message })
        },
      ),
    )

    if (is_error(generation)) {
      let message = thread.messages[message_id]

      message.error = generation

      broadcast('finish_message', { thread_id, message_id, message })
    }
  },
  list() {
    return thread_index
  },
  hide,
  call_tool() {
    // todo
  },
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
