# Hyperscript

render components w `h(component, props?, ...children)`. do not call directly (e.g. `h(button, { label })`, not `button({ label })`).

specifically, to reuse some layout within a component, or just to make it clearer by naming, you may define within closure and call directly (e.g. `function app(){ function sidebar(){return sidebar_open && h('sidebar', ...)} return h('app', sidebar(), workspace(), some_floating_panel(), toasts(), ...)}`). they are not considered components and thus no hooks allowed.

`h(tag, props?, ...children)` also accepts html tags, which can include classes (e.g. `h("button.foo.bar")`). when dot is absent, it's treated as class of div (i.e. prefer `h('panel')` over `h('div.panel')`). write `h('summary.')` when you need html tag wo classes.

`h('', ...children)` makes a fragment.

be simple and functional. avoid semantic html container tags like `section`. no aria attrs or role.

props for html tags are flexible. both `class` and `className` (or `classname`) are accepted, prefer `class`. style can be string or object. `onclick` and `onClick` are the same. `set_value` will bind onchange. false values will be omitted.
