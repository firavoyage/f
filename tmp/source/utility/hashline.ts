import { createHash } from 'node:crypto'

export type served_row = { anchor: string; line: string; number: number }

export const ALPHA = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
export const HASH_LEN = 4
export const HASH_SEP = '│'

export const MAX_READ_LINES = 2000
export const MAX_READ_BYTES = 50 * 1024

// a 4-char base62 anchor derived from the file path, the raw line bytes and a probe.
// occurrence/order independent for unique lines: inserting a line above does not move it.
export function anchor_for(file: string, line: string, probe: number) {
  let digest = createHash('sha1')
    .update(file)
    .update('\0')
    .update(line)
    .update('\0')
    .update(String(probe))
    .digest()

  let value = digest.readUInt32BE(0)
  let anchor = ''
  for (let i = 0; i < HASH_LEN; i++) {
    anchor += ALPHA[value % ALPHA.length]
    value = Math.floor(value / ALPHA.length)
  }
  return anchor
}

// one unique anchor per line; duplicates and collisions probe forward, and all-digit
// spellings are skipped so an anchor never reads like a line number.
export function anchors_for(file: string, lines: string[]) {
  let used = set()
  let seen = dict()
  let anchors = []

  for (let line of lines) {
    let probe = seen.get(line) ?? 0
    let anchor = anchor_for(file, line, probe)
    while (has(used, anchor) || /^\d{4}$/.test(anchor)) {
      probe++
      anchor = anchor_for(file, line, probe)
    }
    seen.set(line, probe + 1)
    used.add(anchor)
    anchors.push(anchor)
  }

  return anchors
}

export function anchor_index(file: string, lines: string[]) {
  let anchors = anchors_for(file, lines)
  let index = dict()
  for (let i = 0; i < anchors.length; i++) {
    if (!index.has(anchors[i])) index.set(anchors[i], i)
  }
  return { anchors, index }
}

export function split_lines(content: string) {
  return content.split('\n')
}

export function join_lines(lines: string[]) {
  return lines.join('\n')
}

export function render_row(anchor: string, line: string) {
  return `${anchor}${HASH_SEP}${line}`
}

// first N lines under a line and byte budget, like pi's truncateHead.
export function truncate_head(lines: string[], limit = MAX_READ_LINES) {
  let selected: string[] = []
  let bytes = 0

  for (let line of lines) {
    if (selected.length >= limit) break
    let size = Buffer.byteLength(line, 'utf8') + (selected.length ? 1 : 0)
    if (selected.length && bytes + size > MAX_READ_BYTES) break
    selected.push(line)
    bytes += size
  }

  return { lines: selected, total: lines.length }
}

// last N bytes capped on a utf-8 boundary, like pi's truncateTail for a single string.
export function truncate_tail(text: string, max_bytes: number) {
  let bytes = Buffer.byteLength(text, 'utf8')
  if (bytes <= max_bytes) return { text, truncated: false }

  let buffer = Buffer.from(text, 'utf8')
  let tail = buffer.subarray(buffer.length - max_bytes).toString('utf8')
  // drop a leading partial replacement character from the cut.
  tail = tail.replace(/^\uFFFD/, '')
  return { text: tail, truncated: true }
}
