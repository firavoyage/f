import {chromium} from '/home/fira/.bun/install/global/node_modules/patchright/index.mjs'
import {homedir} from 'node:os'
import {join} from 'node:path'

export {chromium}

export function data(...parts) {
  return join(homedir(), '.browser', 'data', ...parts)
}

export let profile_folder = data('profile', 'default')

export async function setup_browser({
  should_hide_window = true,
  display_number = ':99',
  // undefined (omitted) means light, while nil/no pref evaluates to system
  theme = 'system',
  debug_port = 9222,
  channel,
} = {}) {
  if (should_hide_window) process.env.DISPLAY = display_number

  let color_scheme = theme == 'system' ? 'no-preference' : theme

  let args = ['--unsafely-disable-devtools-self-xss-warnings']
  if (debug_port != null) args.push(`--remote-debugging-port=${debug_port}`)

  let browser = await chromium.launchPersistentContext(profile_folder, {
    channel,
    headless: false,
    viewport: null,
    colorScheme: color_scheme,
    args,
  })

  return browser
}

export function capture(page, on_entry) {
  let report = (kind, url, status) =>
    on_entry?.({kind, url, status}) ??
    console.log(`${kind} ${status ?? ''} ${url}`)

  page.on('request', (request) => report('>', request.url()))
  page.on('response', (response) =>
    report('<', response.url(), response.status()),
  )
  page.on('requestfailed', (request) =>
    report('!', request.url(), request.failure()?.errorText),
  )

  return page
}
