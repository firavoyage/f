// thread and message actions.

import { randomUUID } from 'node:crypto'
import { parse } from 'yaml'
import { read } from 'utility/file'
import { build_context, build_path } from 'utility/thread'
import { generate_openai_stream } from 'utility/generate'
import { env_file } from 'action/path'
import {
  broadcast_all,
  broadcast_thread,
  load_thread,
  log_thread,
  save_thread,
  save_thread_index,
  state,
} from 'backend/state'

let { stringify } = JSON

export function create_thread(
  payload: {
    thread?: thread
    info?: Partial<thread_info>
    thread_id?: id
    machine_id?: id
  } = {},
) {
  let thread_id = payload.thread_id ?? randomUUID()
  let thread = payload.thread ?? create_thread_template()
  let info = create_thread_info(payload.info)

  state.threads[thread_id] = thread
  state.thread_index[thread_id] = info

  save_thread(thread_id)
  save_thread_index()
  log_thread(thread_id, 'create_thread', payload)
  broadcast_all('update_thread_info', { thread_id, thread_info: info }, payload.machine_id)

  return thread_id
}

export function update_thread(payload: {
  thread_id: id
  thread: thread
  machine_id?: id
}) {
  let { thread_id, thread } = payload
  state.threads[thread_id] = thread
  touch_thread_info(thread_id)
  save_thread(thread_id)
  log_thread(thread_id, 'update_thread', payload)

  broadcast_thread(thread_id, 'update_thread', { thread_id, thread }, payload.machine_id)

  return thread
}

export function update_thread_info(payload: {
  thread_id: id
  thread_info: thread_info
  machine_id?: id
}) {
  let { thread_id, thread_info } = payload
  state.thread_index[thread_id] = { ...thread_info, updated_at: Date.now() }
  save_thread_index()
  log_thread(thread_id, 'update_thread_info', payload)

  broadcast_all(
    'update_thread_info',
    { thread_id, thread_info: state.thread_index[thread_id] },
    payload.machine_id,
  )

  return state.thread_index[thread_id]
}

export function update_tree(payload: { thread_id: id; tree: thread['tree']; machine_id?: id }) {
  let { thread_id, tree } = payload
  let thread = get_thread(thread_id)
  if (!thread) return

  thread.tree = tree
  touch_thread_info(thread_id)
  save_thread(thread_id)
  save_thread_index()
  log_thread(thread_id, 'update_tree', payload)

  broadcast_thread(thread_id, 'update_tree', { thread_id, tree }, payload.machine_id)
  broadcast_all(
    'update_thread_info',
    { thread_id, thread_info: state.thread_index[thread_id] },
    payload.machine_id,
  )

  return tree
}

export function create_message(payload: {
  thread_id: id
  message?: message
  message_id?: id
  content?: string
  role?: role
  parent_id?: node
  machine_id?: id
}) {
  let thread = get_thread(payload.thread_id)
  if (!thread) return

  let message_id = payload.message_id ?? randomUUID()
  let parent_id = payload.parent_id ?? build_path(thread).at(-1) ?? 0
  let message = normalize_message(
    payload.message ?? { content: payload.content ?? '', role: payload.role ?? 'user' },
  )

  thread.messages[message_id] = message
  ensure_node(thread, parent_id)
  ensure_node(thread, message_id)

  let parent = thread.tree[parent_id]
  if (!parent.children.includes(message_id)) parent.children.push(message_id)
  parent.focus = message_id

  touch_thread_info(payload.thread_id)
  save_thread(payload.thread_id)
  save_thread_index()
  log_thread(payload.thread_id, 'create_message', payload)

  broadcast_thread(
    payload.thread_id,
    'update_message',
    { thread_id: payload.thread_id, message_id, message },
    payload.machine_id,
  )
  broadcast_thread(
    payload.thread_id,
    'update_tree',
    { thread_id: payload.thread_id, tree: thread.tree },
    payload.machine_id,
  )
  broadcast_all(
    'update_thread_info',
    { thread_id: payload.thread_id, thread_info: state.thread_index[payload.thread_id] },
    payload.machine_id,
  )

  return message_id
}

export function append_message(payload: {
  thread_id: id
  message_id: id
  delta: Record<string, string>
  machine_id?: id
}) {
  let thread = get_thread(payload.thread_id)
  let message = thread?.messages[payload.message_id]
  if (!thread || !message) return

  let target = message as Record<string, any>

  for (let [key, value] of Object.entries(payload.delta)) {
    if (typeof target[key] != 'string') target[key] = ''
    target[key] += value
  }

  touch_thread_info(payload.thread_id)
  save_thread(payload.thread_id)
  log_thread(payload.thread_id, 'append_message', payload)

  broadcast_thread(
    payload.thread_id,
    'append_message',
    { thread_id: payload.thread_id, message_id: payload.message_id, delta: payload.delta },
    payload.machine_id,
  )

  return message
}

