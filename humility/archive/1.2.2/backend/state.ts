// in memory backend state, loaded from disk when needed.

import { parse, stringify } from 'yaml'
import { append, does_exist, read, write } from 'utility/file'
import {
  automation_index_file,
  get_thread_file,
  get_thread_log_file,
  thread_index_file,
} from 'action/path'

type backend_state = {
  memory: boolean
  machine_id: id
  config: Record<string, any>
  clients: Set<ws_client>
  remotes: Record<id, ws_client>
  subscribers: Record<id, Set<ws_client>>
  thread_index: thread_index
  threads: Record<id, thread>
  is_active: Record<id, boolean>
  thread_aborter: Record<id, Set<() => void>>
  pending_steer: Record<id, message[]>
  pending_queue: Record<id, message[]>
  tools: Record<string, tool>
  actions: Record<string, (payload: any, client?: ws_client) => any>
  automations: Record<id, automation>
  objects: Record<string, string>
  object_info: Record<string, object_info>
}

let { parse: parse_json, stringify: stringify_json } = JSON

export let state: backend_state = {
  memory: false,
  machine_id: '',
  config: {},
  clients: new Set(),
  remotes: {},
  subscribers: {},
  thread_index: {},
  threads: {},
  is_active: {},
  thread_aborter: {},
  pending_steer: {},
  pending_queue: {},
  tools: {},
  actions: {},
  automations: {},
  objects: {},
  object_info: {},
}

export function reset_state({ memory = true }: { memory?: boolean } = {}) {
  state.clients = new Set()
  state.remotes = {}
  state.subscribers = {}
  state.thread_index = {}
  state.threads = {}
  state.is_active = {}
  state.thread_aborter = {}
  state.pending_steer = {}
  state.pending_queue = {}
  state.tools = {}
  state.actions = {}
  state.automations = {}
  state.objects = {}
  state.object_info = {}
  state.memory = memory

  if (!memory) load_state()
}

export function load_state() {
  state.thread_index = read_yaml(thread_index_file, {})
  state.automations = read_yaml(automation_index_file, {})
  state.threads = {}

  for (let thread_id of Object.keys(state.thread_index)) {
    let thread = load_thread(thread_id)
    if (thread) state.threads[thread_id] = thread
  }
}

export function load_thread(thread_id: id) {
  if (state.threads[thread_id]) return state.threads[thread_id]

  let file = get_thread_file(thread_id)
  if (!does_exist(file)) return

  let thread = read_yaml<thread>(file, undefined as any)
  if (thread) state.threads[thread_id] = thread
  return thread
}

export function save_thread(thread_id: id) {
  if (state.memory) return
  let thread = state.threads[thread_id]
  if (!thread) return
  write(get_thread_file(thread_id), stringify(thread))
}

export function save_thread_index() {
  if (state.memory) return
  write(thread_index_file, stringify(state.thread_index))
}

export function save_automations() {
  if (state.memory) return
  write(automation_index_file, stringify(state.automations))
}

export function log_thread(thread_id: id, action: action, payload: any) {
  if (state.memory) return
  let event: event = { action, created_at: Date.now(), payload }
  append(get_thread_log_file(thread_id), `${stringify_json(event)}\n`)
}

export function broadcast_all(action: action, payload: any, machine_id?: id) {
  let clients = new Set<ws_client>(state.clients)

  for (let [remote_id, client] of Object.entries(state.remotes)) {
    if (remote_id != machine_id) clients.add(client)
  }

  broadcast_clients(clients, action, payload)
}

export function broadcast_thread(
  thread_id: id,
  action: action,
  payload: any,
  machine_id?: id,
) {
  let clients = new Set<ws_client>()

  for (let client of state.subscribers[thread_id] ?? []) {
    if (client.machine_id == undefined || client.machine_id != machine_id) clients.add(client)
  }

  broadcast_clients(clients, action, payload)
}

function broadcast_clients(clients: Set<ws_client>, action: action, payload: any) {
  let message: broadcast_payload = { type: 'broadcast', action, payload }

  for (let client of clients) {
    try {
      client.send(stringify_json(message))
    } catch {}
  }
}

function read_yaml<T>(file: string, fallback: T): T {
  let content = read(file)

  try {
    return (parse(content) ?? fallback) as T
  } catch {
    return fallback
  }
}
