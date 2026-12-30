# drive

a local, database first home for everything you can access.

## purpose

things fade. links rot, pages change, accounts close.

things get scattered. you may not lose them, you just have no way to reach them right now.

and most of what you have is not arbitrary web search. it is yours.

drive keeps a local copy of everything you can reach, stores it efficiently, and lets you list, filter, and view it instantly.

db is truth. objects are the only thing written to disk. the filesystem is an optional projection.

## principles

- db first. every listing, sort, and filter is a query.
- objects are content addressed. identical content is stored once.
- a row is an import occurrence. history is rows.
- declare intent, not implementation. path prefix rules map to kind, tags, and renderer.
- record everything. index what you sort by.
- local only. no auth, no sharing, no permissions.

---

## model

cas and fs, both in db.

cas index has every object. fs is path to hash.

### object

every distinct content, one row. bytes on disk.

```sql
create table object (
  hash text primary key,
  length integer,
  media_type text,
  stored_at integer
)
```

bytes at `data/object/<ab>/<cd>/<hash>`, where `ab` and `cd` are the first four hex characters of the hash. write once, never delete.

text and blobs are both objects. uniform.

### path

the node you see. a url, or a protocol path like `phone:DCIM/Camera/IMG_1234.jpg`.

```sql
create table path (
  path text primary key,
  title text,
  kind text,
  created_at integer,
  updated_at integer,
  last_checked_at integer
)
```

created on first import, upserted after. current content is the latest item at the path.

### item

a row is an import occurrence.

```sql
create table item (
  id text primary key,
  path text,
  hash text,
  role text,
  parent text,
  info text,
  imported_at integer,
  created_at integer,
  updated_at integer,
  accessed_at integer
)
```

`role` is `original`, `rendered`, or null. original and rendered share a path. `parent` points at the original item from the rendered item. `info` is arbitrary json.

every import appends an item, even when the hash is unchanged. dedup is on objects only. collapse repeated hashes in queries if noisy.

### tag

```sql
create table tag (
  path text,
  name text
)
```

tags are filters, not folders.

### rule

```sql
create table rule (
  prefix text primary key,
  kind text,
  tags text,
  renderer text
)
```

### timestamps

all milliseconds.

`imported_at` is when the row was injected. `created_at` is ctime or the source's own content time. `updated_at` is mtime. `accessed_at` is atime, recorded but never updated.

---

## import

one core action. an adapter returns:

```
{
  path,
  objects: [{ role, bytes, media_type }],
  info,
  times: { created_at, updated_at, accessed_at }
}
```

the core hashes and stores each object, upserts the path, and appends one item per object. adapters never touch db.

## fetchers

registry keyed by scheme or domain. an adapter may override the derive step.

- local folder. walk a declared folder, one item per file, one object per file, kind by extension.
- http. plain fetch for static pages. store original, derive rendered text.
- browser. patchright persistent profile, for js or blocked sites.

dropped, the userscript export. a site that needs special handling gets an adapter, discovered empirically with a debug browser session.

crawl is a separate source that emits many paths. deferred.

## intent and rules

rules map a path prefix to kind, tags, and renderer. most specific prefix wins.

```
phone:DCIM                  kind=picture     tags=photo
phone:Pictures/Screenshots  kind=screenshot  tags=screenshot
wikipedia.org               kind=webpage     renderer=webpage
```

the user declares intent and spec. resolution is implementation.

## renderer resolution

rule renderer, else kind, else media type, else list.

builtins:

- picture. grid grouped by time, headings are time.
- webpage. list of title and url.
- markdown. reader with toc, reuse the files app.
- fallback. list. browser native preview for av and zip.

---

## ui

drive app in the existing shell.

- home. recent, grouped by time.
- list. rows, sort by time, filter by tag, kind, path.
- item. metadata, tags, related rows (original, rendered, history).
- filters. tags and kinds are filters, not folders.

listing is instant, no progressive loading.

## scope

in. local folder import, http, browser, list and view, rules and tags.

out. auth, sharing, permissions, merge, crawl, wayback style block hashing, mandatory real fs mapping.

## test targets

- `/tmp/test` as the first local import folder.
- a few wikipedia pages for the http fetcher.

## deferred

- virtual fs projection, a symlink tree built from path rows.
- per site adapters.
- search.
