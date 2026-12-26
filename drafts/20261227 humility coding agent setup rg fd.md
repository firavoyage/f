# . sh

```
 ...Documents/f/humility % find /home/fira/Documents/f/humility -name "plain.css" -not -path "*/node_modules/*" 2>/dev/null
/home/fira/Documents/f/humility/archive/2.16/web/design/plain.css
/home/fira/Documents/f/humility/archive/2.12/web/design/plain.css
/home/fira/Documents/f/humility/archive/2.15/web/design/plain.css
/home/fira/Documents/f/humility/archive/2.11/web/design/plain.css
/home/fira/Documents/f/humility/archive/2.11/source/web/design/plain.css
/home/fira/Documents/f/humility/archive/2.14/web/design/plain.css
/home/fira/Documents/f/humility/archive/2.13/web/design/plain.css
/home/fira/Documents/f/humility/archive/2.9/web/design/plain.css
/home/fira/Documents/f/humility/archive/2.10/web/design/plain.css
/home/fira/Documents/f/humility/source/web/design/plain.css
```

```
 ...Documents/f/humility % rg --files | rg plain.css
source/web/design/plain.css
 ...Documents/f/humility % cd archive
 ...f/humility/archive % rg --files | rg plain.css
2.10/web/design/plain.css
2.11/source/web/design/plain.css
2.11/web/design/plain.css
2.12/web/design/plain.css
2.9/web/design/plain.css
2.16/web/design/plain.css
2.13/web/design/plain.css
2.15/web/design/plain.css
2.14/web/design/plain.css
```

```
 ...Documents/f/humility % fd plain.css
source/web/design/plain.css
 ...Documents/f/humility % cd archive
 ...f/humility/archive % fd plain.css
2.10/web/design/plain.css
2.11/source/web/design/plain.css
2.11/web/design/plain.css
2.12/web/design/plain.css
2.13/web/design/plain.css
2.14/web/design/plain.css
2.15/web/design/plain.css
2.16/web/design/plain.css
2.9/web/design/plain.css
```

