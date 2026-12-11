import assert from 'node:assert/strict'
import { test } from 'bun:test'
import { create_local_client } from 'local/client'
import { load_action, load_tool } from 'backend/init'
import { reset_state } from 'backend/state'

test('local client performs an action', async () => {
  reset_state({ memory: true })
  load_action()
  load_tool()

  let client = create_local_client()
  let thread_id = await client.perform('create_thread', { info: { title: 'local' } })
  let index = await client.perform('read_thread_index')
  assert.equal(index[thread_id].title, 'local')
  client.close()
})
