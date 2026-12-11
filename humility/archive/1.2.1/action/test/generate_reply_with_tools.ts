import assert from 'node:assert/strict'
import { test } from 'bun:test'
import { setup, setup_thread } from 'action/test/helper'
import { create_message, generate_reply_with_tools, read_thread } from 'action/thread'
import { create_provider } from 'local/provider'

test('generate_reply_with_tools', async () => {
  setup()
  let provider = await create_provider({ content: 'reply' })
  let thread_id = setup_thread({ model: 'test', base_url: provider.url })
  let parent_id = create_message({ thread_id, content: 'hi' })!
  await generate_reply_with_tools({ thread_id, parent_id })
  let messages = Object.values(read_thread({ thread_id })!.messages)
  assert.equal(messages.some((message) => message.role == 'assistant' && message.content == 'reply'), true)
  provider.close()
})
