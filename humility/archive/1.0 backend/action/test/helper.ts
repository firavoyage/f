import { load_action, load_tool } from 'backend/init'
import { reset_state } from 'backend/state'
import { create_thread, read_thread } from 'action/thread'

export function setup() {
  reset_state({ memory: true })
  load_action()
  load_tool()
}

export function setup_thread(options: Partial<thread_options> = {}) {
  let thread_id = create_thread()
  let thread = read_thread({ thread_id })
  if (thread) thread.options = options
  return thread_id
}
