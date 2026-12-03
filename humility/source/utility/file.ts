import { mkdir, readFile, realpath, writeFile } from 'node:fs/promises'
import { dirname, isAbsolute, resolve, sep } from 'node:path'
import { workspace_root } from 'utility/workspace'

// resolves a path inside the workspace root and keeps symlinks contained.
// with create, missing parents are made and a missing leaf is allowed.
export async function resolve_file(path: string, create = false) {
  if (!path || isAbsolute(path) || path.includes('\0')) {
    throw err('path should be a non-empty relative path')
  }

  let root = await realpath(workspace_root())
  let full_path = resolve(root, path)
  if (full_path != root && !full_path.startsWith(`${root}${sep}`)) {
    throw err('path should stay inside the working directory')
  }

  if (create) await mkdir(dirname(full_path), { recursive: true })

  let actual_path = await realpath(full_path).catch((error) => {
    if (create && error.code == 'ENOENT') return full_path
    throw error
  })
  if (actual_path != root && !actual_path.startsWith(`${root}${sep}`)) {
    throw err('path should stay inside the working directory')
  }

  return full_path
}

export async function read_text(full_path: string) {
  return readFile(full_path, 'utf8')
}

export async function write_text(full_path: string, content: string) {
  await writeFile(full_path, content, 'utf8')
}

export async function read_file(path: string) {
  return read_text(await resolve_file(path))
}

export async function write_file(path: string, content: string) {
  let full_path = await resolve_file(path, true)
  await write_text(full_path, content)
  return full_path
}
