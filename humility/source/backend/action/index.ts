import { actions as files } from 'backend/action/files'
import { actions as preferences } from 'backend/action/preferences'

export let actions = {
  ...files,
  ...preferences,
}
