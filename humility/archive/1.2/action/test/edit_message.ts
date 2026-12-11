import assert from 'node:assert/strict'
import { test } from 'bun:test'
import { setup, setup_thread } from 'action/test/helper'
import { edit_message, read_thread } from 'action/thread'
import { create_provider } from 'local/provider'

test('edit_message', async () => {
  setup()
  let provider = await create_provider({ content: 'reply' })
  let thread_id = setup_thread({ model: 'test', base_url: provider.url })
  await edit_message({ thread_id, parent_message_id: 0, message: 'edited' })
  let messages = Object.values(read_thread({ thread_id })!.messages)
  assert.equal(messages.some((message) => message.role == 'user' && message.content == 'edited'), true)
  provider.close()
})
