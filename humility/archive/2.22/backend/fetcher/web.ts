// crawl pages into the drive index through the shared browser setup.
//
// the browser project inlines assets and returns the rendered html, which
// keeps images, fonts and styles together with the page. when it is not
// available, fall back to a plain fetch of the initial document.

import * as storage from 'backend/drive_storage'

export type crawl_options = {
  id: string
  url: string
  depth: number
  prefix: string
  origin: string
}

let browser_path = '/home/fira/Documents/f/browser/source/fetch.mjs'

async function load_browser() {
  try {
    return await import(browser_path)
  } catch {
    return
  }
}

async function fetch_html(url: string, browser: any) {
  if (browser?.fetch) {
    return await browser.fetch(url, { should_close_window_when_finish: false })
  }

  let response = await globalThis.fetch(url, {
    headers: { 'user-agent': 'Mozilla/5.0 (compatible; humility-drive)' },
  })

  return await response.text()
}

function extract_links(html: string, base: string) {
  let links = new Set<string>()
  let pattern = /<a\b[^>]*\bhref\s*=\s*["']([^"']+)["']/gi
  let match: RegExpExecArray | null

  while ((match = pattern.exec(html))) {
    try {
      let url = new URL(match[1], base)
      if (url.protocol != 'http:' && url.protocol != 'https:') continue
      url.hash = ''
      links.add(url.href)
    } catch {}
  }

  return [...links]
}

function label_for(url: string) {
  let parsed = new URL(url)
  let segments = parsed.pathname.split('/').filter(Boolean)
  let last = segments[segments.length - 1]
  return last ? decodeURIComponent(last) : parsed.hostname
}

export async function crawl(options: crawl_options) {
  let browser = await load_browser()
  let prefix = options.prefix || new URL(options.url).origin
  let queue = [{ url: options.url, depth: 0, parent: '' }]
  let visited = new Set<string>()
  let root = ''
  let count = 0

  await storage.append_log(options.id, 'info', `crawl ${options.url}`)

  while (queue.length) {
    let current = queue.shift()!
    if (visited.has(current.url)) continue
    visited.add(current.url)

    let html: string

    try {
      html = await fetch_html(current.url, browser)
    } catch (error) {
      await storage.append_log(
        options.id,
        'error',
        `fetch failed ${current.url}: ${error}`,
      )
      continue
    }

    let hash = await storage.put_object(html)
    let item = storage.create_file({
      label: label_for(current.url),
      ext: 'html',
      type: 'text/html',
      size: Buffer.byteLength(html),
      hash,
      url: current.url,
      parent: current.parent,
      root,
      origin: options.origin,
      import_id: options.id,
    })

    root ||= item.id
    count++

    await storage.append_log(options.id, 'info', `saved ${current.url}`)

    if (current.depth >= options.depth) continue

    for (let link of extract_links(html, current.url)) {
      if (!link.startsWith(prefix)) continue
      if (visited.has(link)) continue
      queue.push({ url: link, depth: current.depth + 1, parent: item.id })
    }
  }

  await browser?.close_browser?.()

  return count
}
