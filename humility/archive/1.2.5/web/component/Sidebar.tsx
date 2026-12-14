import { useMemo } from 'react'
import { build_thread_index_hierarchy } from 'utility/thread'
import { text } from 'utility/text'
import {
  archive_thread,
  delete_thread,
  move_thread,
  navigate,
  open_folder_config,
  open_menu,
  open_search,
  open_prompt,
  pin_thread,
  rename_folder,
  rename_thread,
  set_setting,
  toggle_folder,
  toggle_sidebar,
  use_store,
} from 'web/store'
import { Icon } from 'web/component/Icon'

export function Sidebar() {
  let thread_index = use_store((state) => state.thread_index)
  let collapsed = use_store((state) => state.collapsed_folders)
  let current_thread_id = use_store((state) => state.thread_id)
  let route = use_store((state) => state.route)
  let group = use_store((state) => state.settings['recents.group'] ?? 'folder')
  let sort = use_store((state) => state.settings['recents.sort'] ?? 'activity')

  let visible = useMemo(() => {
    let entries = Object.entries(thread_index).filter(([, info]) => !info.status?.includes('deleted'))

    entries.sort((a, b) => {
      if (sort == 'name') return (a[1].title ?? '').localeCompare(b[1].title ?? '')
      if (sort == 'created') return b[1].created_at - a[1].created_at
      return b[1].updated_at - a[1].updated_at
    })

    return entries
  }, [thread_index, sort])

  let pinned = visible.filter(([, info]) => info.status?.includes('pinned'))

  let groups = useMemo(() => {
    if (group == 'none') return
    return build_thread_index_hierarchy(Object.fromEntries(visible))
  }, [visible, group])

  function thread_menu(thread_id: id) {
    let info = thread_index[thread_id]
    let items = [
      {
        label: info?.status?.includes('pinned') ? 'Unpin' : 'Pin',
        run: () => pin_thread(thread_id),
      },
      { label: 'Rename', run: () => open_prompt('Rename thread', info?.title ?? '', (value) => rename_thread(thread_id, value)) },
      {
        label: 'Move to folder',
        run: () =>
          open_prompt('Move to folder', info?.folder ?? '', (value) => move_thread(thread_id, value)),
      },
      { label: 'Archive', run: () => archive_thread(thread_id) },
      { label: 'Delete', run: () => delete_thread(thread_id) },
    ]
    return items
  }

  function open_thread_menu(event: React.MouseEvent, thread_id: id) {
    event.stopPropagation()
    open_menu(thread_menu(thread_id), event.clientX, event.clientY)
  }

  function thread_row(thread_id: id, title: string, depth: number) {
    let info = thread_index[thread_id]
    let focused = thread_id == current_thread_id

    return (
      <div className="threads_thread" key={thread_id} {...{ focus: focused ? '' : undefined }}>
        <a
          className="threads_set_thread link"
          style={{ paddingLeft: depth * 12 }}
          href={`/c/${thread_id}`}
          onClick={(event) => {
            event.preventDefault()
            navigate(`/c/${thread_id}`)
          }}
        >
          <span className="threads_title">{title}</span>
          {info?.status?.includes('pinned') && <Icon name="pin" />}
        </a>
        <button className="threads_more button" onClick={(event) => open_thread_menu(event, thread_id)}>
          <Icon name="ellipsis" />
        </button>
      </div>
    )
  }

  function render_groups(list: NonNullable<typeof groups>, depth: number): any {
    return list.map((item) => {
      if (item.type == 'atom') return thread_row(item.id, item.label, depth)

      let is_collapsed = collapsed[item.id]

      return (
        <div key={item.id}>
          <div className="threads_folder">
            <button className="threads_folder_label link" onClick={() => toggle_folder(item.id)}>
              <Icon name={is_collapsed ? 'chevron-right' : 'chevron-down'} />
              <span>{item.label}</span>
            </button>
            <button
              className="threads_more button"
              onClick={(event) => {
                event.stopPropagation()
                open_menu(
                  [
                    {
                      label: 'Rename',
                      run: () =>
                        open_prompt('Rename folder', item.label, (value) => rename_folder(item.id, value)),
                    },
                    { label: 'Config', run: () => open_folder_config(item.id) },
                  ],
                  event.clientX,
                  event.clientY,
                )
              }}
            >
              <Icon name="ellipsis" />
            </button>
          </div>
          {!is_collapsed && render_groups(item.content, depth + 1)}
        </div>
      )
    })
  }

  function nav_item(icon: string, label: string, run: () => void, active = false) {
    return (
      <a
        className="nav_item link"
        href="#"
        {...{ focus: active ? '' : undefined }}
        onClick={(event) => {
          event.preventDefault()
          run()
        }}
      >
        <Icon name={icon} />
        <span>{label}</span>
      </a>
    )
  }

  return (
    <div className="sidebar">
      <div className="sidebar_titlebar">
        <button className="button" onClick={toggle_sidebar}>
          <Icon name="layout-sidebar-left" />
        </button>
      </div>

      <div className="sidebar_scroll scroll">
        <div className="nav">
          {nav_item('add', text('new_chat'), () => navigate('/'), route.view == 'chat' && !route.thread_id)}
          {nav_item('search', 'Search', () => open_search('all'), false)}
          {nav_item('comment-discussion', text('chats'), () => navigate('/chats'), route.view == 'chats')}
          {nav_item('files', text('files'), () => navigate('/files'), route.view == 'files')}
          {nav_item('history', 'Scheduled', () => {}, false)}
          <a
            className="nav_item link"
            href="#"
            onClick={(event) => {
              event.preventDefault()
              open_menu(
                [
                  { label: 'Preferences', run: () => {} },
                  { label: 'Keyboard Shortcuts', run: () => {} },
                  { label: 'Help', run: () => {} },
                  { label: 'About', run: () => {} },
                ],
                event.clientX,
                event.clientY,
              )
            }}
          >
            <Icon name="ellipsis" />
            <span>More</span>
          </a>
        </div>

        {pinned.length > 0 && (
          <div className="sidebar_section">
            <div className="sidebar_section_title">Pinned</div>
            {pinned.map(([thread_id, info]) => thread_row(thread_id, info.title, 0))}
          </div>
        )}

        <div className="sidebar_section">
          <div className="sidebar_section_header">
            <span className="sidebar_section_title">Recents</span>
            <button
              className="button"
              onClick={(event) => {
                event.stopPropagation()
                open_menu(
                  [
                    { label: 'group by folder: none', run: () => set_setting('recents.group', 'none') },
                    { label: 'group by folder: project', run: () => set_setting('recents.group', 'project') },
                    { label: 'group by folder: folder', run: () => set_setting('recents.group', 'folder') },
                    { label: 'sort by: name', run: () => set_setting('recents.sort', 'name') },
                    { label: 'sort by: date created', run: () => set_setting('recents.sort', 'created') },
                    { label: 'sort by: last activity', run: () => set_setting('recents.sort', 'activity') },
                  ],
                  event.clientX,
                  event.clientY,
                )
              }}
            >
              <Icon name="ellipsis" />
            </button>
          </div>

          {group == 'none'
            ? visible.map(([thread_id, info]) => thread_row(thread_id, info.title, 0))
            : render_groups(groups ?? [], 0)}

          <a
            className="sidebar_show_all link"
            href="/chats"
            onClick={(event) => {
              event.preventDefault()
              navigate('/chats')
            }}
          >
            Show all
          </a>
        </div>
      </div>
    </div>
  )
}
