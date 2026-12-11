import assert from 'node:assert/strict'
import { test } from 'bun:test'
import { setup } from 'action/test/helper'
import { create_automation, read_automation } from 'action/automation'

test('read_automation', () => {
  setup()
  let automation_id = create_automation({ automation: { name: 'daily' } })
  assert.equal(read_automation({ automation_id })!.id, automation_id)
})
