import { useEffect } from 'react'
import { text } from 'utility/text'
import { init, navigate, open_search, open_settings, toggle_sidebar, use_store } from 'web/store'
import { Sidebar } from 'web/component/Sidebar'
import { Chat } from 'web/component/Chat'
import { Chats } from 'web/component/Chats'
import { Files } from 'web/component/Files'
import { ModalSearch } from 'web/component/ModalSearch'
import { ModalPrompt } from 'web/component/ModalPrompt'
import { ModalSelect } from 'web/component/ModalSelect'
import { ModalFolderConfig } from 'web/component/ModalFolderConfig'
import { Settings } from 'web/component/Settings'
import { Menu } from 'web/component/Menu'
import { Icon } from 'web/component/Icon'

export function App() {
  let route = use_store((state) => state.route)
  let sidebar_open = use_store((state) => state.sidebar_open)
  let thread_index = use_store((state) => state.thread_index)
  let zen = use_store((state) => state.ixd.zen)

  useEffect(() => {
    init()
  }, [])

  useEffect(() => {
    function on_key(event: KeyboardEvent) {
      let key = event.key.toLowerCase()
      let mod = event.ctrlKey || event.metaKey

      if (event.altKey && key == 'n') {
        event.preventDefault()
        navigate('/')
        return
      }

      if (!mod) return

      if (key == 'b') {
        event.preventDefault()
        toggle_sidebar()
      } else if (key == 'o' && event.shiftKey) {
        event.preventDefault()
        navigate('/')
      } else if (key == 'p' && event.shiftKey) {
        event.preventDefault()
        open_search('commands', '>')
      } else if (key == 'p') {
        event.preventDefault()
        open_search('all')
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
      : route.view == 'chats'
        ? text('chats')
        : route.thread_id
          ? (thread_index[route.thread_id]?.title ?? '')
          : text('new_chat')

  return (
    <div className="app" {...{ zen: zen ? '' : undefined }}>
      {sidebar_open && <Sidebar />}

      <div className="main">
        <div className="topbar">
          {!sidebar_open && (
            <button className="topbar_toggle button" onClick={toggle_sidebar}>
              <Icon name="layout-sidebar-left" />
            </button>
          )}
          <div className="topbar_title">{title}</div>
          <div className="topbar_actions">
            <button className="button" onClick={() => open_search('all')}>
              <Icon name="search" />
            </button>
            <button className="button" onClick={open_settings}>
              <Icon name="settings" />
            </button>
          </div>
        </div>

        {route.view == 'chat' && <Chat />}
        {route.view == 'chats' && <Chats />}
        {route.view == 'files' && <Files />}
      </div>

      <ModalSearch />
      <ModalPrompt />
      <ModalSelect />
      <ModalFolderConfig />
      <Settings />
      <Menu />
    </div>
  )
}
