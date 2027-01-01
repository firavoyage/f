// shared drive types, every object is a file backed by a content address.

export type drive_file = {
  id: string
  label: string
  ext: string
  path: string
  type: string
  size: number
  hash: string
  url: string
  parent: string
  root: string
  origin: string
  import_id: string
  created_at: number
  updated_at: number
  imported_at: number
}

export type drive_import = {
  id: string
  kind: 'folder' | 'crawl'
  source: string
  origin: string
  status: 'running' | 'done' | 'error'
  info: string
  created_at: number
  finished_at: number
}

export type drive_import_log = {
  import_id: string
  content: string
}

export type drive_filter =
  | { kind: 'eq'; attr: string; value: string | number; negate: boolean }
  | { kind: 'contains'; attr: string; value: string; negate: boolean }
  | { kind: 'prefix'; attr: string; value: string; negate: boolean }
  | { kind: 'range'; attr: string; min?: number; max?: number; negate: boolean }

export type drive_sort = {
  field: string
  reverse: boolean
}

export type drive_query = {
  text: string
  filters: drive_filter[]
  sort: drive_sort
}

export type drive_list_result = {
  files: drive_file[]
}

export type drive_get_result = {
  file?: drive_file
  content?: string
}

export type drive_import_result = {
  import: drive_import
}
