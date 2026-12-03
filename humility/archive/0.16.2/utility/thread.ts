import { random_id } from 'lib/random'

export function empty_thread(): thread {
  return {
    tree: {
      0: {
        children: [],
      },
    },
    roots: {
      0: {
        tools: [],
      },
    },
    messages: {},
  }
}

export function append_node(tree: thread['tree'], message: id, root = 0) {
  let node: node = root

  while (tree[node]?.focus) {
    node = tree[node].focus
  }

  tree[node].children.push(message)
  tree[node].focus = message
  tree[message] = {
    children: [],
  }

  return tree
}

export function append_message(
  thread: thread,
  message: Partial<message>,
  message_id: id = random_id(),
): thread {
  append_node(thread.tree, message_id)
  thread.messages[message_id] = message

  return thread
}

export function render_conversation(thread: thread, root = 0) {
  const { tree, messages } = thread

  let node = root

  let conversation = []
  while (tree[node].focus) {
    let child = tree[node].focus

    let message = messages[child]
    message.parent = node
    message.id = child
    message.siblings = tree[node].children
    conversation.push(message)

    node = child
  }

  return conversation
}

export function build_context(thread: thread) {
  const root_config = thread.roots[0] ?? {}
  const context: plain_message[] = []

  if (root_config.system_prompt) {
    context.push({ role: 'system', content: root_config.system_prompt })
  }

  for (const node of build_path(thread)) {
    const message = thread.messages[node]
    if (!message) continue

    context.push({
      role: message.role,
      content: message.content ?? '',
      ...(message.tool_calls ? { tool_calls: message.tool_calls } : {}),
      ...(message.tool_call_id ? { tool_call_id: message.tool_call_id } : {}),
      ...(message.name ? { name: message.name } : {}),
    })
  }

  return context
}

function build_path(thread: thread, root = 0): node[] {
  let node: node = thread.roots[root]?.start ?? root
  const path: node[] = node == root ? [] : [node]

  while (thread.tree[node]?.focus) {
    node = thread.tree[node].focus!
    path.push(node)
  }

  return path
}

