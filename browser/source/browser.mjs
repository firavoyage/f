import {chromium} from '/home/fira/.bun/install/global/node_modules/patchright/index.mjs'
import {createHash} from 'node:crypto'
import {
  appendFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
} from 'node:fs'
import {homedir} from 'node:os'
import {dirname, extname as node_extname, join} from 'node:path'

export {chromium}

export function data(...parts) {
  return join(homedir(), '.browser', 'data', ...parts)
}

export let profile_folder = data('profile', 'default')
export let result_folder = data('webpage', 'result')
export let object_folder = data('object', 'storage')
export let log_file = data('log', 'log.log')

export function mkpath(path) {
  mkdirSync(path, {recursive: true})
  return path
}

export function get_result_folder(id) {
  return join(result_folder, id)
}

export function get_object_file(id) {
  return join(object_folder, id)
}

export function read(path) {
  return readFileSync(path, 'utf8')
}

export function write(path, content) {
  mkpath(dirname(path))
  writeFileSync(path, content)
}

export function append(path, content) {
  mkpath(dirname(path))
  if (existsSync(path)) appendFileSync(path, content)
  else writeFileSync(path, content)
  return path
}

export function touch(path, content = '') {
  if (!existsSync(path)) write(path, content)
  return path
}

export function extname(path) {
  return node_extname(path)
}

export function hash(content, algorithm = 'sha256') {
  return createHash(algorithm).update(content).digest('hex')
}

export function random_id() {
  return ([1e7] + -1e3 + -4e3 + -8e3 + -1e11).replace(/[018]/g, (c) =>
    (
      c ^
      (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (c / 4)))
    ).toString(16),
  )
}

export function now_timestamp() {
  return Math.floor(Date.now() / 1000)
}

export function format_log(message, level = 'info') {
  let line = `${new Date().toISOString()} [${level}] ${message}`
  if (!line.endsWith('\n')) line += '\n'
  return line
}

mkpath(result_folder)
mkpath(object_folder)
touch(log_file)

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
