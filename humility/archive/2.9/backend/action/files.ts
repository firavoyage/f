// file app actions, list a folder and read a file.

import { readdir } from 'node:fs/promises'
import { home, join, read } from 'backend/file'

export type folder_entry = {
  name: string
  path: string
  is_directory: boolean
}

export async function list_folder(path?: string): Promise<folder_entry[]> {
  let target = path || home()
  let dirents = await readdir(target, { withFileTypes: true })

  return dirents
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