export function update_message(payload: {
  thread_id: id
  message_id: id
  update: any
  machine_id?: id
}) {
  let thread = get_thread(payload.thread_id)
  let message = thread?.messages[payload.message_id]
  if (!thread || !message) return

  let updated = apply_update(message, payload.update)
  thread.messages[payload.message_id] = updated

  touch_thread_info(payload.thread_id)
  save_thread(payload.thread_id)
  log_thread(payload.thread_id, 'update_message', payload)

  broadcast_thread(
    payload.thread_id,
    'update_message',
    { thread_id: payload.thread_id, message_id: payload.message_id, message: updated },
    payload.machine_id,
  )

  return updated
}

export function set_thread_active(payload: {
  thread_id: id
  is_active: boolean
  machine_id?: id
}) {
  state.is_active[payload.thread_id] = payload.is_active

  broadcast_thread(
    payload.thread_id,
    'set_thread_active',
    { thread_id: payload.thread_id, is_active: payload.is_active },
    payload.machine_id,
  )

  return payload.is_active
}

export function subscribe(payload: { thread_id: id; client?: ws_client }, client?: ws_client) {
  let target = payload.client ?? client
  if (!target) return false

  let subscribers = (state.subscribers[payload.thread_id] ??= new Set())
  subscribers.add(target)

  return true
}

export function unsubscribe(payload: { thread_id: id; client?: ws_client }, client?: ws_client) {
  let target = payload.client ?? client
  if (!target) return false

  state.subscribers[payload.thread_id]?.delete(target)

  return true
}

export function read_thread_index(payload: { user_id?: id } = {}) {
  if (!payload.user_id) return state.thread_index

  let result: thread_index = {}

  for (let [thread_id, info] of Object.entries(state.thread_index)) {
    if (info.user_id == payload.user_id) result[thread_id] = info
  }

  return result
}

export function read_thread(payload: { thread_id: id }) {
  return get_thread(payload.thread_id)
}

export function rename_thread(payload: { thread_id: id; title: string; machine_id?: id }) {
  return change_thread_info(payload, (info) => {
    info.title = payload.title
  })
}

export function move_thread(payload: { thread_id: id; folder: string; machine_id?: id }) {
  return change_thread_info(payload, (info) => {
    info.folder = payload.folder
  })
}

export function pin_thread(payload: { thread_id: id; machine_id?: id }) {
  return change_thread_info(payload, (info) => {
    info.status = add_status(info.status, 'pinned')
  })
}

export function archive_thread(payload: { thread_id: id; machine_id?: id }) {
  return change_thread_info(payload, (info) => {
    info.status = add_status(info.status, 'archived')
  })
}

export function delete_thread(payload: { thread_id: id; machine_id?: id }) {
  return change_thread_info(payload, (info) => {
    info.status = add_status(info.status, 'deleted')
  })
}

export function branch_thread(payload: {
  thread_id: id
  last_message_id: node
  machine_id?: id
}) {
  let thread = get_thread(payload.thread_id)
  if (!thread) return

  let copy = structuredClone(thread)
  ensure_node(copy, payload.last_message_id)
  copy.tree[payload.last_message_id].children = []
  delete copy.tree[payload.last_message_id].focus

  let info = state.thread_index[payload.thread_id]
  let thread_id = create_thread({
    thread: copy,
    info: {
      ...info,
      title: `${info?.title ?? 'untitled'} (branch)`,
      parent_id: payload.thread_id,
      updated_at: Date.now(),
    },
    machine_id: payload.machine_id,
  })

  return thread_id
}

