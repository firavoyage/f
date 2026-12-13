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

never rely on bun in code. only use bun command as a fast drop in replacement.

never use git.

never use linting or typecheck.

never write tests (i.e. test script, `node:assert`). to debug, view code and fix directly or run when needed.

for web, just test build to catch syntax issues. never use devtools or test visual design.

never read notes purpose changes todo or explore `docs/`. they are random irrelevant thoughts and misc articles. impl in `source` is single source of truth.

prefer text config over shell env for secrets.

# Error Handling Pattern

```
let foo

try assign foo
catch assign fallback or early return
```

never use throw in catch. either remove try to propagate literally or simplify abstractions to handle all errors on the last layer.

# Web

for component filenames specifically, use pascal case.

use semantic classes and sometimes util classes.

```
.app
  .sidebar
    .sidebar_toggle.button # take button style
    .nav
      .nav_asdf
    .items.scroll # take scroll style
  .page.scroll
    .page_article.prose # take prose style
      .page_foo # not .page_article_foo, take their semantic meaning regardless of dom nesting
        .graph # see as a component (instead of .page_graph) when fits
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

for custom attrs, write `foo` instead of `data-foo`.

for boolean flags, write `foo={foo ? '' : undefined}`.

never write aria attrs or role.

you may use semantic html tags, but never use tag selector.

# Scope

personal project. be pragmatic and straightforward.

avoid any engineering on sec and perf.

no law, no compliance of any kind. never mention wcag.

assume everything is in public domain. never mention license.

i dictate standards and best prac.

# Localization

`import { text } from 'utility/text'; text('search_files')`

for simplicity, define text as title case, i.e. split by underscore, captitalize by length threshold, and concat by spaces.

support en on `source/localization/` later only when asked. never support other langs during active dev.

# Docs

before writing css, read corresponding design guidelines if existing, e.g. `web/design/utilitarian.md` for `utilitarian.css`
