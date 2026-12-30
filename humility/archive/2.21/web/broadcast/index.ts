// web broadcast handlers from every app.

import { broadcasts as preferences } from 'web/component/Preferences'
import { broadcasts as chat } from 'web/component/Chat'
import { broadcasts as drive } from 'web/component/Drive'

export let broadcasts = {
  ...preferences,
  ...chat,
  ...drive,
}
