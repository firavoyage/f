// hardcoded vim style scrolling.

let line_height = 48
let page_ratio = 0.9

function is_editable(target: EventTarget | null) {
  let element = target as HTMLElement | null
  if (!element) return false
  if (element.isContentEditable) return true

  return ['INPUT', 'TEXTAREA', 'SELECT'].includes(element.tagName)
}

export function enable_vimium() {
  let scroll = (delta: number) => {
    window.scrollBy({ top: delta, behavior: 'instant' })
  }

  let page = () => Math.round(window.innerHeight * page_ratio)

  let handler = (event: KeyboardEvent) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return
    if (is_editable(event.target)) return

    if (event.key == 'j') return scroll(line_height)
    if (event.key == 'k') return scroll(-line_height)

    if (event.key == 'd') return scroll(page())
    if (event.key == 'u') return scroll(-page())

    if (event.key == ' ' && !event.shiftKey) return scroll(page())
    if (event.key == ' ' && event.shiftKey) return scroll(-page())
  }

  window.addEventListener('keydown', handler)

  return () => window.removeEventListener('keydown', handler)
}
