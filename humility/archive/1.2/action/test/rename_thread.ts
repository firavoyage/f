import assert from 'node:assert/strict'
import { test } from 'bun:test'
import { setup } from 'action/test/helper'
import { create_thread, read_thread_index, rename_thread } from 'action/thread'

test('rename_thread', () => {
  setup()
  let thread_id = create_thread()
  rename_thread({ thread_id, title: 'renamed' })
  assert.equal(read_thread_index()[thread_id].title, 'renamed')
})
