// url parsing and history helpers.

export type parsed_url = {
  path: string[]
  params: Record<string, string>
  hash: string
}

export function current_url() {
  return location.pathname + location.search + location.hash
}

export function parse(url = current_url()): parsed_url {
  let parsed = new URL(url, location.origin)
  let path = parsed.pathname.split('/').filter(Boolean)
  let params = Object.fromEntries(parsed.searchParams)
  return { path, params, hash: parsed.hash }
}

export function push(url: string) {
  if (url == current_url()) return
  history.pushState({}, '', url)
}

export function replace(url: string) {
  if (url == current_url()) return
  history.replaceState({}, '', url)
}

// intercept <a> navigation and browser history, returning a cleanup
export function intercept_navigation(navigate: (url: string) => void) {
  let on_click = (event: MouseEvent) => {
    if (event.defaultPrevented || event.button != 0) return
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

    let anchor = (event.target as Element | null)?.closest('a')
    if (!anchor) return
    if (anchor.target && anchor.target != '_self') return

    let href = anchor.getAttribute('href')
    if (!href) return

    let url = new URL(href, location.href)
    if (url.origin != location.origin) return

    event.preventDefault()
    navigate(url.pathname + url.search + url.hash)
  }

  let on_popstate = () => navigate(current_url())

  document.addEventListener('click', on_click)
  window.addEventListener('popstate', on_popstate)

  return () => {
    document.removeEventListener('click', on_click)
    window.removeEventListener('popstate', on_popstate)
  }
}
