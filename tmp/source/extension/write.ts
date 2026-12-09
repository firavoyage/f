import { load } from 'backend/tools'
import { write_file } from 'utility/file'

load({
  name: 'write',
  description: 'Write a UTF-8 text file inside the working directory.',
  parameters: {
    type: 'object',
    properties: {
      path: { type: 'string', description: 'Relative file path.' },
      content: { type: 'string', description: 'Complete file contents.' },
    },
    required: ['path', 'content'],
    additionalProperties: false,
  },
  async fn({ path, content }, _append, finish) {
    try {
      await write_file(path, content)
      finish({ content: `wrote ${content.length} chars to ${path}` })
    } catch (error) {
      finish({ content: String(error), error })
    }
  },
})
