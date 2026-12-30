// chat app, list chats and stream replies.

import { useEffect, useRef, type KeyboardEvent } from 'react'
import { auto_rerender } from 'web/render'
import { perform } from 'web/websocket'
import { states } from 'web/component/App'
import { Markdown } from 'web/component/Markdown'
import { register_commands } from 'web/keyboard'
import { preferences } from 'web/component/Preferences'
import { text } from 'utility/text'
import {
  active_path,
  fold_events,
  message_parent,
  sibling_count,
  type chat_config,
  type chat_event,
  type chat_item,
  type chat_state as folded_chat,
  type live_message,
  type message,
  type tool_call,
} from 'shared/chat'

export let chat_state: {
  items: chat_item[]
  id: string
  loaded: boolean
  item?: chat_item
  events: chat_event[]
  live?: live_message
  generating: boolean
  versions: Record<string, string>
  prompt: string
} = {
  items: [],
  id: '',
  loaded: false,
  item: undefined,
  events: [],
  live: undefined,
  generating: false,
  versions: {},
  prompt: '',
}

export function chat_url(id: string) {
  return id ? `/chat?id=${encodeURIComponent(id)}` : '/chat'
}

function default_config(): chat_config {
  let provider = preferences.providers?.[0]
  return {
    provider: provider?.id,
    model: provider?.models?.[0],
    tools: ['read', 'write', 'edit', 'bash'],
  }
}

export let controls = {
  async list() {
    chat_state.items = (await perform('chat.list')).items ?? []
  },

  async read(id: string) {
    if (id) return controls.open(id)

    chat_state.loaded = false
    chat_state.id = ''
    chat_state.item = undefined
    chat_state.events = []
    chat_state.live = undefined
    chat_state.generating = false
    chat_state.versions = {}
  },

  async open(id: string) {
    chat_state.loaded = false
    chat_state.id = id
    chat_state.events = []
    chat_state.live = undefined
    chat_state.generating = false
    chat_state.versions = {}

    let response = await perform('chat.read', { id })
    if (chat_state.id != id) return

    chat_state.item = response.item
    chat_state.events = response.events ?? []
    chat_state.live = response.live
    chat_state.generating = !!response.live
    chat_state.loaded = true
  },

  send() {
    let content = chat_state.prompt.trim()
    if (!content) return

    let chat = chat_state.id
    let config

    if (!chat) {
      chat = crypto.randomUUID()
      config = default_config()
      chat_state.id = chat
      chat_state.item = undefined
      chat_state.events = []
      chat_state.live = undefined
      chat_state.generating = false
      chat_state.versions = {}
    }

    perform('message.send', { chat, content, mode: 'steer', config })
    chat_state.prompt = ''
  },

  abort() {
    perform('message.abort', { chat: chat_state.id })
  },

  retry(parent: string) {
    perform('message.retry', { chat: chat_state.id, parent })
  },

  update_config(config: chat_config) {
    perform('chat.config', { id: chat_state.id, config })
  },

  set_prompt(value: string) {
    chat_state.prompt = value
  },

  switch_version(parent: string, id: string) {
    chat_state.versions = { ...chat_state.versions, [parent]: id }
  },

  delete_chat(id: string) {
    perform('chat.delete', { id })
  },
}

controls = auto_rerender(controls)

function upsert_item(item: chat_item) {
  let index = chat_state.items.findIndex((entry) => entry.id == item.id)

  if (item.status == 'deleted') {
    if (index >= 0) chat_state.items.splice(index, 1)
    return
  }

  if (index >= 0) chat_state.items[index] = item
  else chat_state.items.unshift(item)

  chat_state.items.sort((a, b) => b.updated_at - a.updated_at)
}

export let broadcasts = {
  'chat.item'(item: chat_item) {
    if (!item) return
    upsert_item(item)
    if (item.id == chat_state.id) chat_state.item = item
  },

  'chat.event'(payload: { chat: string; events: chat_event[] }) {
    if (payload.chat != chat_state.id) return

    for (let event of payload.events) {
      let index = chat_state.events.findIndex((entry) => entry.id == event.id)
      if (index >= 0) chat_state.events[index] = event
      else chat_state.events.push(event)

      if (event.type == 'generation start') chat_state.generating = true
      if (event.type == 'generation finish') {
        chat_state.generating = false
        chat_state.live = undefined
      }
    }
  },

  'chat.stream'(payload: { chat: string; message: string; delta: any }) {
    if (payload.chat != chat_state.id) return

    if (!chat_state.live || chat_state.live.message != payload.message) {
      chat_state.live = { message: payload.message, content: '', reasoning: '' }
    }

    if (payload.delta?.content) chat_state.live.content += payload.delta.content
    if (payload.delta?.reasoning) chat_state.live.reasoning += payload.delta.reasoning

    chat_state.generating = true
  },
}

broadcasts = auto_rerender(broadcasts)

