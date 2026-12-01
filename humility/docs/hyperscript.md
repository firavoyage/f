# Web app libraries

render components w `h(component, props?, ...children)`. do not call directly (e.g. `h(button, { label })`, not `button({ label })`).

specifically, to reuse some layout within a component, or just to make it clearer by naming, you may define within closure and call directly (e.g. `function app(){ function sidebar(){return sidebar_open && h('sidebar', ...)} return h('app', sidebar(), workspace(), some_floating_panel(), toasts(), ...)}`). they are not considered components and thus no hooks allowed.

`h(tag, props?, ...children)` also accepts html tags, which can include classes (e.g. `h("button.foo.bar")`). when dot is absent, it's treated as class of div (i.e. prefer `h('panel')` over `h('div.panel')`). write `h('summary.')` when you need html tag wo classes.

`h('', ...children)` makes a fragment.

be simple and functional. avoid semantic html container tags like `section`. no aria attrs or role.

props for html tags are flexible. both `class` and `className` (or `classname`) are accepted, prefer `class`. style can be string or object. `onclick` and `onClick` are the same. `set_value` will bind onchange. false values will be omitted.

use `use_state`, `use_ref`, `use_effect`, `use_layout_effect`, `use_mount`, `forward(...refs): { current }` from `lib/web/react.ts`. `use_state` returns `[value, set_value]`, calling `set_value()` wo args behaves like `toggle_value()` for booleans. `set_value((value) => { do sth })` can mutate value directly wo return statement. `set_value(promise)` behaves as `promise.then set value`. use effect deps are automatically stringified. use effect can accept async fn.

you have `set_timeout` `set_interval` `listen(event, fn: (e: Event) => any, ref: any (element = ref.current ?? ref) = window)`. they will auto cleanup inside use effect as long as it's sync, or when you call them before the first await.

use `use_keyboard(key, handle, { when: bool | fn = true, prevent_default = true, stop_propagation = true } = {})` from `lib/web/use keyboard.ts`. when accepts fn. you should pass fn if it depends on real time state (e.g. `when: () => document.activeElement == ...`).

always run `use_sync_theme('system' | 'light' | 'dark')` and `use_window_active()` on the top inside `app` component.

all functions mentioned above are from `node_modules/lib/web`, exposed on global this.

