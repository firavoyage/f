import {
  serialize,
  deserialize,
  config_file,
  get_thread_file,
  thread_index_file,
} from 'action/index'
import { home, read, write } from 'lib/file'
import { empty_thread } from 'utility/thread'

export let threads: Record<id, thread> = {}

export function read_thread(thread_id: id) {
  if (!has(threads, thread_id)) {
    threads[thread_id] = handle(
      () => deserialize(read(get_thread_file(thread_id))),
      empty_thread(),
    )
  }

  return threads[thread_id]
}

export function mutate_thread(
  thread_id: id,
  new_thread: thread | ((thread: thread) => thread | void),
): thread {
  if (is(new_thread, 'function')) {
    let thread = read_thread(thread_id)

    new_thread = new_thread(thread) ?? thread
  }

  threads[thread_id] = new_thread

  return new_thread
}

export function update_thread(
  thread_id: id,
  new_thread: thread | ((thread: thread) => thread | void),
): thread {
  if (is(new_thread, 'function')) {
    let thread = read_thread(thread_id)

    new_thread = new_thread(thread) ?? thread
  }

  threads[thread_id] = new_thread

  write(get_thread_file(thread_id), serialize(new_thread))

  return new_thread
}

export let thread_index: thread_index = deserialize(read(thread_index_file))

export function update_thread_index(
  new_thread_index:
    | thread_index
    | ((thread: thread_index) => thread_index | void),
) {
  if (is(new_thread_index, 'function')) {
    new_thread_index = new_thread_index(thread_index) ?? thread_index
  }

  thread_index = new_thread_index

  write(thread_index_file, serialize(thread_index))

  return new_thread_index
}

export type config = {
  default_cwd: string
  providers?: Record<string, any>
  default_model?: Record<string, any>
}

export let default_config: config = {
  default_cwd: home(),
}

export let config: config = read_config()

export function read_config() {
  let loaded = handle(() => deserialize(read(config_file)), {})
  return { ...default_config, ...loaded }
}

export function update_config(patch: Partial<config>) {
  config = { ...config, ...patch }
  write(config_file, serialize(config))
  return config
}
