// protocol, thread, message, and storage types.

export {}

declare global {
  type id = string
  type root = number
  type node = root | id

  type role = 'system' | 'user' | 'assistant' | 'tool'

  // a thread has only one root, node 0
  type thread = {
    tree: Record<node, node_state>
    messages: Record<id, message>
    options?: thread_options
  }

  type node_state = {
    children: node[]
    focus?: node
  }

  type thread_options = {
    model?: string
    reasoning_effort?: string
    base_url?: string
    tools?: string[]
  }

  type message = {
    type: string
    created_at: number
    finished_at?: number
    role: role
    content?: string
    reasoning?: string
    tool_calls?: tool_call[]
    tool_call_id?: string
    name?: string
    arguments?: string
    usage?: usage
    perf?: perf
    model?: string
    error?: any
    status?: string
  }

  // assistant request, flattened from the oai shape
  type tool_call = {
    id: string
    name: string
    arguments: string
  }

  // oai tool definition
  type tool_schema = {
    type: 'function'
    function: {
      name: string
      description: string
      parameters: Record<string, any>
    }
  }

  type tool = {
    schema: tool_schema
    call: (arguments_: any, context?: any) => any
  }

  type usage = {
    prompt_tokens: number
    completion_tokens: number
    total_tokens: number
  }

  type perf = {
    duration: number
    tokens_per_second: number
    time_to_first_token: number
  }

  // oai wire message
  type plain_message = {
    role: role
    content: string
    tool_calls?: {
      id: string
      type: 'function'
      function: { name: string; arguments: string }
    }[]
    tool_call_id?: string
    name?: string
  }

  type delta = {
    content?: string
    reasoning?: string
    tool_calls?: any[]
  }

  type thread_info = {
    title: string
    folder: string
    type: string
    // like html class, e.g. 'archived unread pinned shared'
    status: string
    created_at: number
    updated_at: number
    parent_id?: id
    user_id?: id
  }

  type thread_index = Record<id, thread_info>

  type folder_info = {
    cwd?: string
    instructions?: string
  }

  type folder_index = Record<string, folder_info>

  type model_info = {
    id: string
    name: string
    popularity?: number
    price?: { input?: number; output?: number }
    speed?: { time_to_first_token?: number; tokens_per_second?: number }
    capabilities?: Record<string, any>
    quality?: number
  }

  type model_index = model_info[]

  type object_info = {
    type?: string
    name?: string
    size?: number
    created_at: number
  }

  type automation = {
    id: id
    name: string
    created_at: number
    updated_at: number
    prompt: string
    schedule?: string
    status?: string
  }

  type ws_client = {
    id: id
    machine_id?: id
    user_id?: id
    send: (data: string) => any
  }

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
    | 'generate_reply_with_tools'
    | 'send_message'
    | 'focus_message'
    | 'delete_message'
    | 'edit_message'
    | 'retry_reply'
    | 'abort_thread'
    | 'steer_message'
    | 'queue_message'
    | 'create_object'
    | 'update_object_info'
    | 'read_object'
    | 'create_automation'
    | 'update_automation'
    | 'read_automation'
    | 'list_automation'
    | 'list_files'
    | 'read_file'
    | 'list_dir'
    | 'read_settings'
    | 'update_settings'
    | 'read_model_index'
    | 'update_model_index'
    | 'read_folder_index'
    | 'update_folder_info'
    | 'create_pending_action'
    | 'trigger_pending_actions'
  type request_payload = {
    type: 'request'
    request: id
    action: action
    payload: any
    private_key?: string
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
    broadcast_id: id
    action: action
  }

  // a jsonl line for event sourcing
  type event = {
    action: action
    created_at: number
    payload: any
  }
}
