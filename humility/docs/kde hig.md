# KDE Human Interface Guidelines — Summary

Source: the KDE HIG pages under `content/hig/` of the develop-kde-org Hugo site.

The KDE HIG is a *what* and *why* document, not an implementation manual: it covers design
philosophy, common workflows, standard UI conventions, and platform integration. It is a
living document that can be safely broken once you understand the rules. Its central
principle:

> **Simple by default, powerful when needed.**

---

## 1. What makes a KDE app a KDE app?

Three characteristics define a KDE app:

- **Guided common workflows** — make the 80% common use case simple and obvious; give
  casual users guidance and feedback appropriate for non-experts.
- **Customization supports diversity** — the *primary* goal of settings is to support
  diverse workflows/preferences; satisfying aesthetic tastes is *secondary*.
- **Not afraid to grow** — apps are not limited to being small and single-purpose; within
  their domain they evolve to serve experts via powerful features and user-driven
  extensibility.

Target users range from basic to expert. Users are expected to know common patterns
(windows, buttons, menus, lists, tabs) and to search for non-visible data. Don't be afraid
to pick your users; deprioritize those below the baseline.

**Technologies.** All KDE apps use Qt + KDE Frameworks with either:

- **QtWidgets** — original GUI toolkit; best for traditional desktop apps with complex UIs
  (e.g. KDevelop). Layout via KXmlGui; sidebars via `QDockWidget`; hamburger menu via
  `KHamburgerMenu`.
- **QtQuick + Kirigami** — the modern, recommended way; hardware-accelerated, declarative,
  better animation/touch/gesture support. Kirigami is KDE's convergent toolkit extending
  QtQuick with HIG-conformant, form-factor-adaptive controls.

KDE recommends QtQuick + Kirigami for new apps; HIG code examples mostly use it, but
principles apply to both.

---

## 2. Simple by default

Focus on the core experience for new users using defaults. Future experts start as novices.

### Be welcoming, not demanding or baffling
- Show something actionable at launch; guide the user through the primary flow.
- Content creation apps: show a blank canvas if obvious how to add content; otherwise
  prompt a tutorial/wizard for complex domains (circuit design, 3D modeling).
- Content consumption apps: show a placeholder to open files / point to a folder; show
  recent content if no privacy concerns.
- Service front-ends (chat/email): placeholder introducing the service, prompt to log in,
  remember credentials with **KWallet**, auto-login thereafter.
- Utility apps: show the primary function simply, no forcing configuration.
- Use `Kirigami.PlaceholderMessage` with icon, explanation, and a
  `helpfulAction` button in empty views.
- For unfamiliar apps/features, add a sentence or two of explanation.
- Only use a first-run wizard for (a) mandatory unskippable setup, or (b) an optional
  skippable teaching tool. Never for optional preferences; never for simple/medium apps.

### Optimize common workflows
Anticipate the next step. Examples: preselect the last-used device (skip if only one);
pre-populate "To:" from clipboard email address; allow inline rename instead of a modal.

### Show the most important UI elements
Don't bombard users with irrelevant controls or button overload. Reduce complexity without
reducing functionality: condense buttons into menus, group features onto separate pages,
use `Kirigami.Page.actions` + Context Drawers, or `KHamburgerMenu`. Keep important
functionality visible by default; anything only reachable via menus, hover controls,
shortcuts, or gestures must be low importance.

### Optimize launch time and UI responsiveness
Be fast. Show a progress indicator for tasks over a second. Indeterminate → BusyIndicator;
determinate/variable → `Kirigami.LoadingPlaceholder`. Prefer determinate when remaining
count/time is known (jargon acceptable there, aids debugging); otherwise indeterminate.

### Be consistent
New users rely on consistent visual cues. Avoid custom styling; minimize custom components.
Adhere to standards:
- Colors: `Kirigami.Theme`
- Icon sizes: `Kirigami.Units.iconSizes`
- Spacing: `smallSpacing`, `mediumSpacing`, `largeSpacing`
- Animation durations: `veryShortDuration`, `shortDuration`, `longDuration`,
  `veryLongDuration`

### Use sensible defaults
Optimize defaults for newcomers. Main window must be large enough to show labels/controls
without elision. Don't keep running in the System Tray when closed. Integrate with other
DEs, but never sacrifice Plasma fidelity where the two conflict.

