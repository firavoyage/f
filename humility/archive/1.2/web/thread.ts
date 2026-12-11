// pure thread helpers for the web.

export function empty_thread(): thread {
  return { tree: { 0: { children: [] } }, messages: {} }
}

export function find_parent(thread: thread, target: node): node | undefined {
  for (let [node_id, node_state] of Object.entries(thread.tree)) {
    if (node_state.children.includes(target)) return node_id == '0' ? 0 : node_id
  }
}

export function get_versions(thread: thread, message_id: id): node[] {
  let parent = find_parent(thread, message_id)
  if (parent == undefined) return []
  return thread.tree[parent]?.children ?? []
}
