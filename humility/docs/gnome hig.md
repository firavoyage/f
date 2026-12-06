# GNOME Human Interface Guidelines — Summary

Source: the GNOME HIG source tree (`source/`), version-controlled at
`gitlab.gnome.org/Teams/Websites/developer.gnome.org-hig` and published at
<https://developer.gnome.org/hig>. Written in reStructuredText, built with Sphinx.

The HIG is the primary design documentation for software built on the **GNOME
platform**, aimed at app designers and developers (and anyone wanting to learn
GNOME UX). It targets **GTK 4 + Libadwaita** and recent platform versions. It is
deliberately *not* a generic UX textbook, not exhaustive, and not prescriptive:
it documents the most important and common patterns so designers keep room to be
creative. Each page typically starts with a screenshot and ends with API
references (GTK 4 / Libadwaita).

Its four top-level sections are **Design Principles**, **Resources**,
**Guidelines**, **Patterns**, and **Reference**.

---

## 1. Design Principles

Design for **people** is the foundation: software should be inclusive across
abilities, cultures, and device form factors, requiring little specialist
knowledge. Three principles follow:

### Make it Simple
- The best apps do one thing and do it well.
- Resist making an app for all people in all situations; focus on one situation
  or experience.
- Don't overwhelm: use progressive disclosure and navigation structures to guide.
- Keep frequently used actions close at hand; less important actions further away.

### Reduce User Effort
- If something can be done automatically, do it automatically.
- Minimize the number of steps for a task.
- Reduce what people must remember (tabs, recently used lists, automatic
  suggestions).
- Keep text short and to the point.

### Be Considerate
- Anticipate and prevent mistakes.
- Allow destructive actions to be undone rather than always confirming.
- Respect people's time and attention; don't interrupt or distract unnecessarily.

---

## 2. Resources & Tooling

- **Color palette** — GIMP/Inkscape `.gpl` format, plus the reference table.
- **Design apps** (Flathub): Icon Library (find icons), Typography (text styles
  and special characters), App Icon Preview, Symbolic Preview, Color Palette.
- **Toolkit references**: Adwaita Demo (`adwaita-1-demo`, nightly flatpak) and
  GTK Inspector for inspecting any GTK app.
- **SVG templates**: app mockup template, app icon template.
- All GNOME design work is public and reusable (though not all of it is current).

---

## 3. Guidelines

Standard conventions applicable to all apps and patterns.

### 3.1 App Naming

Names communicate function and establish identity. Aim for:

- One or two simple nouns, related to the domain (e.g. *Celluloid*).
- Short (< 15 characters), easy to pronounce, easy to pair with an icon.
- **Header capitalization** (e.g. *Icon Preview*).

Avoid trademarks and other project names, a "G" prefix (*GMusic*), acronyms,
puns/inside jokes, non-standard punctuation/whitespace, and made-up words.

**Process:** brainstorm domain words → shortlist ~20 down to ~5 → check the web /
app stores / hosting sites for conflicts, discarding taken names → pick a winner
(considering uniqueness, sound, and character).

### 3.2 App Icons

Every app needs a unique icon; reusing an existing one is strongly discouraged.
The Icon Preview app supports the whole workflow.

- **Metaphor**: simple, recognizable, clearly related to the name. Good sources
  are physical objects tied to the function (speaker for music), older analog
  objects (cassette for podcasting), domain symbols (play triangle), or a
  stylized version of a distinctive UI. Avoid mascots/characters and style-bound
  logos.
- **Style**: simple and geometric; often drawable with basic shapes.
- **Size & shape**: drawn in 128×128 px but not filling it; follow the template;
  avoid extreme aspect ratios; align the bottom to the standard baseline.
- **Perspective**: not flat — combine "top" and a darker shaded "front" profile,
  usually no taller than 2 detail units / 4 nominal pixels.
- **Material & lighting**: skeuomorphic materials allowed but simple colors are
  preferred, based on the standard palette. Straight/flat surfaces get flat
  colors; gradients for curved surfaces. Avoid shadows if possible; if used, the
  light points straight down and shadows stay inside the silhouette (outer
  shadows are generated programmatically).
- **Detail**: define at 128×128 but expect viewing at 64×64 and down to 32×32, so
  keep detail minimal; follow the 2 px grid.
- **Symbolic variant**: each app also needs a symbolic icon (same metaphor),
  exported automatically by App Icon Preview.
- **Nightly variant**: recommended for nightly/beta builds so they're
  distinguishable; App Icon Preview can generate it.

### 3.3 Pointer & Touch

A pointing device is any device that manipulates a pointer (mouse, touchpad,
tablet, trackball, joystick); touchscreens fulfill the same role without a
visible pointer.

- Designs must work across the full range of pointing devices and physical
  abilities. Only apps with a specialist device (games, graphics tablets) may
  assume one, and that expectation must be communicated.
- **Design for low pointer accuracy**: large click targets; don't rely on
  device-specific buttons; avoid double-click and chording; don't reference
  specific devices in UI text ("move the mouse"); don't rely on hover to reveal
  actions/essential info.
- Everything possible with a pointer must also be possible with the **keyboard**.
- **Primary vs secondary action**: primary activates/opens/selects; secondary
  shows a context menu. Secondary actions must not be alternative actions (e.g.
  delete), only show a context menu if there are relevant items, and be keyboard
  accessible. Don't use the middle mouse button.
- **Scrolling/panning/zooming**:

  | Operation | Mouse | Touchpad | Touchscreen |
  |---|---|---|---|
  | Scroll | Scroll wheel | Two-finger drag | Single-finger drag |
  | Zoom | Ctrl+scroll | Pinch | Pinch |

  For views that pan rather than scroll:

  | Operation | Mouse | Touchpad | Touchscreen |
  |---|---|---|---|
  | Pan | Click+drag | Click+drag or tap-drag | Single-finger drag |
  | Zoom | Scroll wheel | Two-finger drag / pinch | Pinch |

