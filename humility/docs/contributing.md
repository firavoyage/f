# Notes

for questions, prefer answering wo researching or experimenting.

when discussing, infer choices from the context wo overthinking, give and compare options only when tradeoff matters a lot.

when writing code, only work inside source, never explore archives or markdowns.

when writing docs, never read other docs.

tsconfig base url is source.

never use git.

never create test, lint, or typecheck scripts.

never import from bun. be node compatible.

avoid rebuilding wheels. adopt modern libs unless trivial. copy common approaches rather than inventing.

# Scope

personal project. be pragmatic and straightforward.

keep it simple stupid.

ignore corp best prac on sec and perf.

no law or compliance of any kind. never mention wcag.

assume everything in the world is in public domain. never mention license.

# Coding Style

use typescript, bun, vite.

use snake case, verb noun for actions, predicate for bools, plural for iterables and records.

prefer functional programming, be modular and cohesive.

when commenting, prefer self explanatory naming over commenting, use lowercase, no styling like hyphens.

for named functions, use function statement and `{(async) fn(){}}` in objects.

use type, never interface.

use let, never const.

use `==` (and `!=`) instead of `===` whenever possible.

on errors, only handle on last layer and avoid nesting.

```
let foo

try assign foo
catch assign fallback or early return

do the foo thing
```

# Web

for component filenames specifically, use pascal case.

use semantic class names.

```
.app
  .sidebar
    .button.sidebar_toggle
    .nav
      .nav_asdf
    .items.scroll
  .page.scroll
    .page_article.prose
      .page_foo
        .graph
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

for custom attrs, no `data-` prefix even if conflicting.
for boolean, write `foo={foo ? '' : null}`.

never write aria attrs.

you may use semantic html tags, but never use tag selector.

# Localization

`import { text } from 'utility/text'; text('search_files')`

take default lang (en) on `source/localization/`. if non existent, fallback to console.warn and exact input.

never support other langs during active dev.
