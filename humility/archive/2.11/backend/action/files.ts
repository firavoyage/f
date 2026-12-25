// file app actions, list a folder and read a file.

import { readdir } from 'node:fs/promises'
import { does_exist, home, join, read } from 'backend/file'

export type folder_entry = {
  name: string
  path: string
  is_directory: boolean
}

async function hidden_patterns(folder: string) {
  let file = join(folder, '.hidden')
  if (!(await does_exist(file))) return []

  return (await read(file))
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('#'))
}

function matches_pattern(name: string, pattern: string) {
  if (name == pattern) return true
  if (!pattern.includes('*') && !pattern.includes('?')) return false

  let regex = new RegExp(
    '^' +
      pattern
        .replace(/[.+^${}()|[\]\\]/g, '\\$&')
        .replace(/\*/g, '.*')
        .replace(/\?/g, '.') +
      '$',
  )

  return regex.test(name)
}

export async function list_folder(path?: string): Promise<folder_entry[]> {
  let target = path || home()
  let dirents = await readdir(target, { withFileTypes: true })
  let patterns = await hidden_patterns(target)

  return dirents
    .filter((dirent) => !dirent.name.startsWith('.'))
    .filter((dirent) => !patterns.some((pattern) => matches_pattern(dirent.name, pattern)))
    .map((dirent) => ({
      name: dirent.name,
      path: join(target, dirent.name),
      is_directory: dirent.isDirectory(),
    }))
    .sort(
      (a, b) =>
        Number(b.is_directory) - Number(a.is_directory) ||
        a.name.localeCompare(b.name),
    )
}

export async function read_file(path: string) {
  return read(path)
}

export let actions: Record<string, (payload: any, broadcast_id: string) => any> =
  {
    'files.list_folder'(payload) {
      return list_folder(payload?.path)
    },
    'files.read_file'(payload) {
      return read_file(payload?.path)
    },
  }
