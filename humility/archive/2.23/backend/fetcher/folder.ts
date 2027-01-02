// import a folder from the workspace into the drive index.

import { readdir, readFile, stat } from 'node:fs/promises'
import * as file from 'backend/file'
import * as storage from 'backend/drive_storage'

export type folder_import = {
  id: string
  path: string
  origin: string
}

let mime_types: Record<string, string> = {
  html: 'text/html',
  htm: 'text/html',
  md: 'text/markdown',
  markdown: 'text/markdown',
  txt: 'text/plain',
  json: 'application/json',
  js: 'text/javascript',
  mjs: 'text/javascript',
  ts: 'text/typescript',
  css: 'text/css',
  csv: 'text/csv',
  svg: 'image/svg+xml',
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  gif: 'image/gif',
  webp: 'image/webp',
  avif: 'image/avif',
  ico: 'image/x-icon',
  pdf: 'application/pdf',
  mp3: 'audio/mpeg',
  mp4: 'video/mp4',
  webm: 'video/webm',
  woff: 'font/woff',
  woff2: 'font/woff2',
}

export function mime_of(ext: string) {
  return mime_types[ext] ?? 'application/octet-stream'
}

export function ext_of(path: string) {
  return file.extname(path).replace(/^\./, '').toLowerCase()
}

type context = {
  id: string
  root: string
  origin: string
}

async function import_entry(path: string, parent: string, context: context) {
  let info = await stat(path)

  if (info.isDirectory()) {
    let folder = storage.create_file({
      label: file.basename(path),
      path,
      type: 'folder',
      parent,
      root: context.root,
      origin: context.origin,
      import_id: context.id,
    })

    let entries = await readdir(path)
    let count = 0

    for (let entry of entries) {
      if (entry.startsWith('.')) continue
      count += await import_entry(file.join(path, entry), folder.id, context)
    }

    return count
  }

  let content = await readFile(path)
  let hash = await storage.put_object(content)
  let ext = ext_of(path)

  storage.create_file({
    label: file.basename(path, file.extname(path)),
    ext,
    path,
    type: mime_of(ext),
    size: info.size,
    hash,
    parent,
    root: context.root,
    origin: context.origin,
    import_id: context.id,
    created_at: info.birthtimeMs || info.mtimeMs,
    updated_at: info.mtimeMs,
  })

  return 1
}

export async function import_folder(options: folder_import) {
  let context = { id: options.id, root: options.id, origin: options.origin }

  await storage.append_log(options.id, 'info', `import folder ${options.path}`)
  let count = await import_entry(options.path, '', context)
  await storage.append_log(options.id, 'info', `imported ${count} files`)

  return count
}
