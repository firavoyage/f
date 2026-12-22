chat

write `web/routing.ts`.

```
parse url -> path, params, hash

push url

replace url
```

push/replace url does nothing for identical url. call directly if it's already default.

specifically, on `App.tsx`,

routing looks like `(app)/(any path of app)?(any params of app)`

for now,

```
/ # home
chat/
chat/(chat id)
preferences
```

on impl, you parse url, declare states as plain var, assign initial value properly.
on specific apps, use effect and construct url properly, and push.
for `Home`, it redirects to `/chat` using replace.

you do not intercept `<a>` link navigation like spa.

navigate: url -> assign states
state mutation: use effect construct url for specific apps

write no css.

on `App.tsx`

```
nav
  Chat -> /chat
  Preferences -> /preferences
main
  render that app
```

write `utility/text.ts` and use it for all text. write no localization, and just capitalize whatever passed and replace underscore w spaces.

write `web/routing.ts`.

```
parse url -> path: string[], params: string -> string, hash: string?

push url

replace url
```


