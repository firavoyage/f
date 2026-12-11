import assert from 'node:assert/strict'
import { test } from 'bun:test'
import { setup } from 'action/test/helper'
import { create_thread, move_thread, read_thread_index } from 'action/thread'

test('move_thread', () => {
  setup()
  let thread_id = create_thread()
  move_thread({ thread_id, folder: 'work' })
  assert.equal(read_thread_index()[thread_id].folder, 'work')
})
