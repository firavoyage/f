# why do ppl use created_at updated_at in db instead of ctime mtime

Mostly because the filesystem concepts don't map well onto database rows.

- **Files and rows are different things.** `mtime` and `ctime` are metadata the OS keeps for each file. A database has many rows inside one file (e.g. SQLite has one file for the whole DB), so file-level timestamps can't tell you when a particular row changed.
- **The names are misleading.** On Unix, `ctime` means "inode change time," not creation time. It updates on chmod, chown, and rename too, not just content changes. Many filesystems don't store a true creation time at all. `created_at` says exactly what it means.
- **They're explicit, queryable columns.** You can index them, filter on them (`WHERE updated_at > ...`), sort by them, and return them in API responses. OS timestamps aren't reachable through SQL.
- **You control the semantics.** You decide what counts as an "update," whether it's set by the app, a column default, or a trigger, and whether it's stored in UTC. The OS just bumps `mtime` whenever the file is written.
- **It's portable and conventional.** Frameworks (Rails, Django, Laravel, etc.) and most schemas use this pattern, so it's what everyone expects to see.

So `ctime`/`mtime` are the right tools for files on disk, and `created_at`/`updated_at` are the database equivalent, implemented as ordinary data you manage yourself.

# why dont they use nouns

Probably because the column describes an event, and the past-tense verb reads naturally with the `_at` suffix: `created_at` means "the row was created at this time." Compare `creation_time` or `creation_date`, which are nouns and work fine too. Several conventions exist:

- **`created_at` / `updated_at`**: Rails made this popular, and it's the most common in web apps.
- **`created_on` / `updated_on`**: used with dates rather than timestamps.
- **`creation_time` / `last_modified`** or **`modified_at`**: noun-style alternatives.
- **`inserted_at`**: common in Elixir/Ecto.

The verb form is mostly a matter of convention, not grammar. Pick whatever your team or framework uses and stay consistent.

If you meant something else by "nouns" (say, why the names aren't like `ctime` and `mtime`, which are abbreviated nouns), let me know and I'll answer that instead.