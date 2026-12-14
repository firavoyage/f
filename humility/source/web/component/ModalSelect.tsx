import { useEffect, useRef, useState } from 'react'
import { close_select, set_state, use_store } from 'web/store'
import { Modal } from 'web/component/Modal'

export function ModalSelect() {
  let select = use_store((state) => state.select)
  let field = useRef<HTMLInputElement>(null)
  let [focus, set_focus] = useState(-1)

  useEffect(() => {
    if (select) field.current?.focus()
    set_focus(-1)
  }, [select])

  if (!select) return null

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
    set_focus(-1)
  }

  return (
    <Modal open={true} on_close={close_select} position="center">
      <div className="modal_select">
        <input
          className="input modal_select_query"
          ref={field}
          value={value}
          onChange={(event) => update(event.target.value)}
          onKeyDown={(event) => {
            if (event.key == 'ArrowDown') {
              event.preventDefault()
              set_focus((current) => Math.min(current + 1, select!.items.length - 1))
            } else if (event.key == 'ArrowUp') {
              event.preventDefault()
              set_focus((current) => Math.max(current - 1, 0))
            } else if (event.key == 'Enter') {
              event.preventDefault()
              submit()
            } else if (event.key == 'Escape') {
              event.preventDefault()
              close_select()
            } else if (event.key != 'Backspace' && event.key != 'Delete' && event.key.length == 1) {
              let next = value + event.key
              let guess = select!.items.find((item) => item.label.toLowerCase().startsWith(next.toLowerCase()))
              if (guess) {
                event.preventDefault()
                set_state({ select: { ...select!, value: guess.label } })
                set_focus(0)
              }
            }
          }}
        />

        {select.items.length > 0 && (
          <div className="modal_select_items">
            {select.items.map((item, index) => (
              <button
                className="modal_select_item link"
                key={item.id}
                {...{ focus: index == focus ? '' : undefined }}
                onClick={() => {
                  set_state({ select: { ...select!, value: item.label } })
                  select!.on_select(item.id)
                  close_select()
                }}
              >
                <span className="modal_select_item_label">{item.label}</span>
                {item.info && <span className="modal_select_item_info">{item.info}</span>}
              </button>
            ))}
          </div>
        )}
      </div>
    </Modal>
  )
}
