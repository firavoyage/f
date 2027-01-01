drive

# purpose

problems.

things fade.
links rot. pages change. accounts close.

things scatter.
devices change. apps create inconsistent file structure.

things should be stored and accessed efficiently.
backups duplicate. webpages share structure.

things should be viewed naturally.
files can be listed. specific files can be viewed in dedicated ways. images are viewed. media are played. books are read. code are diffed. figures are rendered.

existing solutions.

Big companies create uncustomizable user experience and often impose limitations or implement unwanted features due to compliance, profits or politics. Sometimes quirky corporate tech debt and stalled issues. They may open source and dictate upstream the same way. 

Community open source apps are scattered and often unpolished. 
Not necessarily flawed. Different opinions and focuses. 

specifically,
google workspace is the go to app. they dictate how you use it. it often works well until it causes frictions, such as plans and promotions and usage limitations, cloud first archi, and limited composability compared w self hosted fs.
nextcloud as a common non techincal way puts orgs before individuals and maintain a legacy stack. a false condition can lead to any conclusion. all quirks can happen. hard to change, whether features or fixes.
alternatives exist. and most originate from pre strong llm era. so they do need funding. they do suffer from foss maintenance issues.
for a more techinical setup, there are a lot of powerful tools. often they provide raw utility rather than products tailored for all use cases. git is not designed for photos. wget is essentially diy while proven general approach such as internet archive already exists. mhtml is chrome specific and unscalable. and simply, if you have some ux ideas and you want some backend processing, you are essentially building an app, not sth a brilliant script can achieve.

your idea.
all ux are flawed. you can make it simple predictable and efficient to use, not necessarily fluid or delightful.
llms can find all optimal approaches on given constraints for everything measurable.
things are really simple nowadays. it can be an experiment, in case features are satisfied.

# ux

things you want to do, or to achieve.

i want to centralize things everywhere. files on devices. pages on web. posts on sns. i want to preserve.

i want to curate lists and taxonomies. i want to organize.
perhaps as attrs and filters essentially, as path, tags, and bookmarks on ux.

i want a general and powerful way to search things.
like css selectors paired w arbitrary functions, such as fzf.

i want to view everything in the intended way.
forms. not platforms.

# ia and ixd

what you see on each screen and how you navigate through.

drive app

```
import >
upload from disk >
path = home
folder picker >
(show sth like files app, synced w path, only show folders)
[upload]

crawl the internet >
[launch browser]
url
save outlinks of depth = 0 # no outlinks ("save page now")
filter by url prefix = ""
...options # you can change it later
[crawl]

file list | file preview
```

file list

```
search [input] # for now no url sync
sort >
filename
time # objects might not have all file metadata, even ubiquitous ones. but they should at least have the time when they come. maybe updated at ?? created at ?? imported at.
size
type
□ reversed | 🗹 reversed # just use unicode <Icon>
# "reversed" is not good ux, but drive is not for ux

filename, ext # drive?id=...
hello_world py
Philosophy - Wikipedia html
philosophy_image_wikimedia png
Twitter htmlmanifest # such as a list of content block hash
```

file preview

```
< filename
file content

# simpler, it could redirect to get. the browser may preview when possible or download, i guess.
```

building blocks
for now, a few general ones, functionality first.
progressive disclosure: link or details summary. instead of popup/drawer, context menu/long press.
union: tab group or native select
subset: list of checks and buttons
boolean: checkbox or state button (e.g. play/pause)

# features and scope

things you want to specify as you think through the user flow.
you apply heuristics.
you expect constraints and give opinions to define scope.
you think, you guess, you assume, you ask clear questions.
you compare and decide.

there is just files.
apps like drive, photos, quotes, notes, are just views optimizing for specific filters.

drive is special. it creates a virtual fs via db index `data/drive`.
real fs has constraints. besides weird ones on naming and path and os quirks, it's not efficient to query.
physically, you may project it one way on real fs, such as `data/files`, or anywhere across the workspace (host/container fs). though there are many ways, you can map like `phone/DCIM/foo`, or `image/foo`, or `2026/foo`, since path is just an attr not special than others, and some objects may have no path at all (e.g. random text notes).
drive app is just a convenient way to separate concerns. drive for vfs. files for real fs.
about ux, path might be their expectation when copying folders.

on vfs everything is file. and file can represent any information. all files point to cas `data/object` via hash, essentially symlinks.
folders can be expressed as files, if you want. you can declare it's a folder, define its path, and point its content to the hash of a dot, or nowhere.

