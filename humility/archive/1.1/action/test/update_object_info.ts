import assert from 'node:assert/strict'
import { test } from 'bun:test'
import { setup } from 'action/test/helper'
import { create_object, update_object_info } from 'action/storage'
import { state } from 'backend/state'

test('update_object_info', () => {
  setup()
  let hash = create_object({ content: 'hello' })
  update_object_info({ hash, info: { name: 'greeting' } })
  assert.equal(state.object_info[hash].name, 'greeting')
})
