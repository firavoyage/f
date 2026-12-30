import { actions as chat } from 'backend/action/chat'
import { actions as message } from 'backend/action/message'
import { actions as provider } from 'backend/action/provider'
import { actions as files } from 'backend/action/files'
import { actions as drive } from 'backend/action/drive'
import { actions as preferences } from 'backend/action/preferences'

export let actions = {
  ...files,
  ...drive,
  ...chat,
  ...message,
  ...provider,
  ...preferences,
}
