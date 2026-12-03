import {
  HASH_LEN,
  anchor_index,
  join_lines,
  render_row,
  split_lines,
  type served_row,
} from 'utility/hashline'
import { read_text, resolve_file, write_text } from 'utility/file'
import { remember_served, served_row_at, was_served } from 'utility/served'
import { render_diff } from 'utility/diff'
import { remember_undo } from 'utility/undo'

export type edit_item = {
  anchor_from: string
  anchor_to: string
  at?: string
  text?: string
  text_ref?: { anchor_from: string; anchor_to: string; file?: string; mode?: string }
}

export type edit_request = {
  file: string
  edits: edit_item[]
  dry_run?: boolean
}

type buffer = {
  path: string
  display: string
  old_lines: string[]
  lines: string[]
  anchors: string[]
  index: Map<string, number>
}

type op = { buffer: buffer; start: number; delete_count: number; content: string[] }
type found = { line?: number; failure?: string }

export async function apply_edit(request: edit_request) {
  let primary = await load_buffer(request.file)

  let buffers = new Map<string, buffer>()
  buffers.set(primary.path, primary)

  let failures: string[] = []
  let ops: op[] = []
  let referenced: string[] = []

  let edits = is(request.edits, 'array') ? request.edits : []
  if (!edits.length) failures.push('[E_BAD_PAYLOAD] "edits" must be a non-empty array.')

  for (let i = 0; i < edits.length; i++) {
    let item = edits[i]
    referenced.push(item.anchor_from, item.anchor_to)

    let from = find_line(primary, item.anchor_from)
    let to = find_line(primary, item.anchor_to)
    if (from.failure || to.failure) {
      failures.push(`- edit[${i}] (${primary.display}) ${from.failure ?? to.failure}`)
      continue
    }

    let start_line = from.line!
    let end_line = to.line!
    if (start_line > end_line) [start_line, end_line] = [end_line, start_line]

    let content = await resolve_payload(item, i, primary, buffers, ops, failures, referenced)
    if (content == undefined) continue

    let at = item.at ?? 'in-place'
    if (at != 'in-place' && start_line != end_line) {
      failures.push(
        `- edit[${i}] (${primary.display}) [E_BAD_PAYLOAD] "at": "${at}" needs a single-line target; the range spans ${end_line - start_line + 1} lines.`,
      )
      continue
    }

    if (at == 'before') ops.push({ buffer: primary, start: start_line, delete_count: 0, content })
    else if (at == 'after')
      ops.push({ buffer: primary, start: end_line + 1, delete_count: 0, content })
    else ops.push({ buffer: primary, start: start_line, delete_count: end_line - start_line + 1, content })
  }

  if (failures.length) return { content: refusal(failures, primary, referenced) }

  for (let buffer of buffers.values()) {
    let buffer_ops = ops.filter((entry) => entry.buffer == buffer)
    buffer_ops.sort((a, b) => b.start - a.start)
    for (let entry of buffer_ops) {
      buffer.lines.splice(entry.start, entry.delete_count, ...entry.content)
    }
  }

  let changed = []
  for (let buffer of buffers.values()) {
    let old_content = join_lines(buffer.old_lines)
    let new_content = join_lines(buffer.lines)
    if (old_content != new_content) changed.push({ buffer, old_content, new_content })
  }

  if (!changed.length) return { content: `No changes made to ${primary.display}.` }

  let sections: string[] = []
  let total_ops = ops.length

  for (let { buffer, old_content, new_content } of changed) {
    let { anchors: new_anchors } = anchor_index(buffer.path, buffer.lines)
    let rendered = render_diff(buffer.old_lines, buffer.lines, buffer.anchors, new_anchors)
    remember_served(buffer.path, rendered.rows)

    if (!request.dry_run) {
      await write_text(buffer.path, new_content)
      remember_undo({ path: buffer.path, before: old_content, after: new_content })
    }

    sections.push(`--- ${buffer.display} ---\n${rendered.diff}`)
  }

  let summary = request.dry_run
    ? `[DRY RUN] would edit ${changed.length} file(s) — ${total_ops} edit(s).`
    : `Successfully edited ${changed.length} file(s) — ${total_ops} edit(s) applied.`
  return { content: `${summary}\n\n${sections.join('\n\n')}` }
}

