import { useMemo, useState } from 'react'
import { build_thread_index_hierarchy } from 'utility/thread'
import { text } from 'utility/text'
import {
  archive_thread,
  delete_thread,
  move_thread,
  navigate,
  open_prompt,
  pin_thread,
  rename_thread,
  toggle_folder,
  use_store,
} from 'web/store'
import { Icon } from 'web/component/Icon'

type index_item = ReturnType<typeof build_thread_index_hierarchy>[number]

export function Sidebar() {
  let thread_index = use_store((state) => state.thread_index)
  let collapsed = use_store((state) => state.collapsed_folders)
  let current_thread_id = use_store((state) => state.thread_id)
  let [menu, set_menu] = useState<{ id: id; x: number; y: number } | undefined>()

  let items = useMemo(() => {
    let visible = Object.fromEntries(
      Object.entries(thread_index)
        .filter(([, info]) => !info.status?.includes('deleted'))
        .sort((a, b) => b[1].updated_at - a[1].updated_at),
    )
    return build_thread_index_hierarchy(visible)
  }, [thread_index])

  let menu_thread = menu ? thread_index[menu.id] : undefined

  function render_items(list: index_item[], depth: number) {
    return list.map((item) => {
      if (item.type == 'atom') {
        let info = thread_index[item.id]
        let pinned = info?.status?.includes('pinned')

        return (
          <div className="threads_thread" key={item.id} {...{ focus: item.id == current_thread_id ? '' : undefined }}>
            <button
              className="threads_set_thread link"
              style={{ paddingLeft: depth * 12 }}
              onClick={() => navigate(`/c/${item.id}`)}
            >
              <span className="threads_title">{item.label}</span>
              {pinned && <span className="threads_pin">pin</span>}
            </button>
            <button
              className="threads_more button"
              onClick={(event) => {
                event.stopPropagation()
                set_menu({ id: item.id, x: event.clientX, y: event.clientY })
              }}
            >
              <Icon name="ellipsis" />
            </button>
          </div>
        )
      }

      let is_collapsed = collapsed[item.id]

      return (
        <div key={item.id}>
          <button
            className="threads_folder link"
            style={{ paddingLeft: depth * 12 }}
            onClick={() => toggle_folder(item.id)}
          >
            <Icon name={is_collapsed ? 'chevron-right' : 'chevron-down'} />
            <span>{item.label}</span>
          </button>
          {!is_collapsed && render_items(item.content, depth + 1)}
        </div>
      )
    })
  }

  return (
    <div className="sidebar">
      <div className="nav">
        <button className="nav_item button" onClick={() => navigate('/')}>
          {text('new_chat')}
        </button>
        <button className="nav_item button" onClick={() => navigate('/files')}>
          {text('files')}
        </button>
      </div>
      <div className="threads scroll">{render_items(items, 0)}</div>

      {menu && menu_thread && (
        <>
          <div className="menu_backdrop" onClick={() => set_menu(undefined)} />
          <div className="menu" style={{ left: menu.x, top: menu.y }}>
            <button
              className="menu_item"
              onClick={() => {
                pin_thread(menu.id)
                set_menu(undefined)
              }}
            >
              {menu_thread.status?.includes('pinned') ? 'Unpin' : 'Pin'}
            </button>
            <button
              className="menu_item"
              onClick={() => {
                open_prompt('Rename thread', menu_thread.title, (value) => rename_thread(menu.id, value))
                set_menu(undefined)
              }}
            >
              Rename
            </button>
            <button
              className="menu_item"
              onClick={() => {
                open_prompt('Move to folder', menu_thread.folder, (value) => move_thread(menu.id, value))
                set_menu(undefined)
              }}
            >
              Move to folder
            </button>
            <button
              className="menu_item"
              onClick={() => {
                archive_thread(menu.id)
                set_menu(undefined)
              }}
            >
              Archive
            </button>
            <button
              className="menu_item"
              onClick={() => {
                delete_thread(menu.id)
                set_menu(undefined)
              }}
            >
              Delete
            </button>
          </div>
        </>
      )}
    </div>
  )
}
