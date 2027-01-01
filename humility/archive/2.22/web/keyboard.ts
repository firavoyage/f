// dynamic command registry and append only keyboard shortcuts.

import { auto_rerender } from 'web/render'

export type command = (event: KeyboardEvent) => void

export type shortcut_options = {
  prevent_default?: boolean
  stop_propagation?: boolean
}

export type shortcut = {
  command: string
  key: string
  when?: (event: KeyboardEvent) => boolean
  options?: shortcut_options
}

// commands are dynamic: apps add and remove them as they mount
export let commands: Record<string, command> = {}

// shortcuts are append only
export let shortcuts: shortcut[] = []

export let controls = {
  add_commands(entries: Record<string, command>) {
    Object.assign(commands, entries)
  },
  remove_commands(names: string[]) {
    for (let name of names) delete commands[name]
  },
}

controls = auto_rerender(controls)

export function register_commands(entries: Record<string, command>) {
  controls.add_commands(entries)

  return () => controls.remove_commands(Object.keys(entries))
}

export function bind_shortcut(shortcut: shortcut) {
  shortcuts.push(shortcut)
}

export function is_typing(event?: KeyboardEvent) {
  let element = (event?.target ?? document.activeElement) as HTMLElement | null
  if (!element) return false
  if (element.isContentEditable) return true

  return ['INPUT', 'TEXTAREA', 'SELECT'].includes(element.tagName)
}

function handle_keydown(event: KeyboardEvent) {
  for (let shortcut of shortcuts) {
    if (shortcut.key != event.key) continue
    if (shortcut.when && !shortcut.when(event)) continue

    let command = commands[shortcut.command]
    if (!command) continue

    if (shortcut.options?.prevent_default ?? true) event.preventDefault()
    if (shortcut.options?.stop_propagation ?? true) event.stopPropagation()

    command(event)
  }
}

export function enable_keyboard() {
  window.addEventListener('keydown', handle_keydown)

  return () => window.removeEventListener('keydown', handle_keydown)
}
