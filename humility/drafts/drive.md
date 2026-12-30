drive

# purpose

problems.

existing solutions.

your idea.

---

things fade.
most links you click are not permalinks. sometimes they are in app.
they change. politics. author's opinion. business situation. whatever.
here you are the ultimate law. what you can have now, it will never fade.
whatever approach you use. no tos. scraping. screenshoting and ocr. automation. syncing. though simpler is better, for example for statically generated blogs of no rate limit (you dont need browser automation), or if they already publish on github.

things get scattered.
you might not lose them. you may just have data on like old laptops. and you have no way to access them right now.
perhaps they can comfortably fit on your laptop disk or vps, but just a little large or inefficient (blobs) to put on github. and github is not good ux for general storage.
syncing is trivial if you dont have to merge.

things need to be stored, accessed, and viewed efficiently.
being local matters a lot. rg can scan it. your agents can reference it.
and it's much harder to do web stuff on the fly if you know it's not arbitrary search it's yours.
specifically, like for favorites, you may show everything on a page wo progressive loading. everything is instant. and that alone can make a lot happen. it helps you think and reflect.

---

nextcloud is common.
to be funded, it plays the eu game. compliances. politics over utilities. orgs over individuals.
and if it's not designed to put you first, everything sucks or gets mediocre.

for a more technical stack,
git (github/forgejo), vscode, obsidian, trello, linear, cal...
well just text files alone can do a lot. unix philosophy.
but humans are humans and clearly you would not expect a good experience to play music or view photos on github web on mobile.
and many things are only made possible when you have a powerful (normal) backend and a db (even sqlite).
and if you really do, you are creating your own app.

---

and fundamentally, 
many of these live in the pre llm era.
if you dont have to build and you can just have anything you want,
things change.
you dont need to really be funded.
there is no php tech debt. you can build from ground up.
everything measuable is optimal. there is no perf engineering. you dont know and you just take for granted. there is no dx tradeoffs.

# features and scope

your raw thoughts. features. ux. archi. impl. whatever.
your use cases.
your questions and assumptions.
your opinions and intentional constraints.

---

you want a home for all information you can access. if you can access you can own and share, as we assume everything in the world is cc0.
though sharing is messy. humans are messy. they might desire public/unlisted/private, expiration, password, granular control, tracking metrics. but you might not need it. you might not have auth at all if running locally.

