// chat persistence: sqlite index and append only jsonl event logs.

import { DatabaseSync } from 'node:sqlite'
import * as file from 'backend/file'
import { now } from 'utility/time'
import type { chat_event, chat_item } from 'shared/chat'

let { parse, stringify } = JSON

let chat_folder = file.data('chat')
let database_path = file.join(chat_folder, 'index.sqlite')
let chats_folder = file.join(chat_folder, 'chats')
let tools_folder = file.join(chat_folder, 'tools')

let columns = ['id', 'title', 'folder', 'created_at', 'updated_at', 'status', 'info']

let db: DatabaseSync
let appends: Record<string, Promise<unknown>> = {}

export function chat_path(id: string) {
  return file.join(chats_folder, `${id}.jsonl`)
}

export function tool_path(id: string) {
  return file.join(tools_folder, `${id}.txt`)
}

export function chats_directory() {
  return chats_folder
}

export async function init_chat_storage() {
  await file.mkpath(chats_folder)
  await file.mkpath(tools_folder)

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

export function list_chats() {
  return db
    .prepare('select * from chat_item where status != ? order by updated_at desc')
    .all('deleted') as chat_item[]
}

export function list_archived() {
  return db
    .prepare('select * from chat_item where status = ? order by updated_at desc')
    .all('archived') as chat_item[]
}

export function list_deleted() {
  return db
    .prepare('select * from chat_item where status = ? order by updated_at desc')
    .all('deleted') as chat_item[]
}

export function search_chats(query: string) {
  return db
    .prepare(
      'select * from chat_item where status != ? and title like ? order by updated_at desc',
    )
    .all('deleted', `%${query}%`) as chat_item[]
}

export function get_chat(id: string) {
  return db.prepare('select * from chat_item where id = ?').get(id) as
    | chat_item
    | undefined
}

export function create_chat(item: Partial<chat_item> & { id: string }) {
  let time = now()

  let row: chat_item = {
    id: item.id,
    title: item.title ?? '',
    folder: item.folder ?? '',
    created_at: item.created_at ?? time,
    updated_at: item.updated_at ?? time,
    status: item.status ?? 'active',
    info: item.info ?? '',
  }

  let placeholders = columns.map(() => '?').join(', ')
  db.prepare(
    `insert into chat_item (${columns.join(', ')}) values (${placeholders})`,
  ).run(...columns.map((column) => (row as any)[column]))

  return row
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

// append only jsonl, serialize appends per chat.
export function append_chat(id: string, event: chat_event) {
  let previous = appends[id] ?? Promise.resolve()

  let next = previous.then(async () => {
    await file.append(chat_path(id), `${stringify(event)}\n`)
    update_chat(id, { updated_at: event.created_at ?? now() })
  })

  appends[id] = next.catch(() => {})
  return next
}

export async function read_events(id: string): Promise<chat_event[]> {
  let content: string

  try {
    content = await file.read(chat_path(id))
  } catch {
    return []
  }

  // the log is append only, keep the latest line per event id.
  let by_id = new Map<string, chat_event>()

  for (let line of content.split('\n')) {
    if (!line.trim()) continue

    let event: chat_event
    try {
      event = parse(line)
    } catch {
      continue
    }

    by_id.set(event.id, event)
  }

  return [...by_id.values()]
}

export async function read_chat(id: string) {
  let item = get_chat(id)
  if (!item) return

  let events = await read_events(id)
  return { item, events }
}
