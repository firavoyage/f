import { go } from 'fuzzysort'
import { Input } from '@base-ui/react/input'
import { text } from 'utility/text'
import { Modal } from 'web/component/Modal'
import { Scroll } from 'web/component/Scroll'

const max_search_results = 100
const command_prefix = '>'

const message_prefix = '@'
type ModalSearchProps = {
  files: any[]
  messages: { id: id; content?: string }[]
  commands: Record<string, () => any>
  shortcuts: { command: string; key: string; when?: any }[]
}

export function ModalSearch({ files, messages, commands, shortcuts }: ModalSearchProps) {
  const [open, set_open] = use_state(false)
  const [query, set_query] = use_state('')
  const field = use_ref()
  const focus_element = use_ref()
  let shortcut_map: Record<string, string> = {}

  map(shortcuts, (shortcut) => {
    const { command, key, when = true } = shortcut
    shortcut_map[command] = key
    use_keyboard(key, () => commands[command](), { when })
    // use_keyboard(key, commands[command], { when })
  })

  function open_message_search() {
    set_query(message_prefix)
    set_open(true)
  }

  use_keyboard('ctrl+g', open_message_search, { when: !open })
  use_keyboard('ctrl+k', open_message_search, { when: !open })

  use_keyboard('ctrl+p', () => {
    set_query('')
    set_open(true)
  })

  use_keyboard('ctrl+shift+p', () => {
    set_query(command_prefix)
    set_open(true)
  })
  use_keyboard(
    'esc',
    () => {
      set_open(false)
    },
    { when: open },
  )

  use_effect(() => {
    if (!open || !field.current) {
      return
    }

    field.current.focus()
  }, [open])

  let items
  if (query.startsWith(command_prefix)) {
    items = map(commands, ([command, fn]) => ({
      label: text(command),
      info: shortcut_map[command] ?? '',
      fn,
    }))
  } else if (query.startsWith(message_prefix)) {
    items = map(messages, ({ id, content = '' }) => ({
      id,
      label: content,
      info: '',
      fn() {
        requestAnimationFrame(() => {
          document.getElementById(id)?.querySelector('.message_prose')?.focus()
        })
      },
    }))
  } else {
    items = files
  }

  let results = search(normalize_query(query), items)
  let first_index = 0
  let last_index = results.length - 1
  const [focus, set_focus] = use_state(0)
  let controls = {
    down() {
      if (!results.length) return
      if (focus == last_index) {
        set_focus(first_index)
      } else {
        set_focus((focus) => focus + 1)
      }
    },
    up() {
      if (!results.length) return
      if (focus == first_index) {
        set_focus(last_index)
      } else {
        set_focus((focus) => focus - 1)
      }
    },
    select(index) {
      if (results.length > 0) {
        results[index].fn()
        set_open(false)
      }
    },
  }

  use_effect(() => {
    set_focus(0)
  }, [query])

  use_effect(() => {
    focus_element.current?.scrollIntoView?.({
      behavior: 'auto',
      block: 'nearest',
    })
  }, [open, focus])

  use_keyboard('ctrl+j', controls.down, { when: open })
  use_keyboard('tab', controls.down, { when: open })
  use_keyboard('ctrl+k', controls.up, { when: open })
  use_keyboard('shift+tab', controls.up, { when: open })
  use_keyboard('enter', () => controls.select(focus), { when: open })

  return (
    open && (
      <Modal set_open={set_open}>
        <div className="modal_search">
          <div className="modal_search_query">
            <Input
              className="input"
              value={query}
              onValueChange={set_query}
              placeholder={text(
                query.startsWith(message_prefix) ? 'search_messages' : 'search_threads',
              )}
              ref={field}
            />
          </div>
          <div className="modal_search_results">
            <Scroll noscrollbar>
              {map(results, ({ id, label, info }, index) => (
                <button
                  className="modal_search_result"
                  key={id ?? `${label}-${index}`}
                  focus={flag(focus == index)}
                  onClick={() => controls.select(index)}
                  ref={focus == index ? focus_element : undefined}
                >
                  <div className="modal_search_result_label">{label}</div>
                  <div className="modal_search_result_info">{info}</div>
                </button>
              ))}
            </Scroll>
          </div>
        </div>
      </Modal>
    )
  )
}

function search(query, items) {
  return map(
    go(
      query,
      map(items, (item) => ({
        ...item,
        target: `${item.label} ${item.info}`,
      })),
      {
        key: 'target',
        limit: max_search_results,
      },
    ),
    (result) => result.obj,
  )
}

function normalize_query(query: string) {
  if (query.startsWith(command_prefix) || query.startsWith(message_prefix)) {
    query = query.slice(1)
  }

  query = query.trim()
  return query
}