```
 ...Documents/f/humility % sudo zsh
Fira# rg
rg: ripgrep requires at least one pattern to execute a search
Fira# fd
zsh: command not found: fd
Fira# fdfind
AGENTS.md
bun.lock
changes.md
contributing.md
docs/
docs/chatbot market.md
docs/chatbot user sentiment.md
docs/claude code cli features.md
docs/claude cowork features.md
docs/codex cli features.md
docs/codex gui features.md
docs/coding agents market.md
docs/coding agents user sentiment.md
docs/contributing.md
docs/dify features.md
docs/gnome hig.md
docs/kde hig.md
docs/legacy/
docs/legacy/codex cli features 0.0.md
docs/legacy/contributing 0.0.md
docs/legacy/contributing 0.1.md
docs/legacy/contributing 0.2.md
docs/legacy/contributing 0.3.md
docs/legacy/contributing 0.4.md
docs/legacy/contributing 1.10.md
docs/legacy/contributing 1.11.md
docs/legacy/contributing 1.12.md
docs/legacy/contributing 1.13.md
docs/legacy/contributing 1.3.md
docs/legacy/contributing 1.4.md
docs/legacy/contributing 1.5.md
docs/legacy/contributing 1.6.md
docs/legacy/contributing 1.7.md
docs/legacy/contributing 1.8.md
docs/legacy/contributing 1.9.md
docs/legacy/contributing 2.0.md
docs/legacy/contributing 2.1.md
docs/legacy/contributing 2.10.md
docs/legacy/contributing 2.2.md
docs/legacy/contributing 2.3.md
docs/legacy/contributing 2.4.md
docs/legacy/contributing 2.5.md
docs/legacy/contributing 2.6.md
docs/legacy/contributing 2.7.md
docs/legacy/contributing 2.8.md
docs/legacy/contributing 2.9.md
docs/legacy/hyperscript.md
docs/legacy/knowledge/
docs/legacy/knowledge/coding.md
docs/legacy/knowledge/documenting.md
docs/legacy/knowledge/legacy/
docs/legacy/knowledge/legacy/documenting 0.0.md
docs/legacy/open in new tab.md
docs/legacy/pi agent tools.md
docs/legacy/pi better edit.md
docs/legacy/spec guide 0.0.md
docs/legacy/todo 0.0.md
docs/meta muse ux.md
docs/openrouter.md
docs/personal agents market.md
docs/personal agents user sentiment.md
docs/pi extensions.md
docs/pi tools.md
docs/pi tui markdown.md
docs/react.md
docs/readme.md
docs/scrollbar css.md
drafts/
drafts/features.md
drafts/files.md
drafts/legacy/
drafts/legacy/0/
drafts/legacy/0/archi command palette 0.3.0.md
drafts/legacy/0/archi command palette 0.3.1.md
drafts/legacy/0/archi command palette 0.3.2.md
drafts/legacy/0/archi env.md
drafts/legacy/0/archi folder.md
drafts/legacy/0/archi global search command palette.md
drafts/legacy/0/archi settings.md
drafts/legacy/0/archi stream.md
drafts/legacy/0/archi thread 0.0.md
drafts/legacy/0/archi thread 0.1.md
drafts/legacy/0/archi thread 0.2.md
drafts/legacy/0/archi thread 0.3.md
drafts/legacy/0/archi thread controls.md
drafts/legacy/0/archi thread.md
drafts/legacy/0/archi tools 0.4.0.md
drafts/legacy/0/archi tools.md
drafts/legacy/0/archi web request.md
drafts/legacy/0/archi.md
drafts/legacy/0/backend.md
drafts/legacy/0/database 0.0.md
drafts/legacy/0/database 0.2.md
drafts/legacy/0/database.md
drafts/legacy/0/extension export.md
drafts/legacy/0/extension web focus on input.md
drafts/legacy/0/extension web navigation vim.md
drafts/legacy/0/feature agent.md
drafts/legacy/0/feature chat.md
drafts/legacy/0/feature organize folders.md
drafts/legacy/0/feature system prompt.md
drafts/legacy/0/feature tool fetch.md
drafts/legacy/0/frontend.md
drafts/legacy/0/refactor plan/
drafts/legacy/0/refactor plan/archi 0.0.md
drafts/legacy/0/refactor plan/archi 0.1.md
drafts/legacy/0/refactor plan/archi 0.2.md
drafts/legacy/0/refactor plan/archi discussion 0.2.md
drafts/legacy/0/refactor plan/refactor 0.0.md
drafts/legacy/0/research features.md
drafts/legacy/0/storybook prototype.md
drafts/legacy/0/todo.md
drafts/legacy/0/ux.md
drafts/legacy/0/vision 0.0.md
drafts/legacy/0/visual design.md
drafts/legacy/1/
drafts/legacy/1/features 1.0.md
drafts/legacy/1/features 1.1.md
drafts/legacy/1/features 1.10.md
drafts/legacy/1/features 1.11.md
drafts/legacy/1/features 1.12.md
drafts/legacy/1/features 1.13.md
drafts/legacy/1/features 1.2.md
drafts/legacy/1/features 1.3.md
drafts/legacy/1/features 1.4.md
drafts/legacy/1/features 1.5.md
drafts/legacy/1/features 1.6.md
drafts/legacy/1/features 1.7.md
drafts/legacy/1/features 1.8.md
drafts/legacy/1/features 1.9.md
drafts/legacy/1/features 2.0.md
drafts/legacy/1/features 2.1.md
drafts/legacy/1/features 2.2.md
drafts/legacy/1/features 2.3.md
drafts/legacy/1/features 2.4.md
drafts/legacy/1/features 2.5.md
drafts/legacy/1/features 2.6.md
drafts/legacy/1/features 2.7.md
drafts/legacy/1/features 2.8.md
drafts/legacy/1/features 2.9.md
drafts/legacy/1/features.md
drafts/legacy/1/saas.md
drafts/legacy/1/spec.md
drafts/legacy/1/vision.md
drafts/legacy/1/web 0.0.md
drafts/legacy/1/web 0.1.md
drafts/legacy/chat 0.0.md
drafts/legacy/chat 0.1.md
drafts/legacy/chat 0.2.md
drafts/legacy/features 0.0.md
drafts/legacy/features 0.1.md
drafts/legacy/features 0.2.md
drafts/legacy/features 0.3.md
drafts/legacy/file.md
drafts/legacy/files 0.0.md
drafts/legacy/files 0.1.md
drafts/legacy/files 1.0.md
drafts/legacy/generation.md
drafts/legacy/multi tenant.md
drafts/legacy/plan.md
drafts/legacy/pref 0.0.0.md
drafts/legacy/pref 0.0.md
drafts/legacy/pref 0.1.md
drafts/legacy/pref 0.2.md
drafts/legacy/pref 0.3.md
drafts/legacy/pref 0.4.md
drafts/legacy/pref 0.5.md
drafts/legacy/ux 0.0.md
drafts/legacy/ux 0.1.md
drafts/legacy/vision.md
drafts/legacy/websocket.md
drafts/pref.md
drafts/readme.md
drafts/template.md
drafts/use cases.md
message.md
notes.md
package.json
purpose.md
pyproject.toml
readme.md
script/
script/legacy/
script/legacy/color palette.ts
script/serve.sh
source/
source/asset/
source/asset/favicon.svg
source/backend/
source/backend/action/
source/backend/action/files.ts
source/backend/action/index.ts
source/backend/action/preferences.ts
source/backend/broadcast/
source/backend/broadcast/index.ts
source/backend/broadcast/preferences.ts
source/backend/file.ts
source/backend/serve.ts
source/backend/websocket.ts
source/localization/
source/utility/
source/utility/generation.ts
source/utility/text.ts
source/utility/time.ts
source/web/
source/web/broadcast/
source/web/broadcast/index.ts
source/web/component/
source/web/component/App.tsx
source/web/component/Files.tsx
source/web/component/Markdown.tsx
source/web/component/Preferences.tsx
source/web/design/
source/web/design/plain.css
source/web/design/reset.css
source/web/focus.ts
source/web/index.html
source/web/index.ts
source/web/render.ts
source/web/routing.ts
source/web/sync_color_mode.ts
source/web/sync_reduce_motion.ts
source/web/vimium.ts
source/web/vite.config.ts
source/web/websocket.ts
todo.md
tsconfig.json
```

