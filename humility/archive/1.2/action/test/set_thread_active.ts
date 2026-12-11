import assert from 'node:assert/strict'
import { test } from 'bun:test'
import { setup } from 'action/test/helper'
import { set_thread_active } from 'action/thread'
import { state } from 'backend/state'

test('set_thread_active', () => {
  setup()
  set_thread_active({ thread_id: 't', is_active: true })
  assert.equal(state.is_active.t, true)
})
