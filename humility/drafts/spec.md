spec

some details on current impl

# backend

action/path

all files are of yaml ext.

# text & labels

never use uppercase.

---

never show literal `:`.

e.g. for recents

```
    Recents [chevron-down] [kebab-vertical]
      [kebab-vertical]
        group by folder >
          none
          project # only top level folder
          folder # full folder hierarchy
        sort by last activity >
          name
          date created
          last activity
      folder...
        thread...
```

group by text-surface.
folder text-surface-low.

all chevrons have real meaning and work normally.

---

all text must be `text(...)`.

no raw text.

# icons

remove codicons name -> path mapping.

use iconify. use simplest online approach.

files icon has some viewbox cropping issues. it might be metadata issue and would be auto fixed if you use iconify.

---

use icons exactly as on features. read carefully.

never use `[pin]`.

use `[pinned]` to mean "click to pin". and `[unpin]` to mean "click to unpin".

# links component

never use `href #`.

if it has no url, it's not `<a>`.

it it has, make it right. click wo modifier will be handled as spa. ctrl shift alt click work normally.

# select component

never use mouse position. use relative.

never block scrolling or handle specifically.

handle everything properly manually as described on features.

---

on visual, 

select should have py 1.5 and no px. items inside stretch fully.

# multiselect

for example on toolset, `[check] write` or `[whitespace] write`

no weird circle.

# sidebar

all links bg stretch fully.

they should have conceptual whitespace and applied as padding on the right component.

