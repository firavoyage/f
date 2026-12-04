import type { ReactNode } from 'react'

type ScrollProps = {
  noscrollbar?: boolean
  children?: ReactNode
  ref?: any
}

export function Scroll({ noscrollbar, children, ref }: ScrollProps) {
  const scroll_element = use_ref()
  const scroll_content = forward(use_ref(), ref)

  return (
    <div className="scroll" ref={scroll_element} noscrollbar={flag(noscrollbar)}>
      <div className="scroll_content" ref={scroll_content}>
        {children}
      </div>
    </div>
  )
}
