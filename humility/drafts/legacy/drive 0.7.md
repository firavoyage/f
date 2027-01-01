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
created at
updated at # files might not have all metadata, even ubiquitous ones. but they should at least have the time when they come. maybe updated at ?? created at ?? imported at.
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

drive is special. it creates a virtual fs via db index.
physically, it may mount on `data/files/...`.
that is, when you open drive, it reads `data/files/index.sqlite`, and opens `data/files` as root, assuming there are such files here. drive is just a convenient way to separate concerns, if you make the files app for real fs.

on vfs there are only files. and all files point to cas `data/object` via hash, essentially symlinks.
no folders. (though you could express the concept of folders, since it's capable to represent any information. for example you could declare it's a folder, give it a path, and point it to the hash of a dot, or even nowhere.)

the object storage doesnt know. it just stores.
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

you can search an arbitrary string.

```
hello
```

it will fzf filenames. it will rg content. it will also search attrs, and alias like wordnet synonyms or keywords metadata (like `record` -> `obs studio`), so `photo` can match files of `form=image`.
idk how it would be.
i guess it could not be powerful (general and fuzzy), scalable (performant), and simple (not complex and not sophisticated, it's not just a metric llms can improve easily).
and scalability is contextual. you may have scale, you might not have google scale. how fast can it be if you just store every row as a line of text, like csv maybe, and fzf over them.

there should be some score in sorting. maybe not now. you need to know the constants first, from empirical study.

fuzzy is also contextual.
`us` to `sign up`, `su` to `sign up`, or `s u` to `sign up` (i.e. `[label*=s][label*=u]`), or `si` to `sign up` (i.e. `[label|=si]`, prefix leverages db sortedness).

---

about the crawler

launch browser. idk the constraints.


---

where do you upload from. what happens when you upload.
disk and web. web doesnt imply it's accessible on public internet. maybe apps. what about quotes or notes. is it in scope.

---

generally you record whatever information you can know literally.
unless explicitly ignored, such as file permissions.

---

storage. fetcher. view.

fetchers call storage. view depends on storage. storage can work wo them.

fundamentally it's an object storage and an index over objects.
ideally objects should be of real files, named as hash, and take the first two and second two chars of sha256 as folder to be more scalable on fs constraints.



# visual design

`web/design/plain.css`.

# text and labels

sentence case.

use `utility/text`.

# web and backend

storage.

actions and broadcasts.

# extensions
