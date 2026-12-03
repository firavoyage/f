import { load } from 'backend/tools'
import { read_text, resolve_file } from 'utility/file'
import { split_lines, truncate_head } from 'utility/hashline'

load({
  name: 'read',
  description: 'Read a UTF-8 text file inside the working directory.',
  parameters: {
    type: 'object',
    properties: {
      path: { type: 'string', description: 'Relative file path.' },
      offset: { type: 'number', description: '1-indexed first line to read.' },
      limit: { type: 'number', description: 'Maximum number of lines to read.' },
    },
    required: ['path'],
    additionalProperties: false,
  },
  async fn({ path, offset = 1, limit }, _append, finish) {
    try {
      let content = await read_text(await resolve_file(path))
      let lines = split_lines(content)
      let start = Math.max(0, offset - 1)
      let shown = truncate_head(lines.slice(start), limit ?? undefined)
      let text = shown.lines.join('\n')
      let shown_end = start + shown.lines.length
      let note =
        shown_end < lines.length
          ? `\n[Showing lines ${start + 1}-${shown_end} of ${lines.length} total. Use offset=${shown_end + 1} to continue.]`
          : ''
      finish({ content: text + note })
    } catch (error) {
      finish({ content: String(error), error })
    }
  },
})
