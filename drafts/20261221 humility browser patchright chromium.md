# how to install patchright globally

### how to install patchright globally

To install 

Patchright

 globally,  \[Highlight start\] run the global package manager command for your language (**Python** or **Node.js**) outside of a virtual environment or project folder, then download the Chromium browser binary \[Highlight end\] . [](https://pypi.org/project/patchright/)

#### Python (Global)

Make sure no virtual environment (`venv` or `conda`) is active in your terminal, then run: [](https://huggingface.co/blog/CapSolverAI/patchright-capsolver-a-tested-main-context-adapter)

bash

```
pip install patchright
patchright install chromium

```



_(Note: On Linux or macOS systems that restrict global pip installs, you may need `pip install --user patchright` or `pipx install patchright`. See the_ 

_[Patchright PyPI page](https://pypi.org/project/patchright/)_

 _for full Python setup details.)_ 

---

#### Node.js (Global)

Use the `-g` flag with npm to install the CLI and package globally:

bash

```
npm install -g patchright
patchright install chromium

```



_(If you prefer Google Chrome over Chromium, replace `chromium` with `chrome` in the second command. For more details on Node.js setup, check the_ 

_[TestMu AI Patchright guide](https://www.testmuai.com/blog/patchright/)_

_.)_ [](https://www.testmuai.com/blog/patchright/)

---

#### Key Caveats

* **Chromium only.** Patchright only patches Chromium-based browsers; Firefox and WebKit are not supported.
* **Node.js `require` / `import` behavior.** Even when installed globally via `npm install -g`, Node.js scripts usually won't resolve `require('patchright')` unless you link it (`npm link patchright`) or add your global `node_modules` folder to `NODE_PATH`. [](https://github.com/Kaliiiiiiiiii-Vinyzu/patchright-python)

If you let me know:

* Your **operating system** (Windows, macOS, or Linux)
* Your **language** (Python or Node.js)

I can give you the exact PATH or environment setup needed to run it from any directory.

+1

* [](https://pypi.org/project/patchright/)  
PyPI  
patchright · PyPI  
\# Install Patchright with Pip from PyPI. Install Chromium-Driver for Patchright. CHROMIUM based browsers. Firefox and Webkit are n...
* [](https://huggingface.co/blog/CapSolverAI/patchright-capsolver-a-tested-main-context-adapter)  
Hugging Face  
Patchright + CapSolver: A Tested Main-Context Adapter for ...  
Oct 22, 2026 — Install the packages and check prerequisites. Create an isolated environment and install Patchright's Chromium runtime:
* [](https://www.testmuai.com/blog/patchright/)  
TestMu AI  
Patchright: Setup, What It Patches and Where It Stops  
Nov 23, 2026 — Python Verified pip install patchright patchright install chrome # or: patchright install chromium Node.js. Then change the import...

Show all

# how to install patchright globally via bun

11:38 PM

### how to install patchright globally via bun

To install Patchright globally using Bun, install the npm package with the `-g` flag and then download the required browser binary: [](https://bun.com/docs/pm/cli/install)

#### 1\. Install the Package Globally

Run the following command in your terminal using [Bun's global install flag](https://bun.com/docs/pm/cli/install): 

bash

```
bun install -g patchright

```



#### 2\. Install the Browser Binary

Patchright only supports Chromium-based browsers. According to the [Patchright Node.js documentation](https://github.com/Kaliiiiiiiiii-Vinyzu/patchright-nodejs/blob/main/README.md), install either Google Chrome (recommended for better stealth) or Chromium: [](https://github.com/Kaliiiiiiiiii-Vinyzu/patchright-nodejs/blob/main/README.md)

* **For Google Chrome (Recommended):**  
bash  
```  
patchright install chrome  
```  

* **For Chromium:**  
bash  
```  
patchright install chromium  
```  


_(Note: If the `patchright` CLI binary isn't immediately recognized in your `PATH`, ensure `~/.bun/bin` is added to your shell's `PATH`, or run `bunx patchright install chrome`.)_

#### Quick Usage Note

To import a globally installed package in your Bun scripts, make sure your `NODE_PATH` includes Bun's global directory (typically `~/.bun/install/global/node_modules`), or link it into your project with `bun link patchright`. Then swap your standard Playwright import: [](https://docs.chaser.sh/docs/guides/playwright-patchright)

javascript

```
import { chromium } from "patchright";

```



Are you running into any **`PATH` or module resolution errors** when importing `patchright` from global storage, or do you need help with **Docker/Linux dependencies**?

+1

* [](https://github.com/Kaliiiiiiiiii-Vinyzu/patchright-nodejs/blob/main/README.md)  
GitHub  
patchright-nodejs/README.md at main - GitHub  
Patchright is a patched and undetected version of the Playwright Testing and Automation Framework. It can be used as a drop-in rep...
* [](https://bun.com/docs/pm/cli/install)  
Bun  
bun install | Bun Docs  
To install a package globally, use the -g / --global flag. bun install --global cowsay # or \`bun install -g cowsay\` cowsay "Bun!"
* [](https://www.testmuai.com/blog/patchright/)  
TestMu AI  
Patchright: Setup, What It Patches and Where It Stops  
This guide looks at what Patchright actually does, how to install it in Python and Node.js, the setup that its maintainers recomme...

Show all

## compare chrome and chromium

compare chrome and chromium

11:39 PM

### compare chrome and chromium

 \[Highlight start\] **Chromium is the open-source base project, while Google Chrome is Google's consumer browser built on top of it** \[Highlight end\] **.** Both share the exact same Blink rendering engine and V8 JavaScript engine, meaning pages render and execute identically. [](https://neobrowser.ai/learn/what-is-chromium)

#### Core Comparison

| Feature               | Google Chrome                                                                     | Chromium                                                               |
| --------------------- | --------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| **Licensing**         | Proprietary freeware (owned by Google)                                            | Open-source (BSD license)                                              |
| **Media & DRM**       | Includes Widevine DRM (Netflix, Spotify) and proprietary codecs (AAC, H.264, MP3) | Open-source codecs only (VP8/VP9, WebM, Vorbis); no DRM out of the box |
| **Updates**           | Auto-updates silently in the background                                           | No built-in auto-updater; updates manually or via OS package managers  |
| **Google Services**   | Includes Google Account sync, Safe Browsing, crash reporting, and Gemini features | Stripped of Google branding, API keys, and telemetry                   |
| **TLS & Fingerprint** | Standard consumer fingerprint matching millions of real users                     | Identifiable as an unbranded/testing build (e.g., Chrome for Testing)  |

Core Comparison

#### Which One to Choose for Patchright & Automation

Because you are using Patchright, the choice comes down to **stealth vs. reproducibility**: [](https://qaskills.sh/blog/chrome-for-testing-vs-chromium-playwright)

* **Use Google Chrome (`channel: "chrome"`) for web scraping and anti-bot stealth.** Patchright maintainers explicitly recommend real Chrome over bundled Chromium. Anti-bot systems check TLS handshakes, media codecs, and browser signatures—missing Widevine DRM or proprietary codecs is an immediate signal that a browser is an automated Chromium build rather than a real user's machine.
* **Use Chromium (default) for CI/CD and automated testing.** Because Chrome auto-updates, a background update can unexpectedly break tests. Playwright/Patchright's managed Chromium (now distributed via [Chrome for Testing](https://qaskills.sh/blog/chrome-for-testing-vs-chromium-playwright)) stays pinned to an exact version, making test environments reproducible across Docker containers and CI pipelines.

Are you deploying your Patchright script in a **headless Linux/Docker environment** or running it **locally with a visible window**? I can share the exact launch flags (`headless`, `channel`, and `userDataDir` settings) recommended for your setup.

+8

* [](https://www.youtube.com/watch?v=xxuioJkc0J8&t=7)  
YouTube·ThioJoe  
Google Chrome vs Chromium - What's the Difference?  
The video discusses the differences between Google Chrome and Chromium, clarifying that while similar, they are not the same. The ...  
9m
* [](https://itsfoss.com/comparison/chrome-vs-chromium/)  
It's FOSS  
Google Chrome vs Chromium: What's the difference? - It's FOSS  
\# Chromium For starters, the Google-powered sign-in/sync feature is no longer available in Chromium. It supported sign-in and sync...
* [](https://www.reddit.com/r/Playwright/comments/1xzs730/patchright%5Fvs%5Fplaywrightextra%5Fstealth%5Fchromium/)  
Reddit·r/Playwright  
Patchright vs playwright-extra stealth + Chromium major ...  
Avoiding User-Agent Mismatches: Commenters agree that using \`channel="chrome"\` is preferable to manually constructing or normalizi...

Show all

## why does it show Google Chrome for Testing instead of chromium

why does it show Google Chrome for Testing instead of chromium

11:48 PM

### why does it show Google Chrome for Testing instead of chromium

**Starting in** [Playwright v1.57](https://github.com/microsoft/playwright/releases)**, Playwright (and Patchright, which is built on top of it) replaced its custom open-source Chromium builds with Google Chrome for Testing (CfT) as the default browser.** [](https://qaskills.sh/blog/chrome-for-testing-vs-chromium-playwright)

Even though the command and API still use the name `chromium` (e.g., `patchright install chromium` or `p.chromium.launch()`), the binary downloaded under the hood is actually **Google Chrome for Testing**. 

#### Why the Switch Happened

* **Proprietary codecs and features.** Previously, Playwright compiled open-source Chromium from scratch, which lacked proprietary media codecs (like H.264 and AAC) and Google-specific components found in consumer Chrome. Chrome for Testing is an official Google distribution that includes those real Chrome components.
* **Version pinning without auto-updates.** Regular consumer Chrome updates itself silently in the background, breaking test reproducibility. Chrome for Testing gives automation tools a real Chrome binary that never auto-updates and stays locked to an exact version.
* **Lower maintenance overhead.** Instead of Playwright maintainers compiling and hosting custom Chromium binaries for every release, they now pull official, pre-built binaries directly from Google's CfT endpoints.

#### What This Means for Patchright

* **Better out-of-the-box compatibility:** Because CfT includes proprietary media codecs, the default `chromium` binary behaves much closer to real Chrome than the old open-source Chromium build did.
* **Still distinct from consumer Chrome:** Chrome for Testing still displays a _"Chrome is being controlled by automated test software"_ style banner/icon and lacks consumer services like auto-update and Google Account sync. For maximum stealth against strict anti-bot systems, Patchright still recommends installing consumer Chrome (`patchright install chrome`) and launching with `channel: "chrome"`. [](https://github.com/microsoft/playwright/issues/23694)

Would you like to know how to **verify which binary path** Patchright is launching, or how to configure **`channel: "chrome"`** to use standard consumer Chrome instead?

+1

* [](https://qaskills.sh/blog/chrome-for-testing-vs-chromium-playwright)  
QASkills.sh  
Chrome for Testing vs Chromium in Playwright (2026 Guide)  
In Playwright, the channel option (under use or launch ) selects which browser binary and distribution to run. controlling Playwri...
* [](https://github.com/microsoft/playwright/issues/23694)  
GitHub  
\[Feature\] Utilize Chrome for Testing #23694 - playwright - GitHub  
Chrome has a new distro for automated testing, A big problem with Chrome for testing is that it doesn't support ARM, closed as 'no...
* [](https://www.testmuai.com/blog/patchright/)  
TestMu AI  
Patchright: Setup, What It Patches and Where It Stops - TestMu AI  
Chromium and Chrome only; Run three arms on your 20 hardest permitted URLs (Playwright + Chromium, Playwright + Chrome, Patchright...

Show all

## compare w chromium

compare w chromium

11:49 PM

### compare w chromium

[Google Chrome for Testing](https://developer.chrome.com/docs/automation-and-testing/chrome-for-testing) **(CfT) is an official Google Chrome build designed specifically for browser automation, whereas** [Chromium](https://www.chromium.org/Home/) **is the raw, unbranded open-source project.**

While both strip out consumer auto-updates and run on the exact same Blink and V8 engines, CfT bridges the gap between open-source Chromium and regular Google Chrome.

#### Chrome for Testing vs. Chromium

| **Feature**              | **Google Chrome for Testing (CfT)**                                                  | **Open-Source Chromium**                                                                   |
| ------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| **Maintainer & Source**  | Built and officially signed by Google                                                | Community/project-compiled from raw open-source code                                       |
| **Media Codecs**         | Includes proprietary codecs (**H.264, AAC, MP3**) out of the box                     | Open-source codecs only (**VP8/VP9, WebM, Vorbis**)                                        |
| **DRM Support**          | Includes **Widevine DRM** (matches real Chrome's media capabilities)                 | No DRM support out of the box                                                              |
| **Release & Versioning** | Version-pinned with predictable JSON endpoints for every Chrome release              | Raw tip-of-tree snapshots or OS-dependent distro packages without unified release channels |
| **Visual Banner**        | Shows a non-removable _"Chrome for Testing"_ infobar banner at the top of the window | Standard unbranded UI with no testing banner                                               |
| **Resource Footprint**   | Slightly heavier due to bundled Google components and codecs                         | Lighter footprint and lower baseline RAM usage                                             |

Chrome for Testing vs. Chromium

#### Practical Impact in Patchright

* **Why CfT is better than Chromium for scraping:** Websites frequently check supported media codecs (`H.264`/`AAC`) and Widevine DRM availability as part of browser fingerprinting. Open-source Chromium fails those checks unless custom-compiled, whereas Chrome for Testing passes them automatically.
* **Where CfT still falls short of consumer Chrome:** Because CfT includes the _"Chrome for Testing"_ infobar and lacks consumer-only services (like Google Account sync and background auto-update), strict anti-bot systems can still tell it apart from standard `channel: "chrome"`. [](https://chromium.googlesource.com/chromium/src.git/+/HEAD/docs/chrome%5Ffor%5Ftesting/README.md)

Would you like to see how to **suppress the "Chrome for Testing" banner**, or how to **point Patchright to a custom Chromium binary** via `executablePath`?

+5

* [](https://qaskills.sh/blog/chrome-for-testing-vs-chromium-playwright)  
QASkills.sh  
Chrome for Testing vs Chromium in Playwright (2026 Guide)  
\# How to Pin and Select a Channel npx playwright install --with-deps chromium # Verify what got installed. npx playwright install ...
* [](https://github.com/microsoft/playwright/issues/38489)  
GitHub  
Playwright 1.57 - No way to use open-source Chromium, Chrome for ...  
After upgrading to Playwright 1.57, the browser now launches Chrome for Testing instead of the lightweight open-source Chromium us...
* [](https://chromium.googlesource.com/chromium/src.git/+/HEAD/docs/chrome%5Ffor%5Ftesting/README.md)  
Google Open Source  
Chromium Docs - Chrome for Testing Differences  
CfT shows a non removable “Chrome for Testing” Non interactive infobars

Show all
