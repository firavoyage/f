// apply broadcasts received from remotes.

import { run_action } from 'backend/respond'

export function receive_broadcast(action: action, payload: any, machine_id?: id) {
  let merged = payload && typeof payload == 'object' ? { ...payload, machine_id } : payload
  return run_action(action, merged)
}
