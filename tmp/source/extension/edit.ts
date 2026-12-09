import { load } from 'backend/tools'
import { read_text, resolve_file, write_text } from 'utility/file'

type exact_edit = { oldText: string; newText: string }

// pi's built-in edit: every oldText must occur exactly once and all edits are
// matched against the original content before anything is written.
function apply_exact_edits(content: string, edits: exact_edit[]) {
  for (let { oldText, newText } of edits) {
    if (oldText === '') throw err('oldText must not be empty')
    let first = content.indexOf(oldText)
    if (first == -1) throw err(`could not find oldText in file: ${JSON.stringify(oldText.slice(0, 60))}`)
    let second = content.indexOf(oldText, first + 1)
    if (second != -1) throw err(`found multiple occurrences of oldText; it must be unique`)
    content = content.slice(0, first) + newText + content.slice(first + oldText.length)
  }
  return content
}

load({
  name: 'edit',
  description:
    'Edit a text file by exact string replacement. Each oldText must occur exactly once and all edits apply to the original content.',
  parameters: {
    type: 'object',
    properties: {
      path: { type: 'string', description: 'Relative file path.' },
      edits: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            oldText: { type: 'string', description: 'Exact text to replace.' },
            newText: { type: 'string', description: 'Replacement text.' },
          },
          required: ['oldText', 'newText'],
          additionalProperties: false,
        },
      },
    },
    required: ['path', 'edits'],
    additionalProperties: false,
  },
  async fn({ path, edits = [] }, _append, finish) {
    try {
      let full_path = await resolve_file(path)
      let content = await read_text(full_path)
      let result = apply_exact_edits(content, edits)
      if (result == content) {
        finish({ content: `No changes made to ${path}.` })
        return
      }
      await write_text(full_path, result)
      finish({ content: `Successfully replaced ${edits.length} block(s) in ${path}.` })
    } catch (error) {
      finish({ content: String(error), error })
    }
  },
})
