// chat event tree helpers.

export type chat_message = {
  role: 'user' | 'assistant' | 'system'
  content: string
}

export type message_event = {
  type: 'update_message'
  id: string
  parent_id: string
  created_at: number
  finished_at: number
  data: chat_message
}

export type chat_item = {
  id: string
  title: string
  folder: string
  created_at: number
  updated_at: number
  status: string
  info: string
}

export type chat = chat_item & { events: message_event[] }

export let max_title_length = 60

// a path on the event tree, for now just return events as is and ignore chat info
export function traverse_events(chat?: chat): message_event[] {
  return chat?.events ?? []
}

export function last_event_id(chat?: chat) {
  return traverse_events(chat).at(-1)?.id
}

// build context as messages on an openai compatible api
export function build_context(chat: chat) {
  return traverse_events(chat).map((event) => ({
    role: event.data.role,
    content: event.data.content,
  }))
}
