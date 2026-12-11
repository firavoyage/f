import { useEffect, useRef } from 'react'
import { close_prompt, set_state, use_store } from 'web/store'
import { Modal } from 'web/component/Modal'

export function ModalPrompt() {
  let open = use_store((state) => state.prompt_open)
  let title = use_store((state) => state.prompt_title)
  let value = use_store((state) => state.prompt_value)
  let field = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (open) field.current?.focus()
  }, [open])

  function submit() {
    let apply = use_store.getState().prompt_apply
    apply?.(use_store.getState().prompt_value)
    close_prompt()
  }

  return (
    <Modal open={open} on_close={close_prompt} position="center">
      <div className="modal_prompt">
        <div className="modal_prompt_title">{title}</div>
        <input
          className="input"
          ref={field}
          value={value}
          placeholder={title}
          onChange={(event) => set_state({ prompt_value: event.target.value })}
          onKeyDown={(event) => {
            if (event.key == 'Enter') submit()
            if (event.key == 'Escape') close_prompt()
          }}
        />
      </div>
    </Modal>
  )
}
