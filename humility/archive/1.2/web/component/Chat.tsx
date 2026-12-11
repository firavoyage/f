import { useEffect, useMemo, useRef } from 'react'
import { build_path } from 'utility/thread'
import { text } from 'utility/text'
import { use_store } from 'web/store'
import { Message } from 'web/component/Message'
import { Prompt } from 'web/component/Prompt'

export function Chat() {
  let thread = use_store((state) => state.thread)
  let thread_id = use_store((state) => state.thread_id)
  let is_loading = use_store((state) => state.is_loading)

  let scroller = useRef<HTMLDivElement>(null)
  let previous_user = useRef<id | undefined>(undefined)

  let loaded_thread = useRef<id | undefined>(undefined)
  let path = useMemo(() => (thread ? build_path(thread) : []), [thread])

  let last_user_id = [...path].reverse().find((id) => thread?.messages[id]?.role == 'user')

  useEffect(() => {
    let element = scroller.current
    if (!element || !thread_id || !thread) return
    if (loaded_thread.current == thread_id) return
    loaded_thread.current = thread_id
    element.scrollTop = element.scrollHeight
  }, [thread_id, thread])

  useEffect(() => {
    if (!last_user_id) return

    if (previous_user.current != undefined && previous_user.current != last_user_id) {
      document.getElementById(last_user_id)?.scrollIntoView({ block: 'start', behavior: 'smooth' })
    }

    previous_user.current = last_user_id
  }, [last_user_id])

  return (
    <div className="chat">
      <div className="chat_messages scroll" ref={scroller}>
        {!thread && is_loading && <div className="chat_empty">loading…</div>}
        {!thread_id && <div className="chat_empty">{text('start_chat')}</div>}
        {thread &&
          path.map((message_id, index) =>
            thread.messages[message_id] ? (
              <Message
                key={message_id}
                message_id={message_id}
                message={thread.messages[message_id]}
                last={index == path.length - 1}
              />
            ) : null,
          )}
      </div>
      <Prompt />
    </div>
  )
}
