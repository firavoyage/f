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
a sha256 cas can be sufficient for blobs.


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
