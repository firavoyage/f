// shared chat types and pure helpers, used by both backend and web.

import type { openrouter_message } from 'utility/generation'

export type role = 'user' | 'assistant' | 'tool'

export type tool_call = {
  id: string
  name: string
  args: string
}

export type message = {
  id: string
  role: role
  content: string
  reasoning?: string
  tool_calls?: tool_call[]
  tool_call_id?: string
  usage?: any
  created_at: number
  finished_at: number
}

export type chat_config = {
  provider?: string
  model?: string
  reasoning?: string
  tools?: string[]
}

export type provider = {
  id: string
  name: string
  base_url: string
  key: string
  models: string[]
  catalog?: string[]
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

export type chat_event_type =
  | 'create chat'
  | 'message'
  | 'message update'
  | 'update config'
  | 'generation start'
  | 'generation finish'

export type chat_event = {
  id: string
  parent: string
  created_at: number
  finished_at: number
  type: chat_event_type
  data: any
}

export type live_message = {
  message: string
  content: string
  reasoning: string
}

export type chat_state = {
  item: chat_item
  root: string
  messages: Record<string, message>
  children: Record<string, string[]>
  config: chat_config
  generating: string
}

function event_to_message(event: chat_event): message {
  return {
    id: event.id,
    role: event.data.role,
    content: event.data.content ?? '',
    reasoning: event.data.reasoning,
    tool_calls: event.data.tool_calls,
    tool_call_id: event.data.tool_call_id,
    usage: event.data.usage,
    created_at: event.created_at,
    finished_at: event.finished_at,
  }
}

// fold a chat log into messages, a tree, and the latest config.
export function fold_events(item: chat_item, events: chat_event[]): chat_state {
  let messages: Record<string, message> = {}
  let children: Record<string, string[]> = {}
  let config: chat_config = {}
  let generating = ''
  let root = item.id

  for (let event of events) {
    if (event.type == 'create chat') {
      root = event.id
      config = { ...config, ...event.data }
    } else if (event.type == 'update config') {
      config = { ...config, ...event.data }
    } else if (event.type == 'generation start') {
      generating = event.data.message
    } else if (event.type == 'generation finish') {
      if (generating == event.data.message) generating = ''
    } else if (event.type == 'message') {
      messages[event.id] = event_to_message(event)
      children[event.parent] ??= []
      children[event.parent].push(event.id)
    } else if (event.type == 'message update') {
      let message = messages[event.data.id]
      if (message) Object.assign(message, event.data.patch, { finished_at: event.finished_at })
    }
  }

  for (let ids of Object.values(children)) {
    ids.sort((a, b) => (messages[a]?.created_at ?? 0) - (messages[b]?.created_at ?? 0))
  }

  return { item, root, messages, children, config, generating }
}

// walk the active branch from the root, choosing pinned children when given.
export function active_path(
  state: chat_state,
  versions: Record<string, string> = {},
): message[] {
  let path: message[] = []
  let parent = state.root

  while (true) {
    let options = state.children[parent]
    if (!options?.length) break

    let picked =
      versions[parent] && options.includes(versions[parent])
        ? versions[parent]
        : options[options.length - 1]

    let message = state.messages[picked]
    if (!message) break

    path.push(message)
    parent = picked
  }

  return path
}

export function sibling_count(state: chat_state, parent: string) {
  return state.children[parent]?.length ?? 0
}

export function message_parent(state: chat_state, id: string) {
  for (let [parent, ids] of Object.entries(state.children)) {
    if (ids.includes(id)) return parent
  }
  return ''
}

export function message_to_openrouter(message: message): openrouter_message {
  if (message.role == 'tool') {
    return {
      role: 'tool',
      content: message.content,
      tool_call_id: message.tool_call_id ?? '',
    }
  }

  if (message.role == 'assistant') {
    return {
      role: 'assistant',
      content: message.content,
      ...(message.tool_calls?.length
        ? {
            tool_calls: message.tool_calls.map((call) => ({
              id: call.id,
              type: 'function' as const,
              function: { name: call.name, arguments: call.args },
            })),
          }
        : {}),
    }
  }

  return { role: message.role, content: message.content }
}

// an empty assistant placeholder is not sent to the model.
export function is_placeholder(message: message) {
  return message.role == 'assistant' && !message.content && !message.tool_calls?.length
}

export function build_context(state: chat_state, parent: string): openrouter_message[] {
  let path = active_path(state)
  let index = path.findIndex((message) => message.id == parent)
  let branch = index >= 0 ? path.slice(0, index + 1) : path

  return branch.filter((message) => !is_placeholder(message)).map(message_to_openrouter)
}

export function title_from(content: string) {
  let line = content.trim().split('\n')[0] ?? ''
  return line.length > 60 ? `${line.slice(0, 59)}…` : line
}
