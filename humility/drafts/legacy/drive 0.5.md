files drive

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
all ux are flawed. you can make it simple predictable and efficient to use, not necessarily fluid or delightful. that's a lot already.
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



building blocks
for now, a few general ones, functionality first.
progressive disclosure: link or details summary


# features and scope

things you want to specify as you think through the user flow.
you apply heuristics.
you expect constraints and give opinions to define scope.
you think, you guess, you assume, you ask clear questions.
you compare and decide.

if you do add a drive app, there would be files and drive.
does it matter.
i guess not. taxonomy doesnt matter. it's ui layer and easy to change.
well what if it does matter in case you would be obsessed if you dont resolve.
i think fundamentally you just need views, and you want to streamline common ones. google have files, drive, photos, docs... but alternatively on nautilus you navigate through a consistent file tree, sometimes w thumbnails, and you open apps. but there are also specific apps to view. nextcloud has both photos and memories but it's criticized and not ideal for individuals.

i guess it might be a fundamental one. db is more powerful. fs is often easier. that's about impl. what about what you see.
what if you want to upload to real fs or virtual fs. what about symlinks. it's more general to link from cas. it might match user intent better to link from real fs where theyve uploaded.

real fs has constraints. special char. length. crucially, a file must be a file. it cant be a function (e.g. you declare a file as pieces and construct on access, or you symlink dynamically). well, maybe that's not true, in unix everything is a file.
idk how they do it.

and even if it might be informatically identical, it might not be efficient to filter and sort like emails. 

about apps or views,
i think it's really about use cases. 
and it might not be feasible to know until you know what you have (and views are non exhaustive), and it's user specific. think in browser favorites. each view are really accessible via links. so they bookmark what they often use and curate their taxonomy.

conclusions

- once they upload, the files will be copied and it can work wo the originals.
- db is truth. db can appear as virtual fs. and real fs is derived one way, if they want to map to, if feasible. most time it's feasible.
- specficially, the virtual fs lives in data folder. maybe `data/files`. it's just a choice. sometimes files are local and drive is on cloud, but here you control the host anyway (at least your whole workspace in container).
- views are separate. dedicated apps may take certain folders, or filters essentially.
- specifically, there will not be a drive app. on files app, when it's a vfs, it will use internal db methods. alternatively, you could just map to symlinks wo dotfiles or hardcoded paths (e.g. some data folder) to determine vfs. when feasible, the latter is better for simplicity.

---

tags. filter. sort.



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
ideally objects should be of real files, named as hash w its original ext, and take the first two and second two chars of sha256 as folder to be more scalable on fs constraints.



# visual design

`web/design/plain.css`.

# text and labels

sentence case.

use `utility/text`.

# web and backend

storage.

actions and broadcasts.

# extensions