```
 ...Documents/f/humility % sudo bash
root@Fira:/home/fira/Documents/f/humility# rg
rg: ripgrep requires at least one pattern to execute a search
root@Fira:/home/fira/Documents/f/humility# fd
Command 'fd' not found, but can be installed with:
apt install fdclone
root@Fira:/home/fira/Documents/f/humility# fdfind
AGENTS.md
bun.lock
changes.md
contributing.md
docs/
docs/chatbot market.md
docs/chatbot user sentiment.md
docs/claude code cli features.md
docs/claude cowork features.md
docs/codex cli features.md
docs/codex gui features.md
docs/coding agents market.md
docs/coding agents user sentiment.md
docs/contributing.md
docs/dify features.md
docs/gnome hig.md
docs/kde hig.md
docs/legacy/
docs/legacy/codex cli features 0.0.md
docs/legacy/contributing 0.0.md
docs/legacy/contributing 0.1.md
docs/legacy/contributing 0.2.md
docs/legacy/contributing 0.3.md
docs/legacy/contributing 0.4.md
docs/legacy/contributing 1.10.md
docs/legacy/contributing 1.11.md
docs/legacy/contributing 1.12.md
docs/legacy/contributing 1.13.md
docs/legacy/contributing 1.3.md
docs/legacy/contributing 1.4.md
docs/legacy/contributing 1.5.md
docs/legacy/contributing 1.6.md
docs/legacy/contributing 1.7.md
docs/legacy/contributing 1.8.md
docs/legacy/contributing 1.9.md
docs/legacy/contributing 2.0.md
docs/legacy/contributing 2.1.md
docs/legacy/contributing 2.10.md
docs/legacy/contributing 2.2.md
docs/legacy/contributing 2.3.md
docs/legacy/contributing 2.4.md
docs/legacy/contributing 2.5.md
docs/legacy/contributing 2.6.md
docs/legacy/contributing 2.7.md
docs/legacy/contributing 2.8.md
docs/legacy/contributing 2.9.md
docs/legacy/hyperscript.md
docs/legacy/knowledge/
docs/legacy/knowledge/coding.md
docs/legacy/knowledge/documenting.md
docs/legacy/knowledge/legacy/
docs/legacy/knowledge/legacy/documenting 0.0.md
docs/legacy/open in new tab.md
docs/legacy/pi agent tools.md
docs/legacy/pi better edit.md
docs/legacy/spec guide 0.0.md
docs/legacy/todo 0.0.md
docs/meta muse ux.md
docs/openrouter.md
docs/personal agents market.md
docs/personal agents user sentiment.md
docs/pi extensions.md
docs/pi tools.md
docs/pi tui markdown.md
docs/react.md
docs/readme.md
docs/scrollbar css.md
drafts/
drafts/features.md
drafts/files.md
drafts/legacy/
drafts/legacy/0/
drafts/legacy/0/archi command palette 0.3.0.md
drafts/legacy/0/archi command palette 0.3.1.md
drafts/legacy/0/archi command palette 0.3.2.md
drafts/legacy/0/archi env.md
drafts/legacy/0/archi folder.md
drafts/legacy/0/archi global search command palette.md
drafts/legacy/0/archi settings.md
drafts/legacy/0/archi stream.md
drafts/legacy/0/archi thread 0.0.md
drafts/legacy/0/archi thread 0.1.md
drafts/legacy/0/archi thread 0.2.md
drafts/legacy/0/archi thread 0.3.md
drafts/legacy/0/archi thread controls.md
drafts/legacy/0/archi thread.md
drafts/legacy/0/archi tools 0.4.0.md
drafts/legacy/0/archi tools.md
drafts/legacy/0/archi web request.md
drafts/legacy/0/archi.md
drafts/legacy/0/backend.md
drafts/legacy/0/database 0.0.md
drafts/legacy/0/database 0.2.md
drafts/legacy/0/database.md
drafts/legacy/0/extension export.md
drafts/legacy/0/extension web focus on input.md
drafts/legacy/0/extension web navigation vim.md
drafts/legacy/0/feature agent.md
drafts/legacy/0/feature chat.md
drafts/legacy/0/feature organize folders.md
drafts/legacy/0/feature system prompt.md
drafts/legacy/0/feature tool fetch.md
drafts/legacy/0/frontend.md
drafts/legacy/0/refactor plan/
drafts/legacy/0/refactor plan/archi 0.0.md
drafts/legacy/0/refactor plan/archi 0.1.md
drafts/legacy/0/refactor plan/archi 0.2.md
drafts/legacy/0/refactor plan/archi discussion 0.2.md
drafts/legacy/0/refactor plan/refactor 0.0.md
drafts/legacy/0/research features.md
drafts/legacy/0/storybook prototype.md
drafts/legacy/0/todo.md
drafts/legacy/0/ux.md
drafts/legacy/0/vision 0.0.md
drafts/legacy/0/visual design.md
drafts/legacy/1/
drafts/legacy/1/features 1.0.md
drafts/legacy/1/features 1.1.md
drafts/legacy/1/features 1.10.md
drafts/legacy/1/features 1.11.md
drafts/legacy/1/features 1.12.md
drafts/legacy/1/features 1.13.md
drafts/legacy/1/features 1.2.md
drafts/legacy/1/features 1.3.md
drafts/legacy/1/features 1.4.md
drafts/legacy/1/features 1.5.md
drafts/legacy/1/features 1.6.md
drafts/legacy/1/features 1.7.md
drafts/legacy/1/features 1.8.md
drafts/legacy/1/features 1.9.md
drafts/legacy/1/features 2.0.md
drafts/legacy/1/features 2.1.md
drafts/legacy/1/features 2.2.md
drafts/legacy/1/features 2.3.md
drafts/legacy/1/features 2.4.md
drafts/legacy/1/features 2.5.md
drafts/legacy/1/features 2.6.md
drafts/legacy/1/features 2.7.md
drafts/legacy/1/features 2.8.md
drafts/legacy/1/features 2.9.md
drafts/legacy/1/features.md
drafts/legacy/1/saas.md
drafts/legacy/1/spec.md
drafts/legacy/1/vision.md
drafts/legacy/1/web 0.0.md
drafts/legacy/1/web 0.1.md
drafts/legacy/chat 0.0.md
drafts/legacy/chat 0.1.md
drafts/legacy/chat 0.2.md
drafts/legacy/features 0.0.md
drafts/legacy/features 0.1.md
drafts/legacy/features 0.2.md
drafts/legacy/features 0.3.md
drafts/legacy/file.md
drafts/legacy/files 0.0.md
drafts/legacy/files 0.1.md
drafts/legacy/files 1.0.md
drafts/legacy/generation.md
drafts/legacy/multi tenant.md
drafts/legacy/plan.md
drafts/legacy/pref 0.0.0.md
drafts/legacy/pref 0.0.md
drafts/legacy/pref 0.1.md
drafts/legacy/pref 0.2.md
drafts/legacy/pref 0.3.md
drafts/legacy/pref 0.4.md
drafts/legacy/pref 0.5.md
drafts/legacy/ux 0.0.md
drafts/legacy/ux 0.1.md
drafts/legacy/vision.md
drafts/legacy/websocket.md
drafts/pref.md
drafts/readme.md
drafts/template.md
drafts/use cases.md
message.md
notes.md
package.json
purpose.md
pyproject.toml
readme.md
script/
script/legacy/
script/legacy/color palette.ts
script/serve.sh
source/
source/asset/
source/asset/favicon.svg
source/backend/
source/backend/action/
source/backend/action/files.ts
source/backend/action/index.ts
source/backend/action/preferences.ts
source/backend/broadcast/
source/backend/broadcast/index.ts
source/backend/broadcast/preferences.ts
source/backend/file.ts
source/backend/serve.ts
source/backend/websocket.ts
source/localization/
source/utility/
source/utility/generation.ts
source/utility/text.ts
source/utility/time.ts
source/web/
source/web/broadcast/
source/web/broadcast/index.ts
source/web/component/
source/web/component/App.tsx
source/web/component/Files.tsx
source/web/component/Markdown.tsx
source/web/component/Preferences.tsx
source/web/design/
source/web/design/plain.css
source/web/design/reset.css
source/web/focus.ts
source/web/index.html
source/web/index.ts
source/web/render.ts
source/web/routing.ts
source/web/sync_color_mode.ts
source/web/sync_reduce_motion.ts
source/web/vimium.ts
source/web/vite.config.ts
source/web/websocket.ts
todo.md
tsconfig.json
```

