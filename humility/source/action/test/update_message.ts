import assert from 'node:assert/strict'
import { test } from 'bun:test'
import { setup } from 'action/test/helper'
import { create_message, create_thread, read_thread, update_message } from 'action/thread'

test('update_message', () => {
  setup()
  let thread_id = create_thread()
  let message_id = create_message({ thread_id, content: 'hello' })!
  update_message({ thread_id, message_id, update: (message: message) => { message.content = 'bye' } })
  assert.equal(read_thread({ thread_id })!.messages[message_id].content, 'bye')
})
