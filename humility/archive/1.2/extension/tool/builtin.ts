// builtin tools available to generated replies.

import { exec as exec_callback } from 'node:child_process'
import { promisify } from 'node:util'
import { parse } from 'yaml'
import { read as read_file, write as write_file } from 'utility/file'
import { env_file } from 'action/path'

let exec = promisify(exec_callback)

export let builtin_tools: Record<string, tool> = {
  read: {
    schema: {
      type: 'function',
      function: {
        name: 'read',
        description: 'read a file',
        parameters: {
          type: 'object',
          properties: { path: { type: 'string' } },
          required: ['path'],
        },
      },
    },
    call({ path }) {
      return read_file(path)
    },
  },

  write: {
    schema: {
      type: 'function',
      function: {
        name: 'write',
        description: 'write a file',
        parameters: {
          type: 'object',
          properties: {
            path: { type: 'string' },
            content: { type: 'string' },
          },
          required: ['path', 'content'],
        },
      },
    },
    call({ path, content }) {
      write_file(path, content)
      return `wrote ${path}`
    },
  },

  edit: {
    schema: {
      type: 'function',
      function: {
        name: 'edit',
        description: 'replace text in a file',
        parameters: {
          type: 'object',
          properties: {
            path: { type: 'string' },
            old_text: { type: 'string' },
            new_text: { type: 'string' },
          },
          required: ['path', 'old_text', 'new_text'],
        },
      },
    },
    call({ path, old_text, new_text }) {
      let content = read_file(path)
      if (!content.includes(old_text)) return `text not found in ${path}`
      write_file(path, content.replace(old_text, new_text))
      return `edited ${path}`
    },
  },

  bash: {
    schema: {
      type: 'function',
      function: {
        name: 'bash',
        description: 'run a shell command',
        parameters: {
          type: 'object',
          properties: { command: { type: 'string' } },
          required: ['command'],
        },
      },
    },
    async call({ command }) {
      let { stdout, stderr } = await exec(command)
      return `${stdout}${stderr}`
    },
  },

  web_fetch: {
    schema: {
      type: 'function',
      function: {
        name: 'web_fetch',
        description: 'fetch a web page',
        parameters: {
          type: 'object',
          properties: { url: { type: 'string' } },
          required: ['url'],
        },
      },
    },
    async call({ url }) {
      let response = await fetch(url)
      let text = await response.text()
      return text.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
    },
  },

  web_search: {
    schema: {
      type: 'function',
      function: {
        name: 'web_search',
        description: 'search the web',
        parameters: {
          type: 'object',
          properties: { query: { type: 'string' } },
          required: ['query'],
        },
      },
    },
    async call({ query }) {
      let key = read_env().exa
      if (!key) return 'exa key is missing'

      let response = await fetch('https://api.exa.ai/search', {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          'x-api-key': key,
        },
        body: JSON.stringify({ query, numResults: 5, contents: { text: true } }),
      })

      return JSON.stringify(await response.json())
    },
  },
}

function read_env(): Record<string, string> {
  try {
    return parse(read_file(env_file)) ?? {}
  } catch {
    return {}
  }
}
