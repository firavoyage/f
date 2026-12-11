import assert from 'node:assert/strict'
import { test } from 'bun:test'
import { setup } from 'action/test/helper'
import { abort_thread } from 'action/thread'
import { state } from 'backend/state'

test('abort_thread', () => {
  setup()
  state.is_active.t = true
  assert.equal(abort_thread({ thread_id: 't' }), true)
  assert.equal(state.is_active.t, false)
})
