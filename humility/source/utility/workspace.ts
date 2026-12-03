import { homedir } from 'node:os'

// the one root the file tools and bash resolve against.
// never the server's process.cwd(): serve.sh runs from source/backend, which is not a workspace.
export function workspace_root() {
  return process.env.HUMILITY_CWD || homedir()
}
