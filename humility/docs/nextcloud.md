# Nextcloud, from an individual's point of view

Nextcloud is the default name when someone decides to leave Google Drive,
Dropbox or iCloud and run their own cloud. For an individual or a household it
is usually the first thing to try, and often the thing people either stay on for
years or abandon after a few painful updates. This note looks at what it
actually offers one person, how it feels to use, and why so many people end up
running Nextcloud for one job and a pile of specialist tools for the rest.

## What it is

Nextcloud started as a file sync and share tool (a fork of ownCloud in 2016)
and grew into a full collaboration platform. One install gives you, roughly:

- files, sync clients for desktop and mobile, public share links
- calendar and contacts, over the standard CalDAV/CardDAV protocols
- in-browser document editing through a connected office server
- Talk, for chat and video calls
- a Photos app plus the Memories add-on for a timeline
- Notes, Tasks, Deck (kanban), News (RSS), Mail, Passwords and hundreds more apps

Everything sits on your hardware, under one login, with one backup target. The
project positions its All-in-One (AIO) Docker method as the recommended install:
one management container that sets up the database, cache, web server, office
suite and BorgBackup for you. Most "Nextcloud is slow" stories come from
hand-built installs missing exactly the tuning AIO does automatically.

For an individual the appeal is not any single feature. It is that you replace
Google Drive, Google Calendar, Google Photos, Google Docs, Google Keep and a
work chat with one thing you administer, without giving your data to anyone.

## The everyday experience

The honest summary from people who run it long-term is love-hate, and it splits
cleanly by use case.

**File sync and sharing is what people actually rely on.** On Hacker News
threads about Nextcloud, the recurring pattern is that the desktop sync client
is the primary interface and the web apps are avoided because they are slow. A
small-business admin running it for eight daily users called it "rock solid and
requires zero maintenance," adding that "nobody likes the web apps because
they're slow." Another long-term user: "file synchronisation from mobile
devices works as intended, and since the Vue rewrite of the Files app the
file-related UI is adequate." Files on disk are a normal directory tree, so
backups and lock-in are sane.

**The web UI and performance are the main complaints.** Opening the login page
should not take thirty seconds, but on an untuned instance it can. Reports of
multi-minute page loads on beefy servers (dual Xeon, 128 GB RAM) sit next to
reports of it being perfectly fine "on a Hetzner VPS with 4 vCPUs" after
enabling APCu and Redis. The difference is almost always PHP-FPM tuning,
database choice and preview/cron offloading, not hardware. The lesson for an
individual is: use AIO, or expect to spend an evening tuning.

**Mobile photo backup is where it disappoints most.** The Nextcloud mobile app
does auto-upload, but the photo experience is an app on a platform, not the
platform itself. Users report the iOS app losing data after silently
disconnecting in the background, or refusing to recover from "locked WebDAV"
files without re-uploading everything. A German long-term user (since the
ownCloud days) put it kindly: photo sync "works reliably" but the display is
"anything but successful" compared to Google Photos, and the merge of a polished
timeline plus map-based browsing is where Immich wins.

**Maintenance load is real, and it is the thing that drives individuals away.**
A four-month release cadence, app-compatibility lag on major upgrades, and
update steps that occasionally need a manual `.step` file deletion are fine for
a team with one sysadmin. For one person who wanted a photo backup, it is a bad
trade. One commenter: "it expected far too much maintenance to make sense for
individual use" but "for a whole team of people is a far more reasonable
cost-benefit analysis."

**App quality is uneven because apps are community-maintained.** The News app
and the calendar UI have both drawn complaints over the years; reviewers on G2
and Capterra consistently flag the initial setup as technical and the interface
as dated, while still rating it highly for ownership, privacy and sharing.
The most repeated request in review sections is not a new feature: it is "fix
existing bugs instead of shipping new features."

## The structural problem

Two framings come up again and again, and they explain the whole "why does
everyone use alternatives" pattern.

The first is **best of class versus best of breed**. Nextcloud is best of
class: a coherent suite where each piece is good enough and the integration and
central administration are the point. It is not best of breed at anything. On
the same threads, people name "better file sync apps, better RSS apps, better
photo management apps, better communication apps, better mail apps" and then
explain why they still run Nextcloud: "hosting all those is a lot of work
compared to hosting just Nextcloud with a bunch of apps." A business user framed
it the same way: "Sure, some people might argue that there are specialized tools
for each of these functions. And that's true. But the tradeoff is that you'd
need to manage a lot more with individual services."

The second is that **a hub that grows in every direction loses focus**. The
critique that lands hardest, from a person who migrated off Nextcloud, is that
it became "a half-baked mail client, half-baked calendar app, half-baked
contacts app and an increasingly unstable and unreliable file sharing and sync
app," with the Mail app once measurably slowing the Files app. When the
platform is your file server and you only wanted a file server, every added
app is added attack surface, added RAM and added upgrade risk.

