// drive app actions, import and query.

import * as storage from 'backend/drive_storage'
import { browser_fetch, http_fetch, import_folder } from 'backend/drive_fetch'
import { push } from 'backend/websocket'

await storage.init_drive_storage()

export let actions: Record<string, (payload: any, broadcast_id: string) => any> =
  {
    'drive.list_paths'(payload) {
      return { paths: storage.list_paths(payload ?? {}) }
    },

    async 'drive.get_path'(payload) {
      return { detail: await storage.get_path_detail(payload?.path) }
    },

    'drive.list_rules'() {
      return { rules: storage.list_rules() }
    },

    'drive.set_rule'(payload) {
      storage.set_rule(payload)
      return { rules: storage.list_rules() }
    },

    'drive.remove_rule'(payload) {
      storage.remove_rule(payload?.prefix)
      return { rules: storage.list_rules() }
    },

    'drive.add_tag'(payload) {
      storage.add_tags(payload?.path, [payload?.name])
      return { tags: storage.list_tags(payload?.path) }
    },

    'drive.remove_tag'(payload) {
      storage.remove_tag(payload?.path, payload?.name)
      return { tags: storage.list_tags(payload?.path) }
    },

    async 'drive.import_folder'(payload) {
      let count = await import_folder(payload?.path, (path) =>
        push('drive.imported', { path }),
      )
      return { count }
    },

    async 'drive.fetch_url'(payload) {
      let path = await http_fetch(payload?.url)
      push('drive.imported', { path })
      return { path }
    },

    async 'drive.browser_url'(payload) {
      let path = await browser_fetch(payload?.url)
      push('drive.imported', { path })
      return { path }
    },
  }
