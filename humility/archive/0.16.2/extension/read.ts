import { load } from 'backend/tools'
import { read_file } from 'utility/file'

load({
  name: 'read',
  description: 'Read a UTF-8 text file inside the working directory.',
  parameters: {
    type: 'object',
    properties: { path: { type: 'string', description: 'Relative file path.' } },
    required: ['path'],
    additionalProperties: false,
  },
  async fn({ path }, _append, finish) {
    try {
      finish({ content: await read_file(path) })
    } catch (error) {
      finish({ content: String(error), error })
    }
  },
})
