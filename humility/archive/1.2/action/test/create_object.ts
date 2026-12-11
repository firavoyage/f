import assert from 'node:assert/strict'
import { test } from 'bun:test'
import { setup } from 'action/test/helper'
import { create_object, read_object } from 'action/storage'

test('create_object', () => {
  setup()
  let hash = create_object({ content: 'hello' })
  assert.equal(read_object({ hash }), 'hello')
})
