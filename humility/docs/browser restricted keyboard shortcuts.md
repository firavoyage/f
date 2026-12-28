# what keyboard shortcuts are non prevent defaultable by browser and os

### what keyboard shortcuts are non prevent defaultable by browser and os

Browser and OS security models block web pages from calling `event.preventDefault()` on **critical window management, tab control, and system-level shortcuts** so malicious sites cannot trap users.

---

#### 1\. Browser-Reserved Shortcuts (Window & Tab Control)

In standard windowed mode across Chrome, Edge, Firefox, and Safari, JavaScript cannot intercept or override shortcuts that create, close, or switch browser contexts (`Cmd` replaces `Ctrl` on macOS):

* **Tab Management:** `Ctrl + T` (New Tab), `Ctrl + W` (Close Tab), `Ctrl + Shift + T` (Reopen Closed Tab), `Ctrl + Tab` / `Ctrl + Shift + Tab` (Cycle Tabs), and `Ctrl + 1` through `Ctrl + 9` (Jump to Tab).
* **Window Management:** `Ctrl + N` (New Window), `Ctrl + Shift + N` (New Incognito/Private Window), and `Ctrl + Shift + W` (Close Window).
* **Browser Escape & Navigation:** `Alt + F4` (Close Window on Windows/Linux), `Cmd + Q` (Quit Browser on macOS), and `Alt + Left/Right Arrow` (in some strict browser contexts).

_(Note: Most browser-reserved shortcuts—like `Ctrl + W`, `Ctrl + T`, and `Ctrl + N`—become preventable if the user enters **Fullscreen Mode** via the Fullscreen API and the site uses the experimental **Keyboard Lock API** (`navigator.keyboard.lock()`), available in Chromium-based browsers)._

---

#### 2\. OS-Reserved Shortcuts (System & Hardware Level)

Operating systems intercept these key combinations at the kernel or window-manager level before the browser engine ever receives the keystroke:

##### **Windows & Linux**

* **Security & Session:** `Ctrl + Alt + Delete` (Security screen) and `Win + L` (Lock screen).
* **Task & Window Switching:** `Alt + Tab`, `Alt + Esc`, `Win + Tab` (Task View), and `Win + D` (Show Desktop).
* **System Utilities:** `Ctrl + Shift + Esc` (Task Manager), `Win + R` (Run dialog), and `PrintScreen` / `Win + Shift + S` (Screen capture).

##### **macOS**

* **Application & Window Switching:** `Cmd + Tab` (App Switcher), `Cmd + ~` (Cycle app windows), and `Cmd + H` (Hide app).
* **System & Security:** `Cmd + Option + Esc` (Force Quit), `Ctrl + Cmd + Q` (Lock Screen), and `Cmd + Space` (Spotlight Search).
* **Screen Capture:** `Cmd + Shift + 3`, `Cmd + Shift + 4`, and `Cmd + Shift + 5`.

---

#### 3\. Hardware & Media Keys

Keys handled directly by firmware or OS audio/display daemons bypass the browser's DOM event loop entirely:

* **Power & Sleep:** Physical Power, Sleep, and Wake keys.
* **System Controls:** Screen brightness, keyboard backlight, volume up/down/mute, and airplane mode keys (unless specifically exposed via the Web Media Session API).

If you're building a web app or game, let me know:

* Your **target platform** (standard browser tab, PWA, or Electron/Tauri)
* Whether your app can require **Fullscreen mode**

I can show you how to safely capture restricted keys or pick conflict-free shortcut alternatives.