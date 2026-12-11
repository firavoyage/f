import type { ReactNode } from 'react'

type ModalProps = {
  open: boolean
  on_close: () => void
  position?: 'top' | 'center'
  children?: ReactNode
}

export function Modal({ open, on_close, position = 'top', children }: ModalProps) {
  if (!open) return null

  return (
    <div className="modal" {...{ position }}>
      <div className="modal_backdrop" onClick={on_close} />
      <div className="modal_content">{children}</div>
    </div>
  )
}
