# Coding Style

use typescript, bun, vite.

use snake case, verb noun for actions, predicate for bools, plural for iterables and records

prefer functional programming, be modular and cohesive

prefer self explanatory code over commenting. use lowercase on comments.

use function statement for named functions

use type, no interface

prefer let over const

prefer `==` and `!=` over `===`.

use modern tech such as es module

# Notes

tsconfig base url is source

be straightforward and pragmatic. skip git, unit testing, linting, or typecheck. a successful run or build will suffice.

define types just to be clear, not to be safe. never use ts assertions.

prefer text config over shell env for secrets.

# Error Handling Pattern

```
let foo

try assign foo
catch assign fallback or early return
```

never throw or conditionally rethrow in catch. better to simplify abstraction archi to make the final layer handle everything, or remove try and let it propagate.

# Web

<!-- todo: remove custom stuff? have state lib use_global. -->

for component filenames specifically, name in pascal case.

component structure

```
.message
  .message_content
    .message_prose
    .message_controls
      .message_set_focus
```

you may have simple names wo reflecting full nesting hierarchy, such as `.message_set_focus` instead of `.message_controls_set_focus`.

you can have many semantic classes (and their hierarchy) inside one component function, e.g. `.app` `.sidebar, .sidebar_logo, .sidebar_nav` `.main .main...` inside one `App`, whether or not separated as distinct functions.

on tsx, do not write any role aria attrs. write `foo` instead of `data-foo`. for strings and numbers, you may write `size={value}` directly. for booleans, write `focus={flag(value)}` and you will see the presence or omission of such attr on dom.

use `use_state`, `use_ref`, `use_effect`, `use_layout_effect`, `use_mount`, `forward(...refs): { current }` from `lib/web/react.ts`. `use_state` returns `[value, set_value]`, calling `set_value()` wo args behaves like `toggle_value()` for booleans. `set_value((value) => { do sth })` can mutate value directly wo return statement. `set_value(promise)` behaves as `promise.then set value`. use effect deps are automatically stringified. effect fn can be async.

you have `set_timeout` `set_interval` `listen(event, fn: (e: Event) => any, ref: any = window){ element = ref.current ?? ref ... }`. they will auto cleanup inside sync effect (or before the first await in async effect).

use `use_keyboard(key, handle, { when: bool | fn = true, prevent_default = true, stop_propagation = true } = {})` from `lib/web/use keyboard.ts`. you should pass fn to when for real time state (e.g. `when: () => document.activeElement ...`).

always run `use_sync_theme('system' | 'light' | 'dark')` and `use_window_active()` on the top inside `App` component.

all functions mentioned above are from `lib/web`, exposed on global this.

# Localization

`import { text } from 'utility/text'; text('search_threads')`

you may define `search_threads: Search threads by title` on `localization/en.yaml`

only en for now

# Docs

before writing css, read corresponding design guidelines if existings, e.g. `web/design/utilitarian.md` for `utilitarian.css`

before writing components, read `node_modules/@base-ui/react/docs/index.md`
