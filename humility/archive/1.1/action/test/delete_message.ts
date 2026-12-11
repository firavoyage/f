import assert from 'node:assert/strict'
import { test } from 'bun:test'
import { setup } from 'action/test/helper'
import { create_message, create_thread, delete_message, read_thread } from 'action/thread'

test('delete_message', () => {
  setup()
  let thread_id = create_thread()
  let message_id = create_message({ thread_id, content: 'hi' })!
  delete_message({ thread_id, message_id })
  let thread = read_thread({ thread_id })!
  assert.equal(thread.messages[message_id], undefined)
  assert.equal(thread.tree[0].children.length, 0)
})