```
 ...Documents/f/humility % sudo ln -s $(which fdfind) /usr/local/bin/fd
```

```
 ...Documents/f/humility % sudo zsh
Fira# fd
AGENTS.md
bun.lock
changes.md
contributing.md
docs/
docs/chatbot market.md
docs/chatbot user sentiment.md
docs/claude code cli features.md
docs/claude cowork features.md
docs/codex cli features.md
docs/codex gui features.md
docs/coding agents market.md
docs/coding agents user sentiment.md
docs/contributing.md
docs/dify features.md
docs/gnome hig.md
docs/kde hig.md
docs/legacy/
docs/legacy/codex cli features 0.0.md
docs/legacy/contributing 0.0.md
docs/legacy/contributing 0.1.md
docs/legacy/contributing 0.2.md
docs/legacy/contributing 0.3.md
docs/legacy/contributing 0.4.md
docs/legacy/contributing 1.10.md
docs/legacy/contributing 1.11.md
docs/legacy/contributing 1.12.md
docs/legacy/contributing 1.13.md
docs/legacy/contributing 1.3.md
docs/legacy/contributing 1.4.md
docs/legacy/contributing 1.5.md
docs/legacy/contributing 1.6.md
docs/legacy/contributing 1.7.md
docs/legacy/contributing 1.8.md
docs/legacy/contributing 1.9.md
docs/legacy/contributing 2.0.md
docs/legacy/contributing 2.1.md
docs/legacy/contributing 2.10.md
docs/legacy/contributing 2.2.md
docs/legacy/contributing 2.3.md
docs/legacy/contributing 2.4.md
docs/legacy/contributing 2.5.md
docs/legacy/contributing 2.6.md
docs/legacy/contributing 2.7.md
docs/legacy/contributing 2.8.md
docs/legacy/contributing 2.9.md
docs/legacy/hyperscript.md
docs/legacy/knowledge/
docs/legacy/knowledge/coding.md
docs/legacy/knowledge/documenting.md
docs/legacy/knowledge/legacy/
docs/legacy/knowledge/legacy/documenting 0.0.md
docs/legacy/open in new tab.md
docs/legacy/pi agent tools.md
docs/legacy/pi better edit.md
docs/legacy/spec guide 0.0.md
docs/legacy/todo 0.0.md
docs/meta muse ux.md
docs/openrouter.md
docs/personal agents market.md
docs/personal agents user sentiment.md
docs/pi extensions.md
docs/pi tools.md
docs/pi tui markdown.md
docs/react.md
docs/readme.md
docs/scrollbar css.md
drafts/
drafts/features.md
drafts/files.md
drafts/legacy/
drafts/legacy/0/
drafts/legacy/0/archi command palette 0.3.0.md
drafts/legacy/0/archi command palette 0.3.1.md
drafts/legacy/0/archi command palette 0.3.2.md
drafts/legacy/0/archi env.md
drafts/legacy/0/archi folder.md
drafts/legacy/0/archi global search command palette.md
drafts/legacy/0/archi settings.md
drafts/legacy/0/archi stream.md
drafts/legacy/0/archi thread 0.0.md
drafts/legacy/0/archi thread 0.1.md
drafts/legacy/0/archi thread 0.2.md
drafts/legacy/0/archi thread 0.3.md
drafts/legacy/0/archi thread controls.md
drafts/legacy/0/archi thread.md
drafts/legacy/0/archi tools 0.4.0.md
drafts/legacy/0/archi tools.md
drafts/legacy/0/archi web request.md
drafts/legacy/0/archi.md
drafts/legacy/0/backend.md
drafts/legacy/0/database 0.0.md
drafts/legacy/0/database 0.2.md
drafts/legacy/0/database.md
drafts/legacy/0/extension export.md
drafts/legacy/0/extension web focus on input.md
drafts/legacy/0/extension web navigation vim.md
drafts/legacy/0/feature agent.md
drafts/legacy/0/feature chat.md
drafts/legacy/0/feature organize folders.md
drafts/legacy/0/feature system prompt.md
drafts/legacy/0/feature tool fetch.md
drafts/legacy/0/frontend.md
drafts/legacy/0/refactor plan/
drafts/legacy/0/refactor plan/archi 0.0.md
drafts/legacy/0/refactor plan/archi 0.1.md
drafts/legacy/0/refactor plan/archi 0.2.md
drafts/legacy/0/refactor plan/archi discussion 0.2.md
drafts/legacy/0/refactor plan/refactor 0.0.md
drafts/legacy/0/research features.md
drafts/legacy/0/storybook prototype.md
drafts/legacy/0/todo.md
drafts/legacy/0/ux.md
drafts/legacy/0/vision 0.0.md
drafts/legacy/0/visual design.md
drafts/legacy/1/
drafts/legacy/1/features 1.0.md
drafts/legacy/1/features 1.1.md
drafts/legacy/1/features 1.10.md
drafts/legacy/1/features 1.11.md
drafts/legacy/1/features 1.12.md
drafts/legacy/1/features 1.13.md
drafts/legacy/1/features 1.2.md
drafts/legacy/1/features 1.3.md
drafts/legacy/1/features 1.4.md
drafts/legacy/1/features 1.5.md
drafts/legacy/1/features 1.6.md
drafts/legacy/1/features 1.7.md
drafts/legacy/1/features 1.8.md
drafts/legacy/1/features 1.9.md
drafts/legacy/1/features 2.0.md
drafts/legacy/1/features 2.1.md
drafts/legacy/1/features 2.2.md
drafts/legacy/1/features 2.3.md
drafts/legacy/1/features 2.4.md
drafts/legacy/1/features 2.5.md
drafts/legacy/1/features 2.6.md
drafts/legacy/1/features 2.7.md
drafts/legacy/1/features 2.8.md
drafts/legacy/1/features 2.9.md
drafts/legacy/1/features.md
drafts/legacy/1/saas.md
drafts/legacy/1/spec.md
drafts/legacy/1/vision.md
drafts/legacy/1/web 0.0.md
drafts/legacy/1/web 0.1.md
drafts/legacy/chat 0.0.md
drafts/legacy/chat 0.1.md
drafts/legacy/chat 0.2.md
drafts/legacy/features 0.0.md
drafts/legacy/features 0.1.md
drafts/legacy/features 0.2.md
drafts/legacy/features 0.3.md
drafts/legacy/file.md
drafts/legacy/files 0.0.md
drafts/legacy/files 0.1.md
drafts/legacy/files 1.0.md
drafts/legacy/generation.md
drafts/legacy/multi tenant.md
drafts/legacy/plan.md
drafts/legacy/pref 0.0.0.md
drafts/legacy/pref 0.0.md
drafts/legacy/pref 0.1.md
drafts/legacy/pref 0.2.md
drafts/legacy/pref 0.3.md
drafts/legacy/pref 0.4.md
drafts/legacy/pref 0.5.md
drafts/legacy/ux 0.0.md
drafts/legacy/ux 0.1.md
drafts/legacy/vision.md
drafts/legacy/websocket.md
drafts/pref.md
drafts/readme.md
drafts/template.md
drafts/use cases.md
message.md
notes.md
package.json
purpose.md
pyproject.toml
readme.md
script/
script/legacy/
script/legacy/color palette.ts
script/serve.sh
source/
source/asset/
source/asset/favicon.svg
source/backend/
source/backend/action/
source/backend/action/files.ts
source/backend/action/index.ts
source/backend/action/preferences.ts
source/backend/broadcast/
source/backend/broadcast/index.ts
source/backend/broadcast/preferences.ts
source/backend/file.ts
source/backend/serve.ts
source/backend/websocket.ts
source/localization/
source/utility/
source/utility/generation.ts
source/utility/text.ts
source/utility/time.ts
source/web/
source/web/broadcast/
source/web/broadcast/index.ts
source/web/component/
source/web/component/App.tsx
source/web/component/Files.tsx
source/web/component/Markdown.tsx
source/web/component/Preferences.tsx
source/web/design/
source/web/design/plain.css
source/web/design/reset.css
source/web/focus.ts
source/web/index.html
source/web/index.ts
source/web/render.ts
source/web/routing.ts
source/web/sync_color_mode.ts
source/web/sync_reduce_motion.ts
source/web/vimium.ts
source/web/vite.config.ts
source/web/websocket.ts
todo.md
tsconfig.json
```

