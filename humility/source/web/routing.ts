// url parsing and navigation history.

import { remember_focus } from 'web/focus'

export type route = {
  path: string
  params: Record<string, string>
}

export function parse_url(url = location.href): route {
  let parsed = new URL(url, location.origin)
  let params: Record<string, string> = {}

  for (let [key, value] of parsed.searchParams) params[key] = value

  return { path: parsed.pathname, params }
}

function same_location(a: URL, b: URL) {
  if (a.pathname != b.pathname) return false

  let left = [...a.searchParams].sort()
  let right = [...b.searchParams].sort()

  return JSON.stringify(left) == JSON.stringify(right)
}

export function push_url(url: string) {
  let next = new URL(url, location.origin)
  let current = new URL(location.href)

  if (same_location(next, current)) return

  history.pushState(null, '', next.href)
}

// intercept clicks on non hash links without modifier keys, and history moves.
export function intercept_navigation(navigate: (url: string) => void) {
  document.addEventListener('click', (event) => {
    if (event.defaultPrevented) return
    if (event.button != 0) return
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

    let anchor = (event.target as Element | null)?.closest('a')
    if (!anchor) return
    let href = anchor.getAttribute('href')
    if (!href) return

    // fragment links scroll natively, refocus the link so focus is not lost
    if (href.startsWith('#')) {
      let link = anchor
      requestAnimationFrame(() => link.focus({ preventScroll: true }))
      return
    }

    let url = new URL(anchor.href)
    if (url.origin != location.origin) return

    event.preventDefault()
    anchor.focus()
    remember_focus(href)
    push_url(url.href)
    navigate(url.href)
  })

  window.addEventListener('popstate', () => navigate(location.href))
}
