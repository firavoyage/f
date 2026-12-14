// folder index, maps folder names to folder info.

import { broadcast_all, save_folder_index, state } from 'backend/state'

export function read_folder_index() {
  return state.folder_index
}

export function update_folder_info(payload: {
  folder: string
  folder_info: Partial<folder_info>
  machine_id?: id
}) {
  state.folder_index[payload.folder] = {
    cwd: '',
    ...state.folder_index[payload.folder],
    ...payload.folder_info,
  }

  save_folder_index()
  broadcast_all(
    'update_folder_info',
    { folder: payload.folder, folder_info: state.folder_index[payload.folder] },
    payload.machine_id,
  )

  return state.folder_index[payload.folder]
}
