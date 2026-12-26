archi decisions

1 message map does not gc. sync only happens on connection or back online, otherwise broadcast or proxy. two connected machines editing the same thread will see the same up to date thread, as if non streaming, and is active is broadcasted. and practically you would not do that for single user. on startup, you really sync, and it's rare to conflict (iff you chat on both sides while desync, esp for stable vps). last msg means traversal and existence means message map. the latest thread containing last msg from the dated one gurantees a subset (unless you really edit and shift focus back, which is extremely rare. you do not have to attach last msg in terms of event sourcing to make safer.), so you can simply overwrite. ux is another problem. but it will generally work.
2 renamed as threads on backend state. on thread owner, it can make it more convenient as you do not pass user id to actions. and on db it's cleaner to separate users.
3 private key is actually sufficient. you may have user id, though maybe irrelevant for single user. and usernames and password are just aliases. when you resolve user id, it's ok whether you have its private key or password. it's fine as id and key are one to one mapping, renamed to user_id for consistency.
4 you toggle auth on internet remote. that's it. default is just a choice to make local setup easier.
5 actions and tools are in backend state. on init you prepare them. all calls resolve here. you may import cleanly as first party extension currently. it's trivial to await import, new function, or dynamically decorate one in an in memory object in the future.
6 steering itself just send or append to object depending on active. it doesnt cancel. you may stream parallel tool calls or generate a few simultaneuosly (like if you create some fuse modes, workflows, or background agents).
7 it doesnt crash. you may handle timeout for example, mark error, and persist. on tool calls you really finish w the partial content (like w non zero exit).
8 app never unmounts. do not separate deps prematurely. not quite sure. i will see.  it's ok if it works.
9 exact settings ux is wip, awa model index (you would have action for it, actually). settings fields can be extended later.
10 archi is only needed. refactor is about how to copy prev work. i may take an approach to start empty, try copy and code review one by one, and discard refactor plan on impl.

(2) share is an idea. no share action yet. but it's a static copy anyway, think in ssg blog.
(4) no signup currently, no need to overthink


