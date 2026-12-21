import { append_thread_log, append_server_log } from 'backend/log'
import { actions, non_mutative_actions, subscribers } from 'backend/actions'
import { random_id } from 'lib/random'

const { parse, stringify } = JSON

type request = {
  type: 'request'
  request: id
  action: action
  payload: any
}

type response = {
  type: 'response'
  request: id
  payload: any
}

type broadcast = {
  type: 'broadcast'
  event: event
  payload: any
}

// client <-> client id
export let client_ids = dict()
export let clients = set()

export const websocket = {
  onOpen(e, client) {
    let client_id = random_id()

    log(`Client ${client_id} connected`)
    append_server_log(`Client ${client_id} connected`)

    client_ids.set(client, client_id)
    clients.add(client)
  },

  async onMessage(e, client) {
    const { request, action, payload }: request = parse(e.data)

    log(action, payload)
    append_server_log(action, payload)

    if (has(payload, 'thread_id') && !has(non_mutative_actions, action)) {
      append_thread_log(payload.thread_id, action, payload)
    }

    if (action == 'subscribe' || action == 'unsubscribe') {
      payload.client = client
    }

    if (!has(actions, action)) {
      warn(`action ${action} should be handled`)
      return
    }

    respond(request, await actions[action](payload), client)
  },

  onClose(e, client) {
    let client_id = client_ids.get(client)

    log(`Client ${client_id} disconnected`)
    append_server_log(`Client ${client_id} disconnected`)

    clients.delete(client)
    client_ids.delete(client)
  },
}

function respond(request: id, payload: any, client: WebSocket) {
  append_server_log('respond', payload)

  client?.send?.(
    stringify({
      type: 'response',
      request,
      payload,
    }),
  )
}

export function broadcast(
  event: event,
  payload: Record<Key, any> & {
    thread_id: id
  },
  clients?: WebSocket | Set<WebSocket> | WebSocket[],
): void

export function broadcast(
  event: event,
  payload: object,
  clients: WebSocket | Set<WebSocket> | WebSocket[],
): void

export function broadcast(
  event: event,
  payload: any,
  clients?: WebSocket | Set<WebSocket> | WebSocket[],
) {
  append_server_log(`broadcast ${event}`, payload)

  if (is(clients, 'absent')) {
    const { thread_id } = payload

    if (is(thread_id, 'absent')) {
      warn('to broadcast, at least one of thread_id or clients should be given')
      return
    }

    clients = subscribers[thread_id]
  }

  clients = array(clients)

  map(clients, (client) => {
    client?.send?.(
      stringify({
        type: 'broadcast',
        event,
        payload,
      }),
    )
  })
}
