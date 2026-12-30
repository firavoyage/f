# nextcloud photos memories

8:15 PM

### nextcloud photos memories

[Nextcloud Photos](https://nextcloud.com/blog/how-we-got-to-the-new-nextcloud-photos/) is the official, built-in gallery app included with Nextcloud, while [Nextcloud Memories](https://apps.nextcloud.com/apps/memories) is  \[Highlight start\] a popular, third-party open-source app that turns Nextcloud into a fast, Google Photos-like experience \[Highlight end\] . [](https://memories.gallery/)

Both apps read from the exact same underlying files on your Nextcloud server, meaning you can have both installed simultaneously without duplicating your storage. [](https://help.nextcloud.com/t/photos-vs-memories-nextcloud-30-0-2/210475)

#### Key Differences: Memories vs. Photos

| Feature                   | Nextcloud Memories                                                                                                                                                                                                                                                                                                                  | Nextcloud Photos (Built-in)                                                                                  |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| **Performance**           | Very fast; uses preview pipelining and EXIF indexing to handle 100,000+ photos smoothly.                                                                                                                                                                                                                                            | Can feel sluggish with very large libraries, though recent updates have improved caching.                    |
| **Live Photos & Formats** | Supports iOS/Samsung/Google Live Photos, Ultra-HDR, and RAW files.                                                                                                                                                                                                                                                                  | Lacks native support for Live Photos.                                                                        |
| **Video Playback**        | Includes on-demand HLS video transcoding (with hardware acceleration support) for smooth streaming.                                                                                                                                                                                                                                 | Relies mostly on browser-native playback unless server-side transcoding is manually configured.              |
| **Metadata & Editing**    | Bulk edit EXIF dates, GPS locations, titles, and captions directly in the file headers; server-side image editor.                                                                                                                                                                                                                   | Basic client-side editor; date/location edits do not alter the original file metadata.                       |
| **Mobile Experience**     | Dedicated native apps for Android ([Google Play](https://play.google.com/store/apps/details?id=gallery.memories&hl=en%5FUS&gl=us) / [F-Droid](https://f-droid.org/en/packages/gallery.memories/)) and iOS ([Apple App Store](https://apps.apple.com/jp/app/memories-in-nextcloud/id6839736182?l=en-US)), plus a fast mobile web UI. | Managed inside the standard Nextcloud mobile app (which handles automatic background uploads for both apps). |
| **AI & Face Tagging**     | Integrates seamlessly with the _Recognize_ and _Face Recognition_ apps for object/face grouping.                                                                                                                                                                                                                                    | Also integrates with _Recognize_ and _Face Recognition_.                                                     |

Key Differences: Memories vs. Photos

#### How They Work Together

* **Albums Dependency.** You can download the [Memories app](https://apps.nextcloud.com/apps/memories) directly from the [Nextcloud App Store](https://apps.nextcloud.com/apps/memories/releases?platform=24). Even if you exclusively use Memories, **keep the default Photos app enabled**—Memories relies on Photos' backend database to create and manage albums.
* **Setup & Indexing.** After installing Memories from your Nextcloud admin panel, run `php occ memories:index` via your server's command line to rapidly index your existing photo folders and populate your timeline and map views. [](https://apps.nextcloud.com/apps/memories)
* **Auto-Uploads.** Use the official Nextcloud mobile app to automatically upload camera roll photos to a designated folder, and point Memories to that folder as your timeline root. [](https://www.youtube.com/watch?v=2A6u0AluCnI&t=180)

Are you looking for help with **installing and configuring Memories**, **migrating from Google Photos**, or **troubleshooting a specific issue**? Let me know so I can walk you through the exact steps.

+7

* [](https://apps.nextcloud.com/apps/memories)  
Nextcloud  
Memories - Apps - App Store - Nextcloud  
Run php occ memories:index to generate metadata indices for existing photos. \* Open the 📷 Memories app in Nextcloud and set the d...
* [](https://help.nextcloud.com/t/photos-vs-memories-nextcloud-30-0-2/210475)  
Nextcloud community  
Photos vs memories nextcloud 30.0.2 - ℹ️ Support  
So you can switch back and forth between Photos and Memories as you like, i.e. use both. And if you think Photos is good enough fo...
* [](https://memories.gallery/)  
memories.gallery  
Memories - Memories  
Free and open source Nextcloud photo management suite; self-hosted on your own Nextcloud instance. Auto upload via Android and iOS...

Show all

## what's the ux of each

what's the ux of each

8:18 PM

### what's the ux of each

[Nextcloud Memories](https://apps.nextcloud.com/apps/memories) **delivers a snappy, Google Photos-style experience built for massive media libraries, while** [Nextcloud Photos](https://nextcloud.com/blog/how-we-got-to-the-new-nextcloud-photos/) **feels like a visual file manager designed for basic browsing and team collaboration.**

Because both apps read from your exact same folders, the difference comes down entirely to how they present, navigate, and interact with your media.

#### Nextcloud Memories UX: Fast, Fluid, and Media-First

[Memories](https://apps.nextcloud.com/apps/memories) strips away Nextcloud’s traditional "cloud drive" feel in favor of a dedicated, modern photo gallery interface. [](https://f-droid.org/packages/gallery.memories/)

* **Navigation & Timeline.** Opens directly to a dense, justified grid grouped by day. A persistent right-side scrubber bar displays the month and year as you scroll, letting you jump instantly across years of photos without lag. [](https://apps.apple.com/uy/app/memories-in-nextcloud/id6839736182)
* **Selection & Batch Actions.** Supports desktop and mobile power-user gestures, including **Shift+Click** ranges, **Touch+Drag** selection across rows, and one-click selection for an entire day. From there, a floating action bar lets you bulk-edit EXIF dates, shift timezones, update GPS coordinates, archive items, or add to albums. [](https://apps.nextcloud.com/apps/memories)
* **Viewer Experience.** Clicking an image opens a near-instant, edge-to-edge lightbox with smooth swipe navigation, pinch/double-tap zoom, and native playback for iOS/Android Live Photos. Swiping up or clicking the info icon reveals a clean drawer with camera EXIF data, a mini-map, and Nextcloud file comments. [](https://www.youtube.com/watch?v=2A6u0AluCnI&t=4)
* **Discovery Views.** The left sidebar organizes your library into dedicated views: **Timeline**, **On This Day** (past memories from the current date), **Map** (interactive world map with clustered pins), **People/Objects** (via Recognize), **Albums**, **Folders**, and **Archive** (for hiding screenshots or receipts from your main feed).

#### Nextcloud Photos UX: Integrated, Collaborative, and File-Centric

[Nextcloud Photos](https://nextcloud.com/blog/how-we-got-to-the-new-nextcloud-photos/) matches the standard Nextcloud Hub design language—airy, rounded, and consistent with Nextcloud Files, Mail, and Deck. [](https://nextcloud.com/blog/press%5Freleases/nextcloud-hub-3-release-ai-photos/)

* **Navigation & Layout.** Uses a clean masonry or square grid layout with generous whitespace. While newer versions include a timeline scrubber, map view, and "Trip Memories" highlights, scrolling through tens of thousands of items feels noticeably heavier because thumbnails load progressively rather than via Memories' aggressive preview pipelining.
* **Selection & Actions.** Relies on standard web checkboxes (hovering over a photo reveals a selection circle in the corner). Multi-selecting large batches across different dates is slower without drag-selection or whole-day checkboxes.
* **Viewer Experience.** Uses Nextcloud’s global **Viewer** overlay—the same modal used when clicking an image inside Nextcloud Files. It includes a basic client-side image editor (cropping, filters, drawing), sharing controls, and file details, though transitions between heavy photos or videos feel less fluid than Memories' dedicated player.
* **Collaboration Focus.** Because it is tightly woven into Nextcloud's core sharing engine, creating shared albums where family members or coworkers can upload their own photos via a public link feels very natural and straightforward. [](https://memories.gallery/memories-vs-photos/)

#### Quick UX Comparison

| **UX Aspect**       | **Nextcloud Memories**                                            | **Nextcloud Photos**                                                 |
| ------------------- | ----------------------------------------------------------------- | -------------------------------------------------------------------- |
| **Visual Vibe**     | Dense, dark/light-mode photo gallery (like Google Photos).        | Airy, rounded Nextcloud workspace UI.                                |
| **Scrolling Speed** | Instantaneous jumping across 100k+ photos.                        | Smooth for small libraries; slower on massive ones.                  |
| **Multi-Select**    | Shift+Click, Touch+Drag, and "Select Day".                        | Individual checkboxes on hover.                                      |
| **Mobile Feel**     | Dedicated native apps (iOS/Android) focused purely on browsing.   | Tucked inside a tab of the general Nextcloud Files app.              |
| **Clutter Control** | Dedicated **Archive** view to hide non-photos from your timeline. | Shows all media in your configured folders unless manually excluded. |

Quick UX Comparison

Are you trying to decide **which one to use as your daily driver**, or do you have specific needs like **mobile browsing** or **family album sharing**? Tell me how you plan to use it and I can recommend the best setup.

+13

* [](https://apps.nextcloud.com/apps/memories)  
Nextcloud  
Memories - Apps - App Store  
Memories is a batteries-included photo management solution. Edit dates and other metadata on photos quickly and in bulk. View your...
* [](https://memories.gallery/memories-vs-photos/)  
memories.gallery  
Memories vs Photos  
Memories supports all multi-selection methods including selecting a day, selecting with Shift+Click and with Touch+Drag.
* [](https://www.reddit.com/r/NextCloud/comments/zerdya/what%5Fis%5Fthe%5Fdifference%5Fbetween%5Fthe%5Fnew%5Fphotos%5Fapp/)  
Reddit·r/NextCloud  
What is the difference between the new Photos app ... - Reddit  
Performance and Indexing: Commenters agree that the Memories app is significantly faster than the official Nextcloud Photos app, e...

Show all

## why isnt it one app

why isnt it one app

8:19 PM

### why isnt it one app

[Nextcloud Photos](https://nextcloud.com/blog/how-we-got-to-the-new-nextcloud-photos/) and [Nextcloud Memories](https://apps.nextcloud.com/apps/memories) remain two separate apps because they have different creators, architectural goals, and maintenance models.

While it seems logical to merge the superior UX of Memories into the default Photos app, several practical and technical factors keep them apart:

* **Different Creators & Governance.** Nextcloud Photos is developed and maintained by Nextcloud GmbH (the official company) as a core component of Nextcloud Hub. Memories is an independent, community-built open-source project created by developer **pulsejet** \[2.1, 2.3\]. Merging them would require either Nextcloud GmbH taking over maintenance of Memories' complex codebase or the independent developer handing over control and adhering to Nextcloud's strict corporate release schedules.
* **Heavy Server Dependencies.** To achieve its fast Google Photos-like experience, Memories relies on heavy external tools that many basic Nextcloud installations do not have. For example, smooth video streaming requires **FFmpeg** (and ideally hardware GPU transcoding) \[2.1\], and its fast EXIF indexing relies on Perl/ExifTool \[2.1\] and command-line (`occ`) access. Nextcloud Photos is designed to work "out of the box" on cheap, shared web hosting where users don't have terminal access or the ability to install extra server binaries.
* **Different Target Audiences.** Nextcloud's core mission is being an enterprise and team collaboration platform (competing with Microsoft 365 and Google Workspace). Nextcloud Photos is built to fit that clean, unified workspace aesthetic for casual browsing and team asset sharing. Memories is built specifically for home-labbers and self-hosters who want a dedicated personal media management powerhouse.
* **Rapid vs. Predictable Releases.** Because Memories is an independent third-party app, its developer can push major new features, UI overhauls, and experimental tools rapidly without waiting for major Nextcloud Hub release cycles.

**How They Avoid Redundancy**  
Even though they aren't one app, they don't reinvent everything from scratch. [Memories](https://apps.nextcloud.com/apps/memories) acts as a specialized frontend layer that plugs directly into Nextcloud's existing ecosystem—using **Nextcloud Files** for storage, **Nextcloud Photos** for its album database, and **Recognize** for AI tagging.

Are you running your own **Nextcloud server** (like Docker, TrueNAS, or a VPS), or using a **managed Nextcloud host**? Let me know your setup and I can tell you how well Memories will run on it.

## should they be one app ideally

should they be one app ideally

8:19 PM

### should they be one app ideally

 \[Highlight start\] **No—in an ideal world, they should remain two separate apps, provided they keep sharing the same underlying database.** \[Highlight end\] 

While having a single "do-it-all" app sounds cleaner on the surface, keeping them separated actually gives you the best of both worlds without bloating Nextcloud's core software.

#### Why Separate Apps Are Better

* **Avoiding Software Bloat.** Nextcloud is used heavily by businesses, schools, and teams that just need a simple way to view shared project images. Forcing heavy, Google Photos-style features—like GPU video transcoding, massive EXIF databases, and complex timeline indexing—into the default app would make Nextcloud significantly harder to install, update, and maintain on standard servers.
* **Freedom to Innovate.** Because Memories is an independent app, its developer can build power-user features (like bulk timezone shifting, Live Photo playback, and specialized mobile apps) at breakneck speed. If it were absorbed into Nextcloud core, every minor tweak would have to pass through strict corporate design reviews and slow enterprise release cycles.
* **Zero Storage Penalty.** Unlike having two separate apps on a phone that each duplicate your data, Nextcloud acts as a unified backend. Having both installed costs virtually zero extra disk space and lets you use **Photos** for quick team sharing and **Memories** for your personal camera roll.

#### What _Should_ Be Unified Instead

Rather than merging the apps, the ideal setup is **better backend unification**:

* **Decoupling the Album Database.** Right now, Memories requires you to keep the Photos app enabled just to use its album database tables. Ideally, Nextcloud core would host the album database natively so you could safely disable the Photos UI if you only want Memories.
* **Unified Mobile Experience.** Ideally, the official Nextcloud mobile app would handle background photo uploads while seamlessly handing off gallery browsing to Memories (or integrating Memories' timeline engine directly), eliminating the slight friction of switching between two mobile apps.

Are you currently **setting up a Nextcloud instance** or deciding **whether to migrate your photo library** to Nextcloud? Let me know your goals and I can share tips on optimizing the setup.

## pros cons if they are one

pros cons if they are one

8:21 PM

### pros cons if they are one

**Merging** [Nextcloud Photos](https://nextcloud.com/blog/how-we-got-to-the-new-nextcloud-photos/) **and** [Nextcloud Memories](https://apps.nextcloud.com/apps/memories) **into a single app would streamline the user experience, but it would come at the cost of higher server requirements and slower feature development.**

If Nextcloud GmbH absorbed Memories into the default Photos app, the trade-offs would look like this:

#### Pros of Merging Into One App

* **Zero Setup Confusion.** New users wouldn't have to figure out why there are two gallery apps, why both need to be enabled, or which icon to click in the top menu.
* **True Unified Mobile App.** You would only need one official Nextcloud app on your phone for both background auto-uploads and fast, smooth gallery browsing—eliminating the current friction of switching between the Nextcloud app and the Memories mobile app.
* **Long-Term Maintenance Security.** Backing from Nextcloud GmbH guarantees that the codebase won't risk abandonment if an independent volunteer developer steps away or runs out of free time.
* **Native Core Integration.** Features like album sharing, permissions, and notifications would tie seamlessly into Nextcloud's core ecosystem without relying on third-party workarounds.

#### Cons of Merging Into One App

* **Heavier Server Requirements.** A merged app would either force basic shared-hosting users to install heavy dependencies (like FFmpeg, ExifTool, and CLI cron jobs) or strip out Memories' best power-user features to keep the default app lightweight.
* **Slower Innovation.** Every new feature, UI tweak, or format support (like new smartphone Live Photos or HDR formats) would have to pass through Nextcloud's strict enterprise design reviews and major Hub release cycles rather than shipping whenever it's ready.
* **Enterprise vs. Personal UI Clashes.** Nextcloud designs its core apps for clean, airy business collaboration, whereas Memories uses a dense, media-first layout. Compromising between the two could water down the snappy, Google Photos-like feel that makes Memories popular.
* **Increased Bloat for Businesses.** Organizations using Nextcloud strictly for office documents and team chat would be forced to carry the database overhead and complexity of a full-scale personal media manager.

Are you evaluating **Nextcloud against dedicated photo platforms** (like Immich or Google Photos), or trying to **optimize your current Nextcloud setup**? Let me know your priorities and I can give you a tailored breakdown.

## what if nextcloud focused on individuals

what if nextcloud focused on individuals

8:22 PM

### what if nextcloud focused on individuals

 \[Highlight start\] **If** [Nextcloud](https://nextcloud.com/) **focused strictly on individuals instead of businesses, merging Photos and Memories into a single flagship app would make complete sense—and it would likely turn Nextcloud into a true, all-in-one personal cloud rival to Google One and Apple iCloud.** \[Highlight end\] 

Without enterprise constraints holding back the design and technical requirements, the ecosystem would look very different:

* **A Unified "Google Photos" Experience Out of the Box.** Nextcloud wouldn't need a lightweight, file-centric gallery for office workers. Memories' fast timeline engine, EXIF editing, Live Photo support, and map views would become the default gallery experience immediately upon installation.
* **One Seamless Mobile App.** Instead of splitting uploads and browsing across the official Nextcloud app and the third-party Memories app, a consumer-focused Nextcloud mobile app would handle instant background camera uploads, on-device caching, and smooth gallery scrolling in one place—just like Apple Photos or Google Photos.
* **Opinionated, Media-Ready Defaults.** Rather than keeping server requirements minimal for basic web hosts, a consumer-first Nextcloud would package FFmpeg video transcoding, hardware GPU acceleration, and AI face/object recognition directly into its standard Docker/appliance setups so heavy media features work automatically.
* **Tighter Personal Ecosystem Integration.** Features like shared family albums, automatic "On This Day" highlights, and smart photo sharing via Nextcloud Talk would be designed around households and friends rather than corporate permission structures.

#### The Catch: The Funding Problem

The main reason Nextcloud _doesn't_ do this comes down to open-source economics. Home users rarely pay for self-hosted software, whereas enterprise, government, and university contracts fund Nextcloud GmbH's full-time developers.

Ironically, **enterprise revenue is what keeps the core platform alive**, allowing independent projects like **Memories** (and dedicated consumer alternatives like **Immich**) to thrive on top of it for free.

Are you looking for the **best self-hosted setup for personal use** (like comparing Nextcloud + Memories against dedicated photo apps like **Immich** or **PhotoPrism**)? Let me know what matters most to you—such as **ease of setup**, **mobile app quality**, or **all-in-one file storage**—and I can recommend the right fit.
