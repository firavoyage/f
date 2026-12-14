import { useMemo } from 'react'
import { build_thread_index_hierarchy } from 'utility/thread'
import { navigate, open_folder_config, use_store } from 'web/store'
import { Icon } from 'web/component/Icon'

export function Chats() {
  let thread_index = use_store((state) => state.thread_index)

  let items = useMemo(() => {
    let visible = Object.fromEntries(
      Object.entries(thread_index)
        .filter(([, info]) => !info.status?.includes('deleted'))
        .sort((a, b) => b[1].updated_at - a[1].updated_at),
    )
    return build_thread_index_hierarchy(visible)
  }, [thread_index])

  function render_items(list: ReturnType<typeof build_thread_index_hierarchy>, depth: number): any {
    return list.map((item) => {
      if (item.type == 'atom') {
        let info = thread_index[item.id]
        return (
          <div className="chats_thread" key={item.id}>
            <a
              className="chats_link link"
              style={{ paddingLeft: depth * 16 }}
              href={`/c/${item.id}`}
              onClick={(event) => {
                event.preventDefault()
                navigate(`/c/${item.id}`)
              }}
            >
              <span className="chats_title">{info?.title ?? item.label}</span>
              {info?.status?.includes('pinned') && <Icon name="pin" />}
            </a>
          </div>
        )
      }

      return (
        <div className="chats_folder" key={item.id}>
          <button
            className="chats_folder_label link"
            style={{ paddingLeft: depth * 16 }}
            onClick={() => open_folder_config(item.id)}
          >
            <Icon name="folder" />
            <span>{item.label}</span>
          </button>
          {render_items(item.content, depth + 1)}
        </div>
      )
    })
  }

  return (
    <div className="chats scroll">
      <div className="chats_inner">{render_items(items, 0)}</div>
    </div>
  )
}
