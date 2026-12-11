// thread and message types, shared across web and backend.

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

  // tool message, and oai wire shape
  type native_tool_call = {
    id: string
    type: 'function'
    function: { name: string; arguments: string }
  }

  type native_tool = {
    type: 'function'
    function: {
      name: string
      description: string
      parameters: Record<string, any>
    }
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

  type plain_message = {
    role: role
    content: string
    tool_calls?: native_tool_call[]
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
}
