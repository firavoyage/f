import assert from 'node:assert/strict'
import { test } from 'bun:test'
import { setup, setup_thread } from 'action/test/helper'
import { read_thread, send_message } from 'action/thread'
import { create_provider } from 'local/provider'

test('send_message', async () => {
  setup()
  let provider = await create_provider({ content: 'reply' })
  let thread_id = setup_thread({ model: 'test', base_url: provider.url })
  await send_message({ thread_id, content: 'hi' })
  let messages = Object.values(read_thread({ thread_id })!.messages)
  assert.equal(messages.some((message) => message.role == 'user' && message.content == 'hi'), true)
  assert.equal(messages.some((message) => message.role == 'assistant' && message.content == 'reply'), true)
  provider.close()
})
