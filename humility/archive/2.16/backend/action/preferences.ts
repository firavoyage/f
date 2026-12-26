// preferences app actions, read and update global preferences.

import { parse, stringify } from 'yaml'
import { config, does_exist, read, write } from 'backend/file'
import { broadcast } from 'backend/websocket'

export type preferences = {
  language: string
  color_mode: 'system' | 'light' | 'dark'
  font_size: 'sm' | 'md' | 'lg' | 'xl'
  density: 'compact' | 'comfortable'
  reduce_motion: 'system' | 'on' | 'off'
  theme: string
  code_theme: string
}

export let preferences: preferences = {
  language: 'en',
  color_mode: 'system',
  font_size: 'md',
  density: 'compact',
  reduce_motion: 'system',
  theme: 'plain',
  code_theme: 'solarized light',
}

let preferences_file = config('preferences.yaml')

export async function save_preferences() {
  await write(preferences_file, stringify(preferences))
}

async function init_preferences() {
  if (await does_exist(preferences_file)) {
    Object.assign(preferences, parse(await read(preferences_file)))
    return
  }

  await save_preferences()
}

await init_preferences()

export let actions: Record<string, (payload: any, broadcast_id: string) => any> =
  {
    'preferences.read'() {
      return preferences
    },
    'preferences.update'(payload, broadcast_id) {
      broadcast('preferences.update', payload, broadcast_id)
    },
  }
