import assert from 'node:assert/strict'
import { test } from 'bun:test'
import { setup, setup_thread } from 'action/test/helper'
import { call_tool, read_thread } from 'action/thread'
import { state } from 'backend/state'

test('call_tool', async () => {
  setup()
  let thread_id = setup_thread()
  state.tools.echo = {
    schema: { type: 'function', function: { name: 'echo', description: '', parameters: {} } },
    call({ text }) { return text },
  }
  let message_id = await call_tool({ thread_id, name: 'echo', arguments: { text: 'hi' } })
  assert.equal(read_thread({ thread_id })!.messages[message_id!].content, 'hi')
})
