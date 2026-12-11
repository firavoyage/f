// automation crud.

import { randomUUID } from 'node:crypto'
import { save_automations, state } from 'backend/state'

export function create_automation(
  payload: { automation?: Partial<automation>; automation_id?: id } = {},
) {
  let id = payload.automation_id ?? randomUUID()
  let now = Date.now()

  state.automations[id] = {
    id,
    name: 'automation',
    created_at: now,
    updated_at: now,
    prompt: '',
    ...payload.automation,
  }

  save_automations()
  return id
}

export function update_automation(payload: {
  automation_id: id
  automation: Partial<automation> | ((automation: automation) => any)
}) {
  let automation = state.automations[payload.automation_id]
  if (!automation) return

  let update = payload.automation
  let updated: automation

  if (typeof update == 'function') {
    let result = update(automation)
    updated = result === undefined ? automation : result
  } else {
    updated = { ...automation, ...update }
  }

  updated.id = payload.automation_id
  updated.updated_at = Date.now()
  state.automations[payload.automation_id] = updated
  save_automations()

  return updated
}

export function read_automation(payload: { automation_id: id }) {
  return state.automations[payload.automation_id]
}

export function list_automation() {
  return Object.values(state.automations)
}
