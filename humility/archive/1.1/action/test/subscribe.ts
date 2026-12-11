import assert from 'node:assert/strict'
import { test } from 'bun:test'
import { setup } from 'action/test/helper'
import { subscribe } from 'action/thread'
import { state } from 'backend/state'

test('subscribe', () => {
  setup()
  let client: ws_client = { id: 'c', send() {} }
  subscribe({ thread_id: 't', client })
  assert.equal(state.subscribers.t.has(client), true)
})
