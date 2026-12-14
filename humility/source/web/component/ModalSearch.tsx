import { useEffect, useMemo, useRef } from 'react'
import { go } from 'fuzzysort'
import { text } from 'utility/text'
import {
  abort,
  close_search,
  insert_draft,
  navigate,
  open_settings,
  route_path,
  set_search_focus,
  set_state,
  set_theme,
  toggle_sidebar,
  use_store,
  type search_mode,
} from 'web/store'
import { Modal } from 'web/component/Modal'
import { Scroll } from 'web/component/Scroll'

type search_item = {
  id: string
  label: string
  info: string
  run: () => void
}

export function ModalSearch() {
  let open = use_store((state) => state.search_open)
  let default_mode = use_store((state) => state.search_mode)
  let query = use_store((state) => state.search_query)
  let files = use_store((state) => state.files)
  let threads = use_store((state) => state.thread_index)
  let thread = use_store((state) => state.thread)
  let is_active = use_store((state) => state.is_active)
  let insert = use_store((state) => state.search_insert)
  let focus = use_store((state) => state.search_focus)

  let field = useRef<HTMLInputElement>(null)

  let prefix = query[0]
  let mode: search_mode =
    prefix == '>' ? 'commands' : prefix == '@' ? 'messages' : prefix == '#' ? 'threads' : default_mode
  let term = '>@#'.includes(prefix) ? query.slice(1).trim() : query

  let items = useMemo<search_item[]>(() => {
    if (mode == 'commands') {
      return [
        { id: 'new_chat', label: text('new_chat'), info: 'alt+n', run: () => navigate('/') },
        { id: 'files', label: text('files'), info: 'ctrl+p', run: () => navigate('/files') },
        { id: 'threads', label: text('chats'), info: '', run: () => open_mode('threads') },
        { id: 'toggle_sidebar', label: text('toggle_sidebar'), info: 'ctrl+b', run: toggle_sidebar },
        { id: 'settings', label: text('settings'), info: 'ctrl+,', run: open_settings },
        { id: 'theme_light', label: text('theme_light'), info: '', run: () => set_theme('light') },
        { id: 'theme_dark', label: text('theme_dark'), info: '', run: () => set_theme('dark') },
        { id: 'theme_system', label: text('theme_system'), info: '', run: () => set_theme('system') },
        ...(is_active ? [{ id: 'abort', label: text('abort'), info: '', run: abort }] : []),
      ]
    }

    if (mode == 'threads') {
      return Object.entries(threads)
        .sort((a, b) => b[1].updated_at - a[1].updated_at)
        .map(([id, info]) => ({
          id,
          label: info.title,
          info: info.folder,
          run: () => navigate(`/c/${id}`),
        }))
    }

    if (mode == 'messages') {
      let messages = thread ? Object.entries(thread.messages) : []
      return messages
        .sort((a, b) => b[1].created_at - a[1].created_at)
        .map(([id, message]) => ({
          id,
          label: (message.content ?? message.reasoning ?? '').slice(0, 120) || message.role,
          info: message.role,
          run: () => document.getElementById(id)?.scrollIntoView({ block: 'center' }),
        }))
    }

    if (mode == 'all') {
      let thread_items = Object.entries(threads)
        .sort((a, b) => b[1].updated_at - a[1].updated_at)
        .map(([id, info]) => ({
          id,
          label: info.title,
          info: info.folder,
          run: () => navigate(`/c/${id}`),
        }))

      let file_items = files.map((path) => ({
        id: path,
        label: path,
        info: '',
        run: () => navigate(route_path({ view: 'files', path })),
      }))

      return [...thread_items, ...file_items]
    }

    return files.map((path) => ({
      id: path,
      label: path,
      info: '',
      run: () => {
        if (insert) {
          insert_draft(path)
          return
        }
        navigate(route_path({ view: 'files', path }))
      },
    }))
  }, [mode, files, threads, thread, is_active, insert])

  let results = useMemo(() => {
    if (!term) return items.slice(0, 100)
    return go(
      term,
      items.map((item) => ({ ...item, target: `${item.label} ${item.info}` })),
      { key: 'target', limit: 100 },
    ).map((result) => result.obj)
  }, [term, items])

  useEffect(() => {
    set_search_focus(0)
  }, [query, mode, open])

  useEffect(() => {
    if (open) field.current?.focus()
  }, [open])

  useEffect(() => {
    if (!open) return
    document.getElementById(`search_result_${focus}`)?.scrollIntoView({ block: 'nearest' })
  }, [focus, open])

  function move(delta: number) {
    if (!results.length) return
    let next = (focus + delta + results.length) % results.length
    set_search_focus(next)
  }

  function select(index: number) {
    let item = results[index]
    if (!item) return
    close_search()
    item.run()
  }

  return (
    <Modal open={open} on_close={close_search}>
      <div className="modal_search">
        <input
          className="input modal_search_query"
          ref={field}
          value={query}
          placeholder={text('search_placeholder')}
          onChange={(event) => set_state({ search_query: event.target.value })}
          onKeyDown={(event) => {
            let list_down = event.key == 'ArrowDown' || (event.ctrlKey && event.key.toLowerCase() == 'j')
            let list_up = event.key == 'ArrowUp' || (event.ctrlKey && event.key.toLowerCase() == 'k')

            if (list_down) {
              event.preventDefault()
              move(1)
            } else if (list_up) {
              event.preventDefault()
              move(-1)
            } else if (event.key == 'Enter') {
              event.preventDefault()
              select(focus)
            } else if (event.key == 'Escape') {
              event.preventDefault()
              close_search()
            }
          }}
        />
        <div className="modal_search_results">
          <Scroll>
            {results.map((item, index) => (
              <button
                className="modal_search_result"
                key={item.id}
                id={`search_result_${index}`}
                {...{ focus: index == focus ? '' : undefined }}
                onClick={() => select(index)}
                onMouseMove={() => set_search_focus(index)}
              >
                <span className="modal_search_result_label">{item.label}</span>
                <span className="modal_search_result_info">{item.info}</span>
              </button>
            ))}
          </Scroll>
        </div>
      </div>
    </Modal>
  )
}

function open_mode(mode: search_mode) {
  set_state({ search_open: true, search_mode: mode, search_query: mode == 'threads' ? '#' : '' })
}