so, to store things efficiently,
(let's say you have a folder of objects, maybe `object/fo/ba/fobaabcd1234`, and an index, `id: uuid, hash, created_at: ms` at least.)
fundamentally there are objects.
blobs and text.
a sha256 cas can be sufficient for blobs. practically.
for text, let's say the html payload (assume ssg, or we will pull from specific rev engineered api and build our own routing to make it effectively a traditional content site). let's say we are monitoring it every minute for some reasons. if it doesnt update, it's not problem, just a row in db if we want, if it updates, that's what we want. maybe a takedown or a new article. and if it dumps garbage, we can purge it (e.g. via path prefix in db), or fix the specific fetcher.
but if it shows some server time (or within main article via timeago if you preprocess via mozilla readability, though it's better idea to save original and process later since you have a server), or adds one comment every time, that's the problem. or if it redesigns wo meaningful change.
it's a solved problem on internet archive. usually you have a block hash, and you decide blocks smartly.
it's already a bit complicated and have tradeoffs. you can no longer point to a physical file. and rg will not work out of box (meaningfully) if it doesnt know where it belongs to.
and what if you dont actually have a wayback machine. or you dont have the wayback machine like how they impl wayback machine. maybe you dont have a storage constraint. maybe you just wanna save the last version sometimes, or every meaningful version. and you can tailor for specific sites you wanna backup.
i dont quite know, let's think about the actual use cases.

well, on ux, there are a lot of approaches and a lot of apps. but as a general efficient solution, i would see it as a file tree of symlinks. a file can be a folder, like `post/foo` can contain `post/foo/comment/bar`.
there are atoms, the objects. atoms have relationship. let's tailor for how humans actually think and manage stuff. they have tags. tags can be favlists. they can have properties. but generally you will only sort by time. well, as conclusion, i think they have path (url, if it's not on public internet it may have a protocol, such as `phone` or `twitter`, twitter is on public internet if you consider it public, but you can make it a protocol if you have different sitemap/routing idea or you dont like `x.com`.), they have time (maybe just `created_at`, or maybe you can record more than the time you inject into db. well i think standard fs metadata like ctime mtime utime. time matters because maybe only time can be sorted. labels can.).
well let's be more practical and create some example input output rather than abstract ideas. it can be specific.

i mean there are Aristotelian vs. Prototype Theory. type/kind.
but if all files are symlinks you can really put the same file everywhere you want, which is intended.

---

you backup stuff.
typically, you copy the folder onto your laptop if not local.
you declare what it is and import the folder.
you scan the folder and try to import to db. ts is fast enough. if not enough, you create some deps in rust and call the cli.
empty folders are meaningless, though you could create an entry since we are capable of holding everything.
let's say now we have a list of files. maybe like

```
id
path: phone:DCIM/Camera/IMG_20260520_131723R.jpg # maybe phone: instead of phone://
imported_at # when injected into db, let's rather separate db time since there are file metadata
# yeah, there might be some file metadata already available. idk, maybe file metadata are in seconds. i think ms are just more capable.
created_at # ctime
updated_at # mtime
atime? # maybe you record as much as possible, since it would be otherwise lost. but maybe the db is append only (if you dont hard delete), and you dont update atime.
alternatively you may not have to make it a db field at all. well you do have to as you sort. and maybe you just make it consistent (e.g. files use ctime, some platforms show a text of "last updated" in html). i could appreciate the ruby convention (created_at).
hash: sha256

well, i dont quite care. you just record everything. and make the operations you actually need fast. the set of ops can change and you can just migrate.
file permission, ofc, doesnt matter. though you could.

you could have an info of arbitrary json text
```

because how you config, you know what path means on phone.
you say DCIM and Pictures are `picture` (you may call it `image`, i just see `Pictures` on xdg desktop). you may attach `photo` tag to dcim, and `screenshot` tag to screenshots.

now you store everything. you may take first `ab/cd` in hash as folder in object to be more scalable on os constraints.

symlinks are so powerful that you dont even have to create a web ui, but you do.
let's say, on ia, you have some favorites. they are filters rather than folders, as the former is bascically strictly more powerful.
you click Pictures, and you see everything. it's a list primarily.
you may view it better for each format, but that's a ux problem. for example you can preview images, maybe you dont wanna see file name at all, you can render as waterfall or squares, you can group (that is, you linebreak earlier) by dates or just months or not at all.
and for webpages clearly it's different. and it's ideally site specific.
but, fundamentally, you just have efficient storage and access (and listing w sorting filtering), and you may create specific views for stuff under some path. path prefix is already so powerful as we have symlinks we have arbitrary grouping.
files can not be folders. that's not a good idea. but it's easy to solve.

and you fetch the internet.
let's have the idea of fetcher.
well it doesnt care it really just store files and inject db rows.
but you have some builtin fetchers.

let's talk about web.
simpler approaches exist, but patchright is often the way, if you can view it manually.
there is an impl on `/home/fira/Documents/f/have/source`.
some ideas:
you should have a consistent automated browser. so you take `/home/fira/.browser/data/profile/default`. and you may use the patchright cli. the global `patchright` command. you dont have to use subprocess though, just go whatever way. i just mean i like chromium (though it seems to be chrome for testing essentially) instead of chrome. i have it installed globally via patchright cli. take it, no need to copy in project node modules.

and zhihu. it can be web but it doesnt have to. it has permissive rate limit and it seems even a userscript works well (despite occasional oom and need to open the browser, instead of xvfb).
`/home/fira/Documents/blogging/config/userscripts/Export Zhihu Collection.js`
`/home/fira/Documents/blogging/config/userscripts/Export Zhihu Following.js`

there is a files app already here. but it's a simple prototype for local fs and md preview. there could be better ways on ux, but let's just have a drive app here.

i dont quite know what i want to see on ui.
let's make the scope intentionally large if it's common approach. common features cant go wrong. like all file apps can view as list or blocks, sort in common ways, hidden files... well it's not all file apps, some minimal apps are widely praised among unix purists.
and it's easy to edit the visual design.

fine let's think in specific and general.
specifically, for pictures, for now, you display... well idk, a simple approach might not be an ideal ux. you know how google photos show. copy it. and specify it. like, headings are time, pictures below.
what if you just wanna view photos specifically?
i think tags might have relationship. maybe you declare a parent and you take its renderer.
for webpages, show all webpages in a list of title and url. since i dont know.

generally, you show like files.

it seems the browser have a bunch of builtins. like if you dont force a download, it will preview videos audios images if possible and download zips blobs.

well, i feel webpages may share structure and have meaningful content as well, and i wanna preserve it rather than via reader view. anyway just let it bloat a bit for now.
and it can save both original and rendered.

well, then maybe you have some ways to crawl.
and there are a lot of approaches.
like, what links to traverse or not.

idk, try your best, i will see.

# ux

things you want to do, or to achieve.



# ia and ixd

what you see on each screen and how you navigate through



# visual design

web/design/plain.css

# text and labels

sentence case.

# web and backend

actions and broadcasts

# extensions
