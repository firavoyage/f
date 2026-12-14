import { useEffect, useRef } from 'react'
import { close_select, set_select_focus, set_state, use_store } from 'web/store'

export function ModalSelect() {
  let select = use_store((state) => state.select)
  let focus = use_store((state) => state.select_focus)
  let field = useRef<HTMLInputElement>(null)
  let popup = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (select) field.current?.focus()
  }, [select])

  useEffect(() => {
    if (!select) return

    function on_key(event: KeyboardEvent) {
      if (event.key == 'Escape') {
        event.preventDefault()
        close_select()
      }
    }

    function on_pointer(event: MouseEvent) {
      if (popup.current && !popup.current.contains(event.target as Node)) close_select()
    }

    document.addEventListener('keydown', on_key)
    document.addEventListener('mousedown', on_pointer)
    return () => {
      document.removeEventListener('keydown', on_key)
      document.removeEventListener('mousedown', on_pointer)
    }
  }, [select])

  if (!select) return null

  let rect = select.anchor?.getBoundingClientRect()
  let style: React.CSSProperties = rect
    ? { position: 'fixed', left: rect.left, top: rect.bottom + 4, minWidth: rect.width }
    : { position: 'fixed', left: '50%', top: '30%', transform: 'translateX(-50%)' }

  let value = select.value

  function submit(index = focus) {
    if (index >= 0 && select!.items[index]) {
      select!.on_select(select!.items[index].id)
    } else if (select!.on_submit) {
      select!.on_submit(value)
    }
    close_select()
  }

  function update(next: string) {
    set_state({ select: { ...select!, value: next } })
    set_select_focus(-1)
  }

  function move(delta: number) {
    let length = select!.items.length
    if (!length) return

    let next = focus
    if (next == -1) next = delta > 0 ? 0 : length - 1
    else next = (next + delta + length) % length

    set_select_focus(next)
    set_state({ select: { ...select!, value: select!.items[next].label } })
  }

  function on_key(event: React.KeyboardEvent) {
    if (event.key == 'ArrowDown') {
      event.preventDefault()
      move(1)
    } else if (event.key == 'ArrowUp') {
      event.preventDefault()
      move(-1)
    } else if (event.key == 'Enter') {
      event.preventDefault()
      submit()
    } else if (event.key == 'Escape') {
      event.preventDefault()
      close_select()
    } else if (event.key == 'Tab') {
      event.preventDefault()
    } else if (event.key != 'Backspace' && event.key != 'Delete' && event.key.length == 1) {
      let next = value + event.key
      let guess = select!.items.find((item) => item.label.toLowerCase().startsWith(next.toLowerCase()))
      if (guess) {
        event.preventDefault()
        set_state({ select: { ...select!, value: guess.label } })
        set_select_focus(0)
      }
    }
  }

  return (
    <div className="select" ref={popup} style={style}>
      <input className="input select_query" ref={field} value={value} onChange={(event) => update(event.target.value)} onKeyDown={on_key} />

      {select.items.length > 0 && (
        <div className="select_items scroll">
          {select.items.map((item, index) => (
            <button
              className="select_item link"
              key={item.id}
              {...{ focus: index == focus ? '' : undefined }}
              onClick={() => {
                set_state({ select: { ...select!, value: item.label } })
                select!.on_select(item.id)
                close_select()
              }}
            >
              <span className="select_item_label">{item.label}</span>
              {item.info && <span className="select_item_info">{item.info}</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
