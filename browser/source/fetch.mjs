import {setup_browser as launch_browser, capture} from './browser.mjs'
import {inline_assets, snapshot} from './process.mjs'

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
        let mime =
          response.headers()['content-type']?.split(';')[0].trim() ??
          get_fallback_mime(type)

        assets.set(
          asset_url,
          `data:${mime};base64,${buffer.toString('base64')}`,
        )
      }
    } catch {}
  })

  await page.goto(url, {waitUntil: 'commit'})

  try {
    await page.waitForLoadState(load_state, {timeout})
  } catch {}

  let html = await page.content()
  html = inline_assets(html, url, assets)

  if (is_static) html = snapshot(html)

  if (should_close_page_when_finish) await page.close()

  if (should_close_window_when_finish) {
    await browser.close()
    browser = null
  }

  return html
}

function get_fallback_mime(type) {
  let map = {
    stylesheet: 'text/css',
    script: 'text/javascript',
    image: 'image/png',
    font: 'font/woff2',
    media: 'application/octet-stream',
  }
  return map[type] ?? 'application/octet-stream'
}
