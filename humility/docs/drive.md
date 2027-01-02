# drive

drive is a virtual file system. everything stored is a file, and every file
points to content addressed storage by its sha256. folders are just files that
declare themselves a folder.

apps like drive, photos, quotes, and notes are views over the same index,
optimizing for different filters. drive itself is not optimized for ux, it
shows what is stored.

## storage

the app data directory holds the objects, the index, and the import logs.

```
data/object/<a>/<b>/<sha256>   # raw bytes, a and b are the first two and next two hash chars
data/drive/index.sqlite        # the index over objects
data/drive/log/<import id>.log # one log per import
```

objects are written once and deduplicated by hash. a file row holds the hash
and metadata, never the bytes. reading is a lookup, then a file read.

### drive_file

| attribute | meaning |
| --- | --- |
| `id` | row id, also the page save id for crawls |
| `label` | basename without extension |
| `ext` | extension, lowercase, no dot |
| `path` | workspace path, only meaningful for disk imports |
| `type` | mime type, or `folder` |
| `size` | byte length |
| `hash` | sha256 of the object |
| `url` | source url for crawls and assets |
| `parent` | parent row id, used for folders and page saves |
| `root` | root row id of an import tree |
| `origin` | optional source, such as a device name |
| `import_id` | the import this row came from |
| `created_at` | source creation time if known |
| `updated_at` | source modification time if known |
| `imported_at` | when the row was indexed |

### drive_import

one row per import, with `kind` (`folder` or `crawl`), `source`, `origin`,
`status` (`running`, `done`, `error`), `info`, `created_at`, and
`finished_at`.

## query language

the file list is driven by a concise query string. the backend parses it and
builds parameterized sql, it knows nothing about specific apps.

```
label*='hello' ext='py' !label*='test' url|='git:' 12345<=created_at<=6789
```

- `attr='value'` matches exactly. numbers compare as numbers for numeric attrs.
- `attr*='value'` matches a substring.
- `attr|='value'` matches a prefix.
- `!` negates a token.
- `a<=attr<=b` is a closed interval.
- `attr>=a`, `attr>b`, `attr<=b`, `attr<b` are open comparisons.

queryable attributes: `id`, `label`, `ext`, `path`, `type`, `size`, `hash`,
`url`, `parent`, `root`, `origin`, `import_id`, `created_at`, `updated_at`,
`imported_at`.

numeric attributes: `size`, `created_at`, `updated_at`, `imported_at`.

sortable fields: `label`, `ext`, `type`, `path`, `size`, `created_at`,
`updated_at`, `imported_at`. sorting is increasing by default, with an optional
reverse.

## importing

imports run in the background, the action returns the import row immediately.
progress and completion are pushed as a `drive.import` broadcast, and every
step is appended to the import log:

```
2027-01-02 02:40 [info] saved https://example.org with 3 assets
```

### folder

`drive.import_folder` walks a workspace folder recursively. each directory
becomes a `folder` row, each file is written to object storage and indexed with
its mime type, size, and filesystem timestamps. dotfiles are skipped. the
optional `origin` records where the files came from.

### crawl

`drive.crawl` fetches pages through a persistent patchright chromium and saves
a page as a small group:

- the initial html, intercepted from the main document response. this row is
  the page node in the crawl tree.
- the rendered dom, captured after the page settles, as a child row.
- every asset response (stylesheet, image, font, script, media), each stored
  as its own object and child row with its url and mime type.

assets and documents are never inlined as base64. outlinks are read from the
rendered dom, filtered by url prefix, and queued up to the requested depth.
depth `0` saves the single page and nothing else.

the browser reuses one profile at `~/.browser/data/profile/default`, so logins,
cookies, and extensions carry over. if a browser is already listening on the
debug bridge at `127.0.0.1:9222` it attaches to it, otherwise it launches a
hidden persistent context on display `:99`. when the browser cannot start, the
crawler falls back to a plain fetch of the initial document.

## web

the drive app lives at `/drive`. it is a file list beside a preview.

- list: search input, sort field, and reverse toggle. rows show the label and
  extension, folders end with `/`.
- preview: markdown renders, html and text render as plain text, images and
  media play, pdf embeds, anything else downloads.
- folders: opening a folder lists its children with a `..` row to go back.
- imports: two disclosures, upload from disk with a folder picker over the
  workspace, and crawl the internet with url, depth, and prefix.
- raw bytes are served at `GET /api/object/:hash?type=<mime>` with immutable
  caching.

## actions

| action | payload | returns |
| --- | --- | --- |
| `drive.list` | `query`, `sort` | `files` |
| `drive.get` | `id` | `file`, `content` for text |
| `drive.import_folder` | `path`, `origin` | `import` |
| `drive.crawl` | `url`, `depth`, `prefix`, `origin` | `import` |
| `drive.imports` | | `imports` |
| `drive.import_log` | `import_id` | `content` |
| `drive.delete` | `id` | |

broadcasts: `drive.import` when an import changes, `drive.file` when a row is
removed.

## scope

for now. scrolling and state mutating link edge cases are not handled, pages
are saved whole rather than split into blocks, and there is no reader view or
asset inlining. search is not synced to the url.
