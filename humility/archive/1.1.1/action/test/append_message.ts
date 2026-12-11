import assert from 'node:assert/strict'
import { test } from 'bun:test'
import { setup } from 'action/test/helper'
import { append_message, create_message, create_thread, read_thread } from 'action/thread'

test('append_message', () => {
  setup()
  let thread_id = create_thread()
  let message_id = create_message({ thread_id, content: 'he' })!
  append_message({ thread_id, message_id, delta: { content: 'llo' } })
  assert.equal(read_thread({ thread_id })!.messages[message_id].content, 'hello')
})
