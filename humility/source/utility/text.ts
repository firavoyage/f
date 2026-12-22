// display text from a key, underscores to spaces and capitalized.

export function text(key: string) {
  let spaced = key.replace(/_/g, ' ')
  return spaced.charAt(0).toUpperCase() + spaced.slice(1)
}
