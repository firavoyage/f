import assert from 'node:assert/strict'
import { test } from 'bun:test'
import { setup } from 'action/test/helper'
import { create_thread, read_thread_index, update_thread_info } from 'action/thread'

test('update_thread_info', () => {
  setup()
  let thread_id = create_thread()
  let info = { ...read_thread_index()[thread_id], title: 'renamed' }
  update_thread_info({ thread_id, thread_info: info })
  assert.equal(read_thread_index()[thread_id].title, 'renamed')
})
