import 'sakura.css/css/sakura.css';

import { useEffect, useRef, useState } from 'react'
import { connect, perform } from 'web/websocket'
import { current_url, intercept_navigation, parse, push, replace } from 'web/routing'
import { text } from 'utility/text'
import {
  max_title_length,
  traverse_events,
  type chat,
  type chat_item,
  type message_event,
} from 'utility/chat'

type app_name = 'home' | 'chat' | 'preferences'

let app: app_name = 'home'
let chat_id = ''
let chat: chat | undefined
let chats: Record<string, chat_item> = {}
let rerender: (() => void) | undefined

export let controls = {
  navigate(url = current_url()) {
    let { path } = parse(url)
    let [first, second] = path

    if (first == 'chat') {
      app = 'chat'
      chat_id = second ?? ''
    } else if (first == 'preferences') {
      app = 'preferences'
    } else {
      app = 'home'
    }

    rerender?.()
  },

  async chat_list() {
    let items: chat_item[] = await perform('list_chats')
    chats = Object.fromEntries((items ?? []).map((item) => [item.id, item]))
    rerender?.()
  },

  async chat_read() {
    if (!chat_id) return
    chat = await perform('read_chat', chat_id)
    rerender?.()
  },

  async chat_send(content: string) {
    content = content.trim()
    if (!content) return

    let id = chat_id
    if (!id) {
      id = crypto.randomUUID()
      let item: chat_item = await perform('create_chat', {
        id,
        title: content.slice(0, max_title_length),
      })
      chats[id] = item
      chat_id = id
      chat = { ...item, events: [] }
      replace(`/chat/${id}`)
      rerender?.()
    }

    await perform('chat_send', { id, content })
  },

  create_message(payload: { id: string; event: message_event }) {
    if (payload.id != chat_id || !chat) return
    if (chat.events.some((event) => event.id == payload.event.id)) return
    chat.events.push(payload.event)
    rerender?.()
  },

  update_message(payload: { id: string; event: message_event }) {
    if (payload.id != chat_id || !chat) return
    let index = chat.events.findIndex((event) => event.id == payload.event.id)
    if (index == -1) chat.events.push(payload.event)
    else chat.events[index] = payload.event
    rerender?.()
  },
}

export function App() {
  let [, set_rerender] = useState(0)
  rerender = () => set_rerender((value) => value + 1)

  useEffect(() => {
    connect(controls)
    return intercept_navigation(controls.navigate)
  }, [])

  return (
    <>
      <nav>
        <a href="/chat">{text('chat')}</a>
        <a href="/preferences">{text('preferences')}</a>
      </nav>
      <main>{app == 'home' ? <Home /> : app == 'chat' ? <Chat /> : <Preferences />}</main>
    </>
  )
}

function Home() {
  useEffect(() => {
    replace('/chat')
    controls.navigate('/chat')
  }, [])

  return null
}

function Chat() {
  useEffect(() => {
    push(chat_id ? `/chat/${chat_id}` : '/chat')

    if (!chat_id) {
      chat = undefined
      rerender?.()
      return
    }

    controls.chat_read()
  }, [chat_id])

  return (
    <>
      <Sidebar />
      <div className="messages">
        {traverse_events(chat).map((event) => (
          <div className="message" key={event.id}>
            <div className="message_prose">{event.data.content}</div>
          </div>
        ))}
      </div>
      <Prompt />
    </>
  )
}

function Sidebar() {
  useEffect(() => {
    controls.chat_list()
  }, [])

  return (
    <div className="sidebar">
      <details>
        <summary>{text('sidebar')}</summary>
        {Object.values(chats).map((item) => (
          <a className="chat_link" key={item.id} href={`/chat/${item.id}`}>
            {item.title}
          </a>
        ))}
      </details>
    </div>
  )
}

function Prompt() {
  let field = useRef<HTMLTextAreaElement>(null)

  let send = () => {
    if (!field.current) return
    let content = field.current.value
    field.current.value = ''
    controls.chat_send(content)
  }

  return (
    <div className="prompt">
      <div className="prompt_field">
        <textarea ref={field} />
      </div>
      <button className="prompt_send" onClick={send}>
        {text('send')}
      </button>
    </div>
  )
}

function Preferences() {
  return null
}

// inject rerender on get so injected controls rerender too
controls = new Proxy(controls, {
  get(target, name) {
    let control = target[name]
    if (typeof control != 'function') return control
    return (...args) => {
      let result = control(...args)
      if (result instanceof Promise) {
        result.then(() => rerender?.(), () => rerender?.())
      }
      rerender?.()
      return result
    }
  },
})
