import { close_settings, set_model, set_theme, use_store } from 'web/store'
import { Modal } from 'web/component/Modal'
import { Icon } from 'web/component/Icon'

let themes = ['light', 'dark', 'system'] as const

export function Settings() {
  let open = use_store((state) => state.settings_open)
  let theme = use_store((state) => state.theme)
  let model = use_store((state) => state.model)

  return (
    <Modal open={open} on_close={close_settings} position="center">
      <div className="settings">
        <div className="settings_header">
          <span className="settings_title">Settings</span>
          <button className="button" onClick={close_settings}>
            <Icon name="close" />
          </button>
        </div>

        <div className="settings_section">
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

        <div className="settings_section">
          <div className="settings_label">Default model</div>
          <input className="input" value={model} onChange={(event) => set_model(event.target.value)} />
        </div>
      </div>
    </Modal>
  )
}
