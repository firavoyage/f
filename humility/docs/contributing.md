# Coding Style

use typescript, bun, vite.

use snake case, verb noun for actions, predicate for bools, plural for iterables and records.

prefer functional programming, be modular and cohesive.

prefer self explanatory code over commenting. use lowercase on comments.

use function statement for named functions. in objects, write `{fn(){}}` and `{async fn(){}}`.

use type, no interface.

prefer let over const. never use const on mutable objects.

prefer `==` and `!=` over `===`.

use modern tech such as es module, and modern libs.

# Notes

tsconfig base url is source.

skip git, linting, or typecheck by default.

do not create test cases yourself. you may write and run tests only when given expected result. use `node:assert`. log actual result when it's not simple eq check (e.g. pass when string contains).

you may run web build to catch syntax issues.

define types to be clear, not to be safe.

never try to fix types or use assertions. it's ts design flaw, not yours.

never read notes purpose changes todo, or explore `docs/` unless told.

prefer text config over shell env for secrets.

# Error Handling Pattern

```
let foo

try assign foo
catch assign fallback or early return
```

never throw or conditionally rethrow in catch. better to simplify abstractions to make the last layer handle everything, or remove try and let it propagate.

# Web

for component filenames specifically, use pascal case.

use semantic classes and sometimes util classes.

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

only separate functions for reuse, not for cleanness. you can define components wo hooks inside `App` closure.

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
