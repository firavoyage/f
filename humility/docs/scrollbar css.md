# how to hide chevon of scrollbar in css

1:23 AM

### how to hide chevon of scrollbar in css

To hide only the arrow buttons (chevrons) on a scrollbar while keeping the rest of the scrollbar visible, use the **`::-webkit-scrollbar-button`** pseudo-element. This targets the directional buttons at the ends of the scrollbar track in Chrome, Edge, and Safari.

#### CSS to Hide Scrollbar Chevrons

css

```
/* Hide the chevron buttons in Chrome, Edge, and Safari */
::-webkit-scrollbar-button {
  display: none;
}

/* Optional: Ensure the rest of the scrollbar stays styled and visible */
::-webkit-scrollbar {
  width: 10px;
  height: 10px;
}

::-webkit-scrollbar-thumb {
  background: #888;
  border-radius: 5px;
}

```



#### Key Browser Details

* **WebKit/Blink browsers (Chrome, Edge, Safari).** Setting `display: none` on `::-webkit-scrollbar-button` removes the up/down and left/right arrows cleanly. Note that once you touch any `::-webkit-scrollbar` pseudo-element, the browser drops its default OS scrollbar styling, so you must also define basic widths and colors for `::-webkit-scrollbar` and `::-webkit-scrollbar-thumb` or the whole scrollbar will disappear.
* **Firefox.** Firefox does not render chevron arrows on its default scrollbars, so no extra CSS is needed there.
* **Entire scrollbar removal.** If you want to hide the entire scrollbar (track, thumb, and chevrons) while still allowing scrolling, apply `scrollbar-width: none` alongside `::-webkit-scrollbar { display: none; }` on your scrollable container. [](https://mimo.org/tutorials/css/how-to-hide-scrollbar-in-css)

Would you like help **styling the remaining scrollbar track and thumb** to match your site's theme, or applying this to a **specific container** rather than the whole page?

* [](https://mimo.org/tutorials/css/how-to-hide-scrollbar-in-css)  
Mimo  
How to Hide Scrollbar in CSS - Mimo  
Step 1: Hide the scrollbar while keeping overflow scrollable Start by making the container scrollable. Then add browser-specific s...
* [](https://markodenic.com/hide-scrollbar-css/)  
Marko Denic  
Hide Scrollbar in CSS (and Style a Custom Scrollbar)  
To hide the scrollbar but keep scrolling, set scrollbar-width: none on the scrolling element. Add the ::-webkit-scrollbar rule as ...

## when is it supported

when is it supported

1:25 AM

### when is it supported

**`::-webkit-scrollbar-button` has been supported for over a decade in all WebKit and Blink-based browsers (Chrome, Edge, Safari, and Opera), though it was never officially standardized by the W3C.**

Because it is a non-standard vendor prefix, support depends entirely on the browser engine rather than a recent CSS specification date. [](https://developer.chrome.com/docs/css-ui/scrollbar-styling)

#### Browser Support Breakdown

| Browser     | Minimum Version Supported | Notes                                                                                                                             |
| ----------- | ------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| **Chrome**  | Chrome 2+ (2009)          | Fully supported on desktop; mobile uses overlay scrollbars without chevrons.                                                      |
| **Safari**  | Safari 4+ (2009)          | Supported on macOS when "Always" show scrollbars is enabled in system settings.                                                   |
| **Edge**    | Edge 79+ (2020)           | Supported since Edge switched to the Chromium engine (not supported in legacy Edge 12–18).                                        |
| **Opera**   | Opera 15+ (2013)          | Supported since Opera adopted Blink/Chromium.                                                                                     |
| **Firefox** | **Not Supported**         | Firefox never implemented \-webkit-scrollbar pseudo-elements, and its native scrollbars do not display chevron arrows by default. |

#### The Modern Standard Alternative

If you are looking for official, standardized CSS scrollbar properties, the [CSS Scrollbars Styling specification](https://developer.chrome.com/docs/css-ui/scrollbar-styling) introduced `scrollbar-width` and `scrollbar-color`: [](https://developer.chrome.com/docs/css-ui/scrollbar-styling)

* **Support dates.** Supported in Firefox since version 64 (2018), Chrome/Edge since version 121 (January 2024), and Safari since version 18.2 / 26.2 (late 2024/2025). [](https://caniuse.com/?search=scrollbar-width)
* **Limitation.** While these standard properties let you hide the entire scrollbar (`scrollbar-width: none`) or change its thickness (`scrollbar-width: thin`), they **do not** include a way to target or hide just the chevron buttons. For hiding chevrons specifically, `::-webkit-scrollbar-button` remains the only CSS method. [](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::-webkit-scrollbar)

Are you trying to support **older browser versions** or ensure a **consistent scrollbar look across Windows and macOS**?

+4

* [](https://caniuse.com/?search=scrollbar-width)  
CanIUse  
"scrollbar-width" | Can I use... Support tables for ... - CanIUse  
Supported Firefox 2 - 63 supported 64 - 159 Supported 160\. Supported Opera 10 - 106 supported 107 - 139 Supported … supported Chro...
* [](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::-webkit-scrollbar)  
MDN Web Docs  
::-webkit-scrollbar CSS pseudo-element - CSS | MDN  
You can use the following pseudo-elements to customize various parts of the scrollbar for WebKit browsers: ::-webkit-scrollbar-but...
* [](https://caniuse.com/mdn-css%5Fselectors%5F-webkit-scrollbar)  
CanIUse  
CSS selector: \`::-webkit-scrollbar\` | Can I use... Support tables ...  
CSS selector: ::-webkit-scrollbar. ✕. Limited availability across major browsers. Usage % of. all users, all tracked, tracked desk...

Show all

## how to fix it if it's still present on chromium

how to fix it if it's still present on chromium

1:30 AM

### how to fix it if it's still present on chromium

If the scrollbar chevrons are still showing up in modern Chromium browsers (Chrome/Edge 121+), the most common culprit is **`scrollbar-color` or `scrollbar-width` overriding your `::-webkit-scrollbar` rules**. [](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::-webkit-scrollbar)

Starting in Chrome 121, Chromium made a deliberate engine change: if `scrollbar-color` or `scrollbar-width` is set to anything other than `auto` on an element (or inherited from `html`/`body`), **all `::-webkit-scrollbar-*` pseudo-elements are completely ignored**. [](https://dev.to/parsajiravand/i-deleted-my-scrollbar-hacks-scrollbar-color-replaced-them-4c9c)

#### Fix 1: Isolate Standard Properties from Chromium (Most Common)

If your stylesheet uses `scrollbar-color` or `scrollbar-width` for Firefox, wrap them in a `@supports not` rule so Chromium ignores them and falls back to `::-webkit-scrollbar-button`: [](https://github.com/mdn/browser-compat-data/issues/22195)

css

```
/* 1. Only apply standard properties to browsers that DON'T support -webkit-scrollbar (Firefox) */
@supports not selector(::-webkit-scrollbar) {
  .your-element {
    scrollbar-width: thin;
    scrollbar-color: #888 transparent;
  }
}

/* 2. Chromium & Safari will now properly honor these rules */
.your-element::-webkit-scrollbar {
  width: 10px;
  height: 10px;
}

.your-element::-webkit-scrollbar-thumb {
  background: #888;
  border-radius: 5px;
}

.your-element::-webkit-scrollbar-button {
  display: none;
  width: 0;
  height: 0;
}

```



_(Note: If a global CSS reset or UI library is setting `scrollbar-color` on `html` or `*`, you may also need to add `scrollbar-color: auto; scrollbar-width: auto;` directly on `.your-element`.)_

---

#### Fix 2: Force Zero Dimensions & Specific Button States

In some Windows Chromium setups or custom themes, `display: none` alone gets overridden by user-agent styles unless you also zero out the dimensions and target the directional sub-pseudo-elements: [](https://stackoverflow.com/questions/17758578/how-to-remove-the-arrows-in-a-scroll-bar-through-css)

css

```
::-webkit-scrollbar-button,
::-webkit-scrollbar-button:single-button,
::-webkit-scrollbar-button:start:decrement,
::-webkit-scrollbar-button:end:increment {
  display: none;
  width: 0px;
  height: 0px;
  background: transparent;
}

```



---

#### Fix 3: Check Selector Attachment & Parent Inheritance

* **Don't put a space before `::`.** Writing `.box ::-webkit-scrollbar-button` (with a space) targets _child_ elements inside `.box`, not `.box` itself. Ensure there is no space: `.box::-webkit-scrollbar-button`.
* **Root page scrollbars.** If you are trying to hide chevrons on the main browser window scrollbar rather than a `<div>`, attach the pseudo-element to `html` or `::-webkit-scrollbar-button` globally (without a class prefix), as `body::-webkit-scrollbar` does not always control the main viewport scrollbar in Chromium.

If you'd like to share **your current scrollbar CSS** or mention whether you're using a **CSS framework** (like Tailwind, Bootstrap, or MUI), I can pinpoint what's overriding it.

+2

* [](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::-webkit-scrollbar)  
MDN Web Docs  
::-webkit-scrollbar CSS pseudo-element - CSS | MDN  
The ::-webkit-scrollbar CSS pseudo-element affects the style of an element's scrollbar when it has scrollable overflow. The scroll...
* [](https://stackoverflow.com/questions/17758578/how-to-remove-the-arrows-in-a-scroll-bar-through-css)  
Stack Overflow  
How to remove the arrows in a scroll bar through CSS  
Removing scrollbar arrows can be achieved through CSS, \`display: none;\`, or \`height: 0; width: 0\`. may have limitations or not wor...
* [](https://dev.to/parsajiravand/i-deleted-my-scrollbar-hacks-scrollbar-color-replaced-them-4c9c)  
DEV Community  
I Deleted My Scrollbar Hacks. \`scrollbar-color\` Replaced Them.  
Starting with Chrome 121, Chromium made a deliberate call: if an element's scrollbar-width or scrollbar-color is set to anything o...

Show all