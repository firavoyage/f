import assert from 'node:assert/strict'
import { test } from 'bun:test'
import { setup } from 'action/test/helper'
import { create_automation, read_automation, update_automation } from 'action/automation'

test('update_automation', () => {
  setup()
  let automation_id = create_automation({ automation: { name: 'daily' } })
  update_automation({ automation_id, automation: { name: 'weekly' } })
  assert.equal(read_automation({ automation_id })!.name, 'weekly')
})