This is exactly the fork in the road for an individual. If you want **a
workspace** — non-technical family members, shared calendars, links to send to
people outside your network — the suite is the answer and the individual apps
are a burden you are glad to avoid. If you want **three specific things done
well**, the suite is the burden, and you pick specialists.

## Where alternatives win, and why

The pattern is consistent: alternatives beat Nextcloud not on a feature list but
on focus. Each does one job without carrying the rest of the platform.

### File sync between your own devices: Syncthing

Syncthing is peer-to-peer, no server and no accounts. Each device runs a daemon,
you pair them, and folders stay mirrored. Because there is no central node, files
are plain files everywhere, there is no database to tune, and the attack surface
is tiny. The trade-off defines the use case: no web file browser, no share links,
no way to give a file to someone who is not running Syncthing. It is the right
answer for dotfiles, project folders and backups across your own machines, and
the wrong answer the moment a non-participant is involved. Nextcloud wins when
you need to hand a link to a person.

### Fast central file server: Seafile

Seafile is the "self-hosted Dropbox" specialist. It splits files into blocks and
only moves the changed ones, so it is dramatically faster than Nextcloud with
large folders and many small files — code trees, photo libraries, design
projects. Files are stored in Seafile's own block format, not a plain tree, which
is the price: your backup must include its database and data folder together,
and you cannot browse the server's disk directly. It has share links, a web UI
and mobile clients, so it covers a household that just wants fast, reliable sync
without calendars or chat.

### A lighter file cloud: OpenCloud

OpenCloud is a descendant of the same lineage (the Go rewrite that ownCloud
shipped as Infinite Scale) and deliberately does files and sharing and office via
WOPI, and nothing else. It runs as a single binary with no external database,
uses a plain directory tree plus extended attributes, and stops at 21-ish web
extensions rather than a server-app ecosystem. People migrate to it when "files
are the product" and they are tired of PHP tuning and app-driven breakage. What
you give up is everything else: Talk (with any coturn setup stranded), Deck,
Notes, Mail, and the mature group-folder ACLs. A useful test from one comparison:
list the Nextcloud apps you actually use daily; if it is Files plus an office
backend, OpenCloud covers it, and if Talk carries your calls, it does not.

### Photos: Immich (phone backup) or PhotoPrism (archive)

This is the clearest case where Nextcloud's "good enough" is not good enough for
an individual, because the phone is the whole point. Immich is built to be a
Google Photos replacement: reliable background auto-backup on iOS and Android
(the famously fiddly part), semantic search, OCR and face recognition, with GPU
acceleration. PhotoPrism is the archivist's tool: broadest format support,
CPU-only AI that runs anywhere, low fuss, but no first-class backup app. Nextcloud
Photos plus Memories is competitive as a browsing timeline and costs nothing
extra if you already run Nextcloud, but `Recognize` (the ML backend) is
maintained with limited effort, and app-based auto-upload is the least reliable of
the three. For an individual whose real trigger was "my phone photos should land
on my server without thinking," Immich is the usual landing spot.

### Calendar and contacts: Radicale or Baikal

CalDAV and CardDAV are open protocols, so the client side is already solved:
your phone, Thunderbird and Apple's apps all speak them, and switching servers
later is an export and a changed URL. Nextcloud's Calendar/Contacts apps are
genuinely more feature-complete at the UI layer (web view, sharing with
permissions, resource scheduling, invitations). But if calendar and contacts are
the *only* thing you want, running PHP, a database, Redis and background cron to
get DAV endpoints is disproportionate. Radicale is a tiny Python server storing
plain `.ics`/`.vcf` files; Baikal adds a real admin UI on sabre/dav, the same
library inside Nextcloud. The rule most guides converge on: if you already run
Nextcloud, use its apps and do not stand up a second DAV server; if you are
starting from nothing and only need calendaring, pick Radicale or Baikal.

### Chat and video: Matrix/Element, SimpleX, Jitsi

Talk's pitch is "chat next to your files," and for a team already inside
Nextcloud that integration is the value. For an individual it is weaker: it is
not end-to-end encrypted by default, its Matrix integration is one-directional
and the server decrypts messages, and calls need extra RAM (6–8 GB) and a TURN
server. Element on Matrix gives default encryption, real federation and room
history you can take to another homeserver; SimpleX avoids server-held accounts
and history entirely; Jitsi is a standalone conferencing stack people pair with
Element for meetings. The reason to keep Talk is precisely the reason to leave
it: it is convenient only if you already live in Nextcloud.

### Notes and tasks: Joplin, Memos, Vikunja

