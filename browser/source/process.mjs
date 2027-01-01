import * as cheerio from 'cheerio'
import {load} from 'cheerio'
import postcss from 'postcss'
import {
  parseSrcset as parse_srcset,
  stringifySrcset as stringify_srcset,
} from 'srcset'

export function get_fallback_ext(type) {
  let map = {
    stylesheet: '.css',
    script: '.js',
    image: '.png',
    font: '.woff2',
  }
  return map[type] || '.bin'
}

export function scalable_filename(hash) {
  // typically 64 char sha256 hash
  let first = hash.slice(0, 2)
  let second = hash.slice(2, 4)
  let rest = hash.slice(4)

  return `${first}/${second}/${rest}`
}

export function inline_assets(html, url, assets) {
  let asset_entries =
    assets instanceof Map ? [...assets.entries()] : Object.entries(assets)

  let asset_map = new Map(
    asset_entries.map(([asset_url, replacement]) => [
      new URL(asset_url).href,
      replacement,
    ]),
  )

  let base_url = new URL(url)

  function resolve_url(value) {
    if (!value || value.startsWith('#')) return null

    try {
      return new URL(value.trim(), base_url).href
    } catch {
      return null
    }
  }

  function replace_url(value) {
    let absolute_url = resolve_url(value)

    if (!absolute_url) return {value, replaced: false}

    if (!asset_map.has(absolute_url)) return {value, replaced: false}

    return {value: asset_map.get(absolute_url), replaced: true}
  }

  function replace_srcset(value) {
    try {
      let candidates = parse_srcset(value)

      if (!candidates.length) return {value, replaced: false, complete: false}

      let replacements = candidates.map((candidate) => ({
        ...candidate,
        ...replace_url(candidate.url),
      }))

      let complete = replacements.every((candidate) => candidate.replaced)

      return {
        value: complete
          ? stringify_srcset(
              replacements.map(({replaced, ...candidate}) => candidate),
            )
          : value,
        replaced: replacements.some((candidate) => candidate.replaced),
        complete,
      }
    } catch {
      return {value, replaced: false, complete: false}
    }
  }

  function replace_css_urls(value) {
    return value.replace(
      /url\(\s*(?:(["'])(.*?)\1|([^)]*?))\s*\)/gi,
      (match, quote, quoted_url, unquoted_url) => {
        let original_url = quoted_url ?? unquoted_url.trim()
        let replacement = replace_url(original_url)

        if (!replacement.replaced) return match

        let output_quote = quote || '"'

        return `url(${output_quote}${replacement.value}${output_quote})`
      },
    )
  }

  function replace_css(css) {
    let root = postcss.parse(css)

    root.walkDecls((decl) => {
      decl.value = replace_css_urls(decl.value)
    })

    root.walkAtRules('import', (rule) => {
      rule.params = replace_css_urls(rule.params)

      let match = rule.params.match(/^(['"])(.*?)\1$/)

      if (match) {
        let replacement = replace_url(match[2])

        if (replacement.replaced)
          rule.params = `${match[1]}${replacement.value}${match[1]}`
      }
    })

    return root.toString()
  }

  let $ = cheerio.load(html, {decodeEntities: false})

  $('*').each((_, element) => {
    let node = $(element)

    // Handle image sources separately.
    if (element.tagName === 'img') {
      let src = node.attr('src')

      if (src !== undefined) {
        let replacement = replace_url(src)

        if (replacement.replaced) node.attr('src', replacement.value)
      }

      let srcset = node.attr('srcset')

      if (srcset !== undefined) {
        let result = replace_srcset(srcset)

        if (result.complete) node.attr('srcset', result.value)
        else {
          // Prevent browser selection of unavailable external candidates.
          node.removeAttr('srcset')
          node.removeAttr('sizes')
        }
      }
    } else {
      for (let attribute of [
        'src',
        'href',
        'poster',
        'action',
        'formaction',
        'data',
        'cite',
        'background',
        'xlink:href',
      ]) {
        let value = node.attr(attribute)

        if (value !== undefined) {
          let replacement = replace_url(value)

          if (replacement.replaced) node.attr(attribute, replacement.value)
        }
      }

      let srcset = node.attr('srcset')

      if (srcset !== undefined) {
        let result = replace_srcset(srcset)

        if (result.complete) node.attr('srcset', result.value)
        else {
          node.removeAttr('srcset')
          node.removeAttr('sizes')
        }
      }
    }

    let style = node.attr('style')

    if (style !== undefined) node.attr('style', replace_css(style))
  })

  $('style').each((_, element) => {
    let node = $(element)
    node.text(replace_css(node.html() ?? ''))
  })

  return $.html()
}

export function snapshot(html) {
  let $ = load(html)

  $('script, iframe, object, embed').remove()

  return $.root().html() ?? ''
}
