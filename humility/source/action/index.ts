// file locations, and reexport all actions.

import { stringify as serialize } from 'yaml'
import { cache, config, data, init_desktop, join, mkpath, touch } from 'utility/file'

init_desktop('humility')

export let thread_index_file = data('chat', 'thread_index')
export let thread_folder = data('chat', 'thread')
export let thread_log_folder = data('chat', 'log')
export let object_folder = data('object')

export let auth_file = config('auth')
export let config_file = config('config')
export let env_file = config('env')
export let settings_file = config('chat', 'settings')

export let model_index_file = cache('chat', 'model_index')

export function get_thread_file(thread_id: id) {
  return join(thread_folder, thread_id)
}

export function get_thread_log_file(thread_id: id) {
  return join(thread_log_folder, `${thread_id}.jsonl`)
}

mkpath(thread_folder)
mkpath(thread_log_folder)
mkpath(object_folder)

touch(thread_index_file, serialize({}))
touch(config_file, serialize({}))
touch(env_file, serialize({}))
