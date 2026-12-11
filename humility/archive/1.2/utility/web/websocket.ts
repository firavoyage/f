// websocket client, connect once and perform actions.

let { stringify, parse } = JSON

let default_endpoint = `${location.protocol == 'https:' ? 'wss' : 'ws'}://${location.host}/api/ws`
let default_retry_delay = 1000
let default_max_jitter = 0
let default_action_timeout = 120000

type connect_options = {
  endpoint?: string
  retry_delay?: number
  max_jitter?: number
}

type broadcast_handlers = Record<string, (payload: any) => void>

let socket: WebSocket | undefined
let pending_actions: Set<() => void> = new Set()
let pending_requests: Record<id, (payload: any) => void> = {}
let handlers: broadcast_handlers = {}

export function connect(new_handlers: broadcast_handlers, options: connect_options = {}) {
  let {
    endpoint = default_endpoint,
    retry_delay = default_retry_delay,
    max_jitter = default_max_jitter,
  } = options

  handlers = new_handlers
  socket = new WebSocket(endpoint)

  socket.onopen = () => {
    for (let action of pending_actions) action()
    pending_actions = new Set()
  }

  socket.onmessage = receive

  socket.onclose = () => {
    let delay = retry_delay + Math.random() * max_jitter
    setTimeout(() => connect(new_handlers, options), delay)
  }
}

export function perform(
  action: action,
  payload?: object,
  timeout = default_action_timeout,
  request: id = random_id(),
): Promise<any> {
  return new Promise((resolve, reject) => {
    pending_requests[request] = resolve

    if (socket?.readyState == WebSocket.OPEN) {
      send(action, payload, request)
    } else {
      pending_actions.add(() => send(action, payload, request))
    }

    setTimeout(() => {
      delete pending_requests[request]
      reject(new Error(`response for action ${action} should arrive within ${timeout}ms`))
    }, timeout)
  })
}

function receive(e: MessageEvent) {
  let data = parse(e.data)

  if (data.type == 'response') {
    pending_requests[data.request]?.(data.payload)
    delete pending_requests[data.request]
    return
  }

  if (data.type == 'broadcast') {
    let handler = handlers[data.action]

    if (!handler) {
      console.warn(`handler for broadcast ${data.action} should exist`)
      return
    }

    handler(data.payload)
  }
}

function send(action: action, payload: any, request: id) {
  let message: request_payload = {
    type: 'request',
    request,
    action,
    payload,
  }

  socket?.send(stringify(message))
}

function random_id() {
  return crypto.randomUUID()
}
