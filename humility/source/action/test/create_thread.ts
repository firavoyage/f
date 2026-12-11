import assert from 'node:assert/strict'
import { test } from 'bun:test'
import { setup } from 'action/test/helper'
import { create_thread, read_thread_index } from 'action/thread'

test('create_thread', () => {
  setup()
  let thread_id = create_thread({ info: { title: 'hello' } })
  assert.equal(read_thread_index()[thread_id].title, 'hello')
})
