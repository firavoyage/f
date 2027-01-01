// crawl pages into the drive index through the shared browser setup.
//
// a page save groups the initial html, its assets, and the rendered dom.
// documents and assets are stored as separate objects, never inlined as
// base64. when the browser is unavailable, fall back to a plain fetch of
// the initial document.

import * as file from 'backend/file'
import * as storage from 'backend/drive_storage'
import { ext_of, mime_of } from 'backend/fetcher/folder'

export type crawl_options = {
  id: string
  url: string
  depth: number
  prefix: string
  origin: string
}

let browser_path = '/home/fira/Documents/f/browser/source/browser.mjs'
let debug_endpoint = 'http://127.0.0.1:9222'

// resource types worth keeping alongside the page.
let asset_types = new Set(['stylesheet', 'image', 'font', 'script', 'media'])

let browser: any

async function load_browser_module() {
  try {
    return await import(browser_path)
  } catch {
    return
  }
}

// reuse an already running debug browser, otherwise launch the persistent one.
async function get_browser(module: any) {
  if (browser) return browser

  try {
    let connected = await module.chromium.connectOverCDP(debug_endpoint)
    browser = connected
    return browser
  } catch {}

  browser = await module.setup_browser({})
  return browser
}

async function get_context(module: any) {
  let instance = await get_browser(module)
  return instance.contexts?.()[0] ?? instance
}

function label_for(url: string) {
  let parsed = new URL(url)
  let segments = parsed.pathname.split('/').filter(Boolean)
  let last = segments[segments.length - 1]
  if (!last) return parsed.hostname

  let decoded = decodeURIComponent(last)
  return decoded.replace(/\.[^.]*$/, '') || decoded
}

function asset_name(url: string) {
  let name = file.basename(new URL(url).pathname)
  return decodeURIComponent(name) || 'asset'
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

type captured = {
  initial: Buffer
  rendered: string
  assets: Map<string, { content: Buffer; type: string }>
}

async function capture_with_browser(page: any, url: string): Promise<captured> {
  let assets = new Map<string, { content: Buffer; type: string }>()
  let initial: Buffer | undefined
  let pending: Promise<void>[] = []

  page.on('response', (response: any) => {
    let url = response.url()
    if (url.startsWith('data:')) return

    let status = response.status()
    if (status < 200 || status >= 300) return

    let task = async () => {
      let type = response.request().resourceType()
      let content_type = response.headers()['content-type']?.split(';')[0].trim()

      if (type == 'document') {
        if (response.frame() != page.mainFrame()) return
        initial ??= await response.body()
        return
      }

      if (!asset_types.has(type)) return
      assets.set(url, {
        content: await response.body(),
        type: content_type || mime_of(ext_of(new URL(url).pathname)),
      })
    }

    pending.push(task().catch(() => {}))
  })

  await page.goto(url, { waitUntil: 'commit' })
  try {
    await page.waitForLoadState('networkidle', { timeout: 15000 })
  } catch {}

  await Promise.all(pending)

  let rendered = await page.content()

  return {
    initial: initial ?? Buffer.from(rendered),
    rendered,
    assets,
  }
}

async function capture_with_fetch(url: string): Promise<captured> {
  let response = await globalThis.fetch(url, {
    headers: { 'user-agent': 'Mozilla/5.0 (compatible; humility-drive)' },
  })
  let html = await response.text()

  return { initial: Buffer.from(html), rendered: html, assets: new Map() }
}

async function save_page(
  url: string,
  result: captured,
  context: { parent: string; root: string; import_id: string; origin: string },
) {
  let label = label_for(url)
  let page = storage.create_file({
    label,
    ext: 'html',
    type: 'text/html',
    size: result.initial.length,
    hash: await storage.put_object(result.initial),
    url,
    parent: context.parent,
    root: context.root,
    origin: context.origin,
    import_id: context.import_id,
  })

  storage.create_file({
    label: `${label} rendered`,
    ext: 'html',
    type: 'text/html',
    size: Buffer.byteLength(result.rendered),
    hash: await storage.put_object(result.rendered),
    url,
    parent: page.id,
    root: context.root,
    origin: context.origin,
    import_id: context.import_id,
  })

  for (let [asset_url, asset] of result.assets) {
    let ext = ext_of(new URL(asset_url).pathname)
    storage.create_file({
      label: asset_name(asset_url),
      ext,
      type: asset.type,
      size: asset.content.length,
      hash: await storage.put_object(asset.content),
      url: asset_url,
      parent: page.id,
      root: context.root,
      origin: context.origin,
      import_id: context.import_id,
    })
  }

  return { page, rendered: result.rendered }
}

export async function crawl(options: crawl_options) {
  let module = await load_browser_module()
  let context: any
  if (module) context = await get_context(module)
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

    let result: captured
    let page: any

    try {
      if (module) {
        page = await context.newPage()
        result = await capture_with_browser(page, current.url)
      } else {
        result = await capture_with_fetch(current.url)
      }
    } catch (error) {
      await storage.append_log(
        options.id,
        'error',
        `fetch failed ${current.url}: ${error}`,
      )
      await page?.close?.()
      continue
    }

    await page?.close?.()

    let saved = await save_page(current.url, result, {
      parent: current.parent,
      root,
      import_id: options.id,
      origin: options.origin,
    })

    root ||= saved.page.id
    count++

    await storage.append_log(
      options.id,
      'info',
      `saved ${current.url} with ${result.assets.size} assets`,
    )

    if (current.depth >= options.depth) continue

    for (let link of extract_links(saved.rendered, current.url)) {
      if (!link.startsWith(prefix)) continue
      if (visited.has(link)) continue
      queue.push({ url: link, depth: current.depth + 1, parent: saved.page.id })
    }
  }

  return count
}
