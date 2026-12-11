import assert from 'node:assert/strict'
import { test } from 'bun:test'
import { setup } from 'action/test/helper'
import { create_thread, read_thread } from 'action/thread'

test('read_thread', () => {
  setup()
  let thread_id = create_thread()
  assert.equal(read_thread({ thread_id })!.tree[0].children.length, 0)
})