### Maximize safety
Guide good decisions; prevent/warn about bad ones. The easier something is to remove, the
easier to restore. Hide destructive features in menus/sub-pages or use confirmation dialogs.
Move files to trash, don't delete immediately. Offer undo for non-trivial removals; use
*deferred deletion* (postpone the real delete until after the undo option is dismissed).
Keep undo dismissable and non-modal: `showPassiveNotification` (auto-dismisses, fine when
losing undo isn't catastrophic) vs `Kirigami.InlineMessage` (persistent, for truly
destructive actions like file deletion). Use standard destructive-action iconography.

### Remember history
Always remember window size/position (X11). Where sensible, remember active view, open
files, scroll positions — especially project-based apps and file-based apps used across
sessions. Don't do this for small utilities (video players, PDF viewers); instead show
recent files via **KRecentDocument**. Manually register files opened via non-standard paths.

---

## 3. Powerful when needed

Not a hard requirement — remember "when needed."

### Customization increases reach
Primary purpose of settings is usability for diverse workflows. The best settings let
users switch between multiple *valid* behaviors/workflows. Settings that merely
enable/disable a feature are warning signs of sloppy design. Visual customization is
secondary; defer to platform theming. Don't use customization to avoid design decisions,
work around bugs, or "because KDE." The more settings, the more frustrated users become
when the one they want is missing. Don't override platform settings — except on non-Plasma
platforms lacking a global setting, where an app-specific setting is acceptable. Build
config pages with `Kirigami.FormLayout`. Apply saved settings immediately (no restart).

### Accelerators for experts
Implement keyboard shortcuts and context menus, but treat them as *accelerators* — never
the only access to functionality. Primary workflows must be visible by default. Assign
shortcuts to every action, or make them user-assignable; use `KStandardShortcut` for
standard actions. Only two-finger touchpad/touchscreen gestures (3–4 finger gestures
conflict with the system). Don't use `Meta` for app shortcuts (reserved for global).

### User-driven extensibility
Apps should be modular with plugin-provided functionality. Use **KNewStuff** to fetch
third-party content from the KDE Store or any OCS server. If you build a custom downloader
UI, warn users this content is an unvetted "digital Wild West."

### Avoid "Basic"/"Advanced" settings pages
The word "Advanced" communicates nothing. Prefer **progressive disclosure**: present a
simplified form, with optional details on sub-pages/windows/collapsed views. (Example:
System Settings' Colors page — accent color + scheme grid, with per-scheme editing in a
separate window.)

---

## 4. Layout and navigation

### Positioning
Users read layouts in their language's reading order; top-leading is most attended to,
bottom-trailing is last. Exception: mobile phone bottom toolbars for thumb reachability.
Group related items by reducing internal spacing and increasing spacing between groups;
ensure visual grouping matches logical grouping.

### Spacings and sizes (Kirigami units)
| Item | Value |
|---|---|
| Title ↔ subtitle text | 0 |
| Title/subtitle group ↔ content below | `smallSpacing` |
| Directly related items / logically grouped controls | `smallSpacing` |
| Groups of controls or text | `largeSpacing` |
| Items in a toolbar | `mediumSpacing` |
| Window/page edge ↔ frameless container views | 0 |
| Window/page edge ↔ other UI | `largeSpacing` |
| Rounded element corner radius | `cornerRadius` |
| Fixed-size elements (default/min window sizes) | `gridUnit` (18px) × N |
| Icons in menu items & raised buttons | `IconSizes.small` |
| Icons in flat/toolbar buttons & list items w/o subtitles | `IconSizes.smallMedium` |
| Icons in list items with subtitles | `IconSizes.medium` |

### Common layouts and responsiveness
Elements must adapt fluidly to screen sizes/shapes (even resized desktop windows):

| Item | Desktop/widescreen | Mobile/narrow |
|---|---|---|
| Toolbar | Above content | Below content |
| Sidebar | Leading content | On demand (leading), or first page in stack |
| Contextual preview/tool view | Trailing content | On demand (trailing) |
| Menubar | Above toolbar | Hamburger on toolbar |
| Navigation tab bar | Above content | Below content |
| Status bar | Below content | Omitted |

`Kirigami.GlobalDrawer` works as a convergent sidebar (`modal: false` keeps it always
visible on desktop; pull-out on mobile). `Kirigami.ContextDrawer` is the per-page
equivalent. Tablet mode via `Kirigami.Settings.tabletMode`; mobile via
`Kirigami.Settings.isMobile` (test with `QT_QUICK_CONTROLS_MOBILE=1`). Laptop extras:
pixel-by-pixel touchpad scrolling; shortcuts using modifiers + alphanumerics, never
function keys alone.

