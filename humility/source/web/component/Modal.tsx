import { useEffect, useRef, type ReactNode } from 'react'

type ModalProps = {
  open: boolean
  on_close: () => void
  position?: 'top' | 'center'
  children?: ReactNode
}

let focusable_selector = 'input, textarea, button, select, a[href], [tabindex]:not([tabindex="-1"])'

export function Modal({ open, on_close, position = 'top', children }: ModalProps) {
  let content = useRef<HTMLDivElement>(null)
  let previous = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!open) return

    previous.current = document.activeElement as HTMLElement
    let element = content.current
    element?.querySelector<HTMLElement>(focusable_selector)?.focus()

    return () => {
      previous.current?.focus?.()
    }
  }, [open])

  if (!open) return null

  function on_key(event: React.KeyboardEvent) {
    if (event.key != 'Tab') return

    let element = content.current
    if (!element) return

    let focusables = [...element.querySelectorAll<HTMLElement>(focusable_selector)].filter(
      (focusable) => !focusable.hasAttribute('disabled'),
    )
    if (!focusables.length) return

    let first = focusables[0]
    let last = focusables[focusables.length - 1]

    if (event.shiftKey && document.activeElement == first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement == last) {
      event.preventDefault()
      first.focus()
    }
  }

  return (
    <div className="modal" {...{ position }} onKeyDown={on_key}>
      <div className="modal_backdrop" onClick={on_close} />
      <div className="modal_content" ref={content}>
        {children}
      </div>
    </div>
  )
}
