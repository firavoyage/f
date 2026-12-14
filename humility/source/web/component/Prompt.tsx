import { useRef } from 'react'
import { text } from 'utility/text'
import {
  abort,
  draft_key,
  folders,
  move_thread,
  open_menu,
  open_select,
  send,
  set_draft,
  set_state,
  set_thread_option,
  use_store,
} from 'web/store'
import { ModelPicker } from 'web/component/ModelPicker'
import { Icon } from 'web/component/Icon'

let tool_names = ['read', 'write', 'edit', 'bash', 'web_fetch', 'web_search']
let reasoning_efforts = ['', 'low', 'medium', 'high']

export function Prompt() {
  let thread = use_store((state) => state.thread)
  let thread_id = use_store((state) => state.thread_id)
  let draft = use_store((state) => state.drafts[draft_key(state.thread_id)] ?? '')
  let is_active = use_store((state) => state.is_active)
  let settings_open = use_store((state) => state.prompt_settings_open)
  let file_input = useRef<HTMLInputElement>(null)

  let tools = thread?.options?.tools ?? []

  function submit() {
    let value = use_store.getState().drafts[draft_key()] ?? ''
    if (!value.trim()) return
    send(value)
  }

  function toggle_tool(name: string) {
    let next = tools.includes(name) ? tools.filter((tool) => tool != name) : [...tools, name]
    set_thread_option('tools', next)
  }

  function pick_folder() {
    let options = folders()
    open_select({
      value: '',
      items: options.map((folder) => ({ id: folder, label: folder })),
      on_select: (folder) => thread_id && move_thread(thread_id, folder),
      on_submit: (folder) => thread_id && move_thread(thread_id, folder),
    })
  }

  return (
    <div className="prompt">
      <div className="prompt_field">
        <textarea
          className="prompt_textarea"
          value={draft}
          placeholder={text('write_message')}
          onChange={(event) => set_draft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key == 'Enter' && !event.shiftKey) {
              event.preventDefault()
              submit()
            }
          }}
        />

        <div className="prompt_actions">
          <button
            className="prompt_attach button"
            onClick={(event) =>
              open_menu(
                [
                  { label: 'Upload photo', run: () => file_input.current?.click() },
                  { label: 'Add file', run: () => file_input.current?.click() },
                ],
                event.clientX,
                event.clientY,
              )
            }
          >
            <Icon name="attach" />
          </button>
          <input type="file" hidden ref={file_input} />

          <ModelPicker />

          <div className="prompt_spacer" />

          {is_active && (
            <button className="prompt_stop button" onClick={abort}>
              <Icon name="debug-stop" />
            </button>
          )}

          <button
            className="prompt_settings button"
            {...{ focus: settings_open ? '' : undefined }}
            onClick={() => set_state({ prompt_settings_open: !settings_open })}
          >
            <Icon name="settings" />
          </button>

          <button className="prompt_send button" onClick={submit}>
            <Icon name="arrow-up" />
          </button>
        </div>

        {settings_open && (
          <div className="prompt_options">
            <button className="prompt_option link" onClick={pick_folder}>
              <Icon name="folder" />
              <span>{thread?.options ? (thread_index_folder(thread_id) || 'Add to folder') : 'Add to folder'}</span>
            </button>

            <div className="prompt_option_group">
              <div className="prompt_option_label">Reasoning effort</div>
              <div className="radio_group">
                {reasoning_efforts.map((effort) => (
                  <button
                    className="radio_group_option button"
                    key={effort || 'default'}
                    {...{ focus: (thread?.options?.reasoning_effort ?? '') == effort ? '' : undefined }}
                    onClick={() => set_thread_option('reasoning_effort', effort)}
                  >
                    {effort || 'default'}
                  </button>
                ))}
              </div>
            </div>

            <div className="prompt_option_group">
              <div className="prompt_option_label">Tools</div>
              {tool_names.map((name) => (
                <button className="prompt_tool link" key={name} onClick={() => toggle_tool(name)}>
                  <Icon name={tools.includes(name) ? 'check' : 'circle'} />
                  <span>{name}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function thread_index_folder(thread_id: id | undefined) {
  if (!thread_id) return ''
  return use_store.getState().thread_index[thread_id]?.folder ?? ''
}
