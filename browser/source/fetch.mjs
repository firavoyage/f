import {symlinkSync} from 'node:fs'
import {join} from 'node:path'
import {
  append,
  capture,
  extname,
  format_log,
  get_result_folder,
  hash,
  log_file,
  object_folder,
  random_id,
  setup_browser as launch_browser,
  write,
} from './browser.mjs'
import {
  get_fallback_ext,
  inline_assets,
  scalable_filename,
  snapshot,
} from './process.mjs'

let browser

export async function setup_browser(options = {}) {
  browser = await launch_browser(options)
  return browser
}

export async function close_browser() {
  await browser?.close()
  browser = null
}

export {capture}

export async function fetch(
  url,
  {
    should_hide_window = true,
    should_close_window_when_finish = false,
    should_close_page_when_finish = true,
    display_number = ':99',
    is_static = true,
    load_state = 'networkidle',
    timeout = 10000,
    // undefined (omitted) means light, while nil/no pref evaluates to system
    theme = 'system',
    debug_port = 9222,
    channel,
    should_capture_network = false,
  } = {},
) {
  let id = scalable_filename(random_id())
  let dir = get_result_folder(id)

  if (!browser)
    browser = await launch_browser({
      should_hide_window,
      display_number,
      theme,
      debug_port,
      channel,
    })

  let page = await browser.newPage()

  if (should_capture_network) capture(page)

  let assets = new Map()

  page.on('response', async (response) => {
    try {
      // ignore failed or aborted background requests (e.g. preflight/redirects)
      let asset_url = response.url()
      let type = response.request().resourceType()
      let status = response.status()

      if (
        status >= 200 &&
        status < 300 &&
        ['stylesheet', 'image', 'font', 'script', 'media'].includes(type) &&
        !asset_url.startsWith('data:')
      ) {
        let buffer = await response.body()
        let parsed_url = new URL(asset_url)
        let ext = extname(parsed_url.pathname) || get_fallback_ext(type)
        let filename = `${scalable_filename(hash(buffer))}${ext}`

        write(join(object_folder, filename), buffer)
        assets.set(asset_url, `./asset/${filename}`)
      }
    } catch {}
  })

  let response = await page.goto(url, {waitUntil: 'commit'})
  let source_html = await response?.text()
  write(join(dir, 'index.source.html'), source_html)

  try {
    await page.waitForLoadState(load_state, {timeout})
  } catch {
    append(log_file, format_log(`${url} timeout after ${timeout}ms`, 'error'))
  }

  let html = await page.content()
  write(join(dir, 'index.rendered.html'), html)

  html = inline_assets(html, url, assets)
  write(join(dir, 'index.inlined.html'), html)

  if (is_static) {
    html = snapshot(html)
    write(join(dir, 'index.static.html'), html)
  }

  write(join(dir, 'index.html'), html)

  append(
    log_file,
    format_log(`Saved ${url} to ${dir}/index.html w ${assets.size} assets`),
  )

  try {
    symlinkSync(object_folder, join(dir, 'asset'), 'dir')
  } catch {}

  if (should_close_page_when_finish) await page.close()

  if (should_close_window_when_finish) {
    await browser.close()
    browser = null
  }

  return html
}
