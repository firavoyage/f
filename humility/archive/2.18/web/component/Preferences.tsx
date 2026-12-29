// preferences app, appearance settings.

import { useEffect } from 'react'
import { auto_rerender } from 'web/render'
import { perform } from 'web/websocket'
import { sync_color_mode, type color_mode } from 'web/sync_color_mode'
import { sync_reduce_motion, type reduce_motion } from 'web/sync_reduce_motion'
import { text } from 'utility/text'
import { push_url } from 'web/routing'
import type { provider } from 'shared/chat'
import { Icon } from 'web/component/Icon'

export type preferences = {
  language: string
  color_mode: color_mode
  font_size: 'sm' | 'md' | 'lg' | 'xl'
  density: 'compact' | 'comfortable'
  reduce_motion: reduce_motion
  theme: string
  code_theme: string
  providers: provider[]
  tool_output_limit: number
}

export let preferences: preferences = {
  language: 'en',
  color_mode: 'system',
  font_size: 'md',
  density: 'compact',
  reduce_motion: 'system',
  theme: 'plain',
  code_theme: 'solarized light',
  providers: [],
  tool_output_limit: 20000,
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
  add_provider() {
    let id = crypto.randomUUID()
    preferences.providers = [
      ...(preferences.providers ?? []),
      { id, name: 'provider', base_url: '', key: '', models: [] },
    ]
    controls.update({ providers: preferences.providers })
  },
  update_provider(index: number, patch: Partial<provider>) {
    preferences.providers[index] = { ...preferences.providers[index], ...patch }
    controls.update({ providers: [...preferences.providers] })
  },
  remove_provider(index: number) {
    preferences.providers = preferences.providers.filter((_, entry_index) => entry_index != index)
    controls.update({ providers: preferences.providers })
  },
  async fetch_models(index: number) {
    let entry = preferences.providers[index]
    if (!entry) return
    await perform('provider.models', { provider: entry.id })
  },
  toggle_model(index: number, id: string) {
    let entry = preferences.providers[index]
    let models = entry.models ?? []
    entry.models = models.includes(id)
      ? models.filter((model) => model != id)
      : [...models, id]
    controls.update({ providers: [...preferences.providers] })
  },
  select_all(index: number) {
    let entry = preferences.providers[index]
    entry.models = [...(entry.catalog ?? [])]
    controls.update({ providers: [...preferences.providers] })
  },
  deselect_all(index: number) {
    let entry = preferences.providers[index]
    entry.models = []
    controls.update({ providers: [...preferences.providers] })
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
          <ProvidersSection />
        </article>
        <aside className="toc">
          <a className="toc_item" href="#appearances">
            {text('appearances')}
          </a>
          <a className="toc_item" href="#chat">
            {text('chat')}
          </a>
        </aside>
      </div>
    </div>
  )
}

function all_selected(entry: provider) {
  let catalog = entry.catalog ?? []
  return catalog.length > 0 && catalog.every((id) => (entry.models ?? []).includes(id))
}

function ProvidersSection() {
  return (
    <>
      <h1 id="chat">{text('chat')}</h1>
      <div className="preferences">
        <Preference label={text('tool output limit')}>
          <input
            className="input"
            value={preferences.tool_output_limit ?? 0}
            onChange={(event) =>
              controls.update({ tool_output_limit: Number(event.target.value) || 0 })
            }
          />
        </Preference>
      </div>

      {(preferences.providers ?? []).map((entry, index) => (
        <div className="provider" key={entry.id}>
          <div className="preferences">
            <Preference label={text('name')}>
              <input
                className="input"
                value={entry.name}
                onChange={(event) => controls.update_provider(index, { name: event.target.value })}
              />
            </Preference>
            <Preference label={text('base url')}>
              <input
                className="input"
                value={entry.base_url}
                onChange={(event) =>
                  controls.update_provider(index, { base_url: event.target.value })
                }
              />
            </Preference>
            <Preference label={text('key')}>
              <input
                className="input"
                type="password"
                value={entry.key}
                onChange={(event) => controls.update_provider(index, { key: event.target.value })}
              />
            </Preference>
          </div>

          <div className="provider_actions">
            <button className="button" onClick={() => controls.fetch_models(index)}>
              {text('fetch models')}
            </button>
            <button
              className="button"
              onClick={() =>
                all_selected(entry) ? controls.deselect_all(index) : controls.select_all(index)
              }
            >
              {text(all_selected(entry) ? 'deselect all' : 'select all')}
            </button>
            <button className="button" onClick={() => controls.remove_provider(index)}>
              {text('remove provider')}
            </button>
          </div>

          <div className="models">
            {(entry.catalog ?? []).map((id) => (
              <button
                className="button model"
                key={id}
                onClick={() => controls.toggle_model(index, id)}
              >
                {(entry.models ?? []).includes(id) ? <Icon name="check" /> : null}
                {id}
              </button>
            ))}
          </div>
        </div>
      ))}

      <button className="button" onClick={() => controls.add_provider()}>
        {text('add provider')}
      </button>
    </>
  )
}