async function load_buffer(display: string) {
  let path = await resolve_file(display)
  let old_lines = split_lines(await read_text(path))
  let { anchors, index } = anchor_index(path, old_lines)
  return { path, display, old_lines, lines: [...old_lines], anchors, index }
}

function find_line(buffer: buffer, anchor: any): found {
  if (!is(anchor, 'string') || anchor.length != HASH_LEN) {
    return { failure: `[E_MALFORMED_ANCHOR] "${anchor}" is not a bare ${HASH_LEN}-char anchor.` }
  }
  if (!was_served(buffer.path, anchor)) {
    return { failure: `[E_UNKNOWN_ANCHOR] anchor "${anchor}" was never served for ${buffer.display}; read the file first.` }
  }
  let line = buffer.index.get(anchor)
  if (line == undefined) {
    return { failure: `[E_STALE_ANCHOR] anchor "${anchor}" no longer resolves to the line it was served from in ${buffer.display}.` }
  }
  return { line }
}

async function resolve_payload(
  item: edit_item,
  i: number,
  primary: buffer,
  buffers: Map<string, buffer>,
  ops: op[],
  failures: string[],
  referenced: string[],
): Promise<string[] | undefined> {
  if (is(item.text, 'string')) {
    return item.text === '' ? [] : split_lines(item.text)
  }

  if (!item.text_ref) {
    failures.push(`- edit[${i}] (${primary.display}) [E_BAD_PAYLOAD] supply "text" or "text_ref".`)
    return undefined
  }

  let ref_display = item.text_ref.file ?? primary.display
  let ref = primary
  if (ref_display != primary.display) {
    let ref_path = await resolve_file(ref_display)
    let existing = buffers.get(ref_path)
    if (!existing) {
      existing = await load_buffer(ref_display)
      buffers.set(existing.path, existing)
    }
    ref = existing
  }

  referenced.push(item.text_ref.anchor_from, item.text_ref.anchor_to)

  let from = find_line(ref, item.text_ref.anchor_from)
  let to = find_line(ref, item.text_ref.anchor_to)
  if (from.failure || to.failure) {
    failures.push(`- edit[${i}] (${ref.display}) ${from.failure ?? to.failure}`)
    return undefined
  }

  let start_line = from.line!
  let end_line = to.line!
  if (start_line > end_line) [start_line, end_line] = [end_line, start_line]

  if (item.text_ref.mode == 'cut') {
    ops.push({ buffer: ref, start: start_line, delete_count: end_line - start_line + 1, content: [] })
  }

  return ref.old_lines.slice(start_line, end_line + 1)
}

function refusal(failures: string[], primary: buffer, referenced: string[]) {
  let fresh = fresh_section(primary, referenced)
  let body = failures.join('\n')
  let note = fresh ? `\n\nCurrent range (fresh read):\n${fresh}` : ''
  return `${body}\n\nNothing was written.${note}`
}

// re-serves the current file lines around every anchor the call named, so the retry
// carries valid anchors without a separate read.
function fresh_section(buffer: buffer, anchors: string[]) {
  let centers: number[] = []
  for (let anchor of anchors) {
    let line = buffer.index.get(anchor)
    if (line != undefined) {
      centers.push(line)
      continue
    }
    let row = served_row_at(buffer.path, anchor)
    if (row) centers.push(row.number - 1)
  }
  if (!centers.length) return ''

  let chosen = set()
  for (let center of centers) {
    for (let d = -3; d <= 3; d++) {
      let n = center + d
      if (n >= 0 && n < buffer.old_lines.length) chosen.add(n)
    }
  }

  let output: string[] = []
  let rows: served_row[] = []
  let last = -1
  for (let i of array(chosen).sort((a, b) => a - b)) {
    if (last >= 0 && i > last + 1) output.push(' ...')
    output.push(render_row(buffer.anchors[i], buffer.old_lines[i]))
    rows.push({ anchor: buffer.anchors[i], line: buffer.old_lines[i], number: i + 1 })
    last = i
  }

  remember_served(buffer.path, rows)
  return output.join('\n')
}
