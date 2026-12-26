// hardcoded vim style scrolling.

let line_height = 48
let page_ratio = 0.5
// let page_ratio = 0.9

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

    let delta: number

    if (event.key == 'j') delta = line_height
    else if (event.key == 'k') delta = -line_height
    else if (event.key == 'd') delta = page()
    else if (event.key == 'u') delta = -page()
    else if (event.key == ' ') delta = event.shiftKey ? -page() : page()
    else return

    event.preventDefault()
    scroll(delta)
  }

  window.addEventListener('keydown', handler)

  return () => window.removeEventListener('keydown', handler)
}
