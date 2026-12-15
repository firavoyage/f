web

decisions and scope of the first web pass. expect a refactor later.

# scope of this run

build a real, minimal web client on the implemented backend.

- app shell: sidebar, main, topbar, modals.
- chat: thread read, streaming render, prompt, edit, retry, branch, versions, abort.
- files: read only list, markdown render with toc, code/plain preview.
- search: ctrl+p files, ctrl+shift+p commands, ctrl+k messages, fuzzysort.
- settings: color mode, default model.
- model picker: hardcoded list + free text.
- backend: file actions (`list_files`, `read_file`) and the missing streaming broadcast.

not in this run: side panel, terminal, file editing, image/binary preview, attachments, share,
vim, zen, drafts beyond localstorage, keyboard shortcut editor, providers, automations.

# rendering

- marked + marked-katex-extension + katex. least code, already proven, and it is already a dep.
- `\(` `\)` and `\[` `\]` are added as a small marked extension next to the built in `$` and `$$`.
  code spans and fences are untouched because the tokenizer never sees them.
- code highlight: highlight.js (common bundle) called from a custom `marked` `code` renderer, which
  also emits the block bar and the copy button. token colors are css vars in `design/app.css`
  instead of importing a highlight.js theme, so light and dark share one sheet.
- headings get slug ids in the `heading` renderer. the files toc reads those ids back from the dom.
- `dangerouslySetInnerHTML` on one div. links open in a new tab. markdown is re parsed on every delta;
  perf is irrelevant, and a throttle or a split parse is the obvious later fix.
- raw html passes through. that is what the future gen ui / mermaid / iframe extensions want.

# icons

- `@vscode/codicons` svg is copied into `web/icon/codicons.ts` (43 icons). `Icon` inlines them.
- only used when the control has no text label: chevrons, add, sidebar, search, settings, ellipsis, close.
  every other control uses a text label.
- no file type icons.

# state

- one zustand store in `web/store.ts`, no middleware. localstorage is written explicitly.
- the store holds thread index, current thread, active flag, files, ui flags, drafts, theme, model.
- the websocket (`utility/web/websocket.ts`) is reused as is. broadcast handlers mutate the store
  immutably so react re renders.
- `role="user"` etc. is set on the message element. no aria concerns.
- routing is a tiny pathname router: `/`, `/c/:id`, `/files`, `/files/*`. pushState + popstate.
- the empty thread is only created when the first message is sent.

# files

- backend `list_files` shells to `rg --files` with a small recursive fallback, `read_file` reads utf8.
- the web keeps the list and filters it locally. ctrl+p fuzzy finds a path and opens it.
- markdown renders with a toc on the right, everything else renders as a plain pre.
- this is a placeholder for a real file panel. no write, no images, no binary.

# commands (ctrl+shift+p)

just a fixed list that calls the same store actions as the ui. no command registry yet.

# deferred, on purpose

- side panel and tabs. main/panel split is designed but not built.
- terminal. reserve a tab type later, `@xterm/xterm` + a pty.
- file editing. code mirror was explicitly out.
- attachments, images, artifacts, sharing, notifications, automation ui.
- reasoning/queue/steer prompts in the ui. the backend actions exist, only abort is wired.
- auto scroll settings, zen, vim, copy on select. settings has only color mode and model.
- deleting is a status only, merged by `updated_at`, per the existing thread info design.

# backend touched

- `action/file.ts` added, plus the action name in `type.ts`, `action/index.ts`, `backend/init.ts`.
- `generate_reply` now broadcasts `append_message` while streaming, throttled to one flush per 100ms.
  the final `update_message` still sends the whole message, so the throttle only affects smoothness.
- `broadcast_thread` dropped every local client. it excluded a client when `client.machine_id != machine_id`,
  but local clients have `machine_id == undefined` and local actions broadcast with `machine_id == undefined`,
  so `undefined != undefined` was false and nothing was sent. no message, tree, or stream update ever
  arrived live; a refresh read the state back from disk. now a client is always included unless it is the
  remote that originated the broadcast.
- `env_file` is `config/env.yaml`, which is where the keys actually live (the path used to be `config/env`).
- nothing else in the backend changed.
