import assert from 'node:assert/strict'
import { test } from 'bun:test'
import { setup } from 'action/test/helper'
import { create_thread, read_thread, update_tree } from 'action/thread'

test('update_tree', () => {
  setup()
  let thread_id = create_thread()
  update_tree({ thread_id, tree: { 0: { children: [], focus: undefined } } })
  assert.equal(read_thread({ thread_id })!.tree[0].children.length, 0)
})
