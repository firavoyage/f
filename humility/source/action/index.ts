// action protocol types, shared across web and backend.

export {}

declare global {
  type action =
    | 'create_thread'
    | 'update_thread'
    | 'update_thread_info'
    | 'update_tree'
    | 'create_message'
    | 'append_message'
    | 'update_message'
    | 'set_thread_active'
    | 'subscribe'
    | 'unsubscribe'
    | 'read_thread_index'
    | 'read_thread'
    | 'rename_thread'
    | 'move_thread'
    | 'pin_thread'
    | 'archive_thread'
    | 'delete_thread'
    | 'branch_thread'
    | 'generate_reply'
    | 'call_tool'
    | 'send_message'
    | 'focus_message'
    | 'delete_message'
    | 'edit_message'
    | 'retry_reply'
    | 'abort_thread'
    | 'steer_message'
    | 'queue_message'

  type request_payload = {
    type: 'request'
    request: id
    action: action
    payload: any
    // when given, the request is proxied to this remote
    machine_id?: id
  }

  type response_payload = {
    type: 'response'
    request: id
    payload: any
  }

  type broadcast_payload = {
    type: 'broadcast'
    action: action
    payload: any
  }

  // a jsonl line for event sourcing
  type event = {
    action: action
    created_at: number
    payload: any
  }
}