export async function generate_reply(payload: {
  thread_id: id
  parent_id?: node
  machine_id?: id
  depth?: number
}) {
  let thread = get_thread(payload.thread_id)
  if (!thread) return

  let parent_id = payload.parent_id ?? thread.tree[0]?.focus
  let message_id = create_message({
    thread_id: payload.thread_id,
    parent_id,
    message: {
      type: 'message',
      role: 'assistant',
      content: '',
      created_at: Date.now(),
      model: thread.options?.model,
    },
    machine_id: payload.machine_id,
  })

  if (!message_id) return

  let model = thread.options?.model ?? 'openai/gpt-4o-mini'
  let base_url = thread.options?.base_url ?? 'https://openrouter.ai/api'
  let key = read_env().openrouter ?? ''
  let messages = build_context(thread, parent_id)
  let tools = get_tool_schemas(thread.options?.tools)
  let partial: message = {
    type: 'message',
    role: 'assistant',
    content: '',
    reasoning: '',
    created_at: Date.now(),
    model,
  }
  let abort: generate_abort = {}

  state.is_active[payload.thread_id] = true
  set_thread_active({ thread_id: payload.thread_id, is_active: true, machine_id: payload.machine_id })

  let abort_fn = () => abort.current?.()
  let aborters = (state.thread_aborter[payload.thread_id] ??= new Set())
  aborters.add(abort_fn)

  let last_flush = 0
  let pending_content = ''
  let pending_reasoning = ''

  try {
    await generate_openai_stream(
      { base_url, key, model, messages, tools },
      {
        append(delta) {
          partial.content = (partial.content ?? '') + (delta.content ?? '')
          partial.reasoning = (partial.reasoning ?? '') + (delta.reasoning ?? '')
          pending_content += delta.content ?? ''
          pending_reasoning += delta.reasoning ?? ''

          let now = Date.now()
          if (now - last_flush < 100) return
          last_flush = now

          let message_delta: Record<string, string> = {}
          if (pending_content) message_delta.content = pending_content
          if (pending_reasoning) message_delta.reasoning = pending_reasoning
          pending_content = ''
          pending_reasoning = ''

          if (Object.keys(message_delta).length) {
            append_message({
              thread_id: payload.thread_id,
              message_id,
              delta: message_delta,
              machine_id: payload.machine_id,
            })
          }
        },
        finish(message) {
          update_message({
            thread_id: payload.thread_id,
            message_id,
            update: message,
            machine_id: payload.machine_id,
          })
        },
      },
      abort,
    )
  } catch (error) {
    update_message({
      thread_id: payload.thread_id,
      message_id,
      update: {
        ...partial,
        finished_at: Date.now(),
        error: is_abort(error) ? undefined : String(error),
        status: is_abort(error) ? 'aborted' : 'error',
      },
      machine_id: payload.machine_id,
    })
  } finally {
    aborters.delete(abort_fn)
    state.is_active[payload.thread_id] = false
    set_thread_active({
      thread_id: payload.thread_id,
      is_active: false,
      machine_id: payload.machine_id,
    })
  }

  return message_id
}

export async function call_tool(payload: {
  thread_id: id
  parent_id?: node
  name: string
  arguments?: string | Record<string, any>
  tool_call_id?: id
  machine_id?: id
}) {
  let thread = get_thread(payload.thread_id)
  if (!thread) return

  let arguments_string =
    typeof payload.arguments == 'string'
      ? payload.arguments
      : stringify(payload.arguments ?? {})
  let message_id = create_message({
    thread_id: payload.thread_id,
    parent_id: payload.parent_id,
    message: {
      type: 'message',
      role: 'tool',
      name: payload.name,
      arguments: arguments_string,
      tool_call_id: payload.tool_call_id,
      content: '',
      created_at: Date.now(),
    },
    machine_id: payload.machine_id,
  })

  if (!message_id) return

  let tool = state.tools[payload.name]
  let content = ''
  let error: string | undefined

  if (!tool) {
    error = `tool ${payload.name} does not exist`
  } else {
    let arguments_: any

    try {
      arguments_ = arguments_string ? JSON.parse(arguments_string) : {}
    } catch (parse_error) {
      arguments_ = {}
      error = String(parse_error)
    }

    if (!error) {
      try {
        let result = await tool.call(arguments_, { thread_id: payload.thread_id })
        content = typeof result == 'string' ? result : stringify(result ?? null)
      } catch (call_error) {
        error = String(call_error)
      }
    }
  }

  update_message({
    thread_id: payload.thread_id,
    message_id,
    update: {
      ...thread.messages[message_id],
      content,
      error,
      finished_at: Date.now(),
      status: error ? 'error' : 'done',
    },
    machine_id: payload.machine_id,
  })

  return message_id
}

