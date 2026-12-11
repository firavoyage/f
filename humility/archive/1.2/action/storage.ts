// content addressed object storage.

import { createHash } from 'node:crypto'
import { parse, stringify } from 'yaml'
import { does_exist, read, write } from 'utility/file'
import { get_object_file, get_object_info_file } from 'action/path'
import { state } from 'backend/state'

export function create_object(payload: { content: string; info?: Partial<object_info> }) {
  let content = payload.content
  let hash = createHash('sha256').update(content).digest('hex')
  let info: object_info = {
    created_at: Date.now(),
    size: content.length,
    ...payload.info,
  }

  state.objects[hash] = content
  state.object_info[hash] = info

  if (!state.memory) {
    write(get_object_file(hash), content)
    write(get_object_info_file(hash), stringify(info))
  }

  return hash
}

export function update_object_info(payload: { hash: string; info: Partial<object_info> }) {
  let object_info = state.object_info[payload.hash] ?? read_object_info(payload.hash)
  if (!object_info) return

  let info = { ...object_info, ...payload.info }
  state.object_info[payload.hash] = info

  if (!state.memory) write(get_object_info_file(payload.hash), stringify(info))

  return info
}

export function read_object(payload: { hash: string }) {
  if (state.objects[payload.hash] != undefined) return state.objects[payload.hash]
  if (state.memory) return

  let file = get_object_file(payload.hash)
  if (!does_exist(file)) return

  let content = read(file)
  state.objects[payload.hash] = content
  return content
}

function read_object_info(hash: string) {
  let file = get_object_info_file(hash)
  if (!does_exist(file)) return

  try {
    return parse(read(file)) as object_info
  } catch {
    return
  }
}
