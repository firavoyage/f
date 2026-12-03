import { spawn } from 'node:child_process'
import { homedir } from 'node:os'

export async function run_command(
  command: string,
  append: (text: string) => any = () => {},
  timeout = 60,
  cwd = homedir(),
) {
  let child = spawn(command, { cwd, shell: true, env: process.env })
  let output = ''
  let timed_out = false

  child.stdout.on('data', (chunk) => {
    let text = String(chunk)
    output += text
    append(text)
  })

  child.stderr.on('data', (chunk) => {
    let text = String(chunk)
    output += text
    append(text)
  })

  let timer = setTimeout(() => {
    timed_out = true
    child.kill('SIGTERM')
  }, Math.max(Number(timeout) || 60, 1) * 1000)

  let status = await new Promise<number>((resolve, reject) => {
    child.once('error', reject)
    child.once('close', (code) => resolve(code ?? 1))
  }).finally(() => clearTimeout(timer))

  return { output, status, timed_out }
}