### Menus
Small/focused apps may need no menu structure. Small/medium apps commonly use a
**hamburger menu** (`application-menu` icon): static, globally scoped, irrelevant items
disabled (not hidden). Don't put "Quit"/"Minimize" there. Keep it to ~15 items or fewer;
beyond that, use a real **menubar** between titlebar and toolbar (shows all possible
actions, disabled when irrelevant).

### Navigation
Minimize navigation as a chore; the best navigational flow is nonexistent. Linear
step-by-step workflows → Kirigami `PageStack` with breadcrumbs + back/forward buttons.
Multiple non-linear destinations → dedicated control: `Kirigami.NavigationTabBar` for
≤5 destinations, otherwise `Kirigami.GlobalDrawer`. Always represent the launch view as
the first item.

### Tools and functionality
Page-specific controls that can't go in the main toolbar → secondary toolbar under it.
**Contextual Toolviews** show previews/info/tools for the content area; show these *in
addition to* global navigation (exception: when navigation is itself contextual, integrate
into a tabbed sidebar).

### Right-to-left languages
Layouts reverse for Arabic/Hebrew. Anchor-based positioning and Qt Layouts reverse
automatically, but verify manually (test with `LANGUAGE=ar_AR [app]`). Reverse text
alignment; manually reverse custom directionality controls (star ratings, styled sliders).
Use `-rtl`-suffixed icons for direction/layout/text icons. **Don't mirror images.**

---

## 5. Displaying content

Maximize space for the main content area; avoid unnecessary frames/spacing/padding.

### Lists and grids
Use `QtQuick.ListView` or `QtQuick.GridView`. Lists scan faster and handle long text
better (superior for textual content; use alternating backgrounds for items with
subtitles/right-side extras). Grids use space better when wide/large-item/scrolling is
undesirable (superior for visual content). Let the user pick, or auto-switch by width.
Implement items via standard QtQuick.Controls Delegates (inherit KDE styling); else
pre-made Kirigami Delegates; else override `ItemDelegate.contentItem`. Add-content controls
→ `Kirigami.Actions` on `Kirigami.InlineViewHeader`. Remove controls → inline on items,
visible (not hover). Use bold for the selected/actively-used item.

### Page vs Dialog vs OverlaySheet
- Full/near-full window content → push a new Page on the stack.
- Auxiliary read-only narrow scrollable content → `Kirigami.OverlaySheet` (not for input,
  not if never tall enough to scroll).
- Everything else, incl. input → `Kirigami.Dialog` classes.
- Whenever overlaying a popup/dialog, add a contrasting outline (dark schemes can blend).

### Tabbed views
Two categories:
- **Mutable** (`QtQuick.Controls.TabBar`) — documents/editable views. Characteristics: tab
  bar above content; re-orderable; spans width; visible close buttons.
- **Immutable** (`Kirigami.NavigationTabBar`) — settings / Contextual Toolview pages; above
  or below the view; every page has unique controls/content.

Both: hide the tab bar with only one tab; implement standard shortcuts
(`KStandardShortcut`). Scaling: desktop poor beyond 4–5 tabs; mobile beyond 2.

### Tables and tree views
Use `QtQuick.TableView` for 3+ data pieces per item where quick comparison makes sense,
one column each. Only two columns, or sorting/reversing makes no sense → use a list.
Minimize tree views (confusing; avoid >1 nesting level) → prefer a list with collapsible
sections. Only use trees for technical users where content is inherently tree-like.

### Inline help and tooltips
- Brief sentence important to understand → inline below the control.
- Up to two sentences describing a whole page → inline at top of page.
- No space (e.g. menu item) → tooltip.
- Never put truly important text in a hover tooltip (unusable for touch, missed by mouse).
- Longer/important → `Kirigami.ContextualHelpButton`/`KContextualHelpButton`, or a
  collapsed "Details"/"Show More" section.
- A well-designed low/medium-complexity app needs no written documentation; manual only
  acceptable for highly technical professional apps (video editing, image manipulation,
  CAD), and even then try to make the app self-explanatory first.
- QtWidgets: `setToolTip()` for short, `setWhatsThis()` for detailed help; make it
  discoverable with `KXmlGui::KToolTipHelper`.

---

## 6. Getting input

### Initiating actions
- `ToolButton` — on a toolbar (header/footer) or a window/page/scrollable view.
- `RoundButton` — floating over scrollable content (esp. image views); never has text, so
  choose an unambiguous icon.
- `Button` — all other cases.

Follow standard labeling guidelines.

