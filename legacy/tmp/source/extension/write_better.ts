import { load } from 'backend/tools'
import { write_file } from 'utility/file'
import { clear_served } from 'utility/served'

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
      let full_path = await write_file(path, content)
      // a whole-file write retires every anchor served for it.
      clear_served(full_path)
      finish({ content: `wrote ${content.length} chars to ${path}` })
    } catch (error) {
      finish({ content: String(error), error })
    }
  },
})
