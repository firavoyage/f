import * as cheerio from 'cheerio'
import {append, format_log, log_file} from './browser.mjs'

export async function traverse(
  fetch,
  url,
  {
    should_visit,
    max_depth = Infinity,
    max_page_count = Infinity,
    max_duration = Infinity,
    interval = 1,
  } = {},
) {
  let visit =
    should_visit ??
    ((candidate_url) => {
      try {
        return new URL(candidate_url).origin == new URL(url).origin
      } catch {
        return false
      }
    })

  function normalize_url(value) {
    let parsed_url = new URL(value)
    parsed_url.hash = ''
    return parsed_url.href
  }

  let initial_url = normalize_url(url)
  let start_time = Date.now()

  let queue = [{url: initial_url, depth: 0}]

  let visited = new Set()
  let page_count = 0

  function log(message, details, level = 'info') {
    append(
      log_file,
      format_log(
        `[traverse] ${message}\n${details === undefined ? '' : JSON.stringify(details, null, 2)}`,
        level,
      ),
    )
  }

  function is_expired() {
    return (Date.now() - start_time) / 1000 >= max_duration
  }

  log('Starting traversal', {
    initial_url,
    max_depth,
    max_page_count,
    max_duration,
    interval,
  })

  while (queue.length > 0 && page_count < max_page_count && !is_expired()) {
    let current = queue.shift()

    if (visited.has(current.url)) continue

    if (!visit(current.url)) {
      log('Skipping URL (should_visit returned false)', current.url)
      continue
    }

    if (current.depth > max_depth) {
      log('Skipping URL (max depth exceeded)', current.url)
      continue
    }

    visited.add(current.url)

    log('Fetching page', {
      url: current.url,
      depth: current.depth,
      page_count: page_count + 1,
    })

    try {
      let html = await fetch(current.url)
      page_count++

      log('Fetched page successfully', {
        url: current.url,
        html_length: html.length,
      })

      let $ = cheerio.load(html)

      if (current.depth >= max_depth) {
        log('Maximum depth reached; not discovering child links', current.url)
        continue
      }

      let links = new Set()

      $('a[href]').each((_, element) => {
        let href = $(element).attr('href')

        if (!href) return

        try {
          let candidate_url = normalize_url(new URL(href, current.url).href)

          if (
            !visited.has(candidate_url) &&
            !links.has(candidate_url) &&
            visit(candidate_url)
          ) {
            links.add(candidate_url)
          }
        } catch {
          log('Ignoring invalid link', href)
        }
      })

      log('Discovered links', {url: current.url, count: links.size})

      for (let link of links) {
        queue.push({url: link, depth: current.depth + 1})
      }
    } catch (error) {
      log(
        'Failed to fetch or parse page',
        {url: current.url, error: String(error)},
        'error',
      )
    }

    if (
      queue.length > 0 &&
      page_count < max_page_count &&
      !is_expired() &&
      interval > 0
    ) {
      await new Promise((resolve) => setTimeout(resolve, interval * 1000))
    }
  }

  log('Traversal completed', {
    visited_count: visited.size,
    page_count,
    remaining_queue: queue.length,
    elapsed_seconds: (Date.now() - start_time) / 1000,
    stopped_by: is_expired()
      ? 'max_duration'
      : page_count >= max_page_count
        ? 'max_page_count'
        : 'queue_exhausted',
  })

  return {visited_count: visited.size, page_count}
}
