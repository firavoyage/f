# browser

Browser automation scripts built on patchright and its chromium. They share one
persistent profile and expose a cdp debug bridge.

## setup

```
bun install
```

The scripts load patchright from the global install at
`/home/fira/.bun/install/global/node_modules/patchright`, so no local browser
download is needed.

## layout

### `source/launch.mjs`

Launches the persistent profile, opens the debug bridge on `127.0.0.1:9222`,
and logs every request, response, and failure. The smallest entry point.

```
bun source/launch.mjs
```

### `source/browser.mjs`

Shared layer. Resolves the data folder (`~/.browser/data`), the profile folder
(`~/.browser/data/profile/default`), and provides:

- `setup_browser({should_hide_window, display_number, theme, debug_port, channel})`
- `capture(page, on_entry)`
- `data(...parts)`, `chromium`, `profile_folder`

### `source/fetch.mjs`

`fetch(url, options)` opens a page, waits for a load state, inlines assets, and
returns the html. It reuses one browser across calls via `setup_browser` and
`close_browser`.

Options:

| option | default |
| --- | --- |
| `should_hide_window` | `true` |
| `should_close_window_when_finish` | `false` |
| `should_close_page_when_finish` | `true` |
| `display_number` | `':99'` |
| `is_static` | `true` |
| `load_state` | `networkidle` |
| `timeout` | `10000` |
| `theme` | `system` |
| `debug_port` | `9222` |
| `channel` | none |
| `should_capture_network` | `false` |

Static responses (stylesheet, image, font, script, media) are captured and
rewritten as `data:` uris. `inline_assets` patches attributes, css `url()`, and
`@import`; `srcset` candidates are only kept when all of them resolved. When
`is_static` is set, `snapshot` strips script, iframe, object, and embed.

```js
import {fetch} from './source/fetch.mjs'

let html = await fetch('https://example.org', {
  should_close_window_when_finish: true,
})
```

### `source/process.mjs`

Pure html processing:

- `inline_assets(html, url, assets)` — rewrite attribute and css urls from a map
- `snapshot(html)` — remove script, iframe, object, embed
- `scalable_filename(hash)`, `get_fallback_ext(type)`

### `source/traverse.mjs`

Breadth-first crawl over a fetch boundary.

```js
import {fetch, setup_browser, close_browser} from './source/fetch.mjs'
import {traverse} from './source/traverse.mjs'

await setup_browser()
let result = await traverse((url) => fetch(url), 'https://example.org', {
  should_visit: (url) => new URL(url).host == 'example.org',
  max_depth: 2,
  max_page_count: 20,
  max_duration: 60,
  interval: 1,
})
await close_browser()
```

Options: `should_visit` (defaults to same origin), `max_depth`,
`max_page_count`, `max_duration`, `interval`. Progress is logged to the console.

## data and profile

Everything under `~/.browser/data`. Only `profile/default` is used, as the
chromium user data dir.

## notes

- The debug bridge stays on `127.0.0.1:9222`; set `debug_port: null` to skip it.
- `should_hide_window` points chromium at the xvfb display `:99` by default.
- `should_close_window_when_finish` defaults to `false`, so a script that relies
  on `fetch` closing the browser must set it, or call `close_browser`.
