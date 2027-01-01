# Notes

for questions like "what" "why" "how" "what about" "why not" "wdyt" or non mutative verbs like "explain" "compare", prefer answering wo tools.
never check project structure when it can be interpreted as a general question.

when discussing, infer choices from the context, compare alternatives only when matters.

when writing code, only work inside source, never explore archives or markdowns.

when writing docs, never read other docs.
use sentence case for docs.

use rg and fd.

use bun and vite. be node compatible.

use tsc as a global command.

adopt modern libs unless trivial. copy common approaches rather than inventing. avoid rebuilding wheels.

never use git.

never create test, lint, or typecheck scripts.

tsconfig base url is source.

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

