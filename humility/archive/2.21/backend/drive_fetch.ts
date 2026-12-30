// drive fetchers, local folders, plain http, and a real browser.
//
// an adapter turns a source into objects and hands them to storage. import is
// the only entry point, adapters never touch db.

import { createRequire } from 'node:module'
import { readdir, stat } from 'node:fs/promises'
import { JSDOM } from 'jsdom'
import { Readability } from '@mozilla/readability'
import TurndownService from 'turndown'
import * as file from 'backend/file'
import { import_objects, guess_media_type } from 'backend/drive_storage'

let require = createRequire(import.meta.url)
let { TextDecoder, TextEncoder } = globalThis

let browser_profile_folder = file.home('.browser', 'data', 'profile', 'default')

export function normalize_url(url: string) {
  let parsed = new URL(url)
  parsed.hash = ''
  return parsed.href
}

export function is_text(media_type: string) {
  return media_type.startsWith('text/') || media_type == 'application/json'
}

// readability picks the article, turndown turns it into markdown for the reader.
export function extract_article(html: string, url: string) {
  let dom = new JSDOM(html, { url })
  let document = dom.window.document
  let reader = new Readability(document as any, { charThreshold: 0 })
  let article = reader.parse()
  if (!article) return

  let turndown = new TurndownService({
    headingStyle: 'atx',
    codeBlockStyle: 'fenced',
    bulletListMarker: '-',
  })

  return { title: article.title ?? '', markdown: turndown.turndown(article.content ?? '') }
}

// local folder

async function* walk(folder: string): AsyncGenerator<string> {
  let entries = await readdir(folder, { withFileTypes: true })

  for (let entry of entries) {
    if (entry.name.startsWith('.')) continue
    let full = file.join(folder, entry.name)
    if (entry.isDirectory()) yield* walk(full)
    else if (entry.isFile()) yield full
  }
}

export async function import_folder(
  folder: string,
  on_import?: (path: string) => void,
) {
  let count = 0

  for await (let full of walk(folder)) {
    let stats = await stat(full)
    let bytes = new Uint8Array(await file.read_bytes(full))
    let path = `file:${full}`

    await import_objects({
      path,
      title: file.basename(full),
      objects: [{ role: 'original', bytes, media_type: guess_media_type(full) }],
      created_at: Math.round(stats.birthtimeMs || stats.ctimeMs),
      updated_at: Math.round(stats.mtimeMs),
      accessed_at: Math.round(stats.atimeMs),
    })

    count++
    on_import?.(path)
  }

  return count
}

// plain http

export async function http_fetch(url: string) {
  let response = await fetch(url, {
    redirect: 'follow',
    headers: {
      'user-agent':
        'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36',
    },
  })

  let bytes = new Uint8Array(await response.arrayBuffer())
  let media_type =
    (response.headers.get('content-type') ?? '').split(';')[0].trim() ||
    guess_media_type(url)

  let path = normalize_url(url)
  let title = ''
  let objects = [{ role: 'original', bytes, media_type }]

  if (media_type == 'text/html' || media_type == 'application/xhtml+xml') {
    let article = extract_article(new TextDecoder().decode(bytes), url)
    if (article) {
      title = article.title
      objects.push({
        role: 'rendered',
        bytes: new TextEncoder().encode(article.markdown),
        media_type: 'text/markdown',
      })
    }
  }

  await import_objects({
    path,
    title,
    objects,
    info: { url, status: response.status },
  })

  return path
}

// real browser, for js heavy or blocked sites

function load_chromium() {
  let patchright: any

  try {
    patchright = require('patchright')
  } catch {
    patchright = require(
      file.home('.bun', 'install', 'global', 'node_modules', 'patchright'),
    )
  }

  return patchright.chromium
}

export async function browser_fetch(url: string) {
  let chromium = load_chromium()

  let context = await chromium.launchPersistentContext(browser_profile_folder, {
    headless: true,
    viewport: { width: 1920, height: 1080 },
  })

  try {
    let page = context.pages()[0] ?? (await context.newPage())
    await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 })

    let html = await page.content()
    let page_title = await page.title()
    let article = extract_article(html, url)
    let path = normalize_url(url)

    let objects = [
      { role: 'original', bytes: new TextEncoder().encode(html), media_type: 'text/html' },
    ]

    if (article) {
      objects.push({
        role: 'rendered',
        bytes: new TextEncoder().encode(article.markdown),
        media_type: 'text/markdown',
      })
    }

    await import_objects({
      path,
      title: page_title || article?.title || '',
      objects,
      info: { url, browser: true },
    })

    return path
  } finally {
    await context.close()
  }
}
