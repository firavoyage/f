// in memory live generation runs, keyed by chat.

import type { live_message } from 'shared/chat'

export type live_run = {
  controller: AbortController
  live: live_message
}

export let runs: Record<string, live_run> = {}
