// web interaction extensions: copy on select, vim keys, quick edit helpers.

import { get_state } from 'web/store'

export function init_ixd() {
  document.addEventListener('mouseup', on_mouseup)
  document.addEventListener('keydown', on_keydown)
}

function on_mouseup() {
  let ixd = get_state().ixd
  if (ixd.copy_on_select == 'off') return

  let selection = document.getSelection()
  let text = selection?.toString() ?? ''
  if (!text.trim()) return

  if (ixd.copy_on_select == 'replies') {
    let node = selection?.anchorNode
    let element = node instanceof Element ? node : node?.parentElement
    if (!element?.closest('.message[role="assistant"]')) return
  }

  navigator.clipboard?.writeText(text)
  if (ixd.clear_selection) selection?.removeAllRanges()
}

function on_keydown(event: KeyboardEvent) {
  let ixd = get_state().ixd
  if (!ixd.vim) return

  let target = event.target as HTMLElement | null
  let in_field = Boolean(target?.closest('input, textarea, [contenteditable]'))

  if (event.key == 'Escape') {
    if (in_field) target?.blur()
    return
  }

  if (in_field || event.ctrlKey || event.metaKey || event.altKey) return

  if (event.key == 'i') {
    document.querySelector<HTMLTextAreaElement>('.prompt_textarea')?.focus()
    event.preventDefault()
    return
  }

  let scroller = document.querySelector<HTMLElement>('.chat_messages')
  if (!scroller) return

  let behavior = ixd.scroll_behavior
  let amount = (value: number) => (value > 1 ? value : value * scroller.clientHeight)

  if (event.key == 'j') {
    scroller.scrollBy({ top: amount(ixd.scroll_height_jk), behavior })
    event.preventDefault()
  } else if (event.key == 'k') {
    scroller.scrollBy({ top: -amount(ixd.scroll_height_jk), behavior })
    event.preventDefault()
  } else if (event.key == 'd') {
    scroller.scrollBy({ top: amount(ixd.scroll_height_du), behavior })
    event.preventDefault()
  } else if (event.key == 'u') {
    scroller.scrollBy({ top: -amount(ixd.scroll_height_du), behavior })
    event.preventDefault()
  } else if (event.key == ' ') {
    scroller.scrollBy({
      top: event.shiftKey ? -amount(ixd.scroll_height_space) : amount(ixd.scroll_height_space),
      behavior,
    })
    event.preventDefault()
  }
}
