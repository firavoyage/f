import assert from 'node:assert/strict'
import { test } from 'bun:test'
import { setup } from 'action/test/helper'
import { create_automation, list_automation } from 'action/automation'

test('list_automation', () => {
  setup()
  create_automation({ automation: { name: 'daily' } })
  assert.equal(list_automation().length, 1)
})
