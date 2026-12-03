import { mkdir, readFile, realpath, writeFile } from 'node:fs/promises'
import { dirname, isAbsolute, resolve, sep } from 'node:path'

export async function read_file(path: string) {
  let full_path = resolve_path(path)
  await validate_real_path(full_path)
  return readFile(full_path, 'utf8')
}

export async function write_file(path: string, content: string) {
  let full_path = resolve_path(path)
  await mkdir(dirname(full_path), { recursive: true })
  await validate_real_path(dirname(full_path))
  await validate_real_path(full_path, true)
  await writeFile(full_path, content, 'utf8')
  return full_path
}

function resolve_path(path: string) {
  if (!path || isAbsolute(path) || path.includes('\0')) {
    throw err('path should be a non-empty relative path')
  }
  let root = resolve(process.cwd())
  let full_path = resolve(root, path)
  if (full_path != root && !full_path.startsWith(`${root}${sep}`)) {
    throw err('path should stay inside the working directory')
  }
  return full_path
}

async function validate_real_path(path: string, allow_missing = false) {
  let root = await realpath(process.cwd())
  let actual_path = await realpath(path).catch((error) => {
    if (allow_missing && error.code == 'ENOENT') return path
    throw error
  })
  if (actual_path != root && !actual_path.startsWith(`${root}${sep}`)) {
    throw err('path should stay inside the working directory')
  }
}
