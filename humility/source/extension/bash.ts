import { load } from 'backend/tools'
import { run_command } from 'utility/subprocess'

load({
  name: 'bash',
  description:
    'Run a shell command in the working directory. Runs through the system shell, so pipes, redirects, multiple commands, and scripts all work. Output streams as it arrives.',
  parameters: {
    type: 'object',
    properties: {
      command: {
        type: 'string',
        description: 'The shell command to run. May span multiple lines.',
      },
      timeout: {
        type: 'number',
        description: 'Timeout in seconds. Defaults to 60.',
        default: 60,
      },
      cwd: {
        type: 'string',
        description: 'Working directory. Defaults to the process working directory.',
      },
    },
    required: ['command'],
    additionalProperties: false,
  },
  async fn({ command, timeout = 60, cwd }, append, finish) {
    try {
      let result = await run_command(command, (content) => append({ content }), timeout, cwd)
      finish({
        content: result.timed_out ? `${result.output}\ntimed out after ${timeout}s` : result.output,
      })
    } catch (error) {
      finish({ content: String(error), error })
    }
  },
})
