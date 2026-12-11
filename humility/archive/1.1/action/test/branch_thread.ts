import assert from 'node:assert/strict'
import { test } from 'bun:test'
import { setup } from 'action/test/helper'
import { branch_thread, create_message, create_thread, read_thread } from 'action/thread'

test('branch_thread', () => {
  setup()
  let thread_id = create_thread()
  let message_id = create_message({ thread_id, content: 'hi' })!
  let branch_id = branch_thread({ thread_id, last_message_id: 0 })!
  assert.notEqual(branch_id, thread_id)
  assert.equal(read_thread({ thread_id })!.messages[message_id].content, 'hi')
})