### Two obvious states (`Switch` vs `CheckBox`)
Don't change label/icon on state change. Use `Switch` for instant-apply controls;
otherwise `CheckBox` (takes effect on OK/Apply). Avoid checkable buttons (`checkable:
true`) — checkability isn't obvious. If unavoidable, treat as a checkbox that looks like a
button. Alternatively use a normal button whose text/icon change with state.

### Non-obvious states (`RadioButton` vs `ComboBox`)
- ≤3 options with short text, ample vertical space → RadioButtons.
- Up to 10 items, or limited vertical space → ComboBox.
- >10 options → scrollable list view.

Always order logically (alphabetical fallback).

### Gross vs fine input
- `Slider` — fast interaction over precision.
- `SpinBox` — precision over speed.
- Both important at different times → Slider with a trailing SpinBox.

### Text input
Only use a text field when no auto-validating control exists — so **you must validate
yourself**. Invalid → `Kirigami.InlineMessage` + disable confirm/send. Add auto-complete
where possible. Pre-made fields: `Kirigami.ActionTextField` (trailing inline actions, e.g.
clear), `Kirigami.SearchField`, `Kirigami.PasswordField`.

### Interrupting with dialogs
Dialogs are annoying; minimize them (many users click through unread). Only interrupt for:
(a) an immediate decision needed before normal operation continues, or (b) progress for a
task that must complete first. Otherwise request input/display info inline non-modally.
- File open/save → `QtQuick.Dialogs.FileDialog` with appropriate `fileMode`; never a custom
  file chooser.
- Other input → Kirigami dialogs: `PromptDialog` for do-it/don't-do-it and (with a
  `TextField`) for text; `MenuDialog` to choose from actions.
- Never show more than one dialog at a time; never create dialogs from dialogs.

### Signaling interactivity
Breeze signals interactivity primarily through hover effects (background/outline color).
Use standard controls; if custom, override `contentItem` to keep standard interactivity/
styling; if impossible, re-implement hover effects. Pointing-finger cursor only for
clickable URLs; underlined web-style links only for URLs, never internal navigation.

---

## 7. Communicating status changes

Minimize status messages. Indicate success by changing something on screen, not a "Task
completed" message (exception: long-running tasks the user may have forgotten).

### Errors and failures
Prevent errors first: structured input fields, validate before entry, auto-recover from
internal failures. Preference order for expressing errors:
1. None — error made impossible or auto-recovered (always preferred)
2. What went wrong + a "Fix it" action (when the fix isn't universally desirable / has
   consequences)
3. What went wrong + how to proceed (when no "Fix it" is feasible)
4. Only a description (never)
5. Only technical gibberish (never ever)
6. Silent failure (never ever ever)

**All error messages must be actionable.** Plain language; don't assume knowledge — link to
support forums/bug trackers where relevant. Attribute third-party/service failures clearly;
never let users blame your app for external problems.

### Color
Use color strategically; don't overdo it. Don't rely on color alone — add icons/shapes/text.
- Highlighted/checked/benign (blue): `HighlightedTextColor`, `HighlightColor`
- Warning/non-default (orange): `NeutralTextColor`, `NeutralBackgroundColor`
- Error/dangerous (red): `NegativeTextColor`, `NegativeBackgroundColor`

### In-app notifications
Avoid system notifications when the main window is foreground. Instead:
- Low importance → `showPassiveNotification`
- Needs attention without interrupting → `Kirigami.InlineMessage`
  (`position: InlineMessage.Position.Header` for page/app scope)

### System notifications
Send when the app is in the background and needs to report actionable events (job
progress, incoming communications, hardware issues). Set urgency (Low/Normal/Critical);
strongly consider not sending Low at all. Use `setFlags()` for the persistent flag on
normal-priority-but-not-critical notifications; Critical stays until dismissed. Use
sparingly; never for expected/ignorable events (use an OSD for user-initiated Plasma
system changes). Never advertise features or solicit promotion.

### On-screen displays (OSDs)
Lightweight feedback that a user-initiated system action took effect, and the new state
(e.g. volume, brightness, network/Bluetooth connection, audio device switch, time zone
change). OSDs are for Plasma components only — windowed apps use in-app or system
notifications instead. Don't show an OSD for an automatic, unexpected action.

### Task Manager badges and progress bars
For infrequent long-running tasks, show completion percentage via
`QGuiApplication::setBadgeNumber()` — only for user-initiated jobs. Badges can also show a
count (unread messages/open tasks) via the same D-Bus interface; include only actionable
tasks.

