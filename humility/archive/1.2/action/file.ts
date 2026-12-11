// read only file access for the web file browser.

import { execFileSync } from 'node:child_process'
import { readdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { cwd, read } from 'utility/file'

let max_files = 20000
let skipped = new Set(['node_modules', '.git', '.cache', 'dist', 'build', '.venv', '__pycache__'])

export function list_files(payload: { root?: string } = {}) {
  let root = payload.root ? resolve(payload.root) : cwd()
  let files = run_rg(root)

  if (!files) files = walk(root, '', 0)

  return { root, files: files.slice(0, max_files) }
}

export function read_file(payload: { root?: string; path: string }) {
  let root = payload.root ? resolve(payload.root) : cwd()
  let path = resolve(root, payload.path)

  return { path, content: read(path) }
}

function run_rg(root: string) {
  try {
    let output = execFileSync(
      'rg',
      [
        '--files',
        '--hidden',
        '--glob',
        '!**/.git/**',
        '--glob',
        '!**/node_modules/**',
        '--glob',
        '!**/.cache/**',
      ],
      { cwd: root, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 },
    )

    return output.split('\n').filter(Boolean).sort()
  } catch {
    return
  }
}

function walk(folder: string, prefix: string, depth: number): string[] {
  if (depth > 6) return []

  let entries
  try {
    entries = readdirSync(folder, { withFileTypes: true })
  } catch {
    return []
  }

  let files: string[] = []

  for (let entry of entries) {
    if (entry.name.startsWith('.') || skipped.has(entry.name)) continue

    let relative = prefix ? `${prefix}/${entry.name}` : entry.name

    if (entry.isDirectory()) {
      files.push(...walk(`${folder}/${entry.name}`, relative, depth + 1))
    } else {
      files.push(relative)
    }
  }

  return files
}
