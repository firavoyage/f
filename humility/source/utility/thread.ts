// thread path, context, and progressive render helpers.

export type message_node = {
  id: id
  parent: node
  siblings: node[]
  children: node[]
  focus?: node
}

type render_block =
  | { type: 'prompt'; content: message; versions: id[] }
  | { type: 'details'; content: ({ type: 'reasoning'; content: string } | { type: 'tool'; content: message })[] }
  | { type: 'reply'; content: message; versions: id[] }

type index_item =
  | { type: 'folder'; id: string; label: string; content: index_item[] }
  | { type: 'atom'; id: id; label: string }

type index_render_item =
  | { type: 'folder'; id: string; label: string }
  | { type: 'atom'; id: id; label: string }
  | { type: 'whitespace' }

export function build_path(thread: thread, node?: node): id[] {
  if (node == 0) return []

  let path: id[] = []

  if (node) {
    let current: node = node
    while (current != 0) {
      path.unshift(current)
      let parent = find_parent(thread, current)
      if (parent == undefined) break
      current = parent
    }
    return path
  }

  let current: node = 0
  while (thread.tree[current]?.focus != undefined) {
    current = thread.tree[current].focus!
    path.push(current)
  }

  return path
}

export function build_context(thread: thread, node?: node): plain_message[] {
  let context: plain_message[] = []

  for (let message_id of build_path(thread, node)) {
    let message = thread.messages[message_id]
    if (!message) continue

    if (message.role == 'assistant') {
      let has_content = Boolean(message.content)
      let has_tool_calls = Boolean(message.tool_calls?.length)
      if (!has_content && !has_tool_calls) continue

      context.push({
        role: 'assistant',
        content: message.content ?? '',
        ...(has_tool_calls
          ? {
              tool_calls: message.tool_calls!.map((tool_call) => ({
                id: tool_call.id,
                type: 'function' as const,
                function: {
                  name: tool_call.name,
                  arguments: tool_call.arguments,
                },
              })),
            }
          : {}),
      })
      continue
    }

    if (message.role == 'tool') {
      context.push({
        role: 'tool',
        content: message.content ?? '',
        tool_call_id: message.tool_call_id,
        name: message.name,
      })
      continue
    }

    if (message.role == 'user' && context.at(-1)?.role == 'user') {
      context.at(-1)!.content += `\n${message.content ?? ''}`
      continue
    }

    context.push({
      role: message.role,
      content: message.content ?? '',
    })
  }

  return context
}
export function build_message_node_path(thread: thread, node?: node): message_node[] {
  let result: message_node[] = []

  for (let message_id of build_path(thread, node)) {
    let parent = find_parent(thread, message_id) ?? 0
    let parent_state = thread.tree[parent]
    let node_state = thread.tree[message_id]

    result.push({
      id: message_id,
      parent,
      siblings: parent_state?.children ?? [],
      children: node_state?.children ?? [],
      focus: node_state?.focus,
    })
  }

  return result
}

export function toggle_status(status: string, token: string) {
  let tokens = new Set(status.split(/\s+/).filter(Boolean))

  if (tokens.has(token)) tokens.delete(token)
  else tokens.add(token)

  return [...tokens].join(' ')
}

export function render_messages(thread: thread): render_block[] {
  let blocks: render_block[] = []
  let details: Extract<render_block, { type: 'details' }> = { type: 'details', content: [] }

  function flush_details() {
    if (!details.content.length) return
    blocks.push(details)
    details = { type: 'details', content: [] }
  }

  for (let message_id of build_path(thread)) {
    let message = thread.messages[message_id]
    if (!message) continue

    if (message.role == 'user' || message.role == 'system') {
      flush_details()
      blocks.push({ type: 'prompt', content: message, versions: get_versions(thread, message_id) })
      continue
    }

    if (message.reasoning) {
      details.content.push({ type: 'reasoning', content: message.reasoning })
    }

    if (message.role == 'tool') {
      for (let entry of details.content) {
        if (entry.type != 'tool') continue
        if (!entry.content.tool_call_id || entry.content.tool_call_id != message.tool_call_id) continue

        entry.content.content = message.content
        entry.content.error = message.error
        entry.content.status = message.status
      }
      continue
    }

    if (message.role == 'assistant') {
      for (let call of message.tool_calls ?? []) {
        details.content.push({
          type: 'tool',
          content: {
            type: 'message',
            role: 'tool',
            name: call.name,
            arguments: call.arguments,
            tool_call_id: call.id,
            created_at: message.created_at,
          },
        })
      }

      if (message.content) {
        flush_details()
        blocks.push({ type: 'reply', content: message, versions: get_versions(thread, message_id) })
      }
    }
  }

  flush_details()
  return blocks
}

export function build_thread_index_hierarchy(thread_index: thread_index): index_item[] {
  let root: index_item[] = []

  for (let [thread_id, info] of Object.entries(thread_index)) {
    let items = root

    for (let part of info.folder.split('/').filter(Boolean)) {
      let folder = items.find((item) => item.type == 'folder' && item.id == part) as
        | Extract<index_item, { type: 'folder' }>
        | undefined

      if (!folder) {
        folder = { type: 'folder', id: part, label: part, content: [] }
        items.push(folder)
      }

      items = folder.content
    }

    items.push({ type: 'atom', id: thread_id, label: info.title })
  }

  return root
}

export function render_thread_index_hierarchy(
  items: index_item[],
  is_collapsed: Record<string, boolean> = {},
): index_render_item[] {
  let result: index_render_item[] = []

  for (let item of items) {
    if (item.type == 'atom') {
      result.push(item)
      continue
    }

    result.push({ type: 'folder', id: item.id, label: item.label })

    if (!is_collapsed[item.id]) {
      result.push(...render_thread_index_hierarchy(item.content, is_collapsed))
    }

    result.push({ type: 'whitespace' })
  }

  let compact: index_render_item[] = []
  for (let item of result) {
    if (item.type == 'whitespace' && compact.at(-1)?.type == 'whitespace') continue
    compact.push(item)
  }

  return compact
}

function get_versions(thread: thread, message_id: id): id[] {
  let parent = find_parent(thread, message_id)
  if (parent == undefined) return [message_id]
  return thread.tree[parent]?.children ?? [message_id]
}

function find_parent(thread: thread, target: node): node | undefined {
  for (let [node_id, node_state] of Object.entries(thread.tree)) {
    if (node_state.children.includes(target)) {
      return node_id == '0' ? 0 : node_id
    }
  }
}
