import type { ReactNode } from 'react'
import { Dialog } from '@base-ui/react/dialog'

type ModalProps = {
  set_open: (open: boolean) => void
  children?: ReactNode
  position?: 'top' | 'center'
}

export function Modal({ set_open, children, position = 'top' }: ModalProps) {
  return (
    <Dialog.Root open onOpenChange={(open) => set_open(open)}>
      <Dialog.Portal>
        <div className="modal" {...{ position }}>
          <Dialog.Backdrop className="modal_backdrop" />
          <Dialog.Popup className="modal_content">{children}</Dialog.Popup>
        </div>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
