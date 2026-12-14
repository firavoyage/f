import { useEffect } from 'react'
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

  return (
    <div className="app" {...{ zen: zen ? '' : undefined }}>
      {sidebar_open && <Sidebar />}

      {!sidebar_open && (
        <div className="float">
          <button className="button" onClick={toggle_sidebar}>
            <Icon name="layout-sidebar-left" />
          </button>
        </div>
      )}

      <div className="main">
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