Nextcloud Notes is a fine no-extra-cost Markdown notes app if the platform is
already there. But focused tools win for people whose notes are the main thing.
Joplin gives notebooks, ENEX import from Evernote, end-to-end encrypted sync and
native apps; Memos is a lightweight timeline of Markdown; flatnotes keeps notes
as plain `.md` files with no database. For tasks, Vikunja offers list, kanban,
table and Gantt views, imports from Todoist/Trello, and CalDAV sync, so its tasks
still show up in a calendar. Nextcloud's Tasks and Deck are adequate but thinner.

### In-browser office

This one stays inside Nextcloud, so the honest version is that it is an
integration choice, not an alternative. The options are a separately hosted
server: Collabora Online (LibreOffice-based, ODF-first, light, mature, MPL 2.0),
ONLYOFFICE (OOXML-first, best Word/Excel/PowerPoint fidelity, Microsoft-style
ribbon), and the newer Euro-Office fork of ONLYOFFICE. If you only need office
editing and already use LibreOffice, a standalone Collabora server without
Nextcloud is a simpler stack; if you want the files and the editor in one place,
Nextcloud plus one of these is the point of the platform.

## Why people still choose Nextcloud

Strip the complaints away and the case for it is short:

- **One login, one backup, one reverse proxy.** Every added specialist tool is
  another container, another auth setup, another thing to update.
- **Integration across the suite.** Files, calendar and office in one place is
  the feature that standalone tools cannot replicate without glue.
- **Non-technical sharing.** A passworded, expiring share link is the thing
  Syncthing and a bare Seafile cannot give a family member.
- **It replaced more of Google at once.** One install deletes Drive, Calendar,
  Contacts, Docs and Keep from your life, which no single specialist does.
- **AIO fixed the worst of the ops pain.** For many people the recommended
  Docker method turned "Nextcloud is a maintenance project" into "bump a tag."

The people who thrive on Nextcloud are usually running the full suite for a
household or small team, using AIO, and treating the desktop sync client as the
main interface. The people who leave are usually running one feature — most
often photo backup — and discovering that a focused tool does that feature
better with a fraction of the maintenance.

## A practical decision guide for one person

- Want to replace Google broadly and share with other people: run Nextcloud
  (AIO), enable Calendar, Contacts and Office, and ignore the apps you do not
  need.
- Want only your own folders mirrored across your machines: Syncthing.
- Want a fast, focused central file server with share links: Seafile.
- Want photo backup from your phone that just works: Immich. Keep Nextcloud for
  everything else if you already have it — they do not conflict.
- Want only calendars and contacts: Radicale or Baikal; do not run a whole
  Nextcloud to get CalDAV.
- Want real end-to-end encrypted team chat: Matrix/Element, not Talk.
- Already running Nextcloud: do not duplicate it. Use its Calendar, Contacts and
  Notes rather than standing up parallel DAV, Baikal and Joplin instances, and
  spend the saved effort on tuning php-fpm, caching and preview generation.

The umbrella point: alternatives beat Nextcloud per use case because they are
built for one use case. Nextcloud beats them for the set of use cases, because
one thing to run and one place to log in is itself a feature. An individual
should pick based on whether they are buying a suite or a tool.

## Sources

- Nextcloud pros and cons, G2: https://www.g2.com/products/nextcloud/reviews?qs=pros-and-cons
- Capterra reviews: https://www.capterra.com/p/161572/NextCloud/reviews/
- "Why Nextcloud feels slow to use," Hacker News discussion: https://news.ycombinator.com/item?id=45798681
- Nextcloud long-term experience (German), GNU/Linux.ch: https://gnulinux.ch/meine-pers%C3%B6nliche-erfahrung-mit-nextcloud
- Nextcloud vs Seafile vs Syncthing: https://homelabhow.com/nextcloud-vs-seafile-vs-syncthing
- Immich vs PhotoPrism vs Nextcloud: https://peira.dev/articles/immich-vs-photoprism-vs-nextcloud/
- Self-hosted calendar and contacts: Baikal vs Radicale vs DAViCal: https://www.bigiron.cc/guides/calendar-server-baikal-vs-radicale-vs-davical
- Nextcloud Talk vs Matrix, Element alternatives: https://dhabaka.com/comparison/nextcloud-talk-vs-matrix/
- Nextcloud office options (Collabora, ONLYOFFICE, Euro-Office): https://www.techwise.fi/en/blog/nextcloud-office-comparison/
- OpenCloud vs Nextcloud: https://lumadock.com/tutorials/opencloud-vs-nextcloud
- "Bye Nextcloud, I'm moving to OpenCloud": https://blog.kronis.dev/blog/bye-nextcloud-i-m-moving-to-opencloud/
- FLOSS ecosystem vs hubs like Nextcloud: https://forum.cloudron.io/topic/12669/floss-ecosystem-vs-hubs-like-nextcloud-which-do-you-prefer
