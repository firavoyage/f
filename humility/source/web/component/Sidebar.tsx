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
  toggle_recents,
  toggle_sidebar,
  use_store,
  type menu_item,
} from 'web/store'
import { Icon } from 'web/component/Icon'

export function Sidebar() {
  let thread_index = use_store((state) => state.thread_index)
  let collapsed = use_store((state) => state.collapsed_folders)
  let current_thread_id = use_store((state) => state.thread_id)
  let route = use_store((state) => state.route)
  let group = use_store((state) => state.settings['recents.group'] ?? 'folder')
  let sort = use_store((state) => state.settings['recents.sort'] ?? 'activity')
  let recents_open = use_store((state) => state.recents_open)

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

    let indexed = Object.fromEntries(
      visible.map(([thread_id, info]) => [
        thread_id,
        group == 'project' ? { ...info, folder: info.folder?.split('/').filter(Boolean)[0] ?? '' } : info,
      ]),
    )

    return build_thread_index_hierarchy(indexed)
  }, [visible, group])

  function navigate_link(path: string) {
    return (event: React.MouseEvent) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey) return
      event.preventDefault()
      navigate(path)
    }
  }

  function thread_menu(thread_id: id): menu_item[] {
    let info = thread_index[thread_id]
    let is_pinned = Boolean(info?.status?.includes('pinned'))

    return [
      {
        label: text(is_pinned ? 'unpin' : 'pin'),
        icon: is_pinned ? 'unpin' : 'pinned',
        run: () => pin_thread(thread_id),
      },
      {
        label: text('rename'),
        icon: 'edit',
        run: () => open_prompt(text('rename_thread'), info?.title ?? '', (value) => rename_thread(thread_id, value)),
      },
      {
        label: text('move_to_folder'),
        icon: 'folder',
        run: () => open_prompt(text('move_to_folder'), info?.folder ?? '', (value) => move_thread(thread_id, value)),
      },
      { label: text('archive'), icon: 'archive', run: () => archive_thread(thread_id) },
      { label: text('delete'), icon: 'trash', run: () => delete_thread(thread_id) },
    ]
  }

  function open_thread_menu(event: React.MouseEvent, thread_id: id) {
    event.stopPropagation()
    open_menu(thread_menu(thread_id), event.clientX, event.clientY)
  }

  function thread_row(thread_id: id, title: string, depth: number) {
    let focused = thread_id == current_thread_id

    return (
      <div className="threads_thread" key={thread_id} {...{ focus: focused ? '' : undefined }}>
        <a
          className="threads_set_thread link"
          style={{ paddingLeft: `calc(var(--spacing-2) + ${depth * 12}px)` }}
          href={`/c/${thread_id}`}
          onClick={navigate_link(`/c/${thread_id}`)}
        >
          <span className="threads_title">{title}</span>
        </a>
        <button className="threads_more button" onClick={(event) => open_thread_menu(event, thread_id)}>
          <Icon name="kebab-vertical" />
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
                      label: text('rename'),
                      icon: 'edit',
                      run: () =>
                        open_prompt(text('rename_folder'), item.label, (value) => rename_folder(item.id, value)),
                    },
                    { label: text('config'), icon: 'settings', run: () => open_folder_config(item.id) },
                  ],
                  event.clientX,
                  event.clientY,
                )
              }}
            >
              <Icon name="kebab-vertical" />
            </button>
          </div>
          {!is_collapsed && render_groups(item.content, depth + 1)}
        </div>
      )
    })
  }

  function nav_link(icon: string, label: string, path: string, active = false) {
    return (
      <a
        className="nav_item link"
        href={path}
        {...{ focus: active ? '' : undefined }}
        onClick={navigate_link(path)}
      >
        <Icon name={icon} />
        <span>{label}</span>
      </a>
    )
  }

  function nav_button(icon: string, label: string, run: () => void, active = false) {
    return (
      <button className="nav_item link" {...{ focus: active ? '' : undefined }} onClick={run}>
        <Icon name={icon} />
        <span>{label}</span>
      </button>
    )
  }

  let recents_menu: menu_item[] = [
    {
      label: text('group_by_folder'),
      children: [
        { label: text('none'), run: () => set_setting('recents.group', 'none') },
        { label: text('project'), run: () => set_setting('recents.group', 'project') },
        { label: text('folder'), run: () => set_setting('recents.group', 'folder') },
      ],
    },
    {
      label: text('sort_by_last_activity'),
      children: [
        { label: text('name'), run: () => set_setting('recents.sort', 'name') },
        { label: text('date_created'), run: () => set_setting('recents.sort', 'created') },
        { label: text('last_activity'), run: () => set_setting('recents.sort', 'activity') },
      ],
    },
  ]

  return (
    <div className="sidebar">
      <div className="sidebar_titlebar">
        <button className="button" onClick={toggle_sidebar}>
          <Icon name="layout-sidebar-left-off" />
        </button>
      </div>

      <div className="sidebar_scroll scroll">
        <div className="nav">
          {nav_link('add', text('new_chat'), '/', route.view == 'chat' && !route.thread_id)}
          {nav_button('search', text('search'), () => open_search('all'))}
          {nav_link('comment-discussion', text('chats'), '/chats', route.view == 'chats')}
          {nav_link('files', text('files'), '/files', route.view == 'files')}
          {nav_button('clockface', text('scheduled'), () => {})}
          {nav_button('kebab-vertical', text('more'), (event) =>
            open_menu(
              [
                { label: text('preferences'), run: () => {} },
                { label: text('keyboard_shortcuts'), run: () => {} },
                { label: text('help'), run: () => {} },
                { label: text('about'), run: () => {} },
              ],
              (event as unknown as React.MouseEvent).clientX,
              (event as unknown as React.MouseEvent).clientY,
            ),
          )}
        </div>

        {pinned.length > 0 && (
          <div className="sidebar_section">
            <div className="sidebar_section_title">{text('pinned')}</div>
            {pinned.map(([thread_id, info]) => thread_row(thread_id, info.title, 0))}
          </div>
        )}

        <div className="sidebar_section">
          <div className="sidebar_section_header">
            <button className="sidebar_section_label link" onClick={toggle_recents}>
              <Icon name={recents_open ? 'chevron-down' : 'chevron-right'} />
              <span className="sidebar_section_title">{text('recents')}</span>
            </button>
            <button
              className="button"
              onClick={(event) => {
                event.stopPropagation()
                open_menu(recents_menu, event.clientX, event.clientY)
              }}
            >
              <Icon name="kebab-vertical" />
            </button>
          </div>

          {recents_open && (
            <>
              <div className="sidebar_recents">
                {group == 'none'
                  ? visible.map(([thread_id, info]) => thread_row(thread_id, info.title, 0))
                  : render_groups(groups ?? [], 0)}
              </div>

              <a className="sidebar_show_all link" href="/chats" onClick={navigate_link('/chats')}>
                {text('show_all')}
              </a>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
