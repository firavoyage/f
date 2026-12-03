export type tool_definition = {
  name: string
  description: string
  parameters: Record<string, any>
  fn: (
    options: Record<string, any>,
    append: (delta: { content: string }) => any,
    finish: (message: { content?: string; error?: any }) => any,
  ) => any
}

let tools: Record<string, tool_definition> = {}

export function load(tool: tool_definition) {
  tools[tool.name] = tool
  return tool
}

export function unload(name: string) {
  delete tools[name]
}

export function list_tools(names?: string[]) {
  return Object.values(tools)
    .filter((tool) => !names || names.includes(tool.name))
    .map(({ name, description, parameters }) => ({
      type: 'function',
      function: { name, description, parameters },
    }))
}

export function list_tool_names() {
  return Object.keys(tools)
}

export function call_tool(
  name: string,
  options: Record<string, any>,
  append: (delta: { content: string }) => any,
  finish: (message: { content?: string; error?: any }) => any,
) {
  let tool = tools[name]
  if (!tool) throw err(`tool ${name} is not loaded`)
  return tool.fn(options, append, finish)
}

export { tools }
