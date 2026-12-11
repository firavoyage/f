// an in process websocket client used by local tests.

import { randomUUID } from 'node:crypto'
import { handle_message, register_client, unregister_client } from 'backend/respond'

type local_options = {
  handlers?: Record<string, (payload: any) => void>
  machine_id?: id
  is_remote?: boolean
  user_id?: id
  timeout?: number
}

let { parse, stringify } = JSON

export function create_local_client(options: local_options = {}) {
  let handlers = options.handlers ?? {}
  let timeout = options.timeout ?? 2000
  let pending: Record<id, { resolve: (payload: any) => void; reject: (error: any) => void }> = {}

  let client = register_client(
    (data) => {
      let message = parse(data)

      if (message.type == 'response') {
        let request = pending[message.request]
        if (!request) return
        delete pending[message.request]
        request.resolve(message.payload)
        return
      }

      if (message.type == 'broadcast') {
        handlers[message.action]?.(message.payload)
      }
    },
    options,
  )

  function perform(action: action, payload?: any): Promise<any> {
    return new Promise((resolve, reject) => {
      let request = randomUUID()
      pending[request] = { resolve, reject }

      setTimeout(() => {
        if (!pending[request]) return
        delete pending[request]
        reject(new Error(`no response for ${action}`))
      }, timeout)

      let request_payload: request_payload = {
        type: 'request',
        request,
        action,
        payload,
      }

      handle_message(stringify(request_payload), client)
    })
  }

  function close() {
    unregister_client(client)
    for (let request of Object.values(pending)) {
      request.reject(new Error('client closed'))
    }
    pending = {}
  }

  return { client, perform, close, handlers }
}
