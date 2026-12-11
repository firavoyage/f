import assert from 'node:assert/strict'
import { test } from 'bun:test'
import { setup, setup_thread } from 'action/test/helper'
import { create_message, read_thread, retry_reply } from 'action/thread'
import { create_provider } from 'local/provider'

test('retry_reply', async () => {
  setup()
  let provider = await create_provider({ content: 'reply' })
  let thread_id = setup_thread({ model: 'test', base_url: provider.url })
  let parent_id = create_message({ thread_id, content: 'hi' })!
  await retry_reply({ thread_id, parent_message_id: parent_id })
  let thread = read_thread({ thread_id })!
  assert.equal(thread.tree[parent_id].children.length, 1)
  provider.close()
})
