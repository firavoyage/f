# Notes

for questions like "what" "why" "how" "what about" "why not" "wdyt" or non mutative verbs like "explain" "compare", prefer answering wo tools.
never check project structure when it can be interpreted as a general question.

when discussing, infer choices from the context, compare alternatives only when matters.

when writing code, only work inside source, never explore archives or markdowns.

when writing docs, never read other docs.
use sentence case for docs.

use rg and fd. never grep and find.

prefer read tool over cat.

use bun and vite. be node compatible.

use tsc as a global command.

adopt modern libs unless trivial. copy common approaches rather than inventing. avoid rebuilding wheels.

never use git.

never create test, lint, or typecheck scripts.
never run smoke tests.

treat debugging, such as logging or playwright, as last resort. prefer reasoning and write direct fix. be very confident about your capability.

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
never call controls in component body or effects of its mutation as deps.

on the network there are actions and broadcasts.
actions involve request and response. generally non mutative actions receive meaningful response and mutative ones receive a result, commonly just void. on backend, actions trigger broadcasts rather than mutating states directly.
broadcasts apply state transitions and can be heard everywhere, clients, connected remotes, and the server itself. they handle in different ways and ignore when irrelevant.
payloads are objects.

# Backend

if changed, restart the server on tmux session named serve when finish
