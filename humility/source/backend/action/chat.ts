// chat app actions, list, read, create, update, config, delete.

import { randomUUID } from 'node:crypto'
import { push } from 'backend/websocket'
import * as storage from 'backend/chat_storage'
import { runs } from 'backend/live'
import { now } from 'utility/time'
import type { chat_event } from 'shared/chat'

await storage.init_chat_storage()

function create_event(event: Partial<chat_event>): chat_event {
  return {
    id: randomUUID(),
    parent: '',
    created_at: now(),
    finished_at: 0,
    type: 'update config',
    data: {},
    ...event,
  } as chat_event
}

export let actions: Record<string, (payload: any, broadcast_id: string) => any> =
  {
    'chat.list'() {
      return { items: storage.list_chats() }
    },

    async 'chat.read'(payload) {
      let item = storage.get_chat(payload?.id)
      if (!item) return { item: undefined, events: [], live: undefined }

      let events = await storage.read_events(item.id)
      return { item, events, live: runs[item.id]?.live }
    },

    async 'chat.create'(payload) {
      let id = payload?.id ?? randomUUID()
      let item = storage.create_chat({ id, folder: payload?.folder })

      let event = create_event({ type: 'create chat', data: payload?.config ?? {} })
      await storage.append_chat(id, event)

      push('chat.item', item)
      push('chat.event', { chat: id, events: [event] })

      return { item }
    },

    'chat.update'(payload) {
      let id = payload?.id
      storage.update_chat(id, payload?.patch ?? {})

      let item = storage.get_chat(id)
      push('chat.item', item)

      return { item }
    },

    async 'chat.config'(payload) {
      let id = payload?.id
      let event = create_event({ type: 'update config', data: payload?.config ?? {} })
      await storage.append_chat(id, event)
      push('chat.event', { chat: id, events: [event] })
      return {}
    },

    async 'chat.delete'(payload) {
      let id = payload?.id
      storage.delete_chat(id)

      let item = storage.get_chat(id)
      push('chat.item', item)

      return { item }
    },
  }
