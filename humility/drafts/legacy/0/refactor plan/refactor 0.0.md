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

---

use native `<a>` whenever possible.

you may wrap in `<Link>` if it's the way to intercept in app navigation.

better out of box support (e.g. ctrl click, shift click, ctrl enter). the only way to

a forced bottom hint is acceptable and maybe nice to have. have clear routing.

---

deprecate `<Scroll>` in favor of native css.

just attach `.scroll` to the container.

---

rename `.page` as `.prose`.

it styles native html tags (typically rendered md).

---

no longer use base ui. it's still too opinionated despite "headless".

you may use floating ui for popups.

you may bind esc, (re)store focus, intercept tab on first/last element explicitly on modal.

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
