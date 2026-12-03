export type tool_call = {
  id: string
  type: 'function'
  function: {
    name: string
    arguments: string
  }
}
