import { text } from 'utility/text'
import { abort, draft_key, open_search, send, set_draft, use_store } from 'web/store'
import { ModelPicker } from 'web/component/ModelPicker'

export function Prompt() {
  let thread_id = use_store((state) => state.thread_id)
  let draft = use_store((state) => state.drafts[draft_key(state.thread_id)] ?? '')
  let is_active = use_store((state) => state.is_active)

  function submit() {
    let value = use_store.getState().drafts[draft_key()] ?? ''
    if (!value.trim()) return
    send(value)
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
            title="attach"
            onClick={() => open_search('files', '', true)}
          >
            @
          </button>
          <ModelPicker />
          <div className="prompt_spacer" />
          {is_active && (
            <button className="prompt_stop button" onClick={abort}>
              stop
            </button>
          )}
          <button className="prompt_send button" onClick={submit}>
            send
          </button>
        </div>
      </div>
    </div>
  )
}
