import { spawn } from 'node:child_process'
import { workspace_root } from 'utility/workspace'
import { truncate_tail } from 'utility/hashline'

export const MAX_BASH_BYTES = 100 * 1024

export async function run_command(
  command: string,
  append: (text: string) => any = () => {},
  timeout = 60,
  cwd = workspace_root(),
) {
  // its own process group so a timeout can take the whole tree, not just the shell.
  let child = spawn(command, { cwd, shell: true, env: process.env, detached: true })

  let tail = ''
  let total_bytes = 0
  let shown_bytes = 0
  let timed_out = false

  function feed(text: string) {
    total_bytes += Buffer.byteLength(text, 'utf8')
    tail += text
    if (Buffer.byteLength(tail, 'utf8') > MAX_BASH_BYTES) tail = truncate_tail(tail, MAX_BASH_BYTES).text

    // stream only up to the budget so a chatty command cannot flood the context.
    if (shown_bytes < MAX_BASH_BYTES) {
      let room = MAX_BASH_BYTES - shown_bytes
      let chunk = Buffer.byteLength(text, 'utf8') > room ? truncate_tail(text, room).text : text
      shown_bytes += Buffer.byteLength(chunk, 'utf8')
      append(chunk)
    }
  }

  child.stdout?.on('data', (chunk) => feed(String(chunk)))
  child.stderr?.on('data', (chunk) => feed(String(chunk)))

  let timer =
    timeout > 0
      ? setTimeout(() => {
          timed_out = true
          kill_tree(child)
        }, timeout * 1000)
      : undefined

  let status = await new Promise<number>((resolve, reject) => {
    child.once('error', reject)
    child.once('close', (code) => resolve(code ?? 1))
  }).finally(() => clearTimeout(timer))

  let truncated = Buffer.byteLength(tail, 'utf8') < total_bytes
  return {
    output: tail,
    status,
    timed_out,
    truncated,
    shown_bytes: Buffer.byteLength(tail, 'utf8'),
    total_bytes,
  }
}

function kill_tree(child: ReturnType<typeof spawn>) {
  if (child.pid == undefined) return
  try {
    process.kill(-child.pid, 'SIGKILL')
  } catch {
    child.kill('SIGKILL')
  }
}