export async function generate_reply_with_tools(payload: {
  thread_id: id
  parent_id?: node
  machine_id?: id
  depth?: number
}) {
  let depth = payload.depth ?? 0
  if (depth > 20) return

  let parent_id = payload.parent_id
  let last_message_id: id | undefined

  while (true) {
    let message_id = await generate_reply({
      thread_id: payload.thread_id,
      parent_id,
      machine_id: payload.machine_id,
    })

    if (!message_id) break

    let message = get_thread(payload.thread_id)?.messages[message_id]
    if (!message?.tool_calls?.length) {
      last_message_id = message_id
      break
    }

    for (let tool_call of message.tool_calls) {
      let tool_message_id = await call_tool({
        thread_id: payload.thread_id,
        parent_id: message_id,
        name: tool_call.name,
        arguments: tool_call.arguments,
        tool_call_id: tool_call.id,
        machine_id: payload.machine_id,
      })

      if (tool_message_id) last_message_id = tool_message_id
    }

    parent_id = last_message_id
  }

  let steered = state.pending_steer[payload.thread_id] ?? []
  state.pending_steer[payload.thread_id] = []

  if (steered.length) {
    let steer_parent: id | undefined

    for (let message of steered) {
      steer_parent = create_message({
        thread_id: payload.thread_id,
        parent_id: steer_parent ?? last_message_id,
        message,
        machine_id: payload.machine_id,
      })
    }

    return generate_reply_with_tools({
      thread_id: payload.thread_id,
      parent_id: steer_parent,
      machine_id: payload.machine_id,
      depth: depth + 1,
    })
  }

  return last_message_id
}

export async function send_message(payload: {
  thread_id: id
  message?: message
  content?: string
  parent_id?: node
  machine_id?: id
}) {
  let message = normalize_message(
    payload.message ?? {
      role: 'user',
      content: payload.content ?? '',
    },
  )

  let message_id = create_message({
    thread_id: payload.thread_id,
    parent_id: payload.parent_id,
    message,
    machine_id: payload.machine_id,
  })

  if (!message_id) return

  if (!state.is_active[payload.thread_id]) {
    await generate_reply_with_tools({
      thread_id: payload.thread_id,
      parent_id: message_id,
      machine_id: payload.machine_id,
    })
  }

  let queued = state.pending_queue[payload.thread_id] ?? []
  state.pending_queue[payload.thread_id] = []

  for (let queued_message of queued) {
    await send_message({
      thread_id: payload.thread_id,
      message: queued_message,
      machine_id: payload.machine_id,
    })
  }

  return message_id
}

export function focus_message(payload: { thread_id: id; message_id?: node; machine_id?: id }) {
  let thread = get_thread(payload.thread_id)
  if (!thread) return

  if (payload.message_id == undefined) {
    delete thread.tree[0].focus
  } else {
    ensure_node(thread, payload.message_id)
    let parent_id = find_parent(thread, payload.message_id) ?? 0
    ensure_node(thread, parent_id)
    thread.tree[parent_id].focus = payload.message_id
  }

  touch_thread_info(payload.thread_id)
  save_thread(payload.thread_id)
  log_thread(payload.thread_id, 'focus_message', payload)

  broadcast_thread(
    payload.thread_id,
    'update_tree',
    { thread_id: payload.thread_id, tree: thread.tree },
    payload.machine_id,
  )

  return payload.message_id
}

export function delete_message(payload: { thread_id: id; message_id: id; machine_id?: id }) {
  let thread = get_thread(payload.thread_id)
  if (!thread) return

  let parent_id = find_parent(thread, payload.message_id)
  if (parent_id != undefined) {
    let parent = thread.tree[parent_id]
    let index = parent.children.indexOf(payload.message_id)

    if (index >= 0) {
      parent.children.splice(index, 1)
      parent.focus = parent.children[Math.max(0, index - 1)]
      if (!parent.children.length) delete parent.focus
    }
  }

  remove_subtree(thread, payload.message_id)

  touch_thread_info(payload.thread_id)
  save_thread(payload.thread_id)
  log_thread(payload.thread_id, 'delete_message', payload)

  broadcast_thread(
    payload.thread_id,
    'update_tree',
    { thread_id: payload.thread_id, tree: thread.tree },
    payload.machine_id,
  )
  broadcast_thread(
    payload.thread_id,
    'update_message',
    { thread_id: payload.thread_id, message_id: payload.message_id, message: undefined },
    payload.machine_id,
  )

  return true
}

export async function edit_message(payload: {
  thread_id: id
  parent_message_id: node
  message: message | string
  machine_id?: id
}) {
  let thread = get_thread(payload.thread_id)
  if (!thread) return

  ensure_node(thread, payload.parent_message_id)
  delete thread.tree[payload.parent_message_id].focus
  save_thread(payload.thread_id)

  return send_message({
    thread_id: payload.thread_id,
    parent_id: payload.parent_message_id,
    message:
      typeof payload.message == 'string'
        ? { role: 'user', content: payload.message, created_at: Date.now(), type: 'message' }
        : payload.message,
    machine_id: payload.machine_id,
  })
}

