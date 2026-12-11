import assert from 'node:assert/strict'
import { test } from 'bun:test'
import { setup } from 'action/test/helper'
import { create_thread, read_thread, update_thread } from 'action/thread'

test('update_thread', () => {
  setup()
  let thread_id = create_thread()
  let thread = read_thread({ thread_id })!
  thread.options = { model: 'm' }
  update_thread({ thread_id, thread })
  assert.equal(read_thread({ thread_id })!.options!.model, 'm')
})
