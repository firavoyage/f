import type { ReactNode } from 'react'

type ScrollProps = {
  noscrollbar?: boolean
  children?: ReactNode
  ref?: any
}

export function Scroll({ noscrollbar, children, ref }: ScrollProps) {
  const scroll_element = use_ref()
  const scroll_content = use_ref()

  use_layout_effect(() => {
    let element = scroll_element.current
    let content = scroll_content.current
    let parent = element?.parentElement
    if (!element || !content || !parent) {
      return
    }

    function fit_height() {
      // releasing the constraint removes the overflow for a measurement, which
      // clamps scroll top to 0. keep it and restore once the height is back.
      let scroll_top = content.scrollTop

      element.style.maxHeight = ''
      let overflow = parent.scrollHeight - parent.clientHeight
      if (overflow > 0) {
        let height = Math.max(0, element.clientHeight - overflow)
        element.style.maxHeight = `${height}px`
      }

      content.scrollTop = scroll_top
    }

    let frame = 0
    function schedule_fit_height() {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(fit_height)
    }

    fit_height()

    let observer = new ResizeObserver(schedule_fit_height)
    observer.observe(parent)
    observer.observe(element)
    observer.observe(content)
    window.addEventListener('resize', schedule_fit_height)

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', schedule_fit_height)
      cancelAnimationFrame(frame)
    }
  }, [])

  use_effect(() => {
    if (ref) {
      ref.current = scroll_content.current
    }
  }, [])

  return (
    <div className="scroll" ref={scroll_element} noscrollbar={flag(noscrollbar)}>
      <div className="scroll_content" ref={scroll_content}>
        {children}
      </div>
    </div>
  )
}
