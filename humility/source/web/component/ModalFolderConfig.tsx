import { text } from 'utility/text'
import { close_folder_config, use_store } from 'web/store'
import { perform } from 'utility/web/websocket'
import { Modal } from 'web/component/Modal'
import { Icon } from 'web/component/Icon'

export function ModalFolderConfig() {
  let folder = use_store((state) => state.folder_config)
  let info = use_store((state) => (folder ? state.folder_index[folder.name] : undefined))

  if (!folder) return null

  function save(patch: Partial<folder_info>) {
    perform('update_folder_info', { folder: folder!.name, folder_info: patch }).catch(() => {})
  }

  return (
    <Modal open={true} on_close={close_folder_config} position="center">
      <div className="folder_config">
        <div className="settings_header">
          <span className="settings_title">{folder.name || text('folder')}</span>
          <button className="button" onClick={close_folder_config}>
            <Icon name="close" />
          </button>
        </div>

        <div className="settings_section">
          <div className="settings_label">{text('local_directory')}</div>
          <input
            className="input"
            defaultValue={info?.cwd ?? ''}
            placeholder="~"
            onBlur={(event) => save({ cwd: event.target.value })}
          />
        </div>

        <div className="settings_section">
          <div className="settings_label">{text('instructions')}</div>
          <textarea
            className="textarea folder_config_instructions"
            defaultValue={info?.instructions ?? ''}
            onBlur={(event) => save({ instructions: event.target.value })}
          />
        </div>
      </div>
    </Modal>
  )
}
