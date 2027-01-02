// persistent chromium for crawlers.
//
// one shared profile keeps cookies, logins, and extensions across runs. a
// debug bridge on 127.0.0.1 lets a crawl attach to an already opened browser
// instead of launching another one. patchright ships the chromium build.

import * as file from 'backend/file'

let chromium_path =
  '/home/fira/.bun/install/global/node_modules/patchright/index.mjs'

// reuse the profile the browser project already set up.
let profile_folder = file.home('.browser', 'data', 'profile', 'default')
let debug_endpoint = 'http://127.0.0.1:9222'

export type browser_options = {
  should_hide_window?: boolean
  display_number?: string
  theme?: string
  debug_port?: number | null
  channel?: string
}

async function chromium() {
  let module = await import(chromium_path)
  return module.chromium
}

export async function setup_browser(options: browser_options = {}) {
  if (options.should_hide_window ?? true) {
    process.env.DISPLAY = options.display_number ?? ':99'
  }

  let theme = options.theme ?? 'system'
  let color_scheme = theme == 'system' ? 'no-preference' : theme
  let debug_port = options.debug_port === undefined ? 9222 : options.debug_port
  let args: string[] = []
  if (debug_port != null) args.push(`--remote-debugging-port=${debug_port}`)

  let browser = await chromium()

  return await browser.launchPersistentContext(profile_folder, {
    channel: options.channel,
    headless: false,
    viewport: null,
    colorScheme: color_scheme,
    args,
  })
}

// attach to a browser already listening on the debug bridge, if any.
export async function connect_debug() {
  try {
    let browser = await chromium()
    return await browser.connectOverCDP(debug_endpoint)
  } catch {
    return
  }
}
