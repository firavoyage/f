import assert from 'node:assert/strict'
import { test } from 'bun:test'
import { setup } from 'action/test/helper'
import { create_thread, read_thread_index } from 'action/thread'

test('read_thread_index', () => {
  setup()
  let thread_id = create_thread({ info: { user_id: 'u1' } })
  assert.equal(Object.keys(read_thread_index({ user_id: 'u1' })).includes(thread_id), true)
  assert.equal(Object.keys(read_thread_index({ user_id: 'u2' })).includes(thread_id), false)
})
