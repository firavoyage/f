// app shell, routing states, and nav.

import { useEffect, useState } from 'react'
import { auto_rerender } from 'web/render'
import { connect } from 'web/websocket'
import { intercept_navigation, parse_url } from 'web/routing'
import { Files } from 'web/component/Files'
import { Chat } from 'web/component/Chat'
import { Drive } from 'web/component/Drive'
import {
  Preferences,
  controls as preference_controls,
} from 'web/component/Preferences'
import { broadcasts } from 'web/broadcast'
import { enable_keyboard } from 'web/keyboard'
import { enable_vimium } from 'web/vimium'
import { text } from 'utility/text'

export let states = {
  page: '',
  path: '',
  chat: '',
  tag: '',
  kind: '',
  query: '',
}

export let controls = {
  // url -> states
  navigate(url = location.href) {
    let route = parse_url(url)
    states.page = route.path
    states.path = route.params.path ?? ''
    states.chat = route.params.id ?? ''
    states.tag = route.params.tag ?? ''
    states.kind = route.params.kind ?? ''
    states.query = route.params.q ?? ''
  },
}

controls = auto_rerender(controls)

// init states on load
controls.navigate()

intercept_navigation(controls.navigate)

export function App() {
  let [, set_rerender] = useState(0)
  globalThis.rerender = () => set_rerender((value) => value + 1)

  useEffect(() => {
    connect(broadcasts)
    preference_controls.read()
    let disable_keyboard = enable_keyboard()
    let disable_vimium = enable_vimium()

    return () => {
      disable_keyboard()
      disable_vimium()
    }
  }, [])

  return (
    <>
      <nav className="nav">
        <a className="nav_item" href="/">
          {text('home')}
        </a>
        <a className="nav_item" href="/chat">
          {text('chat')}
        </a>
        <a className="nav_item" href="/files">
          {text('files')}
        </a>
        <a className="nav_item" href="/drive">
          {text('drive')}
        </a>
        <a className="nav_item" href="/preferences">
          {text('preferences')}
        </a>
      </nav>
      <main className="main" tabIndex={-1}>
        {states.page == '/chat' ? <Chat /> : null}
        {states.page == '/files' ? <Files /> : null}
        {states.page == '/drive' ? <Drive /> : null}
        {states.page == '/preferences' ? <Preferences /> : null}
      </main>
    </>
  )
}
