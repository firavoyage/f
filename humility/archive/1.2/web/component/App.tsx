import { useEffect } from 'react'
import { text } from 'utility/text'
import { init, open_search, open_settings, toggle_sidebar, use_store } from 'web/store'
import { Sidebar } from 'web/component/Sidebar'
import { Chat } from 'web/component/Chat'
import { Files } from 'web/component/Files'
import { ModalSearch } from 'web/component/ModalSearch'
import { ModalPrompt } from 'web/component/ModalPrompt'
import { Settings } from 'web/component/Settings'
import { Icon } from 'web/component/Icon'

export function App() {
  let route = use_store((state) => state.route)
  let sidebar_open = use_store((state) => state.sidebar_open)
  let thread_index = use_store((state) => state.thread_index)

  useEffect(() => {
    init()
  }, [])

  useEffect(() => {
    function on_key(event: KeyboardEvent) {
      if (!(event.ctrlKey || event.metaKey)) return
      let key = event.key.toLowerCase()

      if (key == 'b') {
        event.preventDefault()
        toggle_sidebar()
      } else if (key == 'p' && event.shiftKey) {
        event.preventDefault()
        open_search('commands', '>')
      } else if (key == 'p') {
        event.preventDefault()
        open_search('files')
      } else if (key == 'k') {
        event.preventDefault()
        open_search('messages', '@')
      } else if (key == ',') {
        event.preventDefault()
        open_settings()
      }
    }

    window.addEventListener('keydown', on_key)
    return () => window.removeEventListener('keydown', on_key)
  }, [])

  let title =
    route.view == 'files'
      ? text('files')
      : route.thread_id
        ? (thread_index[route.thread_id]?.title ?? '')
        : text('new_chat')

  return (
    <div className="app">
      {sidebar_open && <Sidebar />}

      <div className="main">
        <div className="topbar">
          <button className="topbar_toggle button" onClick={toggle_sidebar}>
            <Icon name="layout-sidebar-left" />
          </button>
          <div className="topbar_title">{title}</div>
          <div className="topbar_actions">
            <button className="button" onClick={() => open_search('files')}>
              <Icon name="search" />
            </button>
            <button className="button" onClick={open_settings}>
              <Icon name="settings" />
            </button>
          </div>
        </div>

        {route.view == 'chat' ? <Chat /> : <Files />}
      </div>

      <ModalSearch />
      <ModalPrompt />
      <Settings />
    </div>
  )
}
