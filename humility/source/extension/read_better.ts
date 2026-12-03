import { load } from 'backend/tools'
import { read_text, resolve_file } from 'utility/file'
import {
  HASH_LEN,
  HASH_SEP,
  MAX_READ_LINES,
  anchor_index,
  render_row,
  split_lines,
  truncate_head,
  type served_row,
} from 'utility/hashline'
import { remember_served } from 'utility/served'

let declaration =
  /^\s*(export\s+|default\s+|async\s+|pub\s+|public\s+|private\s+|protected\s+|static\s+)*(function|class|interface|type|enum|const|let|var|def|struct|impl|fn|trait|module|namespace|record|@)\b/
load({
  name: 'read',
  description: `Read one text file via \`file\`, with optional \`windows\` and top-level \`mode\`. Served mode (default) returns each line as \`HASH${HASH_SEP}content\` where HASH is a ${HASH_LEN}-char anchor and the \`edit\` anchor. \`mode: "verbatim"\` returns plain text with no anchors (uncapped). \`mode: "outline"\` serves only symbol declaration lines as anchors. Pass \`windows\`: \`[{ offset, limit }]\` or \`[{ around_anchor, radius }]\`, at most 16. Inline \`[...]\` notices are not file content.`,
  parameters: {
    type: 'object',
    properties: {
      file: { type: 'string', description: 'Path to the text file to read.' },
      windows: {
        type: 'array',
        description:
          'Line ranges in this file: { offset, limit } (1-indexed) or { around_anchor, radius } (default 10). Every returned row is served, so anchors from all windows work in one edit.',
        items: {
          type: 'object',
          properties: {
            offset: { type: 'number', description: 'Start line, 1-indexed.' },
            limit: { type: 'number', description: 'Number of lines. Defaults to 50.' },
            around_anchor: { type: 'string', description: 'A 4-char anchor this session served.' },
            radius: { type: 'number', description: 'Lines before and after the anchor. Defaults to 10.' },
          },
          additionalProperties: false,
        },
      },
      mode: {
        type: 'string',
        enum: ['served', 'verbatim', 'outline'],
        description: 'served (default), verbatim (no anchors), outline (declaration lines only).',
      },
    },
    required: ['file'],
    additionalProperties: false,
  },
  async fn({ file, windows, mode = 'served' }, _append, finish) {
    try {
      let full_path = await resolve_file(file)
      let content = await read_text(full_path)
      if (content.includes('\0')) {
        finish({ content: `[binary file: ${file}]` })
        return
      }

      let lines = split_lines(content)
      let total = lines.length
      let { anchors, index } = anchor_index(full_path, lines)

      if (mode == 'verbatim') {
        finish({ content: `[${file} (verbatim, ${total} lines total)]\n${content}` })
        return
      }

      if (mode == 'outline') {
        let output: string[] = []
        let rows: served_row[] = []
        for (let i = 0; i < total; i++) {
          if (!declaration.test(lines[i])) continue
          output.push(render_row(anchors[i], lines[i]))
          rows.push({ anchor: anchors[i], line: lines[i], number: i + 1 })
        }
        remember_served(full_path, rows)
        finish({ content: `[${file} (outline, ${total} lines total)]\n${output.join('\n')}` })
        return
      }

      let requests = is(windows, 'array') && windows.length ? windows : [{ offset: 1, limit: MAX_READ_LINES }]
      let sections: string[] = []
      let all_rows: served_row[] = []

      for (let window of requests) {
        let start = 0
        let end = total

        if (has(window, 'around_anchor')) {
          let center = index.get(window.around_anchor)
          if (center == undefined) {
            sections.push(`[E_UNKNOWN_ANCHOR] "${window.around_anchor}" was never served for ${file}.`)
            continue
          }
          let radius = window.radius ?? 10
          start = Math.max(0, center - radius)
          end = Math.min(total, center + radius + 1)
        } else {
          let offset = window.offset ?? 1
          let limit = window.limit ?? 50
          if (offset > total) {
            sections.push(`[offset ${offset} is beyond end of file (${total} lines total)]`)
            continue
          }
          start = offset - 1
          end = Math.min(total, start + limit)
        }

        let shown = truncate_head(lines.slice(start, end))
        let output: string[] = []
        for (let i = 0; i < shown.lines.length; i++) {
          let n = start + i
          output.push(render_row(anchors[n], lines[n]))
          all_rows.push({ anchor: anchors[n], line: lines[n], number: n + 1 })
        }

        let from = start + 1
        let to = start + shown.lines.length
        sections.push(`[${file} (lines ${from}-${to} of ${total} total)]\n${output.join('\n')}`)
        if (to < total) {
          sections.push(`[Showing lines ${from}-${to} of ${total} total. Use offset=${to + 1} to continue.]`)
        }
      }

      remember_served(full_path, all_rows)
      finish({ content: sections.join('\n') })
    } catch (error) {
      finish({ content: String(error), error })
    }
  },
})