### System Tray icons
Generally annoying; users expect apps to quit when closed. Prefer deeper integration
(Task Manager badges for counts, progress bars/notifications for job progress, system
notifications for messages/status). If the app is primarily a background service, consider
a **Plasma Widget** instead. Tray icons are a last resort; implement them opt-in (not
opt-out) and only when there's abnormal status and no window is shown.

---

## 8. Text and labels

### General
- As short as possible without losing meaning/precision; front-load key info; plain
  language (prefer "folder" over "directory"); neutral informative tone; use "Delete" for
  on-disk file removal; don't overuse bold.
- Use `Label` for normal text, `Kirigami.Heading` for headers. Don't use `QtQuick.Text`
  directly (ignores system font settings).
- Manually assign accelerators only for buttons, radio buttons, checkboxes, switches
  (auto-generated elsewhere).
- Icons-only buttons: still set `text` for screen readers; hide via `display: IconOnly`;
  add a `Tooltip` for mouse/touch users.
- Use `KStandardActions` for standard actions (automatic text).

### Capitalization and punctuation
Sentence case when text ends with a period/colon, is clearly a sentence, is a
subtitle/tooltip/transient status/placeholder label, or labels a radio button/checkbox/
combobox item or precedes a control (`Kirigami.FormData.label`). Otherwise title case.
Title case for proper nouns ("the Internet", "Plasma Widgets"). Serial (Oxford) comma for
3+ items. Spaces around em-dashes.

### Mood and tone
Use imperative mood for instructions/labels — begin with an action verb:
- Bad "Yes" → Good "Apply"; Bad "Info" → Good "Show Info"; Bad "Maximum Volume Raising" →
  Good "Raise Maximum Volume".
Use positive phrasing (describe what an enabled control does, not what a disabled one
won't). Phrase longer text impersonally; avoid "you" in instructions (sounds accusatory):
- Bad "You are not authorized to access the file." → Good "Missing authorization to access
  the file."
- Bad "Are you sure you want to permanently delete all items from the Trash?" → Good
  "Permanently delete all items from the Trash?"

### Word ordering and length
Front-load important words. Anything longer than "Configure Keyboard Shortcuts" in an
interactive control is too long. Multi-sentence text: ≤85 characters per line (~450px);
if that causes excessive whitespace, restructure or move to a
`ContextualHelpButton`/`KContextualHelpButton`. Omit the subject when context is clear
("Re-Assign Key Binding to this Action" → "Re-Assign Shortcut"). Relocate a shared verb
into an introductory label if it shortens labels; when doing so, always set
`Accessible.name` to the full text (with verb + subject) — screen readers can't see
context. Don't do this for static labels.

### Acronyms
Avoid; use human-readable words (PC → "System"/"computer", OS → "Operating system", URL →
"Link", RAM → "Memory"). Only use an acronym if displaying the term repeatedly and you can
explain it on first sight. Exceptions: universally-known acronyms ("USB") or highly
technical software. Capitalize all letters in acronyms.

### Ellipses
End an action label with an ellipsis if it always requires more input before completing
(e.g. opens a dialog). Use the real `…` (U+2026), not three periods. For buttons opening a
pop-up menu, use a downward arrow instead of an ellipsis.

### Window titles
Distinctive, brief, descriptive; short but unique; no vendor/version. Bad: "AppName 5.3.9
..." / "Main Window". Good: "Inbox — `konqi@kde.org`" / "Stairway To Heaven, by Led
Zeppelin". Avoid file paths; in tab apps disambiguate identically-named files by parent
folder only (`CMakeLists.txt — library` / `CMakeLists.txt — app`). Dialog titles start
with an imperative verb and echo the originating button/menu label ("Save…" → "Save File";
"Properties" → "Properties for [file name]").

### Placeholders
Used in empty text fields and empty views, both to tell users how to put content in.
Empty views → `Kirigami.PlaceholderMessage`. Empty text fields: with an explanatory left
label → an example of expected input (omit if not relevant); otherwise a very short
imperative sentence ("Search", "Enter file name"). Don't end with an ellipsis. Search
fields → `Kirigami.SearchField` (standard placeholder included).

### Translation
Most users aren't English speakers. Leave room for strings to grow ≥50%. Respect system
locale for units/dates/times. Follow the **ki18n** guidelines. Use `i18nc()` for
translation context and semantic markup (**KUIT**) instead of HTML; use `i18ncp()` for
number-dependent text (plural handling). Test RTL with `LANGUAGE=ar_AR [app]`. Avoid
memes/culture-specific references.

### Brand names
Catchy, memorable, fun; avoid negative language. Single word, preferably related to
purpose (even tangentially). Don't just prepend "K" — a K inside is fine, or replace C
with K (Falkon, DigiKam), but don't force it; not all KDE names include a K (Dolphin,
Plasma, NeoChat). Avoid generic common words ("Files", "Photos") — diluted identity,
harder to search/find, conflicts with similarly-named GNOME apps. Describe Plasma features
with user-friendly terminology, not internal codenames ("Powerdevil" → "Power Management";
"KWin Scripts" → "Window Management Plug-Ins").