export function Chat() {
  useEffect(() => {
    controls.list()
  }, [])

  useEffect(() => {
    controls.read(states.chat)
  }, [states.chat])

  return (
    <div className="chat">
      <ChatList />
      <ChatThread />
    </div>
  )
}

function ChatList() {
  return (
    <aside className="chat_list">
      <a className="button chat_new" href="/chat">
        {text('new chat')}
      </a>
      {chat_state.items.map((item) => (
        <a
          className="chat_list_item"
          key={item.id}
          href={chat_url(item.id)}
          {...({ selected: item.id == states.chat ? '' : null } as any)}
        >
          {item.title || text('empty chat')}
        </a>
      ))}
    </aside>
  )
}

function ChatThread() {
  let state = chat_state.item
    ? fold_events(chat_state.item, chat_state.events)
    : undefined
  let path = state ? active_path(state, chat_state.versions) : []
  let results: Record<string, message> = {}

  for (let message of path) {
    if (message.role == 'tool' && message.tool_call_id) {
      results[message.tool_call_id] = message
    }
  }

  return (
    <section className="chat_thread">
      <div className="chat_messages">
        {state
          ? path.map((message) => (
              <MessageView
                key={message.id}
                message={message}
                state={state}
                results={results}
              />
            ))
          : null}
      </div>
      <Composer config={state?.config ?? default_config()} />
    </section>
  )
}

function MessageView({
  message,
  state,
  results,
}: {
  message: message
  state: folded_chat
  results: Record<string, message>
}) {
  if (message.role == 'tool') return null

  let parent = message_parent(state, message.id)
  let siblings = sibling_count(state, parent)
  let live = chat_state.live
  let is_live = live?.message == message.id
  let content = is_live && live?.content ? live.content : message.content
  let reasoning = is_live && live?.reasoning ? live.reasoning : message.reasoning

  return (
    <div className={`message ${message.role}`}>
      {siblings > 1 ? (
        <div className="versions">
          <button
            className="version_button"
            onClick={() => controls.switch_version(parent, state.children[parent][state.children[parent].indexOf(message.id) - 1])}
            disabled={state.children[parent].indexOf(message.id) <= 0}
          >
            ‹
          </button>
          <span className="version_label">
            {state.children[parent].indexOf(message.id) + 1}/{siblings}
          </span>
          <button
            className="version_button"
            onClick={() => controls.switch_version(parent, state.children[parent][state.children[parent].indexOf(message.id) + 1])}
            disabled={state.children[parent].indexOf(message.id) >= siblings - 1}
          >
            ›
          </button>
        </div>
      ) : null}

      {reasoning ? (
        <details className="tool thinking">
          <summary className="tool_name">{text('thinking')}</summary>
          <div className="tool_output prose">
            <Markdown content={reasoning} />
          </div>
        </details>
      ) : null}
      {message.tool_calls?.map((call) => (
        <ToolView key={call.id} call={call} result={results[call.id]} />
      ))}

      {content ? (
        <div className="message_content prose">
          <Markdown content={content} />
        </div>
      ) : null}

      {is_live && !content ? <span className="message_pending">…</span> : null}
    </div>
  )
}

function ToolView({ call, result }: { call: tool_call; result?: message }) {
  return (
    <details className="tool" open={!result}>
      <summary className="tool_name">{text(call.name)}</summary>
      <pre className="tool_args">{format_args(call.args)}</pre>
      {result ? (
        <pre className="tool_result">{result.content}</pre>
      ) : (
        <div className="tool_output">{text('running')}</div>
      )}
    </details>
  )
}

function format_args(raw: string) {
  try {
    return JSON.stringify(JSON.parse(raw || '{}'), null, 2)
  } catch {
    return raw
  }
}

function Composer({ config }: { config: chat_config }) {
  let input = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    return register_commands({
      'focus input'() {
        input.current?.focus()
      },
    })
  }, [])

  let keydown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key == 'Enter' && !event.shiftKey) {
      event.preventDefault()
      controls.send()
    }
  }

  return (
    <div className="composer">
      <textarea
        className="composer_input"
        ref={input}
        value={chat_state.prompt}
        placeholder={text('send a message')}
        onChange={(event) => controls.set_prompt(event.target.value)}
        onKeyDown={keydown}
      />
      <div className="composer_actions">
        <ModelSelect config={config} />
        {chat_state.generating ? (
          <button className="button" onClick={() => controls.abort()}>
            {text('abort')}
          </button>
        ) : (
          <button className="button" onClick={() => controls.send()}>
            {text('send')}
          </button>
        )}
      </div>
    </div>
  )
}

function ModelSelect({ config }: { config: chat_config }) {
  let provider =
    preferences.providers?.find((entry) => entry.id == config.provider) ??
    preferences.providers?.[0]

  if (!provider?.models?.length) return null

  return (
    <select
      className="select"
      value={config.model ?? provider.models[0]}
      onChange={(event) => controls.update_config({ model: event.target.value })}
    >
      {provider.models.map((model) => (
        <option key={model} value={model}>
          {model}
        </option>
      ))}
    </select>
  )
}
