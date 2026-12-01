# React Hooks

use `use_state`, `use_ref`, `use_effect`, `use_layout_effect`, `use_mount`, `forward(...refs): { current }` from `lib/web/react.ts`. `use_state` returns `[value, set_value]`, calling `set_value()` wo args behaves like `toggle_value()` for booleans. `set_value((value) => { do sth })` can mutate value directly wo return statement. `set_value(promise)` behaves as `promise.then set value`. use effect deps are automatically stringified. effect fn can be async.

you have `set_timeout` `set_interval` `listen(event, fn: (e: Event) => any, ref: any = window){ element = ref.current ?? ref ... }`. they will auto cleanup inside sync effect (or before the first await in async effect).

use `use_keyboard(key, handle, { when: bool | fn = true, prevent_default = true, stop_propagation = true } = {})` from `lib/web/use keyboard.ts`. you should pass fn to when for real time state (e.g. `when: () => document.activeElement ...`).

always run `use_sync_theme('system' | 'light' | 'dark')` and `use_window_active()` on the top inside `App` component.

all functions mentioned above are from `node_modules/lib/web`, exposed on global this.
