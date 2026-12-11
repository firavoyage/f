import assert from 'node:assert/strict'
import { test } from 'bun:test'
import { setup } from 'action/test/helper'
import { create_thread, queue_message } from 'action/thread'
import { state } from 'backend/state'

test('queue_message', async () => {
  setup()
  let thread_id = create_thread()
  state.is_active[thread_id] = true
  await queue_message({ thread_id, content: 'queue' })
  assert.equal(state.pending_queue[thread_id].length, 1)
})