### Symbols
Use proper Unicode rather than handmade approximations — nicer, translatable,
screen-reader-friendly:
- `…` (U+2026) not `...`
- `→` (U+2192) not `->`
- `÷` (U+00F7), `×` (U+00D7), `−` (U+2212) in math; ` × ` (U+00D7) for dimensions
  (`1920 × 1080`)
- `“ ”` (U+201C/U+201D) quotes; `’` (U+2019) apostrophes
- `–` (U+2013) date ranges (`2020–2024`); ` — ` (U+2014) interjections; `‒` (U+2012)
  number values
- `&` (U+0026) to join exactly two items ("Input & Output")
- `©` `™` `®` instead of `(C)` `TM` `(R)`

Use **KCharSelect** to find symbols; look up the dedicated Unicode symbol first.

### Units
Prefer whole words unless space is extremely limited (graph legends, tables). Bad:
`200msec`; Good: `200 ms`; Better: `200 milliseconds`. Follow SI / US customary
abbreviation lists.

---

## 9. Icons

KDE apps respect FreeDesktop **icon theme** and **icon naming** specs and use themable
icons. The **Breeze** theme is the reference; ensure the app looks perfect with Breeze.
Browse icons via **Icon Explorer** (in `plasma-sdk`). Request missing icons from KDE's
Visual Design Group via bugs.kde.org (product Breeze, component Icons).

### Universal vs specific icons
- Universal = base shape with broad meaning; specific = multiple shapes/emblems narrowing
  meaning. Prefer universal (faster to parse) except:
  - Icon has a text label → universal
  - Context/container makes target obvious → universal
  - Sharing a toolbar/menu with items that would share the same universal icon → specific

### Icons for destructive actions
Destroy content → red / red-element icons:
- Red trash can `edit-delete` — deletes files / destroys user-created content
- Red X `edit-delete-remove` — removes abstract/standard items, restorable later
- More specific deletion icons (e.g. `delete-comment`) only per universal-vs-specific rules
- Avoid red/X icons for non-destructive actions
- "Move to trash" is not destructive → black trash can `trash-empty`, with "move to
  trash" phrasing in the label

### Icons-only buttons
Most buttons should include text. Icons-only only when: critical to save horizontal space;
proximity within a related icon group reveals meaning; or the action is non-core and safe
to ignore. Only if the icon is instantly recognizable across OSes/apps (e.g. `list-add`,
`configure`, `go-previous`, `print`, `go-home`, `player-volume-muted`, `search`,
`media-playback-start`, `edit-delete`, `documentinfo`, `edit-delete-remove`, `open-menu`).
If in doubt, show text. Reduce button count via context-only display, Contextual Toolviews,
`NavigationTabBar` tabs, `ActionToolBar` overflow, shorter labels, or condensed menus. Set
`text` always (screen readers) and hide via `display`.

### Icons for menu items and buttons with text
Set an icon on every button/menu item; don't reuse the same icon for multiple *visible*
items — disambiguate with different/more specific icons. Parent menu items/buttons opening
menus use symbolism relevant to all children.

### Icons for list items
Leading icons: vary between items; if impossible, show none. Trailing inline actions:
icons-only universal icons for obvious actions (delete, edit); at most two, prefer
zero-to-one; if items need many/complex actions, don't use inline actions — push a rich
sub-page on click.

### Symbolic vs full-color
| Size | Style |
|---|---|
| `small` (16×16) | Symbolic |
| `smallMedium` (22×22) | Almost always symbolic; full-color acceptable in lists with very few items |
| `medium` (32×32)+ | Full-color |

Append `-symbolic` to express preference; the icon theme makes the final choice.

### Emblems
When overlaying on content or other icons, only use `emblem-`-prefixed icons (designed for
this).

### Implementation
- Don't bundle custom icons or specify pixmaps; get from the system theme via
  `QIcon::fromTheme()` (C++) or `icon.name` (QML).
