import assert from 'node:assert/strict'
import { test } from 'bun:test'
import { setup } from 'action/test/helper'
import { archive_thread, create_thread, read_thread_index } from 'action/thread'

test('archive_thread', () => {
  setup()
  let thread_id = create_thread()
  archive_thread({ thread_id })
  assert.equal(read_thread_index()[thread_id].status.includes('archived'), true)
})
