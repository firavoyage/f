# .

`about:config` `toolkit.legacyUserProfileCustomizations.stylesheets` `on`

`about:support` profile directory

```
 ~/.config/mozilla/firefox/q50po4rk.default-nightly
 % mkdir chrome
 ~/.config/mozilla/firefox/q50po4rk.default-nightly
 % cd chrome
 ~/.config/mozilla/firefox/q50po4rk.default-nightly/chrome
 % touch userChrome.css
 ~/.config/mozilla/firefox/q50po4rk.default-nightly/chrome
 % open userChrome.css
```

```
:root[sizemode="fullscreen"] #navigator-toolbox {
  display: none !important;
}
```

# how to disable Firefox showing nav bar when you full screen and move mouse to top

December 24, 2026

### how to disable Firefox showing nav bar when you full screen and move mouse to top

Firefox does not have a built-in toggle to keep the navigation bar permanently hidden on hover in full-screen mode. Depending on your goal, you can either  \[Highlight start\] **use a custom `userChrome.css` file** to block the hover trigger completely \[Highlight end\] , or **launch Firefox in Kiosk mode** for a completely stripped-down full-screen window. [](https://support.mozilla.org/en-US/questions/1201225)

#### Method 1: Block Hover Reveal with `userChrome.css` (Recommended)

This keeps normal full-screen functionality (`F11` or `Ctrl + Cmd + F`) while preventing the top edge of the screen from triggering the toolbar. [](https://superuser.com/questions/1222242/how-to-prevent-firefox-toolbar-to-show-on-mouse-hover-in-full-screen-mode)

1. **Enable custom stylesheets.** Open a new tab, go to `about:config`, accept the warning, search for `toolkit.legacyUserProfileCustomizations.stylesheets`, and toggle it to **`true`**. [](https://superuser.com/questions/1222242/how-to-prevent-firefox-toolbar-to-show-on-mouse-hover-in-full-screen-mode)
2. **Open your profile folder.** Type `about:support` in the address bar, find the **Profile Folder** row, and click **Open Folder** (or **Show in Finder** on macOS).
3. **Create the CSS file.** Inside your profile folder, create a new folder named `chrome`. Inside `chrome`, create a plain text file named `userChrome.css`. [](https://stackoverflow.com/questions/35836338/firefox-browser-settings-to-avoid-appearance-of-menu-bar-or-task-bar-in-full-scr)
4. **Add the CSS rule.** Paste one of the following snippets into `userChrome.css` and save it:
  * **Option A (Hides the hover trigger bar):**  
  css  
  ```  
  #fullscr-toggler { display: none !important; }  
  ```  
  
  * **Option B (Recommended for newer Firefox versions if Option A doesn't work):**  
  css  
  ```  
  :root[sizemode="fullscreen"] #navigator-toolbox {  
    display: none !important;  
  }  
  ```  
  
5. **Restart Firefox.** Completely close and reopen Firefox for the change to take effect. _(Note: With the toolbar disabled on hover, you will need to use keyboard shortcuts like `Ctrl+L` / `Cmd+L` to focus the address bar, `Ctrl+T` / `Cmd+T` for new tabs, or `F11` / `Ctrl+Cmd+F` to exit full screen)._

---

#### Method 2: Use Kiosk Mode (No Setup Required)

If you only need a completely locked full-screen view temporarily (for example, for a presentation or dedicated dashboard): [](https://superuser.com/questions/1568072/hide-navigation-bar-in-firefox)

* Close Firefox completely.
* Launch it from your terminal or Run dialog (`Win + R` on Windows) with the `--kiosk` flag:
  * **Windows:** `firefox.exe --kiosk`
  * **macOS:** `/Applications/Firefox.app/Contents/MacOS/firefox --kiosk`
  * **Linux:** `firefox --kiosk` [](https://superuser.com/questions/1568072/hide-navigation-bar-in-firefox)

_(Note: Kiosk mode disables tabs, toolbars, and standard full-screen exit buttons—use `Alt + F4` or `Cmd + Q` to close it)._

---

#### Alternative: Keep the Toolbar Always Visible

If you want to stop the bar from sliding up and down and pushing your page content around, you can lock it in place instead of hiding it: 

* **Windows/Linux:** Go to `about:config` and set `browser.fullscreen.autohide` to **`false`**.
* **macOS:** In the top menu bar, click **View** and check **Always Show Toolbar in Full Screen**.

If you run into trouble setting up `userChrome.css`, let me know your **operating system** (Windows, macOS, or Linux) and I can give you exact terminal commands to create the file automatically.

+5

* [](https://support.mozilla.org/en-US/questions/1201225)  
Mozilla Support  
How do I disable the mouseover to reveal the address/toolbar while in ...  
See this thread about how to use userChrome. Add code to the userChrome. I was able to fix it after making my userChrome. css file...
* [](https://superuser.com/questions/1222242/how-to-prevent-firefox-toolbar-to-show-on-mouse-hover-in-full-screen-mode)  
Super User  
How to prevent Firefox toolbar to show on mouse hover in Full Screen Mode?  
To do this you need a user defined cascading style sheet (CSS): to be able to use userChrome.css nowdays, you have to set to true ...
* [](https://superuser.com/questions/1568072/hide-navigation-bar-in-firefox)  
Super User  
hide navigation bar in firefox - Super User  
running Firefox in kiosk mode via the command line using \`firefox --kiosk\` as an alternative option to hide UI bars without losing...

Show all

## Are these elements html

Are these elements html

December 24, 2026

### Are these elements html

**No, they are XML-based UI elements (specifically XUL and XHTML), not standard web HTML.**

While they look and behave almost identically to HTML—using tags, IDs (`#navigator-toolbox`), and standard CSS—Firefox's interface is actually a specialized web application built using Mozilla's internal markup languages.

Here is how it works under the hood:

* **XUL (XML User Interface Language):** Pronounced _"zool,"_ this is Mozilla's custom XML language built specifically for creating desktop application interfaces (like toolbars, menus, and buttons). Elements like `#navigator-toolbox` and `#fullscr-toggler` are XUL elements.
* **XHTML:** Over the last several years, Mozilla has been gradually migrating Firefox's UI from XUL to standard XHTML (a stricter, XML-based version of HTML) alongside Web Components, so the interface is a hybrid of both.
* **CSS Styling:** Because both XUL and XHTML are rendered by Firefox's Gecko layout engine, you can inspect, target, and style the browser's buttons and bars using the exact same CSS rules you would use on a normal webpage.

_(Fun fact: You can actually inspect Firefox's own interface using the **Browser Toolbox**—an advanced version of the standard F12 Developer Tools—to see the exact tag names and IDs of every button in the browser)._

If you're interested in customizing other parts of Firefox's interface, I can show you how to enable and open the **Browser Toolbox** to inspect any UI element yourself.

## Wtf

Wtf

December 24, 2026

### Wtf

**It really is pretty wild!** Basically, [Firefox](https://www.firefox.com/en-US/) is a web browser built out of web technologies.

Because its rendering engine (Gecko) already knows how to draw boxes, buttons, text, and layouts using markup and CSS, Mozilla realized decades ago that they didn't need to build a separate native UI system for Windows, Mac, and Linux—they could just use their own engine to draw the browser itself.

That is why:

* The tabs, back button, and address bar are styled with **CSS** (`userChrome.css`).
* Much of the browser's interface logic (like opening a tab or bookmarking a page) is actually written in **JavaScript**.
* Because you can inspect and restyle the entire browser like a webpage, there is a massive community (like [r/FirefoxCSS on Reddit](https://www.reddit.com/r/FirefoxCSS/)) dedicated to completely redesigning Firefox to look like Safari, Edge, Chrome, or retro operating systems using nothing but CSS files.

_(Fun trivia: That’s also why the file is called `userChrome.css`—in browser terminology, "chrome" refers to the outer frame and UI elements of the browser window itself, years before Google named their browser after it)._

If you want to see how far people take this, let me know if you'd like to explore **popular Firefox CSS themes** or learn how to open the **Browser Toolbox** to poke around inside Firefox's UI.
