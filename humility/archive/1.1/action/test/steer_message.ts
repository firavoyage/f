import assert from 'node:assert/strict'
import { test } from 'bun:test'
import { setup } from 'action/test/helper'
import { create_thread, steer_message } from 'action/thread'
import { state } from 'backend/state'

test('steer_message', async () => {
  setup()
  let thread_id = create_thread()
  state.is_active[thread_id] = true
  await steer_message({ thread_id, content: 'steer' })
  assert.equal(state.pending_steer[thread_id].length, 1)
})
