// chat persistence: sqlite index and append only jsonl event logs.

import { DatabaseSync } from 'node:sqlite'
import * as file from 'backend/file'
import { now } from 'utility/time'
import type { chat, chat_item, message_event } from 'utility/chat'

let { parse, stringify } = JSON

let chat_folder = file.data('chat')
let database_path = file.join(chat_folder, 'index.sqlite')
let chats_folder = file.join(chat_folder, 'chats')

let columns = ['id', 'title', 'folder', 'created_at', 'updated_at', 'status', 'info']

let db: DatabaseSync
let appends: Record<string, Promise<unknown>> = {}

export type list_options = {
  sort?: 'title' | 'created_at' | 'updated_at'
  reverse?: boolean
  include_status?: string[]
  exclude_status?: string[]
  top_k?: number
}

export function chat_path(id: string) {
  return file.join(chats_folder, `${id}.jsonl`)
}

export async function init_database() {
  await file.mkpath(chat_folder)
  await file.mkpath(chats_folder)

  db = new DatabaseSync(database_path)
  db.exec(`
    create table if not exists chat_item (
      id text primary key,
      title text,
      folder text,
      created_at integer,
      updated_at integer,
      status text,
      info text
    )
  `)
}

export function list_chats(options: list_options = {}) {
  let conditions: string[] = []
  let values: any[] = []

  if (options.include_status?.length) {
    conditions.push(`status in (${options.include_status.map(() => '?').join(', ')})`)
    values.push(...options.include_status)
  }
  if (options.exclude_status?.length) {
    conditions.push(`status not in (${options.exclude_status.map(() => '?').join(', ')})`)
    values.push(...options.exclude_status)
  }

  let sort = options.sort && columns.includes(options.sort) ? options.sort : 'created_at'
  let order = options.reverse ? 'desc' : 'asc'
  let limit = options.top_k == undefined || options.top_k == Infinity ? '' : 'limit ?'
  if (limit) values.push(options.top_k)

  let where = conditions.length ? `where ${conditions.join(' and ')}` : ''
  let statement = db.prepare(`select * from chat_item ${where} order by ${sort} ${order} ${limit}`)
  return statement.all(...values) as chat_item[]
}

export function create_chat(item: Partial<chat_item> & { id: string }) {
  let time = now()
  let row: chat_item = {
    id: item.id,
    title: item.title ?? '',
    folder: item.folder ?? '',
    created_at: item.created_at ?? time,
    updated_at: item.updated_at ?? time,
    status: item.status ?? '',
    info: item.info ?? '',
  }

  let placeholders = columns.map(() => '?').join(', ')
  db.prepare(`insert into chat_item (${columns.join(', ')}) values (${placeholders})`).run(
    ...columns.map((column) => (row as any)[column]),
  )

  return row
}

export async function read_chat(id: string): Promise<chat | undefined> {
  let item = db.prepare('select * from chat_item where id = ?').get(id) as chat_item | undefined
  if (!item) return
  let events = await read_events(id)
  return { ...item, events }
}

export function update_chat(id: string, patch: Partial<chat_item>) {
  let sets: string[] = []
  let values: any[] = []

  for (let column of columns) {
    if (column == 'id') continue
    if (!(column in patch)) continue
    sets.push(`${column} = ?`)
    values.push((patch as any)[column])
  }

  if (!sets.length) return
  values.push(id)
  db.prepare(`update chat_item set ${sets.join(', ')} where id = ?`).run(...values)
}

export function delete_chat(id: string) {
  update_chat(id, { status: 'deleted', updated_at: now() })
}

// append only jsonl, serialize appends per chat
export function append_chat(id: string, event: message_event) {
  let previous = appends[id] ?? Promise.resolve()
  let next = previous.then(async () => {
    await file.append(chat_path(id), `${stringify(event)}\n`)
    update_chat(id, { updated_at: event.created_at ?? now() })
  })
  appends[id] = next.catch(() => {})
  return next
}

async function read_events(id: string): Promise<message_event[]> {
  let content: string
  try {
    content = await file.read(chat_path(id))
  } catch {
    return []
  }

  // the log is append only, keep the latest snapshot per event id
  let by_id = new Map<string, message_event>()
  for (let line of content.split('\n')) {
    if (!line.trim()) continue

    let event: message_event
    try {
      event = parse(line)
    } catch {
      continue
    }

    by_id.set(event.id, event)
  }

  return [...by_id.values()]
}
