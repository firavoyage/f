websocket plan

read only relevant impl on archive/1.3

write web/websocket.ts, backend/websocket.ts.

no other files.

remove outdated imports on backend/serve.

---

on web, it can

```
# no request id on params
perform: action, payload, timeout?

# endpoint may change and connect would be called again
connect # auto reconnect
```

---

on backend,

you maintain connected (web) clients and connected remotes.

when you perform action, you generate broadcast id. you pass payload and broadcast id anyway regardless.

when you broadcast, you send that broadcast everywhere, i.e. call receive broadcast on yourself before sending to all (relevant) clients and remotes except remote origin of such broadcast id.

for now all clients are relevant for all broadcasts.

you maintain processed broadcast ids and origin of broadcast ids (broadcast id -> machine id)
when receive broadcast, you skip or mark it as processed. you call such broadcast handler, if existing (console.warn otherwise). record origin if present.

you maintain actions. actions take payload and broadcast id (both required)
(omit broadcast id if the action doesnt broadcast)

you maintain broadcasts.

currently, an action ping. it returns pong. and it broadcasts "log hello".

web will clg "hello world" when received such broadcast.

backend handles the hello broadcast as well.

---

try ping every sec on App.tsx

and clg await such action as well

expected:

it broadcasts log hello in action, so it will log hello first.

then it returns, and backend sends the response. so it will print pong later.
