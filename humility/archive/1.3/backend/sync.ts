// apply broadcasts received from remotes.

import { run_action } from 'backend/respond'
import { state } from 'backend/state'

export function receive_broadcast(action: action, payload: any, broadcast_id: id, machine_id?: id) {
  if (state.sent_broadcasts.has(broadcast_id)) return
  if (state.received_broadcasts[broadcast_id] != undefined) return

  if (machine_id) state.received_broadcasts[broadcast_id] = machine_id

  let merged = payload && typeof payload == 'object' ? { ...payload, machine_id } : payload
  return run_action(action, merged)
}
