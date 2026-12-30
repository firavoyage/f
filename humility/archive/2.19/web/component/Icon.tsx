// unicode icon rendering, mapped from a name.

let glyphs: Record<string, string> = {
  check: '✓',
}

export function Icon({ name }: { name: string }) {
  let glyph = glyphs[name]
  if (!glyph) return null

  return <span className="icon">{glyph}</span>
}
