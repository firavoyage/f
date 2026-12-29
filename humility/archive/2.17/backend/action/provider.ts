// provider actions, fetch model lists from an openai compatible endpoint.

import { preferences } from 'backend/action/preferences'

export let actions: Record<string, (payload: any, broadcast_id: string) => any> =
  {
    async 'provider.models'(payload) {
      let providers = preferences.providers ?? []
      let provider = providers.find((entry) => entry.id == payload?.provider)
      if (!provider) return { models: [] }

      let response = await fetch(
        `${provider.base_url.replace(/\/$/, '')}/models`,
        { headers: { Authorization: `Bearer ${provider.key}` } },
      )

      let data = await response.json()
      let models = (data.data ?? []).map((model: any) => ({
        id: model.id,
        name: model.name ?? model.id,
      }))

      return { models }
    },
  }
