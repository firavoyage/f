// websocket request, response, and broadcast handling.

import { randomUUID } from 'node:crypto'
import { auth } from 'backend/auth'
import { state } from 'backend/state'
import { receive_broadcast } from 'backend/sync'

type proxy_request = {
  client: ws_client
  request: id
}

let { parse, stringify } = JSON
let proxy_requests: Record<id, proxy_request> = {}

export function register_client(
  send: (data: string) => any,
  options: { machine_id?: id; is_remote?: boolean; user_id?: id } = {},
) {
  let client: ws_client = {
    id: randomUUID(),
    machine_id: options.machine_id,
    user_id: options.user_id,
    send,
  }

  if (options.is_remote && options.machine_id) {
    state.remotes[options.machine_id] = client
  } else {
    state.clients.add(client)
  }

  return client
}

export function unregister_client(client?: ws_client) {
  if (!client) return

  state.clients.delete(client)

  for (let [machine_id, remote] of Object.entries(state.remotes)) {
    if (remote == client) delete state.remotes[machine_id]
  }

  for (let subscribers of Object.values(state.subscribers)) {
    subscribers.delete(client)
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

  if (data.type == 'response') {
    let pending = proxy_requests[data.request]
    if (pending) {
      delete proxy_requests[data.request]
      let response: response_payload = {
        type: 'response',
        request: pending.request,
        payload: data.payload,
      }
      safe_send(pending.client, stringify(response))
    }
    return
  }

  if (data.type == 'broadcast') {
    receive_broadcast(data.action, data.payload, data.broadcast_id, client.machine_id)
    return
  }

  if (data.type != 'request') return

  let request = data as request_payload

  if (request.machine_id) {
    proxy(request, client)
    return
  }

  let response = await respond_request(request, client)
  safe_send(client, stringify(response))
}

export async function respond_request(request: request_payload, client: ws_client) {
  if (!auth(request.private_key)) {
    return {
      type: 'response',
      request: request.request,
      payload: { error: 'unauthorized' },
    } satisfies response_payload
  }

  let payload: any

  try {
    payload = await run_action(request.action, request.payload, client)
  } catch (error) {
    payload = { error: String(error) }
  }

  return {
    type: 'response',
    request: request.request,
    payload,
  } satisfies response_payload
}

export function run_action(action: action, payload: any, client?: ws_client) {
  let handler = state.actions[action]
  if (!handler) return
  return handler(payload, client)
}

function proxy(request: request_payload, client: ws_client) {
  let remote = state.remotes[request.machine_id!]
  if (!remote) {
    let response: response_payload = {
      type: 'response',
      request: request.request,
      payload: { error: `remote ${request.machine_id} is not connected` },
    }
    safe_send(client, stringify(response))
    return
  }

  let proxy_id = randomUUID()
  proxy_requests[proxy_id] = { client, request: request.request }

  safe_send(remote, stringify({ ...request, request: proxy_id, machine_id: undefined }))
}

function safe_send(client: ws_client, data: string) {
  try {
    client.send(data)
  } catch {}
}
