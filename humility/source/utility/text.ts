// localized text and fallback title casing.

import en from 'localization/en.json'

let translations = en as Record<string, string>
let lowercase_words = new Set(['a', 'an', 'and', 'by', 'for', 'in', 'of', 'on', 'or', 'the', 'to'])

export function text(key: string) {
  return translations[key] ?? title_case(key)
}

export function title_case(value: string) {
  return value
    .split('_')
    .filter(Boolean)
    .map((part, index) => {
      if (index > 0 && lowercase_words.has(part)) return part
      return part.charAt(0).toUpperCase() + part.slice(1)
    })
    .join(' ')
}