- **Esc** cancels an in-progress pointer operation. Apps must avoid three- and
  four-finger gestures and top/bottom edge drags (reserved by the system);
  two-finger gestures and left/right edge drags are allowed.

### 3.4 Keyboard

Keyboard interaction is vital for accessibility and can be an efficient
alternative to the pointer. Every action doable with a pointer must be doable
with the keyboard; test the app with keyboard only.

**Shortcut keys (accelerators):**
- Use the standard GNOME shortcuts (see Reference) where relevant.
- Assign shortcuts to the most-used actions, but not everything.
- Prefer **Ctrl+letter**. **Shift+Ctrl+letter** reverses/extends a function
  (Ctrl+Z undo, Shift+Ctrl+Z redo).
- Make shortcuts mnemonic (Ctrl+E for edit).
- **Do not use Alt** (conflicts with access keys); **do not use Super** (reserved
  by the system). Avoid awkward one-handed reaches (some users use one hand).

**Access keys (mnemonics):** operate labelled controls with **Alt+letter**,
indicated by an underlined letter (shown while Alt is held). Aim to give every
labelled component an access key.
- Normally use the first letter, or the first letter of another label word, or a
  strongly associated letter (x in "Extra Large").
- Avoid "thin" letters (i, l) and letters with descenders (g, y).
- Assign to the most-used controls first; if the first letter is taken use an
  easy-to-remember consonant ("p" in "Replace"); use vowels only when no
  consonants remain.
- Remember access keys are translated, so conflicts can appear in other locales.

**Keyboard navigation:**
- Tab moves through elements in sequence; the focus order follows the widget
  tree and is usually logical, but must be tested.
- Play the alert sound when Tab fails to move focus (e.g. left arrow at start of
  a text field).
- Control labels should immediately precede their controls in focus order.
- Arrow keys should move directionally through the UI when possible.

**Standard navigation keys:** Tab / Shift+Tab (next/previous control),
Ctrl+Tab / Shift+Ctrl+Tab (next/previous when Tab has another function),
Return (activate), Space (toggle), F10 (primary/secondary menu),
Menu / Shift+F10 (context menu), Esc (close a transient container).

### 3.5 Writing Style

UI text should be easy to understand and quick to read.

- **General**: short and to the point (also reduces translation expansion), but
  never so short as to lose meaning. Neutral tone; avoid "you"/"my"; if ownership
  is needed prefer "your" ("Your Records").
- **Terminology**: use the words familiar to your users' domain, not underlying
  system terms (a medical app says "chart", not "patient record"). Use standard
  GNOME terms for UI parts ("pointer", "window"). The HIG is the reference.
