// user settings, synced and persisted on backend.

import { broadcast_all, save_settings, state } from 'backend/state'

export function read_settings() {
  return state.settings
}

export function update_settings(payload: {
  settings: Record<string, any>
  machine_id?: id
}) {
  state.settings = { ...state.settings, ...payload.settings }
  save_settings()

  broadcast_all('update_settings', { settings: state.settings }, payload.machine_id)

  return state.settings
}
