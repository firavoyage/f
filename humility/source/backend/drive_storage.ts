// drive storage, content addressed objects and a sqlite index.
//
// db is truth. objects are the only thing written to disk besides the database.
// cas index has every object, fs is path to hash.

import { createHash, randomUUID } from 'node:crypto'
import { DatabaseSync } from 'node:sqlite'
import * as file from 'backend/file'
import { now } from 'utility/time'

let { parse, stringify } = JSON

let drive_folder = file.data('drive')
let database_path = file.join(drive_folder, 'index.sqlite')
let object_folder = file.join(drive_folder, 'object')

let db: DatabaseSync

export type drive_object = {
  hash: string
  length: number
  media_type: string
  stored_at: number
}

export type drive_path = {
  path: string
  title: string
  kind: string
  created_at: number
  updated_at: number
  last_checked_at: number
}

export type drive_item = {
  id: string
  path: string
  hash: string
  role: string
  parent: string
  info: string
  imported_at: number
  created_at: number
  updated_at: number
  accessed_at: number
}

export type drive_rule = {
  prefix: string
  kind: string
  tags: string
  renderer: string
}

// a path row joined with the latest item and its object, for listing.
export type drive_row = drive_path & {
  item_id: string
  hash: string
  role: string
  media_type: string
  tags: string[]
}

export type drive_import_object = {
  role?: string
  bytes: Uint8Array
  media_type?: string
  info?: any
}

export type drive_import = {
  path: string
  title?: string
  kind?: string
  objects: drive_import_object[]
  info?: any
  tags?: string[]
  created_at?: number
  updated_at?: number
  accessed_at?: number
}

export function drive_directory() {
  return drive_folder
}

export function object_file(hash: string) {
  return file.join(object_folder, hash.slice(0, 2), hash.slice(2, 4), hash)
}

export async function init_drive_storage() {
  await file.mkpath(object_folder)

  db = new DatabaseSync(database_path)

  db.exec(`
    create table if not exists object (
      hash text primary key,
      length integer,
      media_type text,
      stored_at integer
    );

    create table if not exists path (
      path text primary key,
      title text,
      kind text,
      created_at integer,
      updated_at integer,
      last_checked_at integer
    );

    create table if not exists item (
      id text primary key,
      path text,
      hash text,
      role text,
      parent text,
      info text,
      imported_at integer,
      created_at integer,
      updated_at integer,
      accessed_at integer
    );

    create table if not exists tag (
      path text,
      name text
    );

    create table if not exists rule (
      prefix text primary key,
      kind text,
      tags text,
      renderer text
    );

    create index if not exists item_path on item (path);
    create index if not exists item_hash on item (hash);
    create index if not exists item_imported_at on item (imported_at);
    create index if not exists tag_name on tag (name);
    create index if not exists path_updated_at on path (updated_at);
  `)
}

// objects

export function get_object(hash: string) {
  return db.prepare('select * from object where hash = ?').get(hash) as
    | drive_object
    | undefined
}

export async function read_object_bytes(hash: string) {
  return file.read_bytes(object_file(hash))
}

export async function store_object(bytes: Uint8Array, media_type: string) {
  let hash = createHash('sha256').update(bytes).digest('hex')
  let existing = get_object(hash)
  if (existing) return existing

  let entry: drive_object = {
    hash,
    length: bytes.length,
    media_type,
    stored_at: now(),
  }

  await file.write_bytes(object_file(hash), bytes)
  db.prepare(
    'insert into object (hash, length, media_type, stored_at) values (?, ?, ?, ?)',
  ).run(entry.hash, entry.length, entry.media_type, entry.stored_at)

  return entry
}

// media types and kinds

let extension_media_types: Record<string, string> = {
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  gif: 'image/gif',
  webp: 'image/webp',
  avif: 'image/avif',
  svg: 'image/svg+xml',
  heic: 'image/heic',
  mp4: 'video/mp4',
  webm: 'video/webm',
  mov: 'video/quicktime',
  mkv: 'video/x-matroska',
  mp3: 'audio/mpeg',
  ogg: 'audio/ogg',
  wav: 'audio/wav',
  flac: 'audio/flac',
  m4a: 'audio/mp4',
  pdf: 'application/pdf',
  zip: 'application/zip',
  json: 'application/json',
  md: 'text/markdown',
  markdown: 'text/markdown',
  txt: 'text/plain',
  html: 'text/html',
  htm: 'text/html',
  css: 'text/css',
  csv: 'text/csv',
}

export function guess_media_type(path: string) {
  let extension = file.extname(path).replace('.', '').toLowerCase()
  return extension_media_types[extension] ?? 'application/octet-stream'
}

export function kind_from_media_type(media_type: string) {
  if (!media_type) return 'file'
  if (media_type.startsWith('image/')) return 'picture'
  if (media_type.startsWith('video/')) return 'video'
  if (media_type.startsWith('audio/')) return 'audio'
  if (media_type == 'text/html') return 'webpage'
  if (media_type == 'text/markdown') return 'markdown'
  if (media_type == 'application/pdf') return 'pdf'
  return 'file'
}

// rules

export function list_rules() {
  return db.prepare('select * from rule').all() as drive_rule[]
}

export function set_rule(rule: drive_rule) {
  db.prepare(
    `insert into rule (prefix, kind, tags, renderer) values (?, ?, ?, ?)
     on conflict (prefix) do update set kind = excluded.kind, tags = excluded.tags, renderer = excluded.renderer`,
  ).run(rule.prefix, rule.kind ?? '', rule.tags ?? '[]', rule.renderer ?? '')
}

export function remove_rule(prefix: string) {
  db.prepare('delete from rule where prefix = ?').run(prefix)
}

