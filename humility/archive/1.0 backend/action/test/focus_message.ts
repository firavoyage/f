import assert from 'node:assert/strict'
import { test } from 'bun:test'
import { setup } from 'action/test/helper'
import { create_message, create_thread, focus_message, read_thread } from 'action/thread'

test('focus_message', () => {
  setup()
  let thread_id = create_thread()
  let first = create_message({ thread_id, content: 'first', parent_id: 0 })!
  create_message({ thread_id, content: 'second', parent_id: 0 })
  focus_message({ thread_id, message_id: first })
  assert.equal(read_thread({ thread_id })!.tree[0].focus, first)
})
