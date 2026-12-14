// fuzzy search over labeled targets.

import { go } from 'fuzzysort'

export function search<T>(
  items: { target: string; result: T }[],
  term: string,
  top_k = Infinity,
): T[] {
  if (!term) return items.map((item) => item.result)

  return go(term, items, { key: 'target', limit: top_k }).map((result) => result.obj.result)
}
