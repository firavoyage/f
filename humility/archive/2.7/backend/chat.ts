// chat actions and broadcasts, in memory chats backed by sqlite and jsonl.

import { randomUUID } from 'node:crypto'
import { actions, broadcasts, broadcast } from 'backend/websocket'
import * as storage from 'backend/chat_storage'
import {
  build_context,
  last_event_id,
  type chat,
  type message_event,
} from 'utility/chat'
import { generate_mock } from 'utility/generation_mock'
import { now } from 'utility/time'

let chats: Record<string, chat> = {}

async function load_chat(id: string) {
  if (chats[id]) return chats[id]
  let chat = await storage.read_chat(id)
  if (chat) chats[id] = chat
  return chat
}

function find_event(chat: chat, id: string) {
  return chat.events.find((event) => event.id == id)
}

actions.list_chats = (payload = {}) => storage.list_chats(payload)

actions.create_chat = (payload: { id: string; title?: string }) => {
  let item = storage.create_chat(payload)
  chats[item.id] = { ...item, events: [] }
  return item
}

actions.read_chat = (id: string) => load_chat(id)

actions.delete_chat = (id: string) => storage.delete_chat(id)

actions.chat_send = async (payload: { id: string; content: string }) => {
  let chat = await load_chat(payload.id)
  if (!chat) throw new Error(`chat ${payload.id} should exist`)

  let user_event: message_event = {
    type: 'update_message',
    id: randomUUID(),
    parent_id: last_event_id(chat) ?? '',
    created_at: now(),
    finished_at: now(),
    data: { role: 'user', content: payload.content },
  }
  broadcast('update_message', { id: chat.id, event: user_event }, randomUUID())
  let context = build_context(chat)

  let reply_id = randomUUID()
  let reply_event: message_event = {
    type: 'update_message',
    id: reply_id,
    parent_id: user_event.id,
    created_at: now(),
    finished_at: 0,
    data: { role: 'assistant', content: '' },
  }
  broadcast('create_message', { id: chat.id, event: reply_event }, randomUUID())

  let emit_update = () => {
    let event = find_event(chat, reply_id)
    if (!event) return
    let snapshot = { ...event, data: { ...event.data } }
    broadcast('update_message', { id: chat.id, event: snapshot }, randomUUID())
  }

  await generate_mock(
    { messages: context },
    {
      stream_message(delta) {
        let event = find_event(chat, reply_id)
        if (!event) return
        event.data.content += delta.content ?? ''
        emit_update()
      },
      update_message(message) {
        let event = find_event(chat, reply_id)
        if (!event) return
        event.data.content = message.content
        event.finished_at = message.finished_at
        emit_update()
      },
    },
  )

  return find_event(chat, reply_id)
}

broadcasts.create_message = (payload: { id: string; event: message_event }) => {
  let chat = chats[payload.id]
  if (!chat) return
  if (find_event(chat, payload.event.id)) return
  chat.events.push(payload.event)
}

broadcasts.update_message = (payload: { id: string; event: message_event }) => {
  let chat = chats[payload.id]
  if (!chat) return

  let event = find_event(chat, payload.event.id)
  if (event) {
    Object.assign(event, payload.event)
  } else {
    chat.events.push(payload.event)
  }

  storage.append_chat(payload.id, payload.event)
}
