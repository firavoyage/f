import { load } from 'backend/tools'
import { run_command } from 'utility/subprocess'

load({
  name: 'bash',
  description:
    'Run a shell command. Runs through the system shell, so pipes, redirects, multiple commands, and scripts all work. Output is capped to the last 100KB.',
  parameters: {
    type: 'object',
    properties: {
      command: {
        type: 'string',
        description: 'The shell command to run. May span multiple lines.',
      },
      timeout: {
        type: 'number',
        description: 'Timeout in seconds. Defaults to 60. Use 0 for no timeout.',
        default: 60,
      },
      cwd: {
        type: 'string',
        description: 'Working directory. Defaults to the home directory.',
      },
    },
    required: ['command'],
    additionalProperties: false,
  },
  async fn({ command, timeout = 60, cwd }, append, finish) {
    try {
      let result = await run_command(command, append, timeout, cwd)
      let content = result.output
      if (result.truncated) content = `[Showing last ${result.shown_bytes} of ${result.total_bytes} bytes]\n${content}`
      if (result.timed_out) content += `\n\nCommand timed out after ${timeout}s`
      if (!result.timed_out && result.status != 0) content += `\n\nCommand exited with code ${result.status}`
      finish({ content })
    } catch (error) {
      finish({ content: String(error), error })
    }
  },
})
