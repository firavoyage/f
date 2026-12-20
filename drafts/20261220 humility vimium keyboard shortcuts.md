# all chrome vimium shortcuts, how to disable some globally

### all chrome vimium shortcuts, how to disable some globally

To disable specific Vimium shortcuts globally across all websites, add **`unmap <key>`** lines inside Vimium's **Custom key mappings** box on the extension's Options page. [](https://github.com/philc/vimium)

---

#### How to Disable Shortcuts Globally

1. **Open Vimium Options.** Right-click the Vimium extension icon in your Chrome toolbar and select **Options** (or navigate to `chrome://extensions`, click **Details** on Vimium, and select **Extension options**).
2. **Locate Custom Key Mappings.** Scroll down to the **Custom key mappings** text box.
3. **Add `unmap` rules.** Enter `unmap` followed by the exact key or key combination you want to disable, one per line:  
text  
```  
unmap f  
unmap <c-e>  
unmap J  
unmap K  
```  
  
_(Note: Key mappings are case-sensitive. Use `<c-*>` for Ctrl, `<a-*>` for Alt, `<s-*>` for Shift, and `<m-*>` for Command/Meta. If you want to disable everything and only enable a few keys, start with `unmapAll` on the first line, then use `map <key> <command>` for the ones you want to keep.)_
4. **Save Changes.** Click **Save Changes** at the bottom of the options page and reload any open tabs for the changes to take effect. [](https://egghead.io/configure-custom-vimium-key-mappings~75xsv)

_(Tip: You can also press `?` on any webpage to view your active shortcut list, which dynamically updates to reflect any keys you have unmapped.)_ 

---

#### All Default Chrome Vimium Shortcuts

You can inspect every active keybinding by pressing `?` on any webpage or browsing the 

[Vimium GitHub docs](https://github.com/philc/vimium)

. The default bindings break down into five groups: 

##### Page Navigation & Links

* **`j` / `k` / `h` / `l`** — Move down, up, left, or right.
* **`gg` / `G`** — Jump to the top or bottom.
* **`d` / `u`** — Move half a screen down or up.
* **`f` / `F`** — Show link hints to click in the current tab or a new tab.
* **Additional keys** — Includes 15+ extra commands like `r` (reload), `yy` (copy URL), `p`/`P` (open clipboard URL), `gi` (focus text box), `gu`/`gU` (move up URL path), `v`/`V` (visual selection), `i` (insert mode), and `[[`/`]]` (pagination links). [](https://vimium.github.io/)

##### Tab Controls

* **`t` / `x` / `X`** — Open a tab, close the current tab, or reopen a closed tab.
* **`J` (`gT`) / `K` (`gt`)** — Switch to the tab on the left or right.
* **`g0` / `g$`** — Switch to the first or last tab.
* **Additional keys** — Includes `yt` (duplicate), `^` (previous tab), `W` (move to new window), `<a-p>` (pin/unpin), and `<<`/`>>` (reorder tabs). [](https://gist.github.com/mirulkhanal/779af6f9e9be070ad37375ef722fabfb)

##### Vomnibar (Search & Bookmarks)

* **`o` / `O`** — Search history, bookmarks, or URLs in the current or new tab.
* **`b` / `B`** — Search bookmarks in the current or new tab.
* **`T` / `ge` / `gE`** — Filter open tabs (`T`) or edit the current address (`ge`/`gE`).

##### Search & History

* **`/` / `n` / `N`** — Start text search (`/`), jump to next match (`n`), or jump to previous match (`N`).
* **`H` / `L`** — Step backward or forward in tab history. [](https://gist.github.com/vapidbabble/313599)

##### Marks & Help

* **`ma` / `` `a ``** — Save a local page position (`ma`) and jump back to it (`` `a ``), or use uppercase letters for cross-tab marks.
* **`?`** — Open the interactive shortcut reference overlay.

If you tell me **which specific keys are clashing** with your workflow or **which websites** you're trying to use them on, I can write the exact `unmap` or `map` configuration snippet for you to paste into Vimium.

+5

* [](https://github.com/gdh1995/vimium-c/wiki/Enable-or-Disable-all-frames-by-a-shortcut)  
GitHub  
Enable or Disable all frames by a shortcut - GitHub  
Oct 12, 2021 — When you happen to want to disable Vimium C for a while, you can turn off it by clicking the Vimium C icon at the top-right corner...
* [](https://github.com/philc/vimium)  
GitHub  
philc/vimium: The hacker's browser. - GitHub  
You may remap or unmap any of the default key bindings. Unmaps a key and restores Chrome's default behavior (if any). This is usef...
* [](https://gist.github.com/mirulkhanal/779af6f9e9be070ad37375ef722fabfb)  
GitHub  
Vimium Keybinds - GitHub Gist  
Navigating your history: - H go back in history - L go forward in history Manipulating tabs: - J, gT go one tab left - K, gt go on...

Show all

# all vscode vim shortcuts

### all vscode vim shortcuts

The 

[VSCodeVim extension](https://marketplace.visualstudio.com/items?itemName=vscodevim.vim)

 brings standard Vim modal editing alongside built-in emulated plugins (like Surround and Commentary) directly into Visual Studio Code. Below is the complete reference of essential shortcuts organized by mode and function. [](https://marketplace.visualstudio.com/items?itemName=vscodevim.vim)

---

#### 1\. Modes & Switching

| Key             | Action                                                 |
| --------------- | ------------------------------------------------------ |
| Esc or Ctrl + c | Return to **Normal mode**                              |
| i / I           | Enter **Insert mode** before cursor / at start of line |
| a / A           | Enter **Insert mode** after cursor / at end of line    |
| o / O           | Open new line below / above and enter **Insert mode**  |
| v / V           | Enter character-wise / line-wise **Visual mode**       |
| Ctrl + v        | Enter **Visual Block mode** (column selection)         |
| R               | Enter **Replace mode** (overwrite text until Esc)      |
| :               | Enter **Command-line mode**                            |

1\. Modes & Switching

---

#### 2\. Cursor Movement (Navigation)

_Prefix any movement with a number (e.g., `5j`) to repeat it that many times._

| Key                 | Movement                                               |
| ------------------- | ------------------------------------------------------ |
| h / j / k / l       | Left / Down / Up / Right                               |
| w / W               | Next word / WORD (space-separated) start               |
| e / E               | End of current/next word / WORD                        |
| b / B               | Previous word / WORD start                             |
| 0 / ^               | Start of line / First non-blank character              |
| $                   | End of line                                            |
| f{char} / F{char}   | Jump **onto** next / previous {char} on current line   |
| t{char} / T{char}   | Jump **before** next / previous {char} on current line |
| ; / ,               | Repeat last f/t/F/T search forward / backward          |
| gg / G              | Top of file / Bottom of file                           |
| {line}G             | Jump to specific line number                           |
| H / M / L           | Top / Middle / Bottom of visible screen                |
| Ctrl + u / Ctrl + d | Scroll half-page up / down                             |
| Ctrl + b / Ctrl + f | Scroll full-page up / down                             |
| zz / zt / zb        | Center / Top / Bottom current line on screen           |
| %                   | Jump between matching brackets (), \[\], {}            |
| { / }               | Jump to previous / next blank line (paragraph)         |

2\. Cursor Movement (Navigation)

---

#### 3\. Editing & Operators

_Combine operators (`d`, `c`, `y`) with motions (e.g., `dw` \= delete word) or text objects (e.g., `ci"` \= change inside quotes)._

| Key                     | Action                                               |
| ----------------------- | ---------------------------------------------------- |
| x / X                   | Delete character under / before cursor               |
| r{char}                 | Replace single character with {char}                 |
| s / S                   | Substitute character / entire line                   |
| d{motion} / dd          | Delete {motion} / Delete entire line                 |
| D                       | Delete to end of line (d$)                           |
| c{motion} / cc          | Change (delete + Insert mode) {motion} / entire line |
| C                       | Change to end of line (c$)                           |
| y{motion} / yy          | Yank (copy) {motion} / entire line                   |
| p / P                   | Paste after / before cursor                          |
| u / Ctrl + r            | Undo / Redo                                          |
| .                       | Repeat last text-changing command                    |
| J                       | Join line below to current line                      |
| \~                      | Toggle case of character under cursor                |
| gu{motion} / gU{motion} | Lowercase / Uppercase {motion}                       |
| \>> / <<                | Indent / Outdent line                                |
| \==                     | Auto-format current line                             |

3\. Editing & Operators

---

#### 4\. Text Objects (Used after `d`, `c`, `y`, `v`)

Use **`i`** for _inner_ (excludes delimiters/whitespace) and **`a`** for _around_ (includes delimiters/whitespace):

* `iw` / `aw`: Inner / around word
* `is` / `as`: Inner / around sentence
* `ip` / `ap`: Inner / around paragraph
* `i"` / `a"`, `i'` / `a'`, `` i` `` / `` a` ``: Inside / around quotes
* `i(` / `a(`, `i[` / `a[`, `i{` / `a{`: Inside / around brackets/braces
* `it` / `at`: Inside / around HTML/XML tags

---

#### 5\. Search & Replace

| Key            | Action                                                |
| -------------- | ----------------------------------------------------- |
| /{pattern}     | Search forward for {pattern}                          |
| ?{pattern}     | Search backward for {pattern}                         |
| n / N          | Repeat search in same / opposite direction            |
| \* / #         | Search forward / backward for exact word under cursor |
| :nohl          | Clear search highlighting                             |
| :%s/old/new/g  | Replace all occurrences of old with new in file       |
| :%s/old/new/gc | Replace all occurrences with confirmation             |

5\. Search & Replace

---

#### 6\. Built-In VSCodeVim Plugins

VSCodeVim includes several popular Vim plugins out of the box: 

* **Vim Commentary**
  * `gcc`: Toggle comment on current line
  * `gc{motion}`: Toggle comment over `{motion}` (e.g., `gcap` comments a paragraph)
* **Vim Surround**
  * `ys{motion}{char}`: Add surrounding `{char}` (e.g., `ysiw"` wraps word in quotes)
  * `cs{old}{new}`: Change surrounding `{old}` to `{new}` (e.g., `cs"'`)
  * `ds{char}`: Delete surrounding `{char}` (e.g., `ds(`)
  * `S{char}`: Wrap selection in `{char}` while in Visual mode
* **Multi-Cursor Mode**
  * `gb`: Add cursor to next occurrence of word under cursor (like `Ctrl+d` / `Cmd+d` in VS Code)

---

#### 7\. Windows, Tabs & Code Folding

| Key                   | Action                                      |
| --------------------- | ------------------------------------------- |
| Ctrl + w then v / s   | Split editor vertically / horizontally      |
| Ctrl + w then h/j/k/l | Focus split window left / down / up / right |
| Ctrl + w then q       | Close active split window                   |
| gt / gT               | Switch to next / previous editor tab        |
| za                    | Toggle code fold at cursor                  |
| zo / zc               | Open / Close code fold at cursor            |
| zR / zM               | Open / Close all folds in file              |
| gd                    | Go to definition (VS Code integration)      |
| gh                    | Show hover tooltip (VS Code integration)    |

7\. Windows, Tabs & Code Folding

---

#### 8\. Command-Line Mode (`:`)

| Command    | Action                               |
| ---------- | ------------------------------------ |
| :w / :wa   | Save current file / Save all files   |
| :q / :qa   | Close current file / Close all files |
| :wq or :x  | Save and close current file          |
| :q!        | Close file without saving            |
| :e {file}  | Open or create {file}                |
| :vsp / :sp | Vertical / Horizontal split          |

8\. Command-Line Mode (:)

For custom remappings (such as setting `Space` as your `<leader>` key or binding `jj` to `Esc`), check the official 

[VSCodeVim Marketplace Documentation](https://marketplace.visualstudio.com/items?itemName=vscodevim.vim)

. 

Would you like help setting up custom **`settings.json` remappings** (like a `<leader>` key or `jj` to escape), or are you looking for shortcuts for a specific workflow like **EasyMotion** or **Neovim integration**?

+7

* [](https://marketplace.visualstudio.com/items?itemName=vscodevim.vim)  
Visual Studio Marketplace  
VSCodeVim/Vim - Visual Studio Marketplace  
Nov 30, 2026 — Vim emulation for Visual Studio Code. Emulated Plugins. VSCodeVim is a Vim emulator for Visual Studio Code. It is highly recommend...
* [](https://www.youtube.com/watch?v=ShfVJ04RHmw&t=67)  
YouTube·Hunter Dev  
VSCode Vim Keyboard Shortcuts Tutorial  
Nov 24, 2022 — VSCode Vim Keyboard Shortcuts Tutorial and I'm going to show you how to use some of the most commonplace Vim keyboard shortcuts no...  
23s
* [](https://gist.github.com/wojukasz/d76ca3162debc66d4227b9dc6049789e)  
GitHub  
VSCode + WhichKey + Vim keybindings | 5-min setup  
Jan 21, 2025 — Ibrahim-Azhar77 commented on Jan 17\. Copy link. Copy Markdown. hey some features are missing like ctrl+f, ctrl+s,. Hi! I noticed t...

Show all
