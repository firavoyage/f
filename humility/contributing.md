# Coding Style

use typescript, bun, vite.

use snake case, verb noun for actions, predicate for bools, plural for iterables and records.

prefer functional programming, be modular and cohesive.

prefer self explanatory code over commenting. use lowercase on comments.

use function statement for named functions. in objects, write `{fn(){}}` and `{async fn(){}}` instead of `{fn: () => {}}`.

use type, no interface.

prefer let over const.

prefer `==` and `!=` over `===`.

use modern tech such as es module.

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

for component filenames specifically, use pascal case.

use semantic classes and occassionally add util classes.

```
.app
  .nav
    .nav_asdf
  .component
    .component_foo
      .component_bar # not .component_foo_bar
        .abc # create a new component (instead of .component_abc) when fits
      .component_action.button # takes button style
  .list.scroll # takes scroll style
```

you can have many components on semantic classes inside one giant `App.tsx`. only separate functions for reuse, not for cleanness. you should define components inside `App` closure if they have no hooks.

```
global states

controls # user actions, not just state transitions

App
  take global states

  compute derived states if any

  use effects

  reused jsx patterns of no hooks if any

  return jsx
```

for custom attrs, write `foo` instead of `data-foo`. never write role or aria attrs.

for boolean flags, write `foo={foo ? '' : undefined}`.

# Localization

`import { text } from 'utility/text'; text('search_threads')`

you may define `search_threads: Search threads by title` on `localization/en.yaml`

only en for now

# Docs

before writing css, read corresponding design guidelines if existing, e.g. `web/design/utilitarian.md` for `utilitarian.css`
