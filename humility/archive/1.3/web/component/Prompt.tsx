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
  let thread_index = use_store((state) => state.thread_index)
  let draft = use_store((state) => state.drafts[draft_key(state.thread_id)] ?? '')
  let is_active = use_store((state) => state.is_active)
  let settings_open = use_store((state) => state.prompt_settings_open)
  let tools_open = use_store((state) => state.prompt_tools_open)
  let file_input = useRef<HTMLInputElement>(null)

  let tools = thread?.options?.tools ?? []
  let folder = thread_id ? (thread_index[thread_id]?.folder ?? '') : ''

  function submit() {
    let value = use_store.getState().drafts[draft_key()] ?? ''
    if (!value.trim()) return
    send(value)
  }

  function toggle_tool(name: string) {
    let next = tools.includes(name) ? tools.filter((tool) => tool != name) : [...tools, name]
    set_thread_option('tools', next)
  }

  function pick_folder(event: React.MouseEvent) {
    open_select({
      anchor: event.currentTarget as HTMLElement,
      value: '',
      items: folders().map((folder_name) => ({ id: folder_name, label: folder_name })),
      on_select: (folder_name) => thread_id && move_thread(thread_id, folder_name),
      on_submit: (folder_name) => thread_id && move_thread(thread_id, folder_name),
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
                  { label: text('upload_photo'), run: () => file_input.current?.click() },
                  { label: text('add_file'), run: () => file_input.current?.click() },
                ],
                event.clientX,
                event.clientY,
              )
            }
          >
            <Icon name="attach" />
          </button>
          <input type="file" hidden ref={file_input} />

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
              <span>{folder ? `${text('folder')} ${folder}` : text('add_to_folder')}</span>
            </button>

            <div className="prompt_option_group">
              <div className="prompt_option_label">{text('model')}</div>
              <ModelPicker />
            </div>

            <div className="prompt_option_group">
              <div className="prompt_option_label">{text('reasoning_effort')}</div>
              <div className="radio_group">
                {reasoning_efforts.map((effort) => (
                  <button
                    className="radio_group_option button"
                    key={effort || 'default'}
                    {...{ focus: (thread?.options?.reasoning_effort ?? '') == effort ? '' : undefined }}
                    onClick={() => set_thread_option('reasoning_effort', effort)}
                  >
                    {effort || text('default')}
                  </button>
                ))}
              </div>
            </div>

            <div className="prompt_option_group">
              <button
                className="prompt_option link"
                onClick={() => set_state({ prompt_tools_open: !tools_open })}
              >
                <Icon name={tools_open ? 'chevron-down' : 'chevron-right'} />
                <span>{text('tools')}</span>
              </button>
              {tools_open &&
                tool_names.map((name) => (
                  <button className="prompt_tool link" key={name} onClick={() => toggle_tool(name)}>
                    <span className="multiselect_mark">{tools.includes(name) && <Icon name="check" />}</span>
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
