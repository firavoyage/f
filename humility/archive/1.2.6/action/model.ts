// model index, fetched from openrouter and cached.

import { broadcast_all, save_model_index, state } from 'backend/state'

let openrouter_models_url = 'https://openrouter.ai/api/v1/models'

export async function read_model_index(payload: { machine_id?: id } = {}) {
  if (state.model_index.length) {
    broadcast_all('update_model_index', { model_index: state.model_index }, payload.machine_id)
    return
  }

  try {
    let response = await fetch(openrouter_models_url)
    let data = await response.json()
    state.model_index = (data.data ?? []).map(to_model_info)
    save_model_index()
  } catch {}

  broadcast_all('update_model_index', { model_index: state.model_index }, payload.machine_id)

  await fetch_model_details()
  save_model_index()
  broadcast_all('update_model_index', { model_index: state.model_index }, payload.machine_id)
}

async function fetch_model_details() {
  for (let model of state.model_index) {
    try {
      let response = await fetch(`https://openrouter.ai/api/v1/models/${model.id}/endpoints`)
      let data = await response.json()
      let stats = data.data?.endpoints?.[0]?.stats

      if (stats) {
        model.speed = {
          time_to_first_token: stats.time_to_first_token,
          tokens_per_second: stats.tokens_per_second,
        }
      }
    } catch {}
  }
}

export function update_model_index(payload: { model_index: model_index; machine_id?: id }) {
  state.model_index = payload.model_index
  save_model_index()
  return state.model_index
}

function to_model_info(model: any): model_info {
  return {
    id: model.id,
    name: model.name ?? model.id,
    popularity: model.created,
    price: {
      input: Number(model.pricing?.prompt ?? 0),
      output: Number(model.pricing?.completion ?? 0),
    },
    capabilities: { input: model.architecture?.input_modalities },
  }
}
