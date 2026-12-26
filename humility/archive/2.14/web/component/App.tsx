// app shell, routing states, and nav.

import { useEffect, useState } from 'react'
import { auto_rerender } from 'web/render'
import { connect } from 'web/websocket'
import { intercept_navigation, parse_url } from 'web/routing'
import { Files } from 'web/component/Files'
import { enable_vimium } from 'web/vimium'
import { text } from 'utility/text'

export let states = {
  page: '',
  path: '',
}

export let controls = {
  // url -> states
  navigate(url = location.href) {
    let route = parse_url(url)
    states.page = route.path
    states.path = route.params.path ?? ''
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
    connect({})

    return enable_vimium()
  }, [])

  return (
    <>
      <nav className="nav">
        <a className="nav_item" href="/">
          {text('home')}
        </a>
        <a className="nav_item" href="/files">
          {text('files')}
        </a>
      </nav>
      <main className="main" tabIndex={-1}>
        {states.page == '/files' ? <Files /> : null}
      </main>
    </>
  )
}