- Depend on **KIconThemes** and call `KIconTheme::initTheme` before `QApplication`.
- Use `KStandardActions` for standard actions (standard icons too).
- Use standard `iconSizes` where size isn't auto-chosen.

### Designing your own icons

**Colorful icons** (32/48/64px) — full Breeze palette; not flat; use elevation, shadows,
lighting.
- Types: 32px → Category/Preferences, MIME type, Places; 48px → Application; 64px → MIME
  type, Places, Devices, some Status.
- Margins: 4px top/bottom (no details there); 4px left/right (minor details may extend);
  32px icons use 2px margins.
- Anatomy: Foreground, Foreground Shadow, Base, Base Shadow.
- Foreground is the distinctive/branding part; its 45° shadow runs bottom-right across the
  whole background; foreground (or background) has a 1px hard bottom shadow.
- Color adds variety but no color shadows. At most two or three major layers.
- Ambient lighting: fills go lighter-top to darker-bottom (light from above).
- 1px solid hard shadow (baseline: black at 10% opacity).
- 45° shadows: objects are solid (no pass-through); bounded to parents; gradient fades
  before hitting an edge.

**Monochrome icons** (16/22px) — for menus, tabs, raised push buttons (16px), ToolButtons
(22px), small file types, Places entries. Don't use for larger sizes.
- Limited palette: Shade Black (non-destructive: navigation, acceptance), Red
  (destructive: delete/remove/error), Orange (warning/unsure/user interaction), Plasma
  Blue (manipulative: selection/insertion/focus), Noble Fir (success: completion/
  connection/security).
- Margins: 16px → 2px top/bottom; 22px → 3px top/bottom. Keep perfectly square (hard
  requirement for e.g. Places). Pixel-perfect alignment to the grid is critical.
- Emblems go bottom-right, ≥5px wide/tall, ≥1px blank space from the rest of the icon.

**Colorful subtypes:**
- *Application icons* — brand expression; always colorful; baseline 48px; distinct
  silhouette/colors and appropriate metaphor; never base solely on another icon.
- *Category & Preferences icons* — guide navigation/configuration; always colorful; only
  32px; meaningful metaphors; unique yet connected (avoid both overly similar and overly
  unique).
- *MIME type icons* — depict documents/files; four sizes (16/22 monochrome, 32/64 colorful);
  colorful anatomy = monochromatic foreground over a type-related base; base shapes:
  archives (square + half zipper; offset zipper when a foreground exists), images
  (rectangle, folded/shadowed top-right), videos (filmstrip rectangle), audio (CD sleeve +
  disk), books (vertical rectangle + spine), other/documents (rectangle + folded/shadowed
  top-right). Foreground never casts a shadow; brand-associated types use brand colors.
- *Places icons* — landmarks (home, root, downloads); four sizes (16/22 mono, 32/64
  colorful); colorful anatomy = monochromatic foreground over a blue folder; foreground is
  a darker variant of base, 10×10px (32px) / 20×20px (64px), centered, no shadow; margins
  6px (64px) / 3px (32px).

**Monochrome subtypes:**
- *Action icons* — 16/22px; base Shade Black; red for destructive; consistent metaphors;
  provide text name/description for screen readers; reinforce meaning beyond color.
- *Emblem icons* — 8/16/22px; indicate state; overlaid; bright colors; use the entire
  canvas; pixel-perfect; 16/22px get a 60% opacity text-color outline, 8px does not.
- *Status icons* — 16/22px; base = what item, overlay = its status; simple and
  recognizable; don't rely only on color; not too-generic details.
- *MIME type / Places monochrome* — bold recognizable symbols; brand elements where
  relevant; international (not regional) symbols for Places unless directly tied to a
  real location/brand.

### Icon localization (RTL)
- **Forward motion** follows reading direction: LTR forward = right; RTL forward = left.
  Applies to navigational icons and motion-depicting icons (e.g. sound waves).
- **Skeuomorphism**: icons depicting real-world objects that don't change across cultures
  should not be mirrored — notably media playback icons (and progress bars), which stay
  the same in LTR and RTL.
- **Handedness**: most people, in both LTR and RTL countries, are right-handed; leave
  handedness icons (magnifying glasses, coffee mugs) unmirrored.
- **Circular time**: clocks turn clockwise for forward time in both LTR and RTL.
- **Writing**: in RTL the page start is at the right and book spines are on the right;
  writing icons should start/align right. Localize letter-based icons (spell check,
  sorting, documents) into the respective writing system; or design text-free icons.
