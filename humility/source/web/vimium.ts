// vim style scrolling and focus shortcuts.

import { bind_shortcut, is_typing, register_commands } from 'web/keyboard'

let line_height = 48
let page_ratio = 0.5
// let page_ratio = 0.9

function scroll(delta: number) {
  window.scrollBy({ top: delta, behavior: 'instant' })
}

function page() {
  return Math.round(window.innerHeight * page_ratio)
}

function plain(event: KeyboardEvent) {
  return !is_typing(event) && !event.metaKey && !event.ctrlKey && !event.altKey
}

bind_shortcut({ command: 'scroll down', key: 'j', when: plain })
bind_shortcut({ command: 'scroll up', key: 'k', when: plain })
bind_shortcut({ command: 'page down', key: 'd', when: plain })
bind_shortcut({ command: 'page up', key: 'u', when: plain })
bind_shortcut({
  command: 'page down',
  key: ' ',
  when: (event) => plain(event) && !event.shiftKey,
})
bind_shortcut({
  command: 'page up',
  key: ' ',
  when: (event) => plain(event) && event.shiftKey,
})
bind_shortcut({ command: 'focus input', key: 'i', when: plain })
bind_shortcut({ command: 'blur', key: 'Escape' })

export function enable_vimium() {
  return register_commands({
    'scroll down'() {
      scroll(line_height)
    },
    'scroll up'() {
      scroll(-line_height)
    },
    'page down'() {
      scroll(page())
    },
    'page up'() {
      scroll(-page())
    },
    blur() {
      let element = document.activeElement as HTMLElement | null
      element?.blur()
    },
  })
}
