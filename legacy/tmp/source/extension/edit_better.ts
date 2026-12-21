import { load } from 'backend/tools'
import { apply_edit } from 'utility/better_edit'

load({
  name: 'edit',
  description:
    'Edit a range of lines in a text file via `edit`: `{ "file": file, "edits": [{ "anchor_from": a, "anchor_to": b, "text": text }, ...] }`. Use rows this session served for the file: `read`, a diff, or a bash view. `anchor_from`/`anchor_to` are bare 4-char anchors copied from the served `HASH│content` rows. One payload per item: `text` or `text_ref` `{anchor_from, anchor_to, mode (required), file?}`, the bytes of a served span (`mode` `"copy"` keeps it, `"cut"` removes it). `at`: "in-place" (default), "before", "after". A null optional field reads as absent. An `[E_*]` token and the line it opens are your retry instruction. `[W_*]`/`[USER]` in `content` are informational, not refusals.',
  parameters: {
    type: 'object',
    properties: {
      file: { type: 'string', description: 'Path to the text file to edit (a file, never a directory).' },
      edits: {
        type: 'array',
        minItems: 1,
        maxItems: 32,
        description: 'Ordered list of edit items.',
        items: {
          type: 'object',
          properties: {
            anchor_from: { type: 'string', description: 'Bare 4-char anchor of the first range line (inclusive).' },
            anchor_to: { type: 'string', description: 'Bare 4-char anchor of the last range line (inclusive).' },
            at: {
              type: 'string',
              enum: ['in-place', 'before', 'after'],
              description:
                'Placement relative to the resolved span: "in-place" (default) rewrites the span; "before"/"after" insert at its boundary and need a single-line target.',
            },
            text: { type: 'string', description: 'Bare file content for the range; use "" to delete.' },
            text_ref: {
              type: 'object',
              properties: {
                anchor_from: { type: 'string', description: 'Bare 4-char anchor of the first served line.' },
                anchor_to: { type: 'string', description: 'Bare 4-char anchor of the last served line.' },
                file: { type: 'string', description: 'Served file to read the span from; omit for this file.' },
                mode: {
                  type: 'string',
                  enum: ['copy', 'cut'],
                  description: '"copy" re-inserts the span bytes; "cut" additionally retires them.',
                },
              },
              required: ['anchor_from', 'anchor_to', 'mode'],
              additionalProperties: false,
            },
          },
          required: ['anchor_from', 'anchor_to'],
          additionalProperties: false,
        },
      },
      dry_run: {
        type: 'boolean',
        description: 'When true, validate and compute the diff without writing or recording undo.',
      },
    },
    required: ['file', 'edits'],
    additionalProperties: false,
  },
  async fn(options, _append, finish) {
    try {
      let result = await apply_edit(options)
      finish({ content: result.content })
    } catch (error) {
      finish({ content: String(error), error })
    }
  },
})
