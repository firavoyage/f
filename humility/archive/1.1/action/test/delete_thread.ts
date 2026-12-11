import assert from 'node:assert/strict'
import { test } from 'bun:test'
import { setup } from 'action/test/helper'
import { create_thread, delete_thread, read_thread_index } from 'action/thread'

test('delete_thread', () => {
  setup()
  let thread_id = create_thread()
  delete_thread({ thread_id })
  assert.equal(read_thread_index()[thread_id].status.includes('deleted'), true)
})
