// message actions, send, retry, abort.

import * as storage from 'backend/chat_storage'
import { append_event, abort_generation, start_generation } from 'backend/generation'
import { runs } from 'backend/live'
import { push } from 'backend/websocket'
import { active_path, fold_events, title_from } from 'shared/chat'

async function current_head(chat: string) {
  let item = storage.get_chat(chat)
  let events = await storage.read_events(chat)
  let state = fold_events(item, events)
  return active_path(state).at(-1)?.id ?? state.root
}

export let actions: Record<string, (payload: any, broadcast_id: string) => any> =
  {
    async 'message.send'(payload) {
      let chat = payload?.chat
      let content = String(payload?.content ?? '')
      if (!chat || !content.trim()) return {}


      if (!storage.get_chat(chat)) {
        let item = storage.create_chat({ id: chat, folder: payload?.folder })
        await append_event(chat, { type: 'create chat', data: payload?.config ?? {} })
        push('chat.item', item)
      }
      let run = runs[chat]

      if (run) {
        let event = await append_event(chat, {
          type: 'message',
          parent: run.live.message,
          data: { role: 'user', content, mode: payload?.mode ?? 'steer' },
        })

        return { message: event.id }
      }

      let parent = await current_head(chat)
      let user = await append_event(chat, {
        type: 'message',
        parent,
        data: { role: 'user', content },
      })

      let item = storage.get_chat(chat)
      if (item && !item.title) {
        storage.update_chat(chat, { title: title_from(content) })
        push('chat.item', storage.get_chat(chat))
      }

      let placeholder = await append_event(chat, {
        type: 'message',
        parent: user.id,
        data: { role: 'assistant', content: '' },
      })

      await append_event(chat, {
        type: 'generation start',
        parent: placeholder.id,
        data: { message: placeholder.id },
      })

      start_generation(chat, placeholder.id)

      return { message: user.id }
    },

    async 'message.retry'(payload) {
      let chat = payload?.chat
      let parent = payload?.parent
      if (!chat || !parent) return {}

      let placeholder = await append_event(chat, {
        type: 'message',
        parent,
        data: { role: 'assistant', content: '' },
      })

      await append_event(chat, {
        type: 'generation start',
        parent: placeholder.id,
        data: { message: placeholder.id },
      })

      start_generation(chat, placeholder.id)

      return { message: placeholder.id }
    },

    'message.abort'(payload) {
      return { aborted: abort_generation(payload?.chat) }
    },
  }
