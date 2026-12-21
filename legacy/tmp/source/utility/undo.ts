export type undo_entry = { path: string; before: string; after: string }

// one slot per path: the most recent edit this session can revert.
let entries: Map<string, undo_entry> = new Map()

export function remember_undo(entry: undo_entry) {
  entries.set(entry.path, entry)
}

export function get_undo(path: string) {
  return entries.get(path)
}

export function drop_undo(path: string) {
  entries.delete(path)
}
