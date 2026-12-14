// pending actions, queued per thread and event, triggered at rest points.

import { randomUUID } from 'node:crypto'
import { run_action } from 'backend/respond'
import { state } from 'backend/state'

type pending_request = { action: action; payload?: any } | request_payload

// fire immediately when the thread is rested, otherwise queue under the event.
export async function create_pending_action(payload: {
  thread_id: id
  event: string
  request: pending_request
  machine_id?: id
}) {
  let request = normalize_request(payload.request)

  if (!state.is_active[payload.thread_id]) {
    return run_action(request.action, request.payload)
  }

  let events = (state.pending_actions[payload.thread_id] ??= {})
  ;(events[payload.event] ??= []).push(request)

  return true
}

// take all pending for the event, replace with [], and call sequentially.
export async function trigger_pending_actions(payload: { thread_id: id; event: string }) {
  let events = state.pending_actions[payload.thread_id]
  if (!events) return

  let requests = events[payload.event] ?? []
  events[payload.event] = []

  let results: any[] = []
  for (let request of requests) {
    results.push(await run_action(request.action, request.payload))
  }

  return results
}

function normalize_request(request: pending_request): request_payload {
  if ((request as request_payload).type == 'request') return request as request_payload

  let bare = request as { action: action; payload?: any }
  return {
    type: 'request',
    request: randomUUID(),
    action: bare.action,
    payload: bare.payload,
  }
}
