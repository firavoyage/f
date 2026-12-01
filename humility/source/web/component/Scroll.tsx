import type { ReactNode } from 'react'

type ScrollProps = {
  children?: ReactNode
  ref?: any
}

export function Scroll({ children, ref }: ScrollProps) {
  const scroll_content = use_ref()

  use_effect(() => {
    if (ref) {
      ref.current = scroll_content.current
    }
  }, [])

  return (
    <div className="scroll">
      <div className="scroll_content" ref={scroll_content}>
        {children}
      </div>
    </div>
  )
}
