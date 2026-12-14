import { close_settings, set_ixd, set_setting, set_theme, use_store, type ixd_settings } from 'web/store'
import { ModelPicker } from 'web/component/ModelPicker'
import { Modal } from 'web/component/Modal'
import { Icon } from 'web/component/Icon'

let themes = ['system', 'light', 'dark'] as const
let reasoning_efforts = ['', 'low', 'medium', 'high']

export function Settings() {
  let open = use_store((state) => state.settings_open)
  let theme = use_store((state) => state.theme)
  let settings = use_store((state) => state.settings)
  let ixd = use_store((state) => state.ixd)

  return (
    <Modal open={open} on_close={close_settings} position="center">
      <div className="settings">
        <div className="settings_header">
          <span className="settings_title">Settings</span>
          <button className="button" onClick={close_settings}>
            <Icon name="close" />
          </button>
        </div>

        <div className="settings_body scroll">
          <div className="settings_section">
            <div className="settings_section_title">Appearance</div>

            <div className="settings_row">
              <div className="settings_label">Color mode</div>
              <div className="radio_group">
                {themes.map((option) => (
                  <button
                    className="radio_group_option button"
                    key={option}
                    {...{ focus: option == theme ? '' : undefined }}
                    onClick={() => set_theme(option)}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <div className="settings_row">
              <div className="settings_label">Wrap long code</div>
              <Toggle
                value={settings['appearance.wrap_long_code'] ?? false}
                on_change={(value) => set_setting('appearance.wrap_long_code', value)}
              />
            </div>

            <div className="settings_row">
              <div className="settings_label">Stream replies</div>
              <Toggle
                value={settings['appearance.stream_replies'] ?? true}
                on_change={(value) => set_setting('appearance.stream_replies', value)}
              />
            </div>

            <div className="settings_row">
              <div className="settings_label">Show only completed paragraphs</div>
              <Toggle
                value={settings['appearance.show_only_completed_paragraphs'] ?? true}
                on_change={(value) => set_setting('appearance.show_only_completed_paragraphs', value)}
              />
            </div>

            <div className="settings_row">
              <div className="settings_label">Fade in</div>
              <Toggle
                value={settings['appearance.fade_in'] ?? false}
                on_change={(value) => set_setting('appearance.fade_in', value)}
              />
            </div>

            <div className="settings_row">
              <div className="settings_label">Auto scroll on send</div>
              <select
                className="input settings_select"
                value={settings['appearance.auto_scroll_on_send'] ?? 'top'}
                onChange={(event) => set_setting('appearance.auto_scroll_on_send', event.target.value)}
              >
                <option value="top">put new message on top</option>
                <option value="bottom">put new message on bottom</option>
                <option value="reply">scroll to bottom of reply</option>
                <option value="off">off</option>
              </select>
            </div>

            <div className="settings_row">
              <div className="settings_label">Auto scroll to bottom on open</div>
              <Toggle
                value={settings['appearance.auto_scroll_to_bottom_on_open'] ?? true}
                on_change={(value) => set_setting('appearance.auto_scroll_to_bottom_on_open', value)}
              />
            </div>

            <div className="settings_row">
              <div className="settings_label">Number of recent threads</div>
              <input
                className="input settings_number"
                type="number"
                value={settings['appearance.number_of_recent_threads'] ?? 10}
                onChange={(event) => set_setting('appearance.number_of_recent_threads', Number(event.target.value))}
              />
            </div>
          </div>

          <div className="settings_section">
            <div className="settings_section_title">Interaction</div>

            <div className="settings_row">
              <div className="settings_label">Zen mode</div>
              <Toggle value={ixd.zen} on_change={(value) => set_ixd({ zen: value })} />
            </div>

            <div className="settings_row">
              <div className="settings_label">Copy on select</div>
              <select
                className="input settings_select"
                value={ixd.copy_on_select}
                onChange={(event) => set_ixd({ copy_on_select: event.target.value as ixd_settings['copy_on_select'] })}
              >
                <option value="off">off</option>
                <option value="everywhere">everywhere</option>
                <option value="replies">only replies</option>
              </select>
            </div>

            <div className="settings_row">
              <div className="settings_label">Clear selection after copy</div>
              <Toggle value={ixd.clear_selection} on_change={(value) => set_ixd({ clear_selection: value })} />
            </div>

            <div className="settings_row">
              <div className="settings_label">Vim keys</div>
              <Toggle value={ixd.vim} on_change={(value) => set_ixd({ vim: value })} />
            </div>
          </div>

          <div className="settings_section">
            <div className="settings_section_title">Chat</div>

            <div className="settings_row">
              <div className="settings_label">Model</div>
              <ModelPicker />
            </div>

            <div className="settings_row">
              <div className="settings_label">Reasoning effort</div>
              <div className="radio_group">
                {reasoning_efforts.map((effort) => (
                  <button
                    className="radio_group_option button"
                    key={effort || 'default'}
                    {...{ focus: (settings['chat.reasoning_effort'] ?? '') == effort ? '' : undefined }}
                    onClick={() => set_setting('chat.reasoning_effort', effort)}
                  >
                    {effort || 'default'}
                  </button>
                ))}
              </div>
            </div>

            <div className="settings_row settings_row_column">
              <div className="settings_label">Instructions</div>
              <textarea
                className="textarea settings_instructions"
                value={settings['chat.instructions'] ?? ''}
                onChange={(event) => set_setting('chat.instructions', event.target.value)}
              />
            </div>
          </div>

          <div className="settings_section">
            <div className="settings_section_title">Providers</div>

            <div className="settings_row settings_row_column">
              <div className="settings_label">OpenRouter key</div>
              <input
                className="input"
                type="password"
                value={settings['providers.chat.openrouter'] ?? ''}
                onChange={(event) => set_setting('providers.chat.openrouter', event.target.value)}
              />
            </div>

            <div className="settings_row settings_row_column">
              <div className="settings_label">Exa key</div>
              <input
                className="input"
                type="password"
                value={settings['providers.web_search.exa'] ?? ''}
                onChange={(event) => set_setting('providers.web_search.exa', event.target.value)}
              />
            </div>
          </div>
        </div>
      </div>
    </Modal>
  )
}

function Toggle({ value, on_change }: { value: boolean; on_change: (value: boolean) => void }) {
  return (
    <button
      className="toggle button"
      {...{ focus: value ? '' : undefined }}
      onClick={() => on_change(!value)}
    >
      {value ? 'on' : 'off'}
    </button>
  )
}
