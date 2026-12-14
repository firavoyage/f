import { text } from 'utility/text'
import { close_settings, set_ixd, set_setting, set_theme, use_store, type ixd_settings } from 'web/store'
import { ModelPicker } from 'web/component/ModelPicker'
import { Modal } from 'web/component/Modal'
import { Icon } from 'web/component/Icon'

let themes = ['system', 'light', 'dark'] as const
let code_themes = ['solarized', 'github', 'monokai']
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
          <span className="settings_title">{text('settings')}</span>
          <button className="button" onClick={close_settings}>
            <Icon name="close" />
          </button>
        </div>

        <div className="settings_body scroll">
          <div className="settings_section">
            <div className="settings_section_title">{text('appearance')}</div>

            <div className="settings_row">
              <div className="settings_label">{text('language')}</div>
              <select
                className="input settings_select"
                value={settings['appearance.lang'] ?? 'en'}
                onChange={(event) => set_setting('appearance.lang', event.target.value)}
              >
                <option value="en">{text('english')}</option>
              </select>
            </div>

            <div className="settings_row">
              <div className="settings_label">{text('color_mode')}</div>
              <div className="radio_group">
                {themes.map((option) => (
                  <button
                    className="radio_group_option button"
                    key={option}
                    {...{ focus: option == theme ? '' : undefined }}
                    onClick={() => set_theme(option)}
                  >
                    {text(option)}
                  </button>
                ))}
              </div>
            </div>

            <div className="settings_row">
              <div className="settings_label">{text('code_theme')}</div>
              <select
                className="input settings_select"
                value={settings['appearance.code_theme'] ?? 'solarized'}
                onChange={(event) => set_setting('appearance.code_theme', event.target.value)}
              >
                {code_themes.map((option) => (
                  <option value={option} key={option}>
                    {text(option)}
                  </option>
                ))}
              </select>
            </div>

            <div className="settings_row">
              <div className="settings_label">{text('wrap_long_code')}</div>
              <Toggle
                value={settings['appearance.wrap_long_code'] ?? false}
                on_change={(value) => set_setting('appearance.wrap_long_code', value)}
              />
            </div>

            <div className="settings_row">
              <div className="settings_label">{text('stream_replies')}</div>
              <Toggle
                value={settings['appearance.stream_replies'] ?? true}
                on_change={(value) => set_setting('appearance.stream_replies', value)}
              />
            </div>

            <div className="settings_row">
              <div className="settings_label">{text('show_only_completed_paragraphs')}</div>
              <Toggle
                value={settings['appearance.show_only_completed_paragraphs'] ?? true}
                on_change={(value) => set_setting('appearance.show_only_completed_paragraphs', value)}
              />
            </div>

            <div className="settings_row">
              <div className="settings_label">{text('fade_in')}</div>
              <Toggle
                value={settings['appearance.fade_in'] ?? false}
                on_change={(value) => set_setting('appearance.fade_in', value)}
              />
            </div>

            <div className="settings_row">
              <div className="settings_label">{text('auto_scroll_on_send')}</div>
              <select
                className="input settings_select"
                value={settings['appearance.auto_scroll_on_send'] ?? 'top'}
                onChange={(event) => set_setting('appearance.auto_scroll_on_send', event.target.value)}
              >
                <option value="top">{text('put_new_message_on_top')}</option>
                <option value="bottom">{text('put_new_message_on_bottom')}</option>
                <option value="reply">{text('scroll_to_bottom_of_reply')}</option>
                <option value="off">{text('off')}</option>
              </select>
            </div>

            <div className="settings_row">
              <div className="settings_label">{text('auto_scroll_to_bottom_on_open')}</div>
              <Toggle
                value={settings['appearance.auto_scroll_to_bottom_on_open'] ?? true}
                on_change={(value) => set_setting('appearance.auto_scroll_to_bottom_on_open', value)}
              />
            </div>

            <div className="settings_row">
              <div className="settings_label">{text('number_of_recent_threads')}</div>
              <input
                className="input settings_number"
                type="number"
                value={settings['appearance.number_of_recent_threads'] ?? 10}
                onChange={(event) => set_setting('appearance.number_of_recent_threads', Number(event.target.value))}
              />
            </div>
          </div>

          <div className="settings_section">
            <div className="settings_section_title">{text('interaction')}</div>

            <div className="settings_row">
              <div className="settings_label">{text('zen_mode')}</div>
              <Toggle value={ixd.zen} on_change={(value) => set_ixd({ zen: value })} />
            </div>

            <div className="settings_row">
              <div className="settings_label">{text('copy_on_select')}</div>
              <select
                className="input settings_select"
                value={ixd.copy_on_select}
                onChange={(event) => set_ixd({ copy_on_select: event.target.value as ixd_settings['copy_on_select'] })}
              >
                <option value="off">{text('off')}</option>
                <option value="everywhere">{text('everywhere')}</option>
                <option value="replies">{text('only_replies')}</option>
              </select>
            </div>

            <div className="settings_row">
              <div className="settings_label">{text('clear_selection_after_copy')}</div>
              <Toggle value={ixd.clear_selection} on_change={(value) => set_ixd({ clear_selection: value })} />
            </div>

            <div className="settings_row">
              <div className="settings_label">{text('vim_keys')}</div>
              <Toggle value={ixd.vim} on_change={(value) => set_ixd({ vim: value })} />
            </div>

            <div className="settings_row">
              <div className="settings_label">{text('scroll_height_jk')}</div>
              <input
                className="input settings_number"
                type="number"
                step="0.1"
                value={ixd.scroll_height_jk}
                onChange={(event) => set_ixd({ scroll_height_jk: Number(event.target.value) })}
              />
            </div>

            <div className="settings_row">
              <div className="settings_label">{text('scroll_height_du')}</div>
              <input
                className="input settings_number"
                type="number"
                step="0.1"
                value={ixd.scroll_height_du}
                onChange={(event) => set_ixd({ scroll_height_du: Number(event.target.value) })}
              />
            </div>

            <div className="settings_row">
              <div className="settings_label">{text('scroll_height_space')}</div>
              <input
                className="input settings_number"
                type="number"
                step="0.1"
                value={ixd.scroll_height_space}
                onChange={(event) => set_ixd({ scroll_height_space: Number(event.target.value) })}
              />
            </div>

            <div className="settings_row">
              <div className="settings_label">{text('scroll_behavior')}</div>
              <select
                className="input settings_select"
                value={ixd.scroll_behavior}
                onChange={(event) =>
                  set_ixd({ scroll_behavior: event.target.value as ixd_settings['scroll_behavior'] })
                }
              >
                <option value="instant">{text('instant')}</option>
                <option value="smooth">{text('smooth')}</option>
              </select>
            </div>
          </div>

          <div className="settings_section">
            <div className="settings_section_title">{text('chat')}</div>

            <div className="settings_row">
              <div className="settings_label">{text('model')}</div>
              <ModelPicker />
            </div>

            <div className="settings_row">
              <div className="settings_label">{text('reasoning_effort')}</div>
              <div className="radio_group">
                {reasoning_efforts.map((effort) => (
                  <button
                    className="radio_group_option button"
                    key={effort || 'default'}
                    {...{ focus: (settings['chat.reasoning_effort'] ?? '') == effort ? '' : undefined }}
                    onClick={() => set_setting('chat.reasoning_effort', effort)}
                  >
                    {effort || text('default')}
                  </button>
                ))}
              </div>
            </div>

            <div className="settings_row settings_row_column">
              <div className="settings_label">{text('instructions')}</div>
              <textarea
                className="textarea settings_instructions"
                value={settings['chat.instructions'] ?? ''}
                onChange={(event) => set_setting('chat.instructions', event.target.value)}
              />
            </div>
          </div>

          <div className="settings_section">
            <div className="settings_section_title">{text('providers')}</div>

            <div className="settings_row settings_row_column">
              <div className="settings_label">{text('openrouter_key')}</div>
              <input
                className="input"
                type="password"
                value={settings['providers.chat.openrouter'] ?? ''}
                onChange={(event) => set_setting('providers.chat.openrouter', event.target.value)}
              />
            </div>

            <div className="settings_row settings_row_column">
              <div className="settings_label">{text('exa_key')}</div>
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
      {value ? text('on') : text('off')}
    </button>
  )
}
