import type { served_row } from 'utility/hashline'

// session leases: full path -> anchor -> the row that served it.
// in-memory only; a restart means the model re-reads. nothing crosses sessions.
let served: Map<string, Map<string, served_row>> = new Map()

export function remember_served(path: string, rows: served_row[]) {
  let file_rows = served.get(path)
  if (!file_rows) {
    file_rows = new Map()
    served.set(path, file_rows)
  }
  for (let row of rows) file_rows.set(row.anchor, row)
}

export function served_row_at(path: string, anchor: string) {
  return served.get(path)?.get(anchor)
}

export function was_served(path: string, anchor: string) {
  return served.get(path)?.has(anchor) ?? false
}

export function clear_served(path?: string) {
  if (path == undefined) served.clear()
  else served.delete(path)
}
