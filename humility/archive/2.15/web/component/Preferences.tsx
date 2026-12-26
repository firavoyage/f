// preferences app, appearance settings.

import { useEffect } from 'react'
import { auto_rerender } from 'web/render'
import { perform } from 'web/websocket'
import { sync_color_mode, type color_mode } from 'web/sync_color_mode'
import { sync_reduce_motion, type reduce_motion } from 'web/sync_reduce_motion'
import { text } from 'utility/text'
import { push_url } from 'web/routing'

export type preferences = {
  language: string
  color_mode: color_mode
  font_size: 'sm' | 'md' | 'lg' | 'xl'
  density: 'compact' | 'comfortable'
  reduce_motion: reduce_motion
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

export function apply_preferences() {
  let root = document.documentElement

  root.setAttribute('font-size', preferences.font_size)
  root.setAttribute('density', preferences.density)
  sync_color_mode(preferences.color_mode)
  sync_reduce_motion(preferences.reduce_motion)
}

export let controls = {
  async read() {
    preferences = await perform('preferences.read')
    apply_preferences()
  },
  update(patch: Partial<preferences>) {
    perform('preferences.update', patch)
  },
}

controls = auto_rerender(controls)

export let broadcasts = {
  'preferences.update'(patch: Partial<preferences>) {
    preferences = { ...preferences, ...patch }
    apply_preferences()
  },
}

broadcasts = auto_rerender(broadcasts)

type option = {
  id: string
  label: any
}

function TabGroup({
  value,
  set_value,
  options,
}: {
  value: string
  set_value: (id: string) => void
  options: option[]
}) {
  return (
    <div className="tab_group">
      {options.map((option) => (
        <button
          className="tab"
          key={option.id}
          {...({ selected: option.id == value ? '' : null } as any)}
          onClick={() => set_value(option.id)}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}

function union_options(ids: string[]): option[] {
  return ids.map((id) => ({ id, label: text(id) }))
}

function Preference({ label, children }: { label: string; children: any }) {
  return (
    <div className="preference">
      <span className="preference_label">{label}</span>
      <span className="preference_value">{children}</span>
    </div>
  )
}

export function Preferences() {
  useEffect(() => {
    push_url('/preferences')
  }, [])

  return (
    <div className="page">
      <div className="page_body">
        <article className="article prose">
          <h1 id="appearances">{text('appearances')}</h1>
          <div className="preferences">
            <Preference label={text('language')}>
              {preferences.language}
            </Preference>
            <Preference label={text('color_mode')}>
              <TabGroup
                value={preferences.color_mode}
                set_value={(id) =>
                  controls.update({ color_mode: id as color_mode })
                }
                options={union_options(['system', 'light', 'dark'])}
              />
            </Preference>
            <Preference label={text('font_size')}>
              <TabGroup
                value={preferences.font_size}
                set_value={(id) =>
                  controls.update({ font_size: id as preferences['font_size'] })
                }
                options={union_options(['sm', 'md', 'lg', 'xl'])}
              />
            </Preference>
            <Preference label={text('density')}>
              <TabGroup
                value={preferences.density}
                set_value={(id) =>
                  controls.update({ density: id as preferences['density'] })
                }
                options={union_options(['compact', 'comfortable'])}
              />
            </Preference>
            <Preference label={text('reduce_motion')}>
              <TabGroup
                value={preferences.reduce_motion}
                set_value={(id) =>
                  controls.update({ reduce_motion: id as reduce_motion })
                }
                options={union_options(['system', 'on', 'off'])}
              />
            </Preference>
            <Preference label={text('theme')}>{preferences.theme}</Preference>
            <Preference label={text('code_theme')}>
              {preferences.code_theme}
            </Preference>
          </div>
        </article>
        <aside className="toc">
          <a className="toc_item" href="#appearances">
            {text('appearances')}
          </a>
        </aside>
      </div>
    </div>
  )
}
