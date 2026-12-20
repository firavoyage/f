# Notes

for informational requests, answer wo tools.
only do things on imperative instructions, never questions.
never run commands or check project structure unless asked to impl sth.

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

for named functions, use function statement. in objects, write `{foo(){}}` `{async foo(){}}` instead of `{foo: () => {}}`.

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

only for component filenames, use pascal case.

use semantic classnames like `.button` `.prose` `.nav` `.nav_item` `.table` `.graph`.
when needed, have a second one to target specifically, such as `.button.sidebar_toggle`, `.prose.message_content`.

classnames are static.

for custom attrs, no `data-` prefix even if conflicting.
for boolean, write `foo={foo ? '' : null}`.

never write aria attrs.

# Localization

`import { text } from 'utility/text'; text('search_files')`

take current lang (default to `en.json`) on `source/localization/`.

never support other langs during active dev.
