import type { ReactNode } from 'react'

export function Scroll({ children }: { children?: ReactNode }) {
  return <div className="scroll">{children}</div>
}
