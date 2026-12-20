import { useEffect, useRef } from 'react'
import { ago } from 'utility/time'
import { text } from 'utility/text'
import {
  begin_edit,
  branch,
  branch_and_send,
  edit,
  end_edit,
  focus_version,
  open_menu,
  retry,
  set_edit_draft,
  use_store,
} from 'web/store'
import { find_parent, get_versions } from 'web/thread'
import { Markdown } from 'web/component/Markdown'
import { Icon } from 'web/component/Icon'

type MessageProps = {
  message_id: id
  message: message
  last: boolean
}

export function Message({ message_id, message, last }: MessageProps) {
  let thread = use_store((state) => state.thread)
  let editing_id = use_store((state) => state.editing_id)
  let draft = use_store((state) => state.edit_draft)
  let field = useRef<HTMLTextAreaElement>(null)

  let editing = editing_id == message_id

  useEffect(() => {
    if (editing) field.current?.focus()
  }, [editing])

  let versions = thread ? get_versions(thread, message_id) : []
  let version_index = versions.indexOf(message_id)

  let is_user = message.role == 'user' || message.role == 'system'
  let is_assistant = message.role == 'assistant'
  let is_tool = message.role == 'tool'

  function copy() {
    navigator.clipboard?.writeText(message.content ?? '')
  }

  function submit_edit(should_branch: boolean) {
    let parent = thread ? find_parent(thread, message_id) : undefined
    end_edit()

    if (should_branch) {
      if (parent != undefined) branch_and_send(parent, draft)
      return
    }

    edit(message_id, draft)
  }

  function open_message_menu(event: React.MouseEvent) {
    open_menu(
      [
        { label: text('retry'), icon: 'refresh', run: () => retry(message_id) },
        { label: text('branch'), icon: 'indent', run: () => branch(message_id) },
      ],
      event.clientX,
      event.clientY,
    )
  }

  return (
    <div className="message" id={message_id} {...{ role: message.role, last: last ? '' : undefined }}>
      <div className="message_content">
        {is_user && !editing && <div className="message_text">{message.content}</div>}

        {is_user && editing && (
          <textarea
            className="textarea message_edit"
            ref={field}
            value={draft}
            onChange={(event) => set_edit_draft(event.target.value)}
            onKeyDown={(event) => {
              if (event.key == 'Enter' && (event.ctrlKey || event.metaKey)) {
                event.preventDefault()
                submit_edit(true)
              } else if (event.key == 'Enter' && !event.shiftKey) {
                event.preventDefault()
                submit_edit(false)
              } else if (event.key == 'Escape') {
                event.preventDefault()
                end_edit()
              }
            }}
          />
        )}

        {is_assistant && message.reasoning && (
          <details className="message_reasoning">
            <summary>{text('reasoning')}</summary>
            <div>{message.reasoning}</div>
          </details>
        )}

        {is_assistant &&
          message.tool_calls?.map((call) => (
            <div className="message_tool_call" key={call.id}>
              <span className="message_tool_call_name">{call.name}</span>
              <pre>{call.arguments}</pre>
            </div>
          ))}

        {is_tool && (
          <div className="message_tool_call">
            <span className="message_tool_call_name">{message.name}</span>
            <pre>{message.arguments}</pre>
            {message.content && <pre className="message_tool_result">{message.content}</pre>}
          </div>
        )}

        {is_assistant && message.content && <Markdown>{message.content}</Markdown>}

        {message.error && <div className="message_error">{String(message.error)}</div>}

        <div className="message_controls">
          {versions.length > 1 && (
            <span className="message_versions">
              <button
                className="button"
                disabled={version_index <= 0}
                onClick={() => focus_version(versions[version_index - 1])}
              >
                <Icon name="chevron-left" />
              </button>
              <span className="message_version_count">
                {version_index + 1}/{versions.length}
              </span>
              <button
                className="button"
                disabled={version_index >= versions.length - 1}
                onClick={() => focus_version(versions[version_index + 1])}
              >
                <Icon name="chevron-right" />
              </button>
            </span>
          )}

          <button className="message_control button" onClick={copy}>
            <Icon name="copy" />
          </button>

          {is_user && (
            <button className="message_control button" onClick={() => begin_edit(message_id, message.content ?? '')}>
              <Icon name="edit" />
            </button>
          )}

          <button className="message_control button" onClick={open_message_menu}>
            <Icon name="kebab-vertical" />
          </button>

          {message.created_at && <span className="message_time">{ago(message.created_at)}</span>}
        </div>
      </div>
    </div>
  )
}
