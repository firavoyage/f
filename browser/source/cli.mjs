import {fetch, setup_browser, close_browser} from './fetch.mjs'

function parse_value(value) {
  if (value == 'true') return true
  if (value == 'false') return false
  if (value == 'null') return null

  let number = Number(value)
  if (value.trim() != '' && !Number.isNaN(number)) return number

  return value
}

function parse_options(tokens) {
  let options = {}
  let i = 0

  while (i < tokens.length) {
    let token = tokens[i]

    if (!token.startsWith('--')) {
      i++
      continue
    }

    let key = token.slice(2).replace(/-/g, '_')
    let next = tokens[i + 1]

    if (next === undefined || next.startsWith('--')) {
      options[key] = true
      i++
    } else {
      options[key] = parse_value(next)
      i += 2
    }
  }

  return options
}

function usage() {
  console.log(`usage:
  browser fetch <url> [options]
  browser traverse <url> [options]

fetch options:
  --should-hide-window            true
  --should-close-window-when-finish  false
  --should-close-page-when-finish    true
  --display-number                :99
  --is-static                     true
  --load-state                    networkidle
  --timeout                       10000
  --theme                         system
  --debug-port                    9222
  --channel
  --should-capture-network        false

traverse options:
  --max-depth
  --max-page-count
  --max-duration
  --interval                      1`)
}

let [command, url, ...rest] = process.argv.slice(2)

if (!command || !url || command == '--help') {
  usage()
  process.exit(0)
}

let options = parse_options(rest)

if (command == 'fetch') {
  let html = await fetch(url, options)
  console.log(`fetched ${url} (${html.length} chars)`)
} else if (command == 'traverse') {
} else if (command == 'traverse') {
  await setup_browser(options)

  let result = await traverse((target) => fetch(target, options), url, options)
  await close_browser()

  console.log(result)
} else {
  usage()
}
