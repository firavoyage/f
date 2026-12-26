// websocket client, connect and perform actions with auto reconnect.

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
let pending_requests: Record<string, (payload: any) => void> = {}
let handlers: broadcast_handlers = {}
let options: connect_options = {}

// endpoint may change, so calling again replaces the socket and its reconnect
export function connect(
  new_handlers: broadcast_handlers = handlers,
  new_options: connect_options = options,
) {
  handlers = new_handlers
  options = new_options

  open()
}

function open() {
  let current = new WebSocket(options.endpoint ?? default_endpoint)
  socket = current

  current.onopen = () => {
    for (let action of pending_actions) action()
    pending_actions = new Set()
  }

  current.onmessage = receive

  current.onclose = () => {
    if (socket != current) return

    let delay =
      (options.retry_delay ?? default_retry_delay) +
      Math.random() * (options.max_jitter ?? default_max_jitter)

    setTimeout(open, delay)
  }
}

// no request id on params, generated internally
export function perform(
  action: string,
  payload?: any,
  timeout = default_action_timeout,
): Promise<any> {
  let request = crypto.randomUUID()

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

function send(action: string, payload: any, request: string) {
  socket?.send(stringify({ type: 'request', request, action, payload }))
}