`data/object` doesnt know. it just stores.
it can have more items when other apps use it, or when it soft deletes.
it can have less, when it's somehow purged, so you fallback to an error.

---

drive is not optimized for ux.

on drive, it just shows whatever stored. html or markdown as plain text. images as blobs, though browsers might handle them natively.

you could have `/api/get?action = foo payload = json stringify` to handle browser constraints. i think `/api/post` is not needed since you can always perform ws when you can post.

about ux, there are a lot of approaches. there should be equivalent navigation paths. and you tailor for use cases, which you would not predict aot.
and everything should match intent. for example they could debug literal content, or open file preview by default. when they open a folder of mostly images, they may view as a gallery, which might display just the file icon for an incompatible book between images.

and apps just curly some filters and prioritize the common filters. for example, photos app may filter by images (and vids maybe) regardless. and it shows photos, screenshots, downloads, while it can matter less when it's synced. pages app may have the concept of sites, rather than individual blobs within the site, or pieces (content blocks) of the html.

---

list. search. filter. sort.

the output is a list of id, or an array of objects that are rows identically.

the input is intentionally general and powerful.
generality first. perf second.

```
label*='hello' ext='py' !label*='test' url|='git:' 12345<=created_at<=6789
```

the search field is just a concise representation.
the backend knows nothing about it.

to list some objects, you can have some few filters that cap, for now incl

- eq on any attr
- closed interval on number attr, typically timestamp ms (you may omit one side)
- prefix or substring on string attr, maybe w negation, which means all except some

to sort,

you can choose one field (numerically/lexi increasing by default) and optionally reverse.

fzf or rg on attrs or content can be useful. you might not need it right now.

---

storage. fetcher. view.

fetchers call storage. view depends on storage. storage can work wo them.

fundamentally it's an object storage and an index over objects.
ideally objects should be of real files, named as hash, and take the first two and second two chars of sha256 as folder to be more scalable on fs constraints.

you can upload from disk, crawl on web, ocr on app screenshots, or fetch apis. anywhere it doesnt care.

---

it's about what you have. how they are structured initially.
and fundamentally, how you wanna view them.
forms over platforms. i assume forms are compatible.

generally you record whatever information you can know as original.
unless explicitly ignored, such as file permissions.

usually an import (folder or crawl) can create a lot of files. you can have id and time for the import, and attach them. so you may purge a bad import or batch select them for some renames maybe. since the db and files are there, you can always have these methods later.

specifically,
for now you can upload from disk or crawl on web.

when you upload from disk,
you select a folder on workspace. i assume it's not as efficient to upload a folder in browser.
it might help to know where they are from (i.e. devices). you can have an optional input field for origin.
you can know files, of each label (basename), extension, path, file fs metadata (timestamps ms), and content specific props maybe (not now).
you can know folders, of each label (folder name) and path.

when you crawl the web,
it jumps through links. and it might be a tree, if you dont revisit. so you can have root and parent.
to save a page, you group its content and assets. you can have id for this specific page save (unique for one page save, not for all page saves on url).
you launch browser in background (xvfb) if non existing. if theyve already launched it, work on it, they may wanna observe.
idk the constraints. like whether an active window can dynamically jump through displays. or if it's feasible to reliably make it in bg or minimized if they want, when you automate and open new tabs, even if on visible display. i assume the answers matter less. you can make the button launch or close. and if they quit the visible window, just close it and abort the import.
you intercept the initial html and all assets. you also save the rendered dom.
for now you save simply rather than splitting into blocks.
asset inlining or reader view does not happen here.

there are alternative ways, such as a simple wget/fetch, or apis. but if you can view the site in a browser, having ublock and logins configured, it's usually a solution that works wo overthinking.

there are also problems to solve. sometimes you should scroll. sometimes you could scroll infinitely. link navigation may mutate states. outlinks can be meaningful or weird, such as logout or lang change, and there is no deterministic way to handle consistently. a prefix filter might not be enough and llms might create a specific fetcher.
for now they are not in scope.

use the browser setup on `/home/fira/Documents/f/browser`

---

you can have logs for each import.
idk how they will be viewed meaningfully, but for now you may store on `data/drive/log/(import id).log`.

```
2026-12-25 16:20 [info | warn | error] some log
```

# visual design

`web/design/plain.css`.

# text and labels

sentence case.

use `utility/text`.

# web and backend

storage.

actions and broadcasts.

# extensions
