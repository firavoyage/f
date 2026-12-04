import { Input } from '@base-ui/react/input'
import { Modal } from 'web/component/Modal'

type ModalPromptProps = {
  open: boolean
  set_open: (open: boolean) => void
  initial_value?: string
  set_value: (value: string) => void
  placeholder?: string
}

export function ModalPrompt({
  open,
  set_open,
  initial_value,
  set_value,
  placeholder,
}: ModalPromptProps) {
  const [content, set_content] = use_state(initial_value)
  const field = use_ref()

  use_effect(() => {
    set_content(initial_value)
  }, [initial_value])

  use_keyboard(
    'enter',
    () => {
      set_value(content)
      set_open(false)
    },
    {
      when: () => document.activeElement == field.current,
    },
  )

  use_keyboard(
    'esc',
    () => {
      set_open(false)
    },
    {
      when: open,
    },
  )

  use_effect(() => {
    if (!open || !field.current) {
      return
    }

    field.current.focus()
  }, [open])

  return (
    open && (
      <Modal set_open={set_open}>
        <div className="modal_prompt">
          <Input
            className="input"
            value={content}
            onValueChange={set_content}
            placeholder={placeholder}
            ref={field}
          />
        </div>
      </Modal>
    )
  )
}
