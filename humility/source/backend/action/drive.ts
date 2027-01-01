// drive app actions, list, get, import from disk or the web, logs.

import { randomUUID } from 'node:crypto'
import { push } from 'backend/websocket'
import * as storage from 'backend/drive_storage'
import * as folder_fetcher from 'backend/fetcher/folder'
import * as web_fetcher from 'backend/fetcher/web'
import { parse_query } from 'backend/drive_query'
import { home } from 'backend/file'
import { now } from 'utility/time'
import type { drive_file } from 'shared/drive'

await storage.init_drive_storage()

function is_text(item: drive_file) {
  if (item.type.startsWith('text/')) return true
  return ['md', 'markdown', 'txt', 'json', 'html', 'htm', 'js', 'ts', 'css'].includes(
    item.ext,
  )
}

// imports run in the background, they may take a while and are observed
// through the drive.import broadcast and the import log.
async function run_import(id: string, work: () => Promise<number>) {
  try {
    let count = await work()
    storage.update_import(id, {
      status: 'done',
      finished_at: now(),
      info: `${count} file${count == 1 ? '' : 's'}`,
    })
  } catch (error) {
    await storage.append_log(id, 'error', String(error))
    storage.update_import(id, {
      status: 'error',
      finished_at: now(),
      info: String(error),
    })
  }

  push('drive.import', storage.get_import(id))
}

export let actions: Record<string, (payload: any, broadcast_id: string) => any> =
  {
    'drive.list'(payload) {
      let query = parse_query(payload?.query ?? '', payload?.sort)
      return { files: storage.list_files(query.filters, query.sort) }
    },

    async 'drive.get'(payload) {
      let item = storage.get_file(payload?.id)
      if (!item) return {}
      if (!is_text(item)) return { file: item }

      let content = (await storage.read_object(item.hash)).toString('utf8')
      return { file: item, content }
    },

    'drive.import_folder'(payload) {
      let id = payload?.id ?? randomUUID()
      let path = payload?.path || home()
      let origin = payload?.origin ?? ''
      let item = storage.create_import({ id, kind: 'folder', source: path, origin })

      run_import(id, () => folder_fetcher.import_folder({ id, path, origin }))

      return { import: item }
    },

    'drive.crawl'(payload) {
      let id = payload?.id ?? randomUUID()
      let url = payload?.url
      let origin = payload?.origin ?? ''
      let item = storage.create_import({ id, kind: 'crawl', source: url, origin })

      run_import(id, () =>
        web_fetcher.crawl({
          id,
          url,
          depth: Number(payload?.depth ?? 0),
          prefix: payload?.prefix ?? '',
          origin,
        }),
      )

      return { import: item }
    },

    'drive.imports'() {
      return { imports: storage.list_imports() }
    },

    async 'drive.import_log'(payload) {
      return {
        import_id: payload?.import_id,
        content: await storage.read_log(payload?.import_id),
      }
    },

    'drive.delete'(payload) {
      storage.delete_file(payload?.id)
      push('drive.file', { id: payload?.id })
      return {}
    },
  }
