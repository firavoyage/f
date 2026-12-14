// load config, actions, and tools.

import { randomUUID } from 'node:crypto'
import { parse, stringify } from 'yaml'
import { read, write } from 'utility/file'
import { config_file } from 'action/path'
import * as actions from 'action/index'
import { builtin_tools } from 'extension/tool/builtin'
import { load_state, state } from 'backend/state'

export function init_backend() {
  let config = read_config()
  let changed = false

  if (!config.machine_id) {
    config.machine_id = randomUUID()
    changed = true
  }
  if (config.no_password == undefined) {
    config.no_password = true
    changed = true
  }
  if (config.xdg == undefined) {
    config.xdg = false
    changed = true
  }

  state.config = config
  state.machine_id = config.machine_id
  if (changed) write(config_file, stringify(config))

  load_state()
  load_action()
  load_tool()

  return state.config
}

export function load_action() {
  let action_names: action[] = [
    'create_thread',
    'update_thread',
    'update_thread_info',
    'update_tree',
    'create_message',
    'append_message',
    'update_message',
    'set_thread_active',
    'subscribe',
    'unsubscribe',
    'read_thread_index',
    'read_thread',
    'rename_thread',
    'move_thread',
    'pin_thread',
    'archive_thread',
    'delete_thread',
    'branch_thread',
    'generate_reply',
    'call_tool',
    'generate_reply_with_tools',
    'send_message',
    'focus_message',
    'delete_message',
    'edit_message',
    'retry_reply',
    'abort_thread',
    'steer_message',
    'queue_message',
    'create_object',
    'update_object_info',
    'read_object',
    'create_automation',
    'update_automation',
    'read_automation',
    'list_automation',
    'list_files',
    'read_file',
    'list_dir',
    'read_settings',
    'update_settings',
    'read_model_index',
    'update_model_index',
    'read_folder_index',
    'update_folder_info',
    'create_pending_action',
    'trigger_pending_actions',
  ]

  for (let name of action_names) {
    let handler = (actions as Record<string, any>)[name]
    if (typeof handler == 'function') state.actions[name] = handler
  }
}

export function load_tool() {
  for (let [name, tool] of Object.entries(builtin_tools)) {
    state.tools[name] = tool
  }
}

function read_config(): Record<string, any> {
  let content = read(config_file)

  try {
    return parse(content) ?? {}
  } catch {
    return {}
  }
}
