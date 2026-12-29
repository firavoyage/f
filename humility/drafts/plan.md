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

yeah inclu

and chats have folders. that's a baseline feature. and whether it can be nested, how nested folders are shown, and folder config, these differ. i had exploration but i wont say they are useful.
more questions when it can access fs, since on fs there are already conventions like agentmd.
and it also makes jsonl no longer self contained. and it's sound.
for example, you really link an img to cas hash rather than copy base64. same way you may link some project custom instructions. like when you change instructions after it's created. prompt caching is not really a big concern since it's already invalidated in 5min.
some providers have folder feature only for basic grouping.
also, on ux, you could do everything files app can do, multi select, dragging, wow overwhelming. interesting.

well seems i havent talked about anything real.
generally, for chat storage, you can 
