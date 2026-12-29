// backend websocket state, actions, and broadcasts.

import { randomUUID } from 'node:crypto'
import { actions } from 'backend/action'
import { broadcasts } from 'backend/broadcast'
export { broadcasts }
export { actions }

let { parse, stringify } = JSON

export type ws_client = {
  id: string
  machine_id?: string
  send: (data: string) => any
}

let clients: Set<ws_client> = new Set()
let remotes: Record<string, ws_client> = {}
let processed_broadcasts: Set<string> = new Set()
let broadcast_origins: Record<string, string> = {}


export function register_client(
  send: (data: string) => any,
  options: { machine_id?: string; is_remote?: boolean } = {},
) {
  let client: ws_client = {
    id: randomUUID(),
    machine_id: options.machine_id,
    send,
  }

  if (options.is_remote && options.machine_id) {
    remotes[options.machine_id] = client
  } else {
    clients.add(client)
  }

  return client
}

export function unregister_client(client?: ws_client) {
  if (!client) return

  clients.delete(client)

  for (let [remote_id, remote] of Object.entries(remotes)) {
    if (remote == client) delete remotes[remote_id]
  }
}

export async function handle_message(raw: string, client?: ws_client) {
  if (!client) return

  let data: any
  try {
    data = parse(raw)
  } catch {
    return
  }

  if (data.type == 'broadcast') {
    receive_broadcast(
      data.action,
      data.payload,
      data.broadcast_id,
      client.machine_id,
    )
    return
  }

  if (data.type != 'request') return

  let payload: any
  try {
    payload = await perform(data.action, data.payload)
  } catch (error) {
    payload = { error: String(error) }
  }

  safe_send(
    client,
    stringify({ type: 'response', request: data.request, payload }),
  )
}

// generate a broadcast id, then run the action with it
export function perform(action: string, payload: any) {
  let handler = actions[action]
  if (!handler) {
    console.warn(`handler for action ${action} should exist`)
    return
  }
  return handler(payload, randomUUID())
}

// apply locally first, then forward to clients and remotes except the origin
export function broadcast(
  action: string,
  payload: any,
  broadcast_id: string,
  machine_id?: string,
) {
  receive_broadcast(action, payload, broadcast_id, machine_id)

  let origin = broadcast_origins[broadcast_id]
  let data = stringify({ type: 'broadcast', action, payload, broadcast_id })

  for (let [remote_id, remote] of Object.entries(remotes)) {
    if (remote_id == origin) continue
    safe_send(remote, data)
  }

  for (let client of clients) {
    safe_send(client, data)
  }
}

// server originated push, sent to every client and remote.
export function push(action: string, payload: any) {
  let data = stringify({ type: 'broadcast', action, payload })

  for (let remote of Object.values(remotes)) safe_send(remote, data)
  for (let client of clients) safe_send(client, data)
}

export function receive_broadcast(
  action: string,
  payload: any,
  broadcast_id: string,
  machine_id?: string,
) {
  if (processed_broadcasts.has(broadcast_id)) return

  processed_broadcasts.add(broadcast_id)
  if (machine_id) broadcast_origins[broadcast_id] = machine_id

  let handler = broadcasts[action]

  if (!handler) {
    console.warn(`handler for broadcast ${action} should exist`)
    return
  }

  return handler(payload)
}

function safe_send(client: ws_client, data: string) {
  try {
    client.send(data)
  } catch {}
}
