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
  info: string arbitrary json
```

jsonl

```
event
  type
  id
  parent id
  created at
  finished at
  data: message
```

---

write `utility/generation_mock.ts`

behave similar to generation. output message count, current formatted time, and some lorem ipsum.

use `generate_openrouter_mock` here.

---

write `utility/chat.ts`

```
build message map: events -> {(id): event}

traverse messages: chat -> events
# for now just return messages as is and ignore chat info

build context: chat -> "messages" on oai compatible api
```

---

chat

```
.message id
  .message_prose
    (message content as plain text)
.prompt
  .prompt_field
    textarea
  .prompt_send
    Send
```

---

for now write preferences as empty fn

---

just write these components within `App.tsx`. avoid creating files.
