plan

# thoughts

i have some ideas initially, and after reading your reply summary i feel i dont have to read the plan.

well ive skimmed it. mostly irrelevant.

first about the protocol.

there are actions (request/response) and broadcasts.
non mutative actions receive meaningful response.
mutative ones are often void and state change is synced via broadcasts. all clients and remote hear it. the logic is sophisticated in source.
but it doesnt have to hear. when it's on a thread it doenst have to know updates of others, when it's on files it doesnt have to care chat index. for now it will cause no problem if you do hear it though.

about storage.
i dont wanna hardcode too much naming or exact methods. that's xy problem and i now believe a mediocre plan even an awkward one is better than specific obsessions that is satisfying but im uncertain self doubt life stuff and no progress can be made.

some decisions.
time is in ms. created at, updated at.

read archive/2.6/backend/chat_storage.ts. a solid reference.

i know nothing about perf engineering and seems specific ones that the business logics actually uses is almost always better than general ones like arbitrary "string LIKE %deleted%", even if you can have lots of tags like pin delete archive unread whatever.
intent spec impl. i should not care anything between spec impl.

yeah include_status?: string[]  exclude_status?: string[] it's definitely awkward, though it's not wrong. it's just general.

and chats have folders. that's a baseline feature. and whether it can be nested, how nested folders are shown, and folder config, these differ. i had exploration but i wont say they are useful.
more questions when it can access fs, since on fs there are already conventions like agentmd.
and it also makes jsonl no longer self contained. and it's sound.
for example, you really link an img to cas hash rather than copy base64. same way you may link some project custom instructions. like when you change instructions after it's created. prompt caching is not really a big concern since it's already invalidated in 5min.
some providers have folder feature only for basic grouping.
also, on ux, you could do everything files app can do, multi select, dragging, wow overwhelming. interesting.

well seems i havent talked about anything real.
generally, for chat storage, you can list chats in all ways you will need. and you can crud on it.
and in js, a sqlite table, or any rows, is an array of objects.

now it's about jsonl.
well maybe it's a bit too much to say "everything goes into jsonl". well, everything can go into jsonl, for sure.

you send a msg. wherever. if on new chat, you create a chat.
it's fine to have an empty chat initially. but you would init sth in the future, like project config or some extensions.

so you send message. and you clear the prompt field after await the perform send.
the backend action handler will broadcast send message. web hears. it appends such event to chat. and it will rerender.
specifically, to render, well i think you know how. i mean there are many ways but it's just pick your way for now. there would be specific injection points, like the md often can be preprocessed to... and tool results can... well not now.

fine let's talk a bit about the way.

```
write a py hello world

... >
Bash > # when no summary like "Searched top news today", it display the tool name plainly like "Search"
Arguments # when not rendered, it shows a yaml code block
command: ls la foo bar
Result # a text block
some streamed
Write >
Arguments
path: ...
content: |
  hello hi
Result
Wrote 1 line to path # or maybe "Successfully wrote 1000 chars to path", lol
Thinking >
rendered md

Ive done!
```

actually there are still a few ways, for each user msg, whether text non reasoning content counts, or collapsed as internals before the last reply. for now you may treat any content as a division to release all prev captured internals into a detials summary.

the jsonl (array in memory) may look like

```
well i think there would be some config. tools have their definition (schema and call), so a name would be sufficient.
create chat
  tools read write edit bash
type: append msg, id parent created at, payload: maybe just standard user msg `utility/generation.ts` and content might be an array of multimodal instead of (not "or") string.
  role user
  created at
  ...
set config
  tools read write bash # interesting they disabled the edit tool, effective next turn when you build context
start generation
maybe you dont need create message if you just wanna know if it's active (no hidden server specific in memory states)
create message # you can create one. i found some use cases. could be wrong.
append message
  created at
  finished at
  role assistant
  content: no content, and i want some tools
streams dont persist
append message
  role tool
append message
  role assi
  here's what ive done. no more tools.
finish generation.

actually active state primarily serves steer and queue. it's relevant because you will have them.
fine if you just send brutally, it basically works like an edit on tree if desync.
```

letme see what's left.
yeah those that doesnt go into jsonl, and actions other than send.

as you generate you listen for the stream event. then you broadcast.
on web you append delta to such message. on backend you append to the in memory chats (load from disk if first time interacting). you do not persist it.

and read.
when you open a chat, you use effect read it by chat id.
specifically, you await the read action and immediately set chat id (or set sth. like loaded).
js is sync. ws payloads preserve order.
that is, all prev broadcasts are ignored as either irrelevant chat or not loaded. it reads and set the up to date chat events from server memory. and all later broadcasts will work.
im saying if it's active. if it's inactive it's simple.

edit and retry
same. a parent id. maybe a shift of view on "last message".
specifically if you really decide to memorize view you can really store arbitrary types into jsonl, and the extension overriden conversation renderer will take it. for example you could store the focus below each parent, so it would feel everything is memorized if you shift view back and forth (weird), and it wont be reset to last (i guess you like your last edit better) child if you switch a parent back.
specifically, you may just resend a different msg or same on the parent. yeah you can attach metadata (all goes into payload) like it's a retry so i can render smartly (maybe retries below the generation. yeah on ux you can have equivalence, i.e. same retry, both on msg and on reply. that's ux ideas.)

steer. queue.
feels ive covered briefly.
let you cook.

abort.
let you cook.

