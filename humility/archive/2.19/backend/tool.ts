// agent tools, run on the server against the local machine.

import { spawn } from 'node:child_process'
import * as file from 'backend/file'
import { tool_path } from 'backend/chat_storage'
import { preferences } from 'backend/action/preferences'
import type { tool_call } from 'shared/chat'
import type { tool_schema } from 'utility/generation'

export type tool = {
  name: string
  description: string
  parameters: Record<string, any>
  run: (args: any) => Promise<string>
}

async function run_bash(args: any) {
  let command = String(args?.command ?? '')

  return new Promise<string>((resolve) => {
    let child = spawn('bash', ['-lc', command], { cwd: args?.cwd || file.home() })
    let output = ''

    child.stdout.on('data', (chunk) => (output += chunk))
    child.stderr.on('data', (chunk) => (output += chunk))
    child.on('error', (error) => resolve(String(error)))
    child.on('close', (code) =>
      resolve(output.trim() ? `${output.trimEnd()}\n${code == 0 ? '' : `exit ${code}`}`.trimEnd() : `exit ${code}`),
    )
  })
}

export let tools: Record<string, tool> = {
  read: {
    name: 'read',
    description: 'read a file from disk',
    parameters: {
      type: 'object',
      properties: { path: { type: 'string', description: 'absolute file path' } },
      required: ['path'],
    },
    async run(args) {
      return file.read(String(args.path))
    },
  },
  write: {
    name: 'write',
    description: 'write a file, overwriting it',
    parameters: {
      type: 'object',
      properties: {
        path: { type: 'string', description: 'absolute file path' },
        content: { type: 'string', description: 'full file content' },
      },
      required: ['path', 'content'],
    },
    async run(args) {
      await file.write(String(args.path), String(args.content ?? ''))
      return `wrote ${String(args.content ?? '').length} chars to ${args.path}`
    },
  },
  edit: {
    name: 'edit',
    description: 'replace an exact string in a file',
    parameters: {
      type: 'object',
      properties: {
        path: { type: 'string', description: 'absolute file path' },
        old_string: { type: 'string', description: 'exact text to find' },
        new_string: { type: 'string', description: 'replacement text' },
      },
      required: ['path', 'old_string', 'new_string'],
    },
    async run(args) {
      let content = await file.read(String(args.path))
      if (!content.includes(String(args.old_string))) {
        throw new Error('old_string not found')
      }
      await file.write(
        String(args.path),
        content.replace(String(args.old_string), String(args.new_string)),
      )
      return `edited ${args.path}`
    },
  },
  bash: {
    name: 'bash',
    description: 'run a bash command',
    parameters: {
      type: 'object',
      properties: {
        command: { type: 'string', description: 'command to run' },
        cwd: { type: 'string', description: 'working directory' },
      },
      required: ['command'],
    },
    run: run_bash,
  },
}

export function tool_names() {
  return Object.keys(tools)
}

export function tool_schemas(names: string[]): tool_schema[] {
  return names
    .filter((name) => tools[name])
    .map((name) => ({
      type: 'function',
      function: {
        name,
        description: tools[name].description,
        parameters: tools[name].parameters,
      },
    }))
}

function parse_args(raw: string) {
  try {
    return JSON.parse(raw || '{}')
  } catch {
    return {}
  }
}

export async function run_tool(call: tool_call) {
  let tool = tools[call.name]
  if (!tool) return `unknown tool ${call.name}`

  let output: string
  try {
    output = await tool.run(parse_args(call.args))
  } catch (error) {
    output = `error: ${String(error)}`
  }

  let limit = preferences.tool_output_limit ?? 20000
  if (output.length <= limit) return output

  let path = tool_path(call.id)
  await file.write(path, output)
  return `${output.slice(0, limit)}\n\ntruncated, full output at ${path}`
}
