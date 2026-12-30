// preferences broadcasts, apply to the in memory object and persist.

import { preferences, save_preferences } from 'backend/action/preferences'

export let broadcasts = {
  'preferences.update'(patch: any) {
    Object.assign(preferences, patch)
    save_preferences()
  },
}