- **Composite icons**: mirror the main object but keep overlays (slashes for disabled,
  tools, action emblems) in the same orientation; keep overlays consistent between
  mirrored and non-mirrored icons.

---

## 10. Accessibility and inclusiveness

Following the guide yields a fairly accessible app, but test simulating impairments you
don't have:

- **Keyboard** — unplug the mouse/touchpad; interact with every element by keyboard alone.
  Default focus should make sense; active-focus should look distinct from selected items in
  inactive views; no critical text only in hover tooltips. Put distinctive parts first in
  names for easier selection ("Germany (Europe)" not "Europe/Germany").
- **Pointing device** — use only left-clicks + virtual keyboard; all drag-and-drops show a
  preview and either succeed or show the "can't drag here" cursor.
- **Touchscreen** — use exclusively; virtual keyboard appears only at the right times;
  hover tooltips also appear on press-and-hold.
- **Color** — switch to an unfamiliar system color scheme; verify everything adapts.
- **Text size** — increase system font to 14; verify relationships preserved, no clipping.
- **Audio** — mute/unplug speakers; verify no info is audio-only.
- **Screen reader** — turn off the screen; use Orca. It should say something intelligible
  and distinct per element; GUI elements announce label + type ("File, Menu", "Create New
  Folder, Button"). Verify tooltip text is read via `Accessible` attached properties and no
  labels are reused in the same window.
- **Animations** — globally disable; animated elements should transition instantly (page
  push) or show a static image (loading spinner). Avoid blinking elements except the text
  insertion point.

### Inclusiveness
Avoid assumptions/implicit references about: physical abilities; age; gender/sexual
orientation; ethnicity/national origin; mode of living ("home" not "house"/"apartment");
computer type ("system" not "computer"/"phone"/"device"); life experiences; education;
religious/political/philosophical views; economic resources; technical skill; etc. Localize
icons per locale (see Icon Localization). Prefer neutral language over death/violence/
crime/prejudice/stereotype terminology: Kill→Close, Execute→Run, Abort→Exit, Fatal→
Critical/major, End of life→End of support, Force→Require, Illegal→Unauthorized, Crippled/
gimped→Broken/nonfunctional, Slave→Worker/job, Wiped out→Cleared.

---

## Quick reference: key APIs / components referenced

| Concern | Component / API |
|---|---|
| Theme colors | `Kirigami.Theme`, `HighlightedTextColor`, `HighlightColor`, `NeutralTextColor`, `NeutralBackgroundColor`, `NegativeTextColor`, `NegativeBackgroundColor` |
| Units/spacing | `Kirigami.Units` (`smallSpacing`, `mediumSpacing`, `largeSpacing`, `gridUnit`, `cornerRadius`, `iconSizes`, animation durations) |
| Layout | `Kirigami.FormLayout`, `Kirigami.FormData.label`, `Kirigami.InlineViewHeader` |
| Placeholders / messages | `Kirigami.PlaceholderMessage`, `Kirigami.InlineMessage`, `showPassiveNotification`, `Kirigami.LoadingPlaceholder`, `Kirigami.ContextualHelpButton` / `KContextualHelpButton` |
| Dialogs / sheets | `Kirigami.Dialog` (PromptDialog, MenuDialog), `Kirigami.OverlaySheet`, `QtQuick.Dialogs.FileDialog` |
| Navigation | `PageStack`, `Kirigami.GlobalDrawer`, `Kirigami.ContextDrawer`, `Kirigami.NavigationTabBar`, `QtQuick.Controls.TabBar` |
| Controls | `Button`, `ToolButton`, `RoundButton`, `Switch`, `CheckBox`, `RadioButton`, `ComboBox`, `Slider`, `SpinBox`, `TextField` |
| Text | `Label`, `Kirigami.Heading`, `Kirigami.ActionTextField`, `Kirigami.SearchField`, `Kirigami.PasswordField` |
| Actions / shortcuts | `Kirigami.Action`, `KStandardActions`, `KStandardShortcut`, `Kirigami.ActionToolBar`, `KHamburgerMenu` |
| Icons | Breeze theme, `QIcon::fromTheme()`, `KIconThemes` (`KIconTheme::initTheme`), `-symbolic`, `emblem-` |
| Platform integration | `Kirigami.Settings.tabletMode`, `Kirigami.Settings.isMobile`, `KWallet`, `KRecentDocument`, `KNewStuff`, `KNotification` (urgency/flags), `QGuiApplication::setBadgeNumber()` |
| i18n | ki18n (`i18n`, `i18nc()`, `i18ncp()`), KUIT semantic markup |
