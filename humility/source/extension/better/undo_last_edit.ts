import { load } from 'backend/tools'
import { read_text, resolve_file, write_text } from 'utility/file'
import { drop_undo, get_undo } from 'utility/undo'

load({
  name: 'undo_last_edit',
  description:
    'Undo your last edit to the file at `path`, reverting it to its previous state. Use when an edit produced incorrect results (e.g. wrong content, duplicated lines, broken syntax). If the file changed after your edit, the call refuses with `[E_UNDO_STALE]` and nothing is written.',
  parameters: {
    type: 'object',
    properties: {
      path: { type: 'string', description: 'Path to the file whose last edit to revert.' },
    },
    required: ['path'],
    additionalProperties: false,
  },
  async fn({ path }, _append, finish) {
    try {
      let full_path = await resolve_file(path)
      let entry = get_undo(full_path)
      if (!entry) {
        finish({ content: `[E_UNDO_UNAVAILABLE] there is no edit to undo for ${path}.` })
        return
      }

      let current = await read_text(full_path)
      if (current != entry.after) {
        finish({ content: `[E_UNDO_STALE] ${path} changed after the edit; nothing was written.` })
        return
      }

      await write_text(full_path, entry.before)
      drop_undo(full_path)
      finish({ content: `reverted the last edit to ${path}.` })
    } catch (error) {
      finish({ content: String(error), error })
    }
  },
})
