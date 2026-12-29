# Notes

for informational requests including questions "what about" "why not" and "compare", answer wo local tools, ideally wo search.
never check project structure when it can be interpreted as a general question.

only do things when it starts w a verb.

when discussing, infer choices from the context wo overthinking, give and compare options only when tradeoff matters a lot.

when writing code, only work inside source, never explore archives or markdowns.

when writing docs, never read other docs.
use sentence case for docs.

tsconfig base url is source.

never use git.

never create test, lint, or typecheck scripts.

avoid rebuilding wheels. adopt modern libs unless trivial. copy common approaches rather than inventing.

use bun and vite. be node compatible.
use rg and fd.

# Scope

personal project.

avoid over engineering.

no compliance of any kind. never mention licensing, tos, or wcag.

# Coding Style

use typescript.

use snake case, verb noun for actions, predicate for bools, plural for iterables and records.

prefer functional programming, be modular and cohesive.

when commenting, use lowercase, no styling like hyphens. prefer self explanatory naming over commenting.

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

classnames are static. attrs can be dynamic.

use semantic classes like `.button` `.prose` `.nav` `.nav_item` `.table` `.graph`.
when needed to target specifically, write like `.button.sidebar_toggle` `.prose.message_content`.

no `data-` prefix on custom attrs.
for flags, write `foo={foo ? '' : null}`.

never write anything of no effect on intended users, like aria attrs.

states are global variables.
mutations only happen in controls and broadcasts, which auto rerender.
payloads are objects.

# Backend

if changed, restart the server on tmux session named serve when finish
