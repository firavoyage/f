import type { ReactNode } from 'react'

type ScrollProps = {
  noscrollbar?: boolean
  children?: ReactNode
  ref?: any
}

export function Scroll({ noscrollbar, children, ref }: ScrollProps) {
  const scroll_content = forward(use_ref())

  return (
    <div
      className="scroll"
      ref={scroll_content}
      noscrollbar={flag(noscrollbar)}
    >
      {children}
    </div>
  )
}
