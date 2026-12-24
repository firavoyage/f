chat

write `web/routing.ts`

```
parse url -> path, params, hash

push url

replace url

intercept navigation(navigate) # <a> links
```

edit `App.tsx`

```
let app

export let controls
  navigate(url = current url){
    parse url
    assign states
  }

controls.navigate()

App(){
  use effect
    intercept navigation controls.navigate
  
  return 
    nav
      a Chat
      a Preferences
    main
      the specific app # no props, all states are global var
}
```

specifically

```
/ # app = home
chat/
chat/(chat id)
preferences
```

on specific apps, use effect, construct url, and push.
for `Home`, navigate to `/chat` and replace immediately. `Chat` would then push identical url via its use effect, which should have no effect.

write no css.

write `utility/text.ts` and use it for all text. write no localization. just capitalize whatever passed and replace underscores w spaces.

---

write `backend/chat_storage`.

use `file`.

```
data
  chat
    index.sqlite
    chats
      (chat id).jsonl
```

```
define paths

init database

list chats
  # a to z, earlier first
  sort: title created at updated at = created at
  reverse?
  include_status? # means to exclude all others (doesnt gurantee final inclusion)
  exclude_status?
  top_k = inf

create chat chat_item # time = now

read chat -> chat
chat = chat item & events (in one object)

update chat partial chat item # patch (for json info, for each key in patch assign as well)

delete chat

# jsonl append only
append chat # an arbitrary line of json
```

on sqlite, use node sqlite.

db

```
chat_item
  id: string uuid
  title: string = first message slice max title length
  folder = ''
  created_at: number ms
  updated_at: number ms # only reflects jsonl update
  status = '' | 'deleted' | arbitrary string
  info: string arbitrary json # for now unused
```

jsonl

```
event
  type: 'update_message' # for now only one type
  id
  parent id
  created at
  finished at
  data: message
```

---

write `utility/generation_mock.ts`

behave similar to generation. output message count, current formatted time, and some lorem ipsum.

use `generate_mock` here.

---

write `utility/chat.ts`

```
# a path on the event tree
# for now just return events as is and ignore chat info
traverse events: chat -> events

build context: chat -> "messages" on oai compatible api
```

---

chat

```
.sidebar
  details
    summary
      Sidebar
    (title) -> /chat/(id)
.message id
  .message_prose
    (message content as plain text)
.prompt
  .prompt_field
    textarea
  .prompt_send
    Send
```

controls.chat_send

```
on new chat,
generate id title, create chat, replace url, and send.

on any chat,
use effect by chat id
  controls.chat_read
    chat = read chat

traverse events and render as is
```

backend actions chat_send

```
maintain in memory chats
load the chat (from memory, or read jsonl and sqlite)

last event id = traverse events, last id

broadcast update message (the user message)

broadcast create message (the empty reply, like id, created_at)

build context, call generate mock, forward stream and update as broadcasts

on web, handle these broadcasts as simple controls

on backend, handle these broadcasts in memory
only update has impact on jsonl and sqlite
```

---

for now write preferences as empty fn
