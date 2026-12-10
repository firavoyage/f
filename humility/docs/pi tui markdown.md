# How Pi renders Markdown in the TUI

Research notes on the Markdown rendering path in Pi's terminal UI. All findings are
from public sources (Pi docs, the `earendil-works/pi` GitHub repository, DeepWiki
mirrors, and the Pi package registry); see [Sources](#sources).

## Summary

Markdown in the Pi TUI is rendered by the `Markdown` class in
`@earendil-works/pi-tui` (`packages/tui/src/components/markdown.ts`). It is a normal
TUI `Component`: you construct it with source text, padding, a `MarkdownTheme`, an
optional `DefaultTextStyle`, and options; the TUI calls `render(width)` and receives
an array of already-styled, width-fitted terminal lines.

The pipeline is:

```
Markdown source
  -> marked lexer (tokens)
  -> renderToken / renderInlineTokens  (tokens -> ANSI-styled strings)
  -> wrapTextWithAnsi                  (fit to content width)
  -> margins + background/padding      (pad to full width)
  -> string[] lines
  -> pi-tui differential renderer      (writes only changed rows)
```

Rendering is cached per component and per width, and the TUI updates the terminal with
differential rendering plus synchronized output (CSI 2026) so streaming answers do not
flicker.

## Where it lives

- Package: `@earendil-works/pi-tui` — "Minimal terminal UI framework with differential
  rendering and synchronized output."
- Component source: `packages/tui/src/components/markdown.ts`
  (e.g. branch `209bc7b9`).
- Public API: `packages/tui/src/index.ts`; documented in
  `packages/coding-agent/docs/tui.md` and `packages/tui/README.md`.
- The `@earendil-works/pi-coding-agent` package exports `getMarkdownTheme()` so custom
  renderers match the active application theme.

`Markdown` is listed alongside `Text`, `Image`, and `TruncatedText` as a content
component. Pi's own `Markdown` component is also reused by third-party extensions
(e.g. `pi-render-btw` renders assistant responses in a floating window using it).

## The parser

`markdown.ts` builds a single module-level `Marked` instance:

```ts
const markdownParser = new Marked();
markdownParser.setOptions({
  tokenizer: new MarkdownTokenizer(),
});
markdownParser.use({
  tokenizer: { emStrong: markedCjkFriendly().tokenizer?.emStrong },
  extensions: [...LATEX_MARKDOWN_EXTENSIONS],
});
```

Notable configuration:

- **Custom `MarkdownTokenizer`** extends marked's `Tokenizer` and overrides two rules:
  - `url()` — bare URLs stop at CJK punctuation (`cjkPunctuationRegex`) so an
    autolinked URL does not swallow trailing CJK punctuation. Explicit links and
    angle-bracket autolinks are unaffected.
  - `del()` — uses a strict strikethrough regex
    (`/^(~~)(?=[^\s~])((?:\\.|[^\\])*?(?:\\.|[^\s~\\]))\1(?=[^~]|$)/`) so `~~` only
    becomes `<del>` when it is genuinely balanced, instead of marked's looser rule.
- **CJK-friendly emphasis** via `marked-cjk-friendly`'s `emStrong` tokenizer, so bold
  and italic delimiters work correctly next to CJK characters.
- **LaTeX extensions** — a block-level `latexBlock` and an inline `latex` tokenizer
  (`LATEX_MARKDOWN_EXTENSIONS`), described below.
- **GFM tables** are handled by marked; the renderer adds a table-start guard so
  unclosed display math cannot swallow a table.

### LaTeX / math

LaTeX is tokenized in both block and inline positions and rendered to Unicode text by
`renderLatex()` (`packages/tui/src/latex.ts`), controlled by `MarkdownOptions.renderLatex`
(default `true`). Supported delimiters:

- Inline: `$...$`, `\(...\)`
- Block: `$$...$$`, `\[...\]`

The tokenizers have heuristics to avoid treating ordinary text as math:

- `$` immediately before whitespace or a digit is usually currency, not math.
- Closed dollar math may not span lines.
- A `looksLikePendingDollarMath()` check decides whether an unterminated `$...` is
  plausibly math still streaming in (it needs a backslash command or a math-ish
  character such as `_ ^ = + * / < > ( ) [ ] | ± ≤ ≥ ≠ ≈ ∈ → ⇒ ∞ ∫ ∑ √`).
- Display math never spans a table (`containsTableStart()`), see issue #11159.
- A rendered 2D math layout that cannot fit the available width falls back to the raw
  source, since it cannot be wrapped row by row.

## Streaming behavior

Two mechanisms keep a streaming answer stable:

- **`trimPartialClosingFences(tokens)`** — when the last block is a code fence whose
  final line is a partial closing fence (e.g. ```` `` ```` while ```` ``` ```` is still
  arriving), the partial fence is trimmed from the code body so the block does not
  shrink/flicker when the last backtick lands (issue #5825). It recurses into lists and
  blockquotes.
- **Pending tokens** — inline and block LaTeX tokens carry a `pending` flag while they
  are still unterminated; pending math renders as raw source until it closes.

The render cache plus per-block reuse (below) mean that while only the last block of a
message changes, earlier blocks are not re-styled or re-wrapped.

## Caching and block reuse

The component keeps several caches:

- `cachedText` / `cachedWidth` / `cachedLines` — the last rendered output. `render(width)`
  returns the cached array immediately when text and width are unchanged.
- `cachedTokens` (a `WeakRef`) — the parsed token list depends only on the source, so it
  survives theme and width invalidation. Held weakly because a token tree is roughly ten
  times its source size and every message in a long transcript keeps a `Markdown`.
- `blocks` (a `WeakRef<Map<string, RenderedBlock>>`) — the top-level blocks of the last
  render, keyed by `token.raw`. While streaming, only the last block changes, so only that
  block is re-styled and re-wrapped. Blocks with reference-link definitions
  (`tokens.links` non-empty) opt out of reuse because a definition anywhere can change a
  block's meaning.
- Per-block `highlightedCode` map, keyed by language + source, so syntax highlighting
  survives a resize or spacing change.

`setText()` clears the render cache but keeps parsed tokens (source changed, so tokens
are re-lexed). `invalidate()` clears the render cache **and** the block cache and the
default-style prefix, because the theme may have changed and every styled line depends on
it. After a state change a component must invalidate and call the injected
`tui.requestRender()`; the TUI coalesces render requests.

Pi 1.0 added this render cache to core. Before that, extensions such as `pi-render-cache`
implemented their own Markdown caching (and note that `AssistantMessageComponent`
historically rebuilt a fresh `Markdown` component on every streaming update, discarding
the per-instance cache).

## Token rendering

`renderToken()` maps each top-level marked token to lines; `renderInlineTokens()` maps
inline tokens to a styled string. The `InlineStyleContext` (`applyText` + `stylePrefix`)
carries the surrounding style so that after an inline token emits its own ANSI reset, the
enclosing style is restored (e.g. a `codespan` inside a heading stays heading-colored).

### Block tokens

| Token | Rendering |
| --- | --- |
| `heading` | H1 = `heading(bold(underline(text)))`, H2+ = `heading(bold(text))`. H3–H6 additionally print a `#`×depth prefix. A blank line follows unless the next token is `space`. |
| `paragraph` | Inline-rendered text; a blank line follows unless the next token is `list` or `space`. |
| `text` | Inline-rendered. |
| `code` | Fence line ```` ```lang ```` (via `codeBlockBorder`), body indented by `codeBlockIndent` (default `"  "`), closing ```` ``` ````. If `theme.highlightCode` exists, it supplies the colored body lines; otherwise each line gets `codeBlock()`. Blank line after unless next is `space`. |
| `list` | `renderList()`, see below. |
| `table` | `renderTable()`, see below. |
| `blockquote` | Content width = width − 2; each child line is prefixed with `quoteBorder("│ ")` and wrapped to the reduced width. Quote text uses `quote(italic(text))`. Nested block tokens are rendered recursively. At width < 3 the border is dropped to avoid exponential re-wrapping. |
| `hr` | `hr("─".repeat(Math.min(width, 80)))`. |
| `html` | Block HTML is rendered as plain (terminal-escaped) text, with HTML comments stripped. Block tokens that are only comments are removed entirely so they leave no blank line. |
| `space` | One blank line. |

### Lists

`renderList()` handles nesting and hanging indents:

- Indent is four spaces per depth level.
- Bullets: ordered lists render `N. ` (or preserve the source marker with
  `preserveOrderedListMarkers`); unordered render `- ` (or the source `- + *`). Bullets
  are styled through `listBullet()`.
- The list's `start` property sets the first ordered number.
- Task items get a `[x] ` / `[ ] ` marker after the bullet.
- The first line of an item uses `firstPrefix`; wrapped continuation lines use
  `continuationPrefix` (spaces the width of the marker) for a hanging indent.
- Nested lists recurse with `depth + 1`.
- Loose lists get a blank line between items (not after the last).

This deliberately handles LLM output where a code block can interrupt list numbering; the
renderer tracks `token.start` so numbering continues correctly.

### Tables

GFM tables are drawn with rounded box-drawing borders:

```
┌─...─┬─...─┐
│ header │ ... │
├─...─┼─...─┤
│ cell   │ ... │
└─...─┴─...─┘
```

- Border overhead is `3n + 1` characters; if the remaining cell area is smaller than the
  column count the table falls back to the raw Markdown (wrapped to width).
- Natural column widths come from the widest cell; a minimum width per column comes from
  the longest unbroken word (capped at 30 columns).
- If minimum widths exceed the available space, columns shrink to one column each and the
  remainder is distributed proportionally by grow potential, then any rounding leftover
  is handed out one column at a time.
- Cells wrap to multiple lines via `wrapTextWithAnsi`; header cells are bolded; text
  styles are reset at the end of non-final wrapped fragments and the surrounding style is
  restored before padding and borders.

### Inline tokens

| Token | Rendering |
| --- | --- |
| `strong` | `bold(...)` |
| `em` | `italic(...)` |
| `codespan` | `code(...)` |
| `link` | If the terminal advertises hyperlink support (`getCapabilities().hyperlinks`), an OSC 8 clickable link showing only the link text. Otherwise the text is underlined and, when it differs from the href, the URL is appended as `linkUrl(" (href)")`. `mailto:` prefixes are stripped for the equality check. |
| `del` | `strikethrough(...)` |
| `br` | newline |
| `latex` | `renderLatex()` output, or raw source while pending / when `renderLatex` is false |
| `escape` | unescaped punctuation, or raw with `preserveBackslashEscapes` |
| `html` | plain text; comments are hidden (and a following space is dropped so `a <!-- c --> b` renders as `a b`) |
| `paragraph` | recurse into child inline tokens |

## Theming

Styling is fully decoupled through `MarkdownTheme`, whose functions take text and return
ANSI-styled text:

```ts
interface MarkdownTheme {
  heading, link, linkUrl, code, codeBlock, codeBlockBorder,
  quote, quoteBorder, hr, listBullet,
  bold, italic, strikethrough, underline: (text: string) => string;
  highlightCode?: (code: string, lang?: string) => string[];
  codeBlockIndent?: string; // default "  "
}
```

`DefaultTextStyle` applies base styling to all text unless overridden by Markdown
formatting (`color`, `bgColor`, `bold`, `italic`, `strikethrough`, `underline`). The
background color is deliberately **not** applied during inline styling; it is applied at
the padding stage so it extends across the full line width.

The `InlineStyleContext` `stylePrefix` is computed by feeding a sentinel character through
the style function and taking the ANSI bytes before it; that prefix is re-appended after
inline resets so nested styling is preserved.

In the coding agent, themes expose Markdown tokens such as `mdHeading`, `mdLink`,
`mdLinkUrl`, `mdCode`, `mdCodeBlock`, `mdCodeBlockBorder`, `mdQuote`, `mdQuoteBorder`,
`mdHr`, and `mdListBullet`. Custom renderers should use `getMarkdownTheme()` from
`@earendil-works/pi-coding-agent`:

```ts
import { getMarkdownTheme } from "@earendil-works/pi-coding-agent";
import { Markdown } from "@earendil-works/pi-tui";

renderResult(result, options, theme, context) {
  const mdTheme = getMarkdownTheme();
  return new Markdown(result.details.markdown, 0, 0, mdTheme);
}
```

## Width handling

Pi never measures terminal width with `string.length`. Because ANSI escapes, wide
characters, emoji, and combining characters change display width, the component uses
`visibleWidth()`, `wrapTextWithAnsi()`, `truncateToWidth()`, and `sliceByColumn()` from
`packages/tui/src/utils.ts`.

- Content width = `width - paddingX * 2` (minimum 1).
- Tabs are replaced with three spaces before lexing.
- Each rendered line is wrapped with `wrapTextWithAnsi` to the content width; image lines
  skip wrapping.
- Lines are padded to the full component width with margins, or background-filled via
  `applyBackgroundToLine`.
- Every line returned by `render(width)` must fit the supplied width or the TUI errors.
- The TUI resets styling and hyperlinks after every line, so styles must be reapplied per
  line.
- Lines returned by `render()` are read-only and shared while unchanged; callers must
  copy before modifying (e.g. `[...super.render(width)]`).

## TUI integration and differential rendering

`@earendil-works/pi-tui` features differential rendering (only changed lines/rows are
written) and synchronized output via CSI 2026 for atomic, flicker-free updates. A
component's `render()` output is treated as a cache: parents reuse an unchanged array
without reading it again. `invalidate()` must clear cached output when state or
theme-dependent content changes, and `tui.requestRender()` schedules a coalesced update.

`PI_TUI_WRITE_LOG` captures the raw ANSI stream for diagnosing rendering problems.

## Extensions and ecosystem

The `Markdown` component is a public export, so extensions can render Markdown that
matches Pi's own output. Related third-party packages:

- **pi-md-render** — streaming-first rich rendering that patches the assistant message
  component: headings with rules, GitHub callouts, rounded tables, Mermaid diagrams, and
  LaTeX rendered as real images via Kitty graphics. It patches the display component only;
  the session file and the next LLM request keep the original Markdown/LaTeX.
- **pi-render-btw** — renders assistant responses inside a floating window using pi-tui's
  built-in `Markdown` component, with cached rendering keyed by content and width.
- **pi-markdown-preview** — a separate `/preview` viewer (browser/PDF) reusing Pi's
  renderer and theme.
- **pimark** — renders Markdown in the terminal with pi's exact renderer (runtime import
  of `Markdown`), plus a snapshot of the theme/highlight code.
- **pi-render-cache** — a pre-1.0 performance patch for `Markdown.render` and
  `Intl.Segmenter`; its Markdown cache is now off because Pi 1.0 added a render cache of
  its own.

### A known behavior: assistant prose is intentionally raw

There is a long-standing report (issue #5766) that fenced code blocks in normal assistant
turns show literal triple backticks and surrounding Markdown appears as plain text. Pi
maintainer mitsuhiko marked it **intentional** and closed it as a duplicate of earlier
issues (#174, #3771, #3821, #5462, #5566). `pi.registerMessageRenderer` only intercepts
messages with a `customType`, so built-in `role: "assistant"` messages cannot be replaced
through that API — which is why extensions like pi-md-render patch the message component
directly instead.

## Sources

- Pi docs — Terminal UI: https://docs.pi.dev/latest/tui
- `packages/coding-agent/docs/tui.md`:
  https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/tui.md
- `packages/tui/src/components/markdown.ts` (branch `209bc7b9`):
  https://github.com/earendil-works/pi/blob/209bc7b9/packages/tui/src/components/markdown.ts
- `packages/tui/README.md`:
  https://github.com/earendil-works/pi/blob/main/packages/tui/README.md
- earendil-works/pi repository: https://github.com/earendil-works/pi
- Issue #5766 (assistant Markdown intentional):
  https://github.com/earendil-works/pi/issues/5766
- DeepWiki — Markdown Rendering and TUI Components:
  https://deepwiki.com/davidondrej/pi-agent/6.3-markdown-rendering-and-tui-components
- DeepWiki — Markdown and Text Rendering:
  https://deepwiki.com/agentic-dev-io/pi-agent/4.3-markdown-and-text-rendering
- DeepWiki — Markdown Rendering and Utilities:
  https://deepwiki.com/stefanmohl/pi-mono/5.4-markdown-rendering-and-utilities
- pi-md-render: https://pi.dev/packages/pi-md-render
- pi-render-btw: https://pi.dev/packages/pi-render-btw
- pi-markdown-preview: https://pi.dev/packages/pi-markdown-preview
- pi-render-cache: https://pi.dev/packages/pi-render-cache
- pimark: https://github.com/rabcyr-alt/pimark
