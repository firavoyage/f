intent

# purpose

i dont like vscode markdown preview.
it shows on full width instead of max w prose.
it doesnt take keyboard shortcuts like vimium.
it's not customizable. no toc. no theming.
extensions have their own tradeoffs.

# scope

just run on this machine

# ux

i want to view markdown files on web.
for now just markdown.

i want to have it inside a digital workspace app.
i.e. modular and self contained, action names prefixed w "files"

# ia and ixd

app

```
nav
  [toggle sidebar] files (more apps in the future)
main
  render the specific app
```

files

```
sidebar
  Home
  Desktop
  Documents
  Downloads
  Music
  Pictures
  Videos
page
  
```

sidebar is of favorites.
edit on `config/files/favorites.yaml`

```
Home: ...
```

just create the file

# visual design

just one theme, web/design/plain.css

text only. within brackets


# text and labels

sentence case.

use `utility/text`.
for now no localization files.

# web archi

controls, broadcasts



routing


# backend archi



# extensions