# what modern clis should a coding agent use

2:38 AM

### what modern clis should a coding agent use

A coding agent works fastest and burns far fewer tokens when its shell environment is equipped with **modern, `.gitignore`\-aware, structured CLI tools** rather than legacy POSIX utilities like `grep` or `find`. [](https://medium.com/@karkeralathesh/the-hidden-cli-tools-that-make-ai-coding-agents-10x-faster-036c5c8ee368)

If you are setting up a local machine or container for a coding agent, install **`ripgrep` (`rg`)**, **`fd`**, **`ast-grep` (`sg`)**, **`jq`/`yq`**, and the **GitHub CLI (`gh`)** first. These directly improve how an agent discovers files, parses code structure, and interacts with your repo without flooding its context window. [](https://www.youtube.com/watch?v=ITfmH9FPlT0&vl=en)

#### 1\. Code Search & Discovery (Token Savers)

Legacy tools like `grep` and `find` choke on `node_modules`, `.git`, and build artifacts, dumping massive amounts of noise into the agent's context. 

* **`ripgrep` (`rg`)**. Replaces `grep`. It automatically respects `.gitignore`, skips binary files, and searches codebases in milliseconds.
* **`fd`**. Replaces `find`. It uses simple syntax and ignores hidden/ignored directories by default, letting the agent map out project structures cleanly.
* **`ast-grep` (`sg`)**. Performs structural search and refactoring using Abstract Syntax Trees (AST). Instead of fragile regexes that match comments or strings, the agent can query actual function signatures, imports, and call sites. [](https://ceaksan.com/en/code-search-for-ai-agents-which-tool-when)

#### 2\. Structured Data & API Parsing

Agents frequently need to inspect configuration files, lockfiles, or API payloads without reading hundreds of lines of raw text.

* **`jq` & `yq`**. Essential for querying and mutating JSON and YAML files (`package.json`, Kubernetes manifests, GitHub Actions workflows) in a single command rather than rewriting whole files.
* **`httpie` (`http`) or `xh`**. Cleaner, human- and agent-friendly alternatives to `curl` for testing local endpoints and formatting JSON responses automatically. [](https://rockstardeveloperuniversity.com/best-terminal-cli-tools/)

#### 3\. Version Control & Platform Workflows

Giving an agent direct CLI access to your hosting platform eliminates back-and-forth copy-pasting of error logs and PR descriptions. [](https://medium.com/@unicodeveloper/10-must-have-clis-for-your-ai-agents-in-2026-51ba0d0881df)

* **GitHub CLI (`gh`)** (or `glab` for GitLab). Lets the agent inspect failing CI/CD workflow logs (`gh run view --log-failed`), read PR review comments, check out branches, and open draft PRs directly.
* **Cloud & Infra CLIs (`supabase`, `vercel`, `stripe`, `docker`)**. Installing the specific CLI for your stack allows the agent to run local database migrations, tail deployment logs, or trigger test webhooks autonomously.

#### 4\. Fast Linting, Typechecking & Runtimes

Agents rely on rapid feedback loops to self-correct after editing files. Slow test runners and linters stall execution.

* **`ruff` & `uv` (Python)**. Near-instant linting, formatting, and dependency resolution compared to `flake8` or `pip`.
* **`biome` or `oxlint` (JS/TS)**. Rust-based linters and formatters that give the agent sub-second syntax and type feedback.

#### 5\. Tools for _You_ to Supervise the Agent

When running terminal-first agents (like Claude Code, OpenCode, or Codex CLI), a few companion CLIs make reviewing their work much safer: 

* **`delta`**. Upgrades `git diff` with syntax highlighting and side-by-side views so you can quickly spot hallucinations in large agent-generated diffs.
* **`lazygit`**. Lets you easily stage specific hunks of an agent's changes and discard the rest.
* **`tmux`**. Keeps long-running agent sessions alive in the background and lets you split panes to run multiple agents in parallel.

#### Pro-Tip: Tell the Agent They Exist

Many agents default to standard POSIX commands out of habit. Add a short instruction block to your **`AGENTS.md`** or **`CLAUDE.md`** file explicitly instructing the agent to prefer `rg` over `grep`, `fd` over `find`, and `ast-grep` for structural refactors. [](https://gist.github.com/brennanMKE/924a164343ca1ac3cb7e1957d25bcf1e)

If you share your **primary tech stack** (e.g., Python, TypeScript, Rust, Go) and **which coding agent** you use, I can put together a copy-pasteable install script and an `AGENTS.md` snippet tailored to your setup.

+9

* [](https://www.youtube.com/watch?v=LSKfiHEyi1M)  
YouTube·Fru Dev+  
Best CLIs for Developers Working With Agents  
Best CLIs for Developers Working With Agents. The install, and three name traps \* 2:21 1\. ripgrep \* 3:09 2\. fd \* 3:44 3\. jq and yq...
* [](https://jream.com/blog/modern-linux-tools-that-supercharge-ai-coding-workflows)  
jream.com  
Linux Tools for AI Coding Workflows, From ripgrep to fzf - JREAM  
gitignore out of the box, it's genuinely many times faster on large trees because of how it parallelizes across cores. rg returns ...
* [](https://medium.com/@unicodeveloper/10-must-have-clis-for-your-ai-agents-in-2026-51ba0d0881df)  
Medium·unicodeveloper  
10 Must-have CLIs for your AI Agents in 2026 - Medium  
Create and review pull requests, open and close issues, trigger GitHub Actions workflows, search repos, clone with one command.

Show all

## what about rg --files

what about rg --files

2:39 AM

### what about rg --files

**`rg --files` is arguably the best single command for file discovery**, and it completely eliminates the need to install `fd` in most agent setups.

Because `ripgrep` is already pre-installed inside almost every modern coding agent's environment (Claude Code, Cursor, Codex, OpenCode), telling the agent to use `rg --files` means **zero extra dependencies** while getting identical `.gitignore`\-aware speed.

#### `rg --files` vs. `fd` for Coding Agents

| Task                      | rg --files                 | fd                          | Winner for Agents                                                           |
| ------------------------- | -------------------------- | --------------------------- | --------------------------------------------------------------------------- |
| **List all repo files**   | rg --files                 | fd                          | **Tie** (Both are instant and respect .gitignore)                           |
| **Filter by file type**   | rg --files -t py           | fd -e py                    | **rg** (Built-in language presets cover multiple extensions, e.g., \-t cpp) |
| **Filter by name/glob**   | rg --files -g "\*test\*"   | fd test                     | **fd** (Slightly more intuitive regex matching on paths)                    |
| **Filter by depth/mtime** | Requires piping            | fd -d 2 --changed-within 1d | **fd** (Has rich filesystem metadata flags rg lacks)                        |
| **Availability**          | **Bundled** in most agents | Requires manual install     | **rg** (Works out of the box)                                               |

rg --files vs. fd for Coding Agents

#### Why `rg --files` Shines in an Agent's Context

* **Instant Repo Mapping:** Running `rg --files` at the start of a session gives the agent a clean, flat manifest of every tracked/non-ignored file in the repo without burning tokens on `node_modules`, `.venv`, or `dist/`.
* **Built-in Language Filters:** Instead of guessing whether a TypeScript project uses `.ts`, `.tsx`, `.mts`, or `.cts`, the agent can simply run `rg --files -t ts`.
* **Seamless Chaining:** If the agent finds a subset of files with `rg --files -g "*auth*"`, it can immediately search inside them using the exact same tool and flags (`rg "token" -g "*auth*"`).

#### When to Still Keep `fd`

You only really need `fd` if your agent frequently needs to filter by **filesystem metadata** rather than file names—such as finding empty directories (`fd -t e`), locating recently modified files (`fd --changed-within 1h`), or restricting directory traversal depth (`fd -d 2`) in massive monorepos.

Would you like a ready-to-paste **`AGENTS.md` instruction block** that enforces `rg` and `rg --files` patterns so your agent stops falling back to `find` and `ls -R`?

## how to make fd fdfind globally

how to make fd fdfind globally

2:41 AM

### how to make fd fdfind globally

To make `fd` work globally when installed as `fdfind` (common on Ubuntu/Debian systems), **create a symbolic link in `~/.local/bin` or `/usr/local/bin`**.

Unlike a shell alias, a symlink ensures that non-interactive subshells—like those spawned by coding agents—can find and execute `fd`.

#### Option 1: For Your Current User (Recommended)

This requires no `sudo` permissions and works across your user sessions and agent subshells.

1. Create `~/.local/bin` if it doesn't already exist and link the binary:  
bash  
```  
mkdir -p ~/.local/bin  
ln -s $(which fdfind) ~/.local/bin/fd  
```  

2. Ensure `~/.local/bin` is in your `PATH` (if `fd --version` doesn't work immediately, add this to your `~/.bashrc` or `~/.zshrc` and restart your terminal):  
bash  
```  
export PATH="$HOME/.local/bin:$PATH"  
```  


#### Option 2: System-Wide for All Users (Including `root` & Docker)

If you want every user and system service on the machine to have access to `fd` without touching `PATH` variables, link it into `/usr/local/bin`:

bash

```
sudo ln -s $(which fdfind) /usr/local/bin/fd

```



#### Verify It Works

Run a quick check in a fresh subshell (simulating how a coding agent invokes commands):

bash

```
sh -c "fd --version"

```



Are you setting this up inside a **Dockerfile / CI container** or on a **local Linux machine**, in case you need a one-liner that also links the `batcat` \-> `bat` binary?