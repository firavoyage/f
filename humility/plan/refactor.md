refactor

generally you could ignore archives and just build from scratch.

though, you should reference archive/0.17 and copy exact impl iff unchanged.

some changes. they might not be comprehensive.

# general

no reliance on lib and global this hacks.

async file and subprocess.

---

no logging for now

logs are useless wo event sourcing.

---

prefer simplicity and convenience over security

resolve `$env` in memory and pass it raw, resolved, everywhere.

though, when writing, you may still wrap in `$name` and write into env.

# actions

actions stay in `action/`.

some actions somehow went into `backend/actions.ts`. should not be.

---

action/init is gone and merged into action/index.

# data

some naming are changed to be more conventional in the db way.

though might not be consistent w ts code.

for example, noun `creation_time` becomes `created_at`. `is_hidden` -> `hidden`.

# config

it can separate users now.

users and anonymous hackers are strictly separated via simple private_key lookup. no advanced rate limiting or any encryption.

secure isolation among users is out of scope. all users are knowing adults and trusted by admin. they could run bash and do anything as root on server anyway and no need to like docker them. just, on ui layer, separate their threads.

---

for env,

`$env` is favored. `{env: ...}` is deprecated.
