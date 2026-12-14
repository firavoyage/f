// file locations for chat, objects, and automations.

import { stringify as serialize } from 'yaml'
import { cache, config, data, init_desktop, join, mkpath, touch } from 'utility/file'

init_desktop('humility')

export let thread_index_file = data('chat', 'thread_index.yaml')
export let folder_index_file = data('chat', 'folder_index.yaml')
export let thread_folder = data('chat', 'thread')
export let thread_log_folder = data('chat', 'log')
export let object_folder = data('object')
export let object_info_folder = data('object_info')
export let automation_folder = data('automation')
export let automation_index_file = data('automation', 'index.yaml')

export let auth_file = config('auth.yaml')
export let config_file = config('config.yaml')
export let env_file = config('env.yaml')
export let settings_file = config('chat', 'settings.yaml')

export let model_index_file = cache('chat', 'model_index.yaml')

export function get_thread_file(thread_id: id) {
  return join(thread_folder, `${thread_id}.yaml`)
}

export function get_thread_log_file(thread_id: id) {
  return join(thread_log_folder, `${thread_id}.jsonl`)
}

export function get_object_file(hash: string) {
  return join(object_folder, hash)
}

export function get_object_info_file(hash: string) {
  return join(object_info_folder, `${hash}.yaml`)
}

export function get_automation_file(automation_id: id) {
  return join(automation_folder, `${automation_id}.yaml`)
}

mkpath(thread_folder)
mkpath(thread_log_folder)
mkpath(object_folder)
mkpath(object_info_folder)
mkpath(automation_folder)

touch(thread_index_file, serialize({}))
touch(folder_index_file, serialize({}))
touch(config_file, serialize({}))
touch(env_file, serialize({}))
touch(settings_file, serialize({}))
touch(model_index_file, serialize({}))
touch(automation_index_file, serialize({}))
