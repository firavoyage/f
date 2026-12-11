import assert from 'node:assert/strict'
import { test } from 'bun:test'
import { setup } from 'action/test/helper'
import { create_thread, pin_thread, read_thread_index } from 'action/thread'

test('pin_thread', () => {
  setup()
  let thread_id = create_thread()
  pin_thread({ thread_id })
  assert.equal(read_thread_index()[thread_id].status.includes('pinned'), true)
})