- **Translations**: text is written in US English then translated, so keep
  sentences self-contained (don't split a sentence across controls) and avoid
  Latin abbreviations like "i.e."/"e.g." (hard to translate and to hear via
  screen readers) — use "for example".

**Capitalization:**
- **Header Capitalization** — for headings (header bars, tab/view titles) and
  short control labels (buttons, switches, menu items, tooltips). Capitalize all
  words of 4+ letters, verbs of any length, nouns of any length, the first and
  last word, and hyphenated words ("Self-Test", "Post-Install"). E.g. "Create a
  Document", "Find and Replace", "Document Cannot Be Found".
- **Sentence Capitalization** — for labels that form sentences or run on to other
  text (checkboxes, radio buttons, sliders, text entries, field and combobox
  labels) and body/explanatory text. Capitalize the first word and normally
  capitalized words. E.g. "The document cannot be found in this location".

**Heading style**: headings aren't complete sentences — omit auxiliary verbs and
articles ("Three Documents Updated"), typically header capitalization. A heading
may instead be written as an informal sentence, using sentence capitalization and
(retaining) bold ("File has changed on disk").

**Ellipses (…)**: add at the end of a label when further input or confirmation is
required before the action happens (*Save As…*, *Find…*, *Delete…*). Do **not**
add to *Properties* or *Preferences* (they name a window, not an action needing
confirmation).

**Periods**: generally no trailing period, even for complete sentences. Use
periods only to separate multiple sentences in a paragraph or in multi-paragraph
text.

### 3.6 Typography

- Use the platform default font (GNOME: **Adwaita Sans**, a variant of Inter).
- Never place text over graphical backgrounds/textures (kills contrast and
  hurts users with visual impairments).
- Minimize the number of sizes/weights: smaller/lighter for less important
  information, heavier/darker to attract attention. Avoid italic/oblique. Avoid
  all-caps. **Don't hard-code fonts/sizes** — use standard styles or relative
  sizes (hard-coding breaks accessibility features).

**Standard font styles** (GTK 4 only, not GTK 3):

| Style | CSS class | Use |
|---|---|---|
| Body | `body` | Default; control labels and descriptive UI text |
| Heading | `heading` | UI headings: window titles, group headings |
| Caption / Caption Heading | `caption` / `caption-heading` | Small sub-text |
| Title | `large-title` | Largest, rarely used (greeters/assistants) |
| Title 1–4 | `title-1`–`title-4` | Display headings, placeholder/welcome graphics |

**Unicode** (visit the Typography app to copy them):

| Usage | Wrong | Right | Character |
|---|---|---|---|
| Quotation | "quote" | "quote" | U+201C / U+201D |
| Multiplication | 1024x768 | 1024×768 | U+00D7 |
| Ellipsis | Introducing... | Introducing… | U+2026 |
| Apostrophe | user's | user's | U+2019 |
| Bullet | * One | • One | U+2022 |
| Range | June-July | June–July | U+2013 en dash |
| Units | 32GB | 32 GB | U+202F narrow no-break space |

### 3.7 UI Icons

GNOME UI icons use the **symbolic** style: simple, monochrome, drawn as 16×16 px
SVGs, usable at 32/64/128 px (avoid other sizes — fuzzy rendering). All or part
can be recolored programmatically. The other style is full-color, used mainly for
app icons and for large focal UI icons (e.g. file/folder icons).

- **Finding icons**: GTK's built-in symbolic set plus the Icon Dev Kit, both
  browsable in the Icon Library app. Reuse existing icons when possible.
- **When to use**: as a rule, identify a control with *either* a label *or* an
  icon, not both (exceptions: sidebars and view switchers). Icons are most often
  used on buttons and are preferable to labels *only if recognized* — the set of
  universally recognized icons is small (search, menu, forward, back, share) and
  set by convention. Domain-specific icons can work for specialist users. Some
  icons are only recognized as part of a set/pair (stop = plain square; remove =
  minus, meaningless without add). If users won't recognize it, use a text label.
- **Creating symbolic icons**: use Symbolic Preview. 16×16 nominal with margin;
  no perspective (orthogonal); 2 px strokes for main features (avoid 1 px);
  defined in monochrome then recolored. Communicate a single property per icon
  (rotate/tag/align, not "image" each time). Align shapes to the pixel grid.
  Ensure negative-space metaphors survive color inversion.

### 3.8 UI Styling

The GNOME visual style is **Adwaita**, with light and dark variants plus
per-widget style options.

- **Light & dark**: apps pick a default. Most should default to light; dark by
  default is recommended for apps showing rich visual content (images/video).
  Light-default apps should follow the system style setting so users can choose
  dark. A per-app preference (light / dark / follow system) is useful mainly for
  text editors and long-session apps. See `AdwStyleManager`.
- **High contrast**: test the app with high-contrast mode (system setting or GTK
  Inspector).
- **Built-in style options**: Libadwaita ships style classes for individual
  elements (e.g. suggested/destructive button styles); each pattern page covers
  its options.
- **Custom styling**: keep it minimal (less maintenance, fewer bugs, better
  accessibility/i18n). Prefer existing style classes and color variables, since
  they adapt to light/dark/high-contrast automatically; don't misuse them.
- **Accessibility**: never use color alone to convey information (also use shape,
  position, or text); avoid flashing/blinking elements. Test custom UI against
  the accessibility checks.

### 3.9 Navigation (guidelines)

Most apps need multiple views. The Navigation and Containers patterns cover the
options; this page is about assembling them.

- **Window-based navigation**: show views in one window (in place) or in
  secondary windows above it. The choice depends on content fit, container
  guidelines (avoid stacking secondary windows), and convention (Preferences,
  About). Generally **prefer multiple views inside one window** — it's smoother,
  especially for content central to the app.
- **Flat navigation**: a **view switcher** holds a small number of equivalent
  pages; **sidebars** handle too many pages for a switcher. These can be combined
  (switcher in a sidebar, or in a secondary window).
- **Hierarchical navigation**: a parent view links to sub-views (grid of images
  or a list); moving between them uses **browsing**. Good for an overview of many
  items (photos, settings summary).
- **Complex navigation**: combine flat top-level navigation with hierarchical
  navigation below for varied content.
- **Guidelines**: don't pack too much per view; each view has a clear focus; keep
  combinations standard; avoid deeply nested hierarchies (generally only one
  level of depth); support the standard navigation shortcuts.

### 3.10 Scaling & Adaptiveness

GNOME spans desktops, laptops, convertibles, and phones, and windows can be
resized or tiled. **Adaptive design** scales from narrow (phone/split-screen) to
very large desktop while preserving the same functionality.

- Follow GNOME structure/progressive-disclosure conventions; windows split into
  many small panes are hard to make adaptive.
- **Design from the most constrained environment up.** This avoids impossible
  layouts and focuses the interface.
- Use established patterns/widgets (view switchers, etc.) designed with
  adaptiveness in mind; list patterns scale well to narrow and wide widths.
- Containers should always feel the right width without manual resizing (sidebars
  neither excessively wide nor narrow). Use **breakpoints** to switch layouts
  (e.g. utility pane → bottom panel when narrow).
- Window resizing must be smooth and glitch-free; no jumping/disappearing
  widgets without animation.
- Hardware is dynamic: large screens can have touch, small screens can pair with
  keyboards.
- **Smallest sizes**: the smallest recommended GNOME desktop display is
  **1024×600 px** (supported by all apps); phone-form-factor apps scale to
  **360×294 px**.
- **Large sizes**: controls get distant, text lines too long, grids lost. Constrain
  content to a **maximum width** using visible containers (boxed lists) or
  invisible framing.

### 3.11 Accessibility

Accessibility is woven through the HIG; the Keyboard, Pointer & Touch, and UI
Styling pages are especially relevant. Good design and accessibility reinforce
each other.

- **Accessible names**: all interface elements need descriptive, short accessible
  names (read by screen readers). GTK provides defaults but they may need
  overriding with more helpful, app-specific text.
- **Test checklist** (also referenced from other pages):
  - **High-contrast mode** — everything renders correctly.
  - **Large text mode** — layout holds up; all labels readable.
  - **Keyboard navigation** — every part reachable and operable by keyboard;
    follows the navigation guidelines.
  - **Screen reader** — each element is read; names are accurate; usable with the
    display off.
  - **On-screen keyboard** — every text entry usable via the OSK.

---

## 4. Patterns

Patterns are the elements from which designs are assembled. Sometimes one widget
or API, sometimes several used together. Four categories: **Containers**,
**Navigation**, **Controls**, **Feedback**.

### 4.1 Containers

Primary containers (windows, header bars) and layout frameworks (boxed lists,
grid views, list/column views), plus popovers, utility panes, and
selection/edit modes.

#### Windows
- **Primary windows** host the main functionality and appear at launch. They're
  independent (closing one must not close others); an app may allow one or many
  (multiple is common in viewers/editors). All must be resizable, and default
  size should suit the content (large for documents/video, small for limited UI).
- **Secondary windows** hold supplemental controls/info (About, Preferences) and
  must belong to a primary window (closing the primary closes them). They may be
  app-wide or content-specific; typically modal to their parent (occasionally
  non-modal when they duplicate primary functionality). **Don't stack** secondary
  windows, they shouldn't exceed the parent, and keep their content limited.
- Windows close with **Ctrl+W**; modal windows also close on **Esc**. Apps that
  restore a view/content item should also restore the previous window size.

#### Header Bars
Span the top of a window; allow dragging, host window management, and hold app
controls. They typically include: buttons for main actions at the start (left),
a centered window heading (sometimes a view switcher), and menus at the end.

- Arrange controls on the three alignment points (left/center/right).
- Keep controls few — clarifies primary functionality and allows narrow widths.
- Update header bar content with view/mode changes; always leave blank space for
  dragging; give all **primary-window** header bar controls tooltips.
- **Button style**: buttons should appear without visible background/border where
  possible (automatic for icon-only, icon+label, and split buttons). Avoid
  label-only, suggested/destructive, and linked-style buttons in primary header
  bars — add icons to label-only buttons and use spacing instead of linked style
  (this doesn't apply to action dialogs, which may keep label-only buttons).
- **Grouping**: group related buttons (e.g. back/forward) with spacers rather than
  linked buttons; split buttons also group cleanly.

#### Popovers
Overlaid containers attached to a button, opened/closed by it. May hold content
lists, view options, tool palettes, etc.

- Don't mix too many control types; group same-type controls.
- Add a heading only if the purpose is ambiguous.
- *Close*/*Done* usually unnecessary.
- Keep them small (rule of thumb: < 1/3 of the parent window) and simple.
- **Esc** must close an open popover.

#### Utility Panes
Vertical side panels, similar to sidebars but different role/behavior: they show
additional controls/locations/info *relevant to the main view* (tool palette,
history, spell-check results, metadata).

- Left or right following the visual/functional hierarchy: left if it affects the
  main view, right if subordinate.
- Can be permanent or transient (user-toggled or feature-triggered).
- Unlike sidebars, they do **not** intersect the header bar.
- Must overlap the main view when there isn't width (use a flap widget).
- If togglable, assign **F9**.

#### Boxed Lists
Small, static lists of controls/info (preferences, recent documents). For large
or dynamic lists use list/column views.

- Organize semantically like menus; multiple lists can form sections with optional
  headings.
- Rows may be informational, control-bearing, or links (link rows get a trailing
  `go-next-symbolic` arrow).
- Prefer one control per row (max two); clicking the background triggers the
  control; controls are focusable but the row is not.
- Differentiate multiple text elements with size/weight/color; use symbolic
  icons; give lists min/max widths for adaptiveness.
- **Predefined rows**: switch, action, combo, entry, spin, property, expander
  rows.
- **Editable lists**: add via a top button or an add-button row at the end; put a
  remove button at each row's end. If reordering: add drag handles at the start
  and replace the remove button with a button menu ("move up", "move down",
  "remove" — move items are needed for accessibility).
- **Adding buttons**: pill buttons for a single action needing emphasis; otherwise
  button rows (title + start/end icons). Button row labels follow button
  guidance, including ellipses — but if the row opens a new view, replace the
  ellipsis with a trailing right arrow.

#### Grid Views
A grid of images (document browsers, background choosers).

- Prefer unique thumbnails; order by usefulness (often most-recent first).
- Style to minimize distraction and let content shine; outline cells only if
  shapes/appearance are irregular.
- A list-view option can show the same collection with more metadata.
- Test across expected window sizes; often give grids a maximum width.

#### List & Column Views
For very large or dynamic lists; column views add sortable columns/headers.
Share a data model with grid views, so they can offer an alternative view.

- Keep rows simple and regular (one or two elements); differentiate multiple text
  elements with size/weight; use symbolic icons; use a useful default order;
  enforce min/max widths.
- **Column sorting**: natural order = down arrow (alphabetical, smallest/first,
  earliest date, checked first); reverse = up arrow. Clicking an unsorted header
  sorts naturally (down arrow); clicking a naturally-sorted header reverses
  (up arrow).

#### Selection & Edit Modes
Both operate on a collection view and must be activated.

- **Selection mode** — for acting on multiple items at once (archive emails,
  select photos). Only worthwhile when intensive content management is common;
  otherwise individual actions (context menu) suffice. Use only when there are
  **at least three** actions; fewer means show one action permanently or use edit
  mode.
  - Normal mode: a check box appears over each item on hover; clicking selects it;
    secondary click / long-press also selects.
  - Active mode: clicking anywhere toggles selection; the header bar shows a
    cancel button and the count of selected items; an action bar shows available
    actions at the bottom.
- **Edit mode** — when there's a distinct editing task for the whole collection
  (e.g. editing a playlist) separate from the primary interaction. Not for when
  editing *is* the primary interaction (show controls by default). Use only for
  a small number of actions (two or three) that can comfortably overlay or sit
  beside items. Triggered by a dedicated edit button, cancelled by "done".

### 4.2 Navigation Patterns

#### Browsing
Changes what a view shows; users open views via items/links and return with Back.

- Back button standard position is **top-left** in LTR locales (important for
  recognition).
- Header bars update to reflect the current view (heading, controls,
  primary/secondary menu).
- Support the standard navigation shortcuts.

#### View Switchers
Switch between a small number of predefined equivalent views.

- Rule of thumb: **three to five** views; more suggests a sidebar.
- Label with header capitalization, nouns not verbs (*Albums*, *Updates*), similar
  lengths.
- For preferences, don't let one view's controls affect another's (undiscoverable
  dependencies).
- Buttons can indicate activity (e.g. new content).
- Switch to the bottom window edge when too narrow for the header bar
  (`ViewSwitcher` + `ViewSwitcherBar`).

#### Tabs
Mutable sets of content items (pages/documents/images), mainly in editors and
browsers.

- Icon and label only when both are necessary.
- Keep labels short; put the most useful part first (they get ellipsized).
- Tab bar may always show (tabs integral) or hide until there's more than one tab.
- Provide a per-tab context menu: *Move to New Window* if supported, *Close* last,
  plus *Duplicate*, *Pin*/*Unpin*, *Mute*, *Reload* where applicable. Avoid
  referring to left/right directions (wrong in RTL).
- Features: needs-attention indicator, pinning, clickable indicator icons (audio
  output/mute).
- **Shortcuts**: Ctrl+T (new), Ctrl+W (close), Ctrl+PageUp/PageDown (next/prev),
  Ctrl+Home/End (first/last), Ctrl+Tab (switch), Alt+1–9 (first nine tabs).

#### Sidebars
A vertical panel listing locations; clicking navigates. Similar to utility panes
but different role.

- Use when there are too many views for a view switcher, when navigating dynamic
  locations (messaging), or when frequent back-and-forth switching is common.
- Avoid for rich/immersive content (distraction from the content).
- Order by usefulness; dynamic lists often need recent items on top. Header bar
  controls affecting the list go above the list.
- Rows may have multiple text lines and images, but keep the important
  information and a clean appearance.

#### Search
Locating content by **filtering** (distinct from *find*, which moves to and
highlights content).

- Provide search when there are more items than can be easily displayed and they
  have a textual component. Don't rely on it exclusively — some users won't use
  it, so ensure items are findable without it.
- **Search bar** slides down from beneath the header bar; typically hidden until
  activated by: typing (type to search), **Ctrl+F**, or the toggling header bar
  search button. If search is very important it can be permanently visible
  elsewhere.
- **Results**: live update as content is entered; return quickly; show "No
  results" feedback; show results incrementally rather than waiting for
  completion.
- Search should be **global** (all views), tolerant of mistakes
  (fuzzy/approximate matching, suggestions), accept a broad range of matching
  terms (e.g. cities match by country/region), and order most-relevant first.

### 4.3 Controls

#### Buttons
- Header bar buttons follow the header-bar guidance.
- Outside header bars, use an icon **or** a label, not both.
- Use at most one or two button widths per window; equal width for adjacent
  buttons.
- No double-click or right-click actions; make invalid buttons insensitive rather
  than erroring; labels are short imperative verbs with header capitalization
  (*Save*, *Update*); consider localization width.
- **Toggle buttons**: two states (pushed/pop-out), good for binary modes/settings
  when space is limited (alternative to switches). Can be linked into a
  single-choice control for non-binary options with short labels, mainly in tight
  spaces (list rows, header bars); radio buttons may suit better when space
  allows.
- **Styles**:
  - *Suggested action* highlights an affirmative action / next step / call to
    action; *destructive action* warns of damaging consequences. **Each view may
    contain only one** suggested or destructive button.
  - *Pill* and *circular* change shape. Pill suits a text button in open space
    that's the view's primary action (rounder, more inviting target); circular
    suits several small buttons in close proximity.

#### Menus
Appear as primary, secondary, and context menus.

- **Items**: verbs for commands, adjectives for settings, header capitalization.
  May include checkboxes and radio buttons. Two logical opposites may share one
  item by relabeling (*Play*/*Pause*) — only for obvious opposites, not settings.
  Provide an access key for every item (reuse across different menus is okay,
  not within one).
- **Size & structure**: **three to twelve** items (**three to six** in submenus);
  order logically (importance, task order, frequency) — top/bottom are most
  noticeable; group similar items; single-item groups go at top/bottom or
  together; don't mix item types within a group; **never nest submenus**.
- **Primary menus**: for standard app-wide features. Use the
  `open-menu-symbolic` icon, placed at the end of the header bar (right in
  Western locales) with exceptions: if the window uses hierarchical navigation
  the primary menu shows only on the top-level view (use a secondary menu
  elsewhere); if there's a sidebar, place it above the sidebar list. Tooltip and
  accessibility label should call it "Main Menu".
  - **Standard items** (grouped at the end): Preferences, Keyboard Shortcuts,
    Help, **About App** (always included; includes the app name). Don't include
    *Close* or *Quit*.
- **Secondary menus**: in the header bar, for actions/settings of a particular
  view or content item; used with hierarchical navigation and sidebars; optional;
  shouldn't repeat primary-menu items like Preferences/About.

#### Switches
For features/settings/hardware with a clear on/off logic; analogous to real-world
controls.

- Generally preferred over checkboxes: larger target, fit modern layouts,
  action-oriented. Use only for clearly binary options — if the label can't
  communicate both states, use radio buttons.
- Label with nouns and header capitalization (*Automatic Location*,
  *Notifications*); give the label an access key.
- The background color can change independently of switch position to show a
  service switched on but not yet online (useful with delays). If disabled/
  unavailable, make the switch insensitive.

#### Checkboxes
For binary options/properties; switches are generally preferred but checkboxes
suit some cases.

- Labels use sentence capitalization (*Use custom font*); clearly indicate the
  effects of both states (*Show icons in menus*); if both states can't be made
  clear, use two radio buttons. **Avoid negative labels** (*Play alert sound*, not
  *Disable alert sound*).
- Clicking shouldn't change other controls' values (it may change their
  sensitivity/visibility). If it does affect sensitivity, place the checkbox
  immediately above the affected controls.
- **Mixed state**: for a property that's set for some selected items and unset
  for others. Clicking once checks all, twice unchecks all, three times returns
  to the mixed state (restoring each item's original value).

#### Radio Buttons
Choose one option from a set; each option is individually labelled (useful when
options aren't mutually exclusive, e.g. sort by author/date). Best for small
sets — longer sets suit drop-downs.

- One button in the set is selected at all times, except a mixed state when the
  property is present for some items and not others.
- Labels use sentence capitalization (*Single click to open*).

#### Drop-Down Lists
Select one item from a mutually exclusive set. Appropriate when the list is long,
the hidden options are obvious from the label and selected item, or space is tight
(header bars). Otherwise radio buttons may be better (they expose all options).

- **Never fewer than three items** — for two options use radio or toggle buttons.
- Label with sentence capitalization and an access key to focus the list.
- List items use sentence capitalization; give **every item** an access key,
  unique within the enclosing window/dialog (not just the menu).

#### Sliders
Quickly select a value from a range (seek, volume, image values).

- Use when the range is fixed and ordered, relative adjustment matters more than
  absolute value, real-time rate control is useful, and there are many values.
  If there's no fixed max/min, use a spin button instead.
- Provide **real-time feedback** while dragging.
- Follow placement conventions where they exist (e.g. horizontal seek bar at the
  bottom of a video player) — this alone can identify the slider; otherwise use a
  text label or icon.
- Mark significant values with text/tick marks when helpful (e.g. audio balance).
- For exact values, link a text field or spin button to the slider's value.

#### Spin Buttons
A text field for a range of numbers with increment/decrement buttons. Use only
when the exact numeric value is meaningful (otherwise a slider may be better).

- Sentence-capitalization label with an access key.
- Right-justify content unless locale convention differs (enables column
  comparison).
- May be linked with a slider only when both approximate control and exact values
  are useful, immediate feedback is possible, and real-time rate control is
  useful.

#### Text Fields
Single-line text entry/editing (search, messaging, forms, preferences; entry rows
are often preferable for forms/preferences).

- Need placeholder text or a label; placeholders are often preferred for elegant
  layouts, but use a label when the field's purpose isn't clear while it contains
  text.
- Labels use header capitalization with an access key. Placeholders can be phrased
  like labels, or as an instruction with ellipses ("Search for a city…").
- Size according to the likely content. Apply property/setting changes on Return
  or focus loss.
- Buttons/icons can be embedded (progress spinner, clear button) using the
  symbolic style.
- **Validation**: prefer positive feedback when valid over negative feedback while
  invalid; show feedback in real time rather than on focus loss.
- **Password fields**: use the dedicated control (hidden text with a reveal
  button) for sensitive text.
- **Automatic suggestions**: suggest text as the user types (reduces work and
  errors).
- **Tags/tokens**: for fields like email recipients; requires a custom
  implementation currently.

#### Overlaid Controls
Semi-transparent controls over window content; show fewer controls when the user
isn't interacting (classic: video player).

- Not for when they'd obscure relevant content (e.g. image editing controls that
  hide their own effect).
- Follow conventions (left/right browse buttons, player controls at the bottom).
- Show them when the pointer moves over the content or on touch tap.
- Can attach to the content/window edge or float freely.

### 4.4 Feedback

#### Notifications
System-shown messages about relevant events (finished downloads, new content,
received messages); useful while the user is in other apps. If a message is only
relevant while the sender app is in use, use a **toast** instead.

- Don't distract needlessly; question whether users need the notification. For
  high-volume apps (email/social), rate-limit (periodic summaries instead of one
  per message) and offer a way to disable/reduce them.
- Remove notifications that are no longer valid (revoked weather warning, read
  email).
- Never rely solely on notifications — the app window must independently convey
  the same information.
- **Elements**: app icon; **title** (short, header capitalization, understandable
  alone); optional **body** (one sentence, sentence capitalization); **default
  action** (on body click; dismisses and opens the relevant part of the app);
  **actions** (up to three buttons).
- **Actions**: only when often needed; related to the notification content; not a
  replacement for in-app controls (same actions must exist in windows); never
  duplicate the default action (an email notification doesn't need *Open*).

#### Toasts
Transient, user-dismissible popup banners with a label and sometimes a button.

- Typically shown in response to a user action; a common use is showing **Undo**
  after a destructive action. Best for individual events, not ongoing states
  (use banners) or messages that must be seen outside the app (use
  notifications).
- Short, simple title; include a button only if directly relevant and generally
  useful; position toward the bottom, horizontally centered, not over a specific
  area; titles use the informal heading style.

#### Banners
A strip along the top of a view with a title and optional button; communicate
**persistent states** (app offline, document read-only) or supplementary
location/content info.

- Don't auto-hide; not for events, one-time messages, or short-lived states (use
  notifications/toasts). Attention-grabbing by design — use only for important
  information.
- Single short title in the informal heading style; prefer precise factual
  statements over lengthy explanations ("Metered network ‒ automatic updates
  paused", "Unlock to change settings", "Working offline").

#### Dialogs
Present options/choices/information the user must respond to. Two types: **alert**
and **action**.

- **Alert dialogs** — a message/question with one to three response buttons; for
  when the user *must* see and respond. Disruptive, so consider alternatives.
  - *Confirmation dialogs* check that the user wants to proceed; two buttons
    (confirm/cancel). Destructive actions need either a confirmation dialog or an
    **undo** offer (usually a toast). Because people habitually click through
    confirmations, **undo is usually better** (non-interrupting, recoverable,
    more time to change their mind); without undo, use a confirmation.
  - *Error dialogs* present an error and usually one close button; avoid where
    possible (disruptive) — toasts suit simple non-critical errors.
- **Action dialogs** — options/information before an action (*Print*, *Save*).
  Since they obscure the parent and force a context switch, inline controls are
  often preferable (e.g. compose email in the primary window). They have a header
  bar, a heading, and two primary buttons (do/cancel). Label the affirmative
  button with a specific imperative verb (*Save*, *Print*), not *OK*/*Done*; make
  it insensitive until required options are chosen.
- **General**: never pop up a dialog unexpectedly (only in immediate response to a
  deliberate action); always give dialogs a parent (modal); set initial keyboard
  focus to the first expected component.
- **Buttons**: cancel always appears **before** the affirmative (left in LTR), so
  users see the cancel option first; bind **Return** to the affirmative unless
  irreversible/destructive/inconvenient (if no appropriate default, set none);
  bind **Esc** to cancel (single-button alerts may bind both Esc and Return to the
  same button).

#### Progress Bars
Indicate progress on a task, typically the proportion completed. Best for long
tasks (**over ~30 s**); shorter tasks suit spinners.

- The bar should indicate time remaining; ideally accurate. If estimated,
  overestimation can pause at 100% with "Almost done"; underestimation can skip
  ahead. If no estimate is possible, use **activity mode** (back-and-forth) —
  avoid it where possible, especially for long periods.
- **Progress text** should describe completion (e.g. "13 of 19 images rotated",
  "12.1 of 30 MB downloaded"). For long tasks, show time remaining (use "about"
  for estimates, e.g. "About 3 minutes left").
- **Task stages**: build a single composite estimate for the whole task; only
  communicate stages when relevant. If only part is estimable, activity mode can
  cover the rest, but minimize mode changes.
- **Subtasks** (simultaneous, e.g. parallel downloads): generally show a single
  combined progress bar; only show individual subtask bars if it's genuinely
  useful or pausing/stopping per subtask is needed.
- **Thin progress bars**: for background progress where text matters less; attach
  to the bottom of the header bar.
- Add pause/cancel for destructive or resource-intensive operations; show progress
  inline and close to the relevant content/controls. **Progress windows are not
  recommended** (unclear consequence of closing, obscure useful content).

#### Spinners
Indicate ongoing progress without proportion. Show progress whenever an operation
takes **more than ~3 s** (< 3 s needs none); use a progress bar if it's likely to
take **more than 30 s**.

- Don't show spinners for very short periods (brief animated elements distract);
  if duration varies, show the spinner only after a delay.
- Place near/within the related element; show only **one** at a time; a label may
  clarify the task; for long spinners a label can show percentage/time
  remaining/sub-task progress.

#### Placeholder Pages
Fill a view with an image, heading, and optional description when a view that
usually has content is empty. Two styles: **illustration** (colorful) and
**symbolic** (simple monochrome icon).

- Illustration style: mainly in the app's main view when empty, to avoid an
  awkward first-run empty state, provide guidance, set a positive tone, and
  build a relationship. Use only when the empty state is unavoidable.
- Symbolic style: elsewhere that's often empty (folders, albums, search results).
- Always include a heading communicating the empty state ("Empty Folder") and
  often a description ("Use the **+** button to add items"); controls for relevant
  actions are welcome (a place the suggested button style can fit).
- Onboarding illustrations should be rich/colorful with positive, upbeat text,
  possibly addressing the user directly. Symbolic placeholders should be subtle:
  default icon color and neutral text tone.

#### Tooltips
Additional information about controls (often icon buttons) or app content.

- **All primary-window header bar controls should have tooltips**; elsewhere use
  them only when really useful (full URL for a link, syntax-error info in a code
  editor). Keep usage minimal — they get in the way and aren't always accessible
  (touch). Never communicate essential information via tooltip.
- If one control in a container has a tooltip, **all** controls in it should.
- Short labels in **header capitalization** (e.g. "Recently Used Documents", not
  "Open recently used documents"). For labelled controls, avoid repeating the
  label; add useful supplementary info or rephrase (*Open…* → "Select a File").
- Standard labels: Back, Search (may specify content type, "Search Documents"),
  Main Menu, Menu (specify the item, "Document Menu"), New Tab, Bookmarks.

---

## 5. Reference

### 5.1 Standard Keyboard Shortcuts

Use these conventions for consistency across apps.

**Basic**

| Action | Shortcut | Description |
|---|---|---|
| Close | Ctrl+W | Closes the current tab or window |
| Quit | Ctrl+Q | Closes the app, all windows |
| Help | F1 | Opens Help on the app's page |
| Side Pane | F9 | Toggles utility pane visibility |
| Menu | F10 | Opens the primary/secondary menu |
| Keyboard Shortcuts | Ctrl+? | Opens the shortcuts dialog |
| Preferences | Ctrl+, | Opens the preferences window |

**Content & Files**

| Action | Shortcut | Description |
|---|---|---|
| New | Ctrl+N | New content item (sometimes new window/tab) |
| Open | Ctrl+O | Opens an existing item (file dialog) |
| Save | Ctrl+S | Saves the current item (may show Save As) |
| Save As | Shift+Ctrl+S | Saves with a new filename |
| Print | Ctrl+P | Prints and opens the print dialog |
| Print Preview | Shift+Ctrl+P | Shows a print preview |
| Send | Ctrl+M | Sends/shares the current item |
| Properties | Alt+Return | Shows properties for the current item |

**Editing**

| Action | Shortcut | Description |
|---|---|---|
| Undo | Ctrl+Z | Reverts the last action |
| Redo | Shift+Ctrl+Z | Reapplies a reverted action |
| Cut | Ctrl+X | Removes selection to clipboard |
| Copy | Ctrl+C | Copies selection |
| Paste | Ctrl+V | Inserts clipboard contents |
| Paste Special | Shift+Ctrl+V | Inserts a non-default clipboard version |
| Duplicate | Ctrl+U | Duplicates the selected object |
| Select All | Ctrl+A | Selects all in the focused control/view |
| Deselect All | Shift+Ctrl+A | Deselects all |
| Find | Ctrl+F | Shows/focuses find UI |
| Find Next | Ctrl+G | Next find result |
| Find Previous | Shift+Ctrl+G | Previous find result |
| Replace | Ctrl+H | Shows/focuses find and replace |

**View Options**

| Action | Shortcut | Description |
|---|---|---|
| Zoom In | Ctrl++ | Enlarges content |
| Zoom Out | Ctrl+- | Reduces content |
| Normal Size | Ctrl+0 | Resets zoom |
| Reload | Ctrl+R | Reloads the current view/content |

**Formatting**

| Action | Shortcut | Description |
|---|---|---|
| Bold | Ctrl+B | Toggles bold on the selection |
| Italic | Ctrl+I | Toggles italic |
| Underline | Ctrl+U | Toggles underline |

**Bookmarking**

| Action | Shortcut | Description |
|---|---|---|
| Add Bookmark | Ctrl+D | Bookmarks the current location |
| Edit Bookmarks | Ctrl+Alt+D | Opens the bookmark list |

**Navigation**

| Action | Shortcut | Description |
|---|---|---|
| Back | Alt+← | Previous location |
| Forward | Alt+→ | Next location in history |
| Up | Alt+↑ | Parent location |
| Home | Alt+Home | Starting location |
| Enter Location | Ctrl+L | Specify an address or URI |
| Previous Page | PageUp | Previous page |
| Next Page | PageDown | Next page |
| First Page | Ctrl+Home | First page |
| Last Page | Ctrl+End | Last page |

**Legacy system-reserved shortcuts (avoid in apps):** Alt+Tab / Shift+Alt+Tab
(window switching), Alt+Tab+` / Shift+Alt+Tab+` (focused app's windows), Alt+F4
(close window), Alt+F6 / Shift+Alt+F6 (focused app's next/previous window),
Alt+F7 (move window), Alt+F8 (resize window), Alt+F5 (unmaximize),
Ctrl+Alt+Tab / Shift+Ctrl+Alt+Tab (system areas), Alt+Space (window menu),
Ctrl+Alt+Delete (power off).

**Sections**: in the shortcuts dialog, categorize shortcuts into sections following
menu-bar conventions, except that general shortcuts go under "General" rather
than "File". Long sections can be subdivided with unnamed sections.

### 5.2 Color Palette

The GNOME palette is intended for **app icons and illustrations** (not general
UI chrome, which uses Adwaita's CSS variables). It has ten families of five
shades each, plus light/dark neutrals.

| Family | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Blue | `#99c1f1` | `#62a0ea` | `#3584e4` | `#1c71d8` | `#1a5fb4` |
| Green | `#8ff0a4` | `#57e389` | `#33d17a` | `#2ec27e` | `#26a269` |
| Yellow | `#f9f06b` | `#f8e45c` | `#f6d32d` | `#f5c211` | `#e5a50a` |
| Orange | `#ffbe6f` | `#ffa348` | `#ff7800` | `#e66100` | `#c64600` |
| Red | `#f66151` | `#ed333b` | `#e01b24` | `#c01c28` | `#a51d2d` |
| Purple | `#dc8add` | `#c061cb` | `#9141ac` | `#813e9c` | `#613583` |
| Brown | `#cdab8f` | `#b5835a` | `#986a44` | `#865e3c` | `#63452c` |

| Neutral | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Light | `#ffffff` | `#f6f5f4` | `#deddda` | `#c0bfbc` | `#9a9996` |
| Dark | `#77767b` | `#5e5c64` | `#3d3846` | `#241f31` | `#000000` |

Available via the Color Palette app, GIMP/Inkscape presets, or the `.gpl` file.

### 5.3 Backgrounds

Aimed at distributions creating GNOME wallpapers.

- **Size**: **4096×4096 px** recommended, covering high-res, ultrawide, and
  portrait displays.
- **Scaling & cropping**: GNOME uses the **"zoom"** method — scale to the display,
  keep aspect ratio, keep as much visible as possible, crop the rest. **Only the
  center is guaranteed** on all displays. System elements (top bar) are overlaid.
  Designs should avoid awkward crops; test across resolutions/orientations; an
  overlay image is provided for testing.
- **Lock screen**: the background appears blurred with UI (time/date, then a login
  prompt) overlaid. Designs should look good blurred (not muddy or overly
  diffuse), stay balanced, and not conflict with lock-screen UI.
- **Light & dark mode** (since GNOME 42): optional light/dark background variants
  selected by the UI style. Not every background needs both, but a good range
  should support dark mode. Treat the two variants as a pair and avoid a
  processed/artificial look. Link both files in the background XML definition.

---

## 6. At a Glance

- **Philosophy**: design for people; make it simple; reduce effort; be considerate.
- **Platform**: GTK 4 + Libadwaita, Adwaita light/dark styles, Adwaita Sans.
- **Adaptivity**: design small-up; smallest desktop 1024×600; phone 360×294;
  constrain large widths.
- **Input**: everything pointer-doable must be keyboard-doable; standard
  shortcuts; Alt mnemonics; avoid Super and 3/4-finger gestures.
- **Text**: short, neutral, translatable; header vs sentence capitalization;
  ellipses only when input is required; usually no periods.
- **Icons**: symbolic 16 px for UI; unique simple geometric app icons + symbolic
  and nightly variants.
- **Dialogs**: only on deliberate action, always modal; cancel before affirmative;
  prefer undo over confirmation.
- **Feedback**: spinners > 3 s, progress bars > 30 s; notifications for events
  while away, toasts for in-app transient feedback, banners for persistent state.
- **Accessibility**: accessible names everywhere; test high-contrast, large text,
  keyboard-only, screen reader, and on-screen keyboard.
