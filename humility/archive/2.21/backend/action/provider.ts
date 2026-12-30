// provider actions, fetch and persist model catalogs from openai compatible endpoints.

import { randomUUID } from 'node:crypto'
import { broadcast } from 'backend/websocket'
import { preferences, save_preferences } from 'backend/action/preferences'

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

      provider.catalog = models.map((model) => model.id)
      await save_preferences()
      broadcast('preferences.update', { providers: preferences.providers }, randomUUID())

      return { models }
    },
  }