export async function retry_reply(payload: {
  thread_id: id
  parent_message_id: node
  machine_id?: id
}) {
  let thread = get_thread(payload.thread_id)
  if (!thread) return

  ensure_node(thread, payload.parent_message_id)
  delete thread.tree[payload.parent_message_id].focus
  save_thread(payload.thread_id)

  return generate_reply_with_tools({
    thread_id: payload.thread_id,
    parent_id: payload.parent_message_id,
    machine_id: payload.machine_id,
  })
}

export function abort_thread(payload: { thread_id: id; machine_id?: id }) {
  for (let abort of state.thread_aborter[payload.thread_id] ?? []) {
    abort()
  }

  state.is_active[payload.thread_id] = false
  set_thread_active({
    thread_id: payload.thread_id,
    is_active: false,
    machine_id: payload.machine_id,
  })

  return true
}

export async function steer_message(payload: {
  thread_id: id
  message?: message
  content?: string
  machine_id?: id
}) {
  let message = normalize_message(
    payload.message ?? { role: 'user', content: payload.content ?? '' },
  )

  if (!state.is_active[payload.thread_id]) {
    return send_message({
      thread_id: payload.thread_id,
      message,
      machine_id: payload.machine_id,
    })
  }

  ;(state.pending_steer[payload.thread_id] ??= []).push(message)
  return message
}

export async function queue_message(payload: {
  thread_id: id
  message?: message
  content?: string
  machine_id?: id
}) {
  let message = normalize_message(
    payload.message ?? { role: 'user', content: payload.content ?? '' },
  )

  if (!state.is_active[payload.thread_id]) {
    return send_message({
      thread_id: payload.thread_id,
      message,
      machine_id: payload.machine_id,
    })
  }

  ;(state.pending_queue[payload.thread_id] ??= []).push(message)
  return message
}

export function create_thread_template(): thread {
  return {
    tree: { 0: { children: [] } },
    messages: {},
  }
}

export function create_thread_info(overrides: Partial<thread_info> = {}): thread_info {
  let now = Date.now()

  return {
    title: 'new chat',
    folder: '',
    type: 'chat',
    status: '',
    created_at: now,
    updated_at: now,
    ...overrides,
  }
}

function get_thread(thread_id: id) {
  return load_thread(thread_id)
}

function touch_thread_info(thread_id: id) {
  let info = state.thread_index[thread_id]
  if (info) info.updated_at = Date.now()
}

function change_thread_info(
  payload: { thread_id: id; machine_id?: id },
  change: (info: thread_info) => void,
) {
  let info = state.thread_index[payload.thread_id]
  if (!info) return

  change(info)
  info.updated_at = Date.now()
  save_thread_index()
  log_thread(payload.thread_id, 'update_thread_info', { thread_id: payload.thread_id })

  broadcast_all(
    'update_thread_info',
    { thread_id: payload.thread_id, thread_info: info },
    payload.machine_id,
  )

  return info
}

function normalize_message(message: Partial<message>): message {
  return {
    type: message.type ?? 'message',
    role: message.role ?? 'user',
    created_at: message.created_at ?? Date.now(),
    ...message,
  } as message
}

function ensure_node(thread: thread, node_id: node) {
  thread.tree[node_id] ??= { children: [] }
  return thread.tree[node_id]
}

function remove_subtree(thread: thread, node_id: node) {
  let node_state = thread.tree[node_id]
  if (!node_state) return

  for (let child of node_state.children) remove_subtree(thread, child)

  delete thread.tree[node_id]
  if (node_id != 0) delete thread.messages[node_id]
}

function find_parent(thread: thread, target: id): node | undefined {
  for (let [node_id, node_state] of Object.entries(thread.tree)) {
    if (node_state.children.includes(target)) return node_id == '0' ? 0 : node_id
  }
}

function add_status(status: string, token: string) {
  let tokens = new Set(status.split(/\s+/).filter(Boolean))
  tokens.add(token)
  return [...tokens].join(' ')
}

function get_tool_schemas(names?: string[]) {
  if (!names?.length) return

  let tools: tool_schema[] = []
  for (let name of names) {
    let tool = state.tools[name]
    if (tool) tools.push(tool.schema)
  }

  return tools.length ? tools : undefined
}

function read_env(): Record<string, string> {
  let content = read(env_file)

  try {
    return parse(content) ?? {}
  } catch {
    return {}
  }
}

function apply_update(current: message, update: any) {
  if (typeof update == 'function') {
    let result = update(current)
    return result === undefined ? current : result
  }

  return update
}

function is_abort(error: any) {
  return error?.name == 'AbortError' || String(error).includes('aborted')
}
