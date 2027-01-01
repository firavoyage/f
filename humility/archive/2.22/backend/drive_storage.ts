// drive storage: content addressed objects and a sqlite index over them.
//
// every file points to an object by its sha256. objects live under
// data/object split by the first two and next two hash characters.
// the index lives at data/drive/index.sqlite, import logs at data/drive/log.

import { DatabaseSync } from 'node:sqlite'
import { createHash, randomUUID } from 'node:crypto'
import { readFile, writeFile } from 'node:fs/promises'
import * as file from 'backend/file'
import { now, format } from 'utility/time'
import { build_where } from 'backend/drive_query'
import type {
  drive_file,
  drive_filter,
  drive_import,
  drive_sort,
} from 'shared/drive'

let drive_folder = file.data('drive')
let object_folder = file.data('object')
let database_path = file.join(drive_folder, 'index.sqlite')
let log_folder = file.join(drive_folder, 'log')

let columns = [
  'id',
  'label',
  'ext',
  'path',
  'type',
  'size',
  'hash',
  'url',
  'parent',
  'root',
  'origin',
  'import_id',
  'created_at',
  'updated_at',
  'imported_at',
]

let db: DatabaseSync

export function object_path(hash: string) {
  return file.join(object_folder, hash.slice(0, 2), hash.slice(2, 4), hash)
}

export function log_path(import_id: string) {
  return file.join(log_folder, `${import_id}.log`)
}

export async function init_drive_storage() {
  await file.mkpath(log_folder)

  db = new DatabaseSync(database_path)
  db.exec(`
    create table if not exists drive_file (
      id text primary key,
      label text,
      ext text,
      path text,
      type text,
      size integer,
      hash text,
      url text,
      parent text,
      root text,
      origin text,
      import_id text,
      created_at integer,
      updated_at integer,
      imported_at integer
    )
  `)
  db.exec(`
    create table if not exists drive_import (
      id text primary key,
      kind text,
      source text,
      origin text,
      status text,
      info text,
      created_at integer,
      finished_at integer
    )
  `)
}

// write bytes and return their sha256, skip if the object already exists.
export async function put_object(content: string | Uint8Array) {
  let buffer = Buffer.from(content)
  let hash = createHash('sha256').update(buffer).digest('hex')
  let path = object_path(hash)

  if (!(await file.does_exist(path))) {
    await file.mkpath(file.dirname(path))
    await writeFile(path, buffer)
  }

  return hash
}

export async function read_object(hash: string) {
  return readFile(object_path(hash))
}

export function create_file(attrs: Partial<drive_file>): drive_file {
  let time = now()

  let row: drive_file = {
    id: attrs.id ?? randomUUID(),
    label: attrs.label ?? '',
    ext: attrs.ext ?? '',
    path: attrs.path ?? '',
    type: attrs.type ?? '',
    size: attrs.size ?? 0,
    hash: attrs.hash ?? '',
    url: attrs.url ?? '',
    parent: attrs.parent ?? '',
    root: attrs.root ?? '',
    origin: attrs.origin ?? '',
    import_id: attrs.import_id ?? '',
    created_at: attrs.created_at ?? time,
    updated_at: attrs.updated_at ?? time,
    imported_at: attrs.imported_at ?? time,
  }

  let placeholders = columns.map(() => '?').join(', ')
  db.prepare(
    `insert into drive_file (${columns.join(', ')}) values (${placeholders})`,
  ).run(...columns.map((column) => (row as any)[column]))

  return row
}

export function list_files(filters: drive_filter[] = [], sort: drive_sort) {
  let { where, params } = build_where(filters)
  let order = sort.reverse ? 'desc' : 'asc'

  return db
    .prepare(`select * from drive_file ${where} order by ${sort.field} ${order}`)
    .all(...params) as drive_file[]
}

export function get_file(id: string) {
  return db.prepare('select * from drive_file where id = ?').get(id) as
    | drive_file
    | undefined
}

export function delete_file(id: string) {
  db.prepare('delete from drive_file where id = ?').run(id)
}

export function create_import(
  attrs: Partial<drive_import> & { id: string },
): drive_import {
  let row: drive_import = {
    id: attrs.id,
    kind: attrs.kind ?? 'folder',
    source: attrs.source ?? '',
    origin: attrs.origin ?? '',
    status: attrs.status ?? 'running',
    info: attrs.info ?? '',
    created_at: attrs.created_at ?? now(),
    finished_at: attrs.finished_at ?? 0,
  }

  db.prepare(
    `insert into drive_import (id, kind, source, origin, status, info, created_at, finished_at)
     values (?, ?, ?, ?, ?, ?, ?, ?)`,
  ).run(
    row.id,
    row.kind,
    row.source,
    row.origin,
    row.status,
    row.info,
    row.created_at,
    row.finished_at,
  )

  return row
}

export function update_import(id: string, patch: Partial<drive_import>) {
  let sets: string[] = []
  let values: any[] = []

  for (let column of [
    'kind',
    'source',
    'origin',
    'status',
    'info',
    'created_at',
    'finished_at',
  ]) {
    if (!(column in patch)) continue
    sets.push(`${column} = ?`)
    values.push((patch as any)[column])
  }

  if (!sets.length) return

  values.push(id)
  db.prepare(`update drive_import set ${sets.join(', ')} where id = ?`).run(
    ...values,
  )
}

export function get_import(id: string) {
  return db.prepare('select * from drive_import where id = ?').get(id) as
    | drive_import
    | undefined
}

export function list_imports() {
  return db
    .prepare('select * from drive_import order by created_at desc')
    .all() as drive_import[]
}

export async function append_log(
  import_id: string,
  level: 'info' | 'warn' | 'error',
  message: string,
) {
  await file.append(
    log_path(import_id),
    `${format(now())} [${level}] ${message}\n`,
  )
}

export async function read_log(import_id: string) {
  try {
    return await file.read(log_path(import_id))
  } catch {
    return ''
  }
}
