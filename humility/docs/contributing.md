# Notes

for questions, prefer answering wo researching or experimenting.

when discussing, infer choices from the context wo overthinking, give and compare options only when tradeoff matters a lot.

when writing code, only work inside source, never explore archives or markdowns.

when writing docs, never read other docs.

tsconfig base url is source.

never use git.

never create test, lint, or typecheck scripts.

avoid rebuilding wheels. adopt modern libs unless trivial.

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

on error handling, never use throw in catch. either remove try to propagate literally or simplify abstractions to handle all errors on the last layer.

```
let foo

try assign foo
catch assign fallback or early return
```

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

# Localization

`import { text } from 'utility/text'; text('search_files')`

take default lang (en) on `source/localization/`. if non existent, fallback to console.warn and exact input.

never support other langs during active dev.