// most specific prefix wins.
export function resolve_rule(path: string) {
  let match: drive_rule | undefined
  for (let rule of list_rules()) {
    if (!path.startsWith(rule.prefix)) continue
    if (match && match.prefix.length >= rule.prefix.length) continue
    match = rule
  }
  return match
}

// paths

export function get_path(path: string) {
  return db.prepare('select * from path where path = ?').get(path) as
    | drive_path
    | undefined
}

export function upsert_path(entry: drive_path) {
  db.prepare(
    `insert into path (path, title, kind, created_at, updated_at, last_checked_at)
     values (?, ?, ?, ?, ?, ?)
     on conflict (path) do update set
       title = excluded.title,
       kind = excluded.kind,
       created_at = excluded.created_at,
       updated_at = excluded.updated_at,
       last_checked_at = excluded.last_checked_at`,
  ).run(
    entry.path,
    entry.title,
    entry.kind,
    entry.created_at,
    entry.updated_at,
    entry.last_checked_at,
  )
}

export type list_paths_options = {
  query?: string
  tag?: string
  kind?: string
  limit?: number
  offset?: number
}

export function list_paths(options: list_paths_options = {}) {
  let where: string[] = []
  let values: any[] = []

  if (options.query) {
    where.push('(p.path like ? or p.title like ?)')
    values.push(`%${options.query}%`, `%${options.query}%`)
  }

  if (options.kind) {
    where.push('p.kind = ?')
    values.push(options.kind)
  }

  if (options.tag) {
    where.push('exists (select 1 from tag where tag.path = p.path and tag.name = ?)')
    values.push(options.tag)
  }

  let limit = options.limit ?? 500
  let offset = options.offset ?? 0
  let clause = where.length ? `where ${where.join(' and ')}` : ''

  let rows = db
    .prepare(
      `select p.*, i.id as item_id, i.hash, i.role, o.media_type
       from path p
       left join item i on i.id = (
         select id from item where path = p.path order by imported_at desc, rowid desc limit 1
       )
       left join object o on o.hash = i.hash
       ${clause}
       order by p.updated_at desc, p.path
       limit ? offset ?`,
    )
    .all(...values, limit, offset) as any[]

  return rows.map((row) => ({ ...row, tags: list_tags(row.path) }))
}

// items

export function insert_item(item: drive_item) {
  db.prepare(
    `insert into item (id, path, hash, role, parent, info, imported_at, created_at, updated_at, accessed_at)
     values (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
  ).run(
    item.id,
    item.path,
    item.hash,
    item.role,
    item.parent,
    item.info,
    item.imported_at,
    item.created_at,
    item.updated_at,
    item.accessed_at,
  )
}

export function get_item(id: string) {
  return db.prepare('select * from item where id = ?').get(id) as
    | drive_item
    | undefined
}

export function list_items(path: string) {
  return db
    .prepare('select * from item where path = ? order by imported_at desc, rowid desc')
    .all(path) as drive_item[]
}

export function latest_item(path: string) {
  return db
    .prepare('select * from item where path = ? order by imported_at desc, rowid desc limit 1')
    .get(path) as drive_item | undefined
}

export async function get_path_detail(path: string) {
  let entry = get_path(path)
  if (!entry) return

  let items = await Promise.all(
    list_items(path).map(async (item) => {
      let object = get_object(item.hash)
      let content = ''

      if (object && (object.media_type.startsWith('text/') || object.media_type == 'application/json')) {
        content = await file.read(object_file(item.hash))
      }

      return { ...item, object, content }
    }),
  )

  return { ...entry, tags: list_tags(path), items }
}

// tags

export function list_tags(path: string) {
  let rows = db.prepare('select name from tag where path = ? order by name').all(path) as {
    name: string
  }[]
  return rows.map((row) => row.name)
}

export function add_tags(path: string, names: string[]) {
  let statement = db.prepare('insert into tag (path, name) values (?, ?)')
  for (let name of names) {
    if (!name) continue
    if (list_tags(path).includes(name)) continue
    statement.run(path, name)
  }
}

export function remove_tag(path: string, name: string) {
  db.prepare('delete from tag where path = ? and name = ?').run(path, name)
}

// import

export async function import_objects(input: drive_import) {
  let imported_at = now()
  let items: drive_item[] = []
  let original_id = ''
  let first_media_type = ''

  for (let entry of input.objects) {
    let media_type = entry.media_type ?? guess_media_type(input.path)
    let object = await store_object(entry.bytes, media_type)
    if (!first_media_type) first_media_type = media_type

    let id = randomUUID()
    let role = entry.role ?? ''
    if (!original_id) original_id = id

    let item: drive_item = {
      id,
      path: input.path,
      hash: object.hash,
      role,
      parent: role && role != 'original' ? original_id : '',
      info: stringify({ ...(input.info ?? {}), ...(entry.info ?? {}) }),
      imported_at,
      created_at: input.created_at ?? 0,
      updated_at: input.updated_at ?? 0,
      accessed_at: input.accessed_at ?? 0,
    }

    insert_item(item)
    items.push(item)
  }

  let existing = get_path(input.path)
  let rule = resolve_rule(input.path)

  upsert_path({
    path: input.path,
    title: input.title ?? existing?.title ?? '',
    kind: input.kind ?? rule?.kind ?? existing?.kind ?? kind_from_media_type(first_media_type),
    created_at: existing?.created_at || input.created_at || imported_at,
    updated_at: input.updated_at || imported_at,
    last_checked_at: imported_at,
  })

  let rule_tags = rule?.tags ? (parse(rule.tags) as string[]) : []
  add_tags(input.path, [...rule_tags, ...(input.tags ?? [])])

  return items
}
