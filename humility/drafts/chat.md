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


