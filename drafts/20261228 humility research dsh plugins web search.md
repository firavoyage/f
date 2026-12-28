# web search for deepseek harness

12:59 PM

### web search for deepseek harness

You can add or configure web search in [DeepSeek Harness](https://www.deepseek.com/en/harness/) **(`dsh`)** using either the built-in DeepSeek Search API or third-party keyless plugins (helpful if you are using local models via Ollama or want free search without a DeepSeek account). [](https://api-docs.deepseek.com/guides/search/)

#### 1\. Official DeepSeek Web Search

* **Default Setup.** By default, DeepSeek Harness uses DeepSeek’s official search provider, which requires signing in to a DeepSeek account or adding a DeepSeek API key under **Settings → Models**. [](https://github.com/deepseek-ai/deepseek-harness/discussions/2671)
* **Ollama Integration.** If you launch Harness via Ollama (`ollama launch dsh`), web search is enabled automatically as long as you are signed into Ollama (`ollama signin`) and using a tool-supporting model. [](https://docs.ollama.com/integrations/deepseek-harness)
* **Direct API.** If you are building custom tools against the backend, DeepSeek provides a standalone JSON endpoint at `POST https://api.deepseek.com/v1/tools/search` supporting text and image queries (see the [DeepSeek Search & Fetch API Docs](https://api-docs.deepseek.com/guides/search/) for request schemas and billing).

---

#### 2\. Free & Keyless Third-Party Plugins

Because DeepSeek Harness uses a modular plugin system, you can swap out the default search provider for free or self-hosted alternatives. To install any of these, open **Plugins → Add plugin** in the UI or run the CLI command (`npx @deepseek-ai/dsh plugin --profile web add <package-name>`): [](https://github.com/liustack/modsearch)

* **[Keenable (@keenable/dsh-keenable)](https://docs.keenable.ai/integrations/deepseek-harness).** Replaces the built-in `web_search` and `web_fetch` tools with a zero-config, keyless search engine that works with any local or cloud model (requires Harness `0.2.0-rc.2+`).
* **[ModSearch (@liustack/modsearch)](https://github.com/liustack/modsearch).** Works out of the box using Firecrawl's keyless tier (1,000 free monthly credits) and [You.com](http://You.com)'s keyless search, with optional API support for Tavily, Exa, and Grok.
* **[DSH Web Search Plugin (dsh-web-search-plugin)](https://dsh.deepseek404.com/detail.php?id=X-C1811%2Fdsh-web-search-plugin).** Adds a multi-engine selector under **Settings → Web search** supporting keyless Tavily, self-hosted SearXNG, Brave, Serper, Exa, and Firecrawl.
* **[DevBits Web Search](https://github.com/devbitsxyz/devbits-web-search/security).** Shared by a user on [Reddit](https://www.reddit.com/r/LocalLLaMA/comments/1vva30g/web%5Fsearch%5Ftool%5Fin%5Fdeepseek%5Fharness%5Fneeds%5Fapi%5Fkey/), this open-source plugin enables keyless DuckDuckGo searches alongside SearXNG, Brave, and Google Custom Search. [](https://docs.keenable.ai/integrations/deepseek-harness)

Are you trying to set up **free/keyless web search for a local model** (like Ollama), or are you looking to **configure an API-based search provider**? Let me know your setup and I can walk you through the exact configuration steps.

+6

* [](https://www.reddit.com/r/LocalLLaMA/comments/1vva30g/web%5Fsearch%5Ftool%5Fin%5Fdeepseek%5Fharness%5Fneeds%5Fapi%5Fkey/)  
Reddit·r/LocalLLaMA  
web\_search tool in deepseek harness needs api key ... - Reddit  
One user created an open-source web search plugin for DeepSeek Harness … supports keyless DuckDuckGo searches, as well as Brave, T...
* [](https://github.com/deepseek-ai/deepseek-harness/discussions/2671)  
GitHub  
native AnySearch /v1/search provider for DeepSeek Harness  
This plugin provides a native AnySearch WebSearchProvider , allowing the Harness web\_search tool to call AnySearch directly.
* [](https://github.com/liustack/modsearch)  
GitHub  
liustack/modsearch: The strongest free web search ... - GitHub  
ModSearch is a plug-in that greatly strengthens web search, X search, and single-page fetch. Open Plugins in the dsh sidebar. Sett...

Show all

## choose one

choose one

1:00 PM

### choose one

I would go with ModSearch **(`@liustack/modsearch`)**.

It gives you the best balance of convenience and room to grow: it works immediately out of the box with zero configuration or API keys (via [You.com](http://You.com) and Firecrawl's free tier), while still letting you plug in higher-tier engines like Tavily, Exa, or Grok later if you ever need deeper research capabilities.

#### How to Set It Up

* **Via CLI:** Run `npx @deepseek-ai/dsh plugin --profile web add @liustack/modsearch` in your terminal.
* **Via UI:** Open DeepSeek Harness, go to **Plugins → Add plugin**, and enter `@liustack/modsearch`.

_(Note: If you want something purely lightweight with no monthly credit caps to think about, **Keenable** (`@keenable/dsh-keenable`) is a close runner-up since it requires zero setup and has no tiers to manage.)_

Are you running DeepSeek Harness via the **web UI** or the **CLI**? Let me know if you run into any installation errors or need help verifying that the tool is active.

## compare

compare

1:00 PM

### compare

Here is a side-by-side comparison of the four free/keyless web search plugins for DeepSeek Harness (`dsh`), along with how they stack up against the built-in official provider.

#### Plugin Comparison Matrix

| Feature                            | **[ModSearch](https://github.com/liustack/modsearch)** (@liustack/modsearch) | **[Keenable](https://docs.keenable.ai/integrations/deepseek-harness)** (@keenable/dsh-keenable) | **[DSH Web Search Plugin](https://dsh.deepseek404.com/detail.php?id=X-C1811%2Fdsh-web-search-plugin)** (dsh-web-search-plugin) | **[DevBits Web Search](https://www.reddit.com/r/LocalLLM/comments/1wt95ga/i%5Fwanted%5Fa%5Fsimple%5Fway%5Fto%5Fgive%5Fdeepseek%5Fharness/)** (devbits-web-search) | **Official DeepSeek** (Built-in)                                          |
| ---------------------------------- | ---------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| **Default Keyless Engine**         | Firecrawl Keyless (1,000 credits/mo) & [You.com](http://You.com)             | Keenable shared public tier (IP rate-limited)                                                   | Tavily Keyless                                                                                                                 | DuckDuckGo                                                                                                                                                        | None (requires DeepSeek account or API key)                               |
| **Optional Paid / Custom Engines** | Tavily, Exa, Firecrawl, Parallel, Grok (x\_search), Antigravity CLI          | Keenable API key (higher rate limits)                                                           | DeepSeek, Brave, Serper, SerpApi, Exa, SearXNG, Scavio, Firecrawl                                                              | Brave, Tavily, Exa, SearXNG, Google Custom Search                                                                                                                 | DeepSeek Search & Fetch API                                               |
| **Page Fetching (web\_fetch)**     | Cloud browser fetch via Firecrawl/Keenable (renders JS) or local fetch       | Cloud fetch via Keenable servers (returns clean Markdown)                                       | Choice of local HTTP fetch or DeepSeek Fetch API                                                                               | Standard web\_search focus (uses DSH default local fetch)                                                                                                         | DeepSeek Fetch API or anonymous local HTTP                                |
| **Standout Feature**               | Automatic failover & multi-key rotation across engines; X/Twitter search     | Zero configuration; completely offloads URL fetching from your local IP                         | Clean UI dropdown to switch between 9 engines without restarting                                                               | Domain allow/block lists, date filters, and request caps in UI                                                                                                    | Native out-of-the-box integration; works automatically with ollama signin |
| **Best For**                       | Heavy research, JavaScript-heavy sites, and zero-downtime fallback           | Simplicity, privacy (hides your IP on fetches), and quick setup                                 | Users who already have API keys or a self-hosted SearXNG instance                                                              | Privacy-focused users wanting DuckDuckGo + domain filtering                                                                                                       | Users already logged into a DeepSeek or Ollama cloud account              |

Plugin Comparison Matrix

---

#### Key Trade-offs to Consider

* **JavaScript Rendering vs. Speed:** If your agent frequently reads modern, dynamic web apps, **ModSearch** is the strongest pick because its default Firecrawl reader renders JavaScript pages into structured summaries. **Keenable** is faster and cleaner for standard articles since it converts pages straight to Markdown on its own servers. [](https://docs.keenable.ai/integrations/deepseek-harness)
* **Rate Limits & Reliability:** **ModSearch** avoids hard stops by automatically failing over to backup engines if one hits a quota. **Keenable** and **DevBits** rely on single public endpoints (Keenable's public tier or DuckDuckGo) by default, which can occasionally throttle if you run rapid, back-to-back agent loops. [](https://github.com/liustack/modsearch)
* **Self-Hosting & Control:** If you run a local **SearXNG** instance or want strict control over which domains your agent is allowed to visit, **DSH Web Search Plugin** or **DevBits Web Search** are much better fits than ModSearch or Keenable. [](https://www.reddit.com/r/LocalLLM/comments/1wt95ga/i%5Fwanted%5Fa%5Fsimple%5Fway%5Fto%5Fgive%5Fdeepseek%5Fharness/)

Which **trade-off** matters most to your workflow (e.g., **rendering JS pages**, **self-hosted SearXNG**, or **strict domain filtering**)? Let me know and I can share the exact config snippet for that setup.

+4

* [](https://github.com/liustack/modsearch)  
GitHub  
liustack/modsearch: The strongest free web search plugin ... - GitHub  
Automatic failover. When a channel fails or exhausts its quota, the next one takes over. engine, is in the configuration guide. In...
* [](https://www.reddit.com/r/LocalLLM/comments/1wt95ga/i%5Fwanted%5Fa%5Fsimple%5Fway%5Fto%5Fgive%5Fdeepseek%5Fharness/)  
Reddit·r/LocalLLM  
I wanted a simple way to give DeepSeek Harness web search, so I ...  
supports DuckDuckGo. The plugin allows users to switch providers directly in the Harness UI, store credentials for multiple provid...
* [](https://docs.keenable.ai/integrations/deepseek-harness)  
Keenable AI  
DeepSeek Harness web search and fetch - Keenable  
Keenable's servers fetch each page, so the machine running Harness never requests a URL the model chose. Requests to private or in...

Show all

## how much can modsearch work out of box

how much can modsearch work out of box

1:03 PM

### how much can modsearch work out of box

Out of the box, [ModSearch](https://modsearch.io/) works with **zero sign-ups, zero API keys, and zero configuration**. Immediately after installation, it uses **Firecrawl Keyless** as its default engine, which provides  \[Highlight start\] **1,000 free credits per month** \[Highlight end\] . [](https://github.com/liustack/modsearch)

#### What Your Out-of-the-Box Quota Covers

* **Web Search.** Costs **2 credits per 10 search results** (roughly **500 searches per month** if you only run searches).
* **Single-Page Fetching.** Costs **1 credit per basic page scrape** (up to **1,000 pages per month**), returning clean Markdown with JavaScript rendered.
* **Mixed Usage.** In a typical agent session (e.g., 1 search + reading 3 pages = 5 credits), the default free tier covers roughly **200 full research loops per month**.

#### Practical Limits & Caveats Without Setup

* **IP-Based Rate Limits.** Because Firecrawl Keyless requires no account, quotas and per-minute rate limits are tracked by your **IP address**. Shared networks (like offices, universities, or VPNs) share that pool and may hit `429` rate-limit errors faster.
* **No X/Twitter Search.** While ModSearch supports X search (`x_search`), that feature requires adding an optional Grok/xAI API key—it does not work on the keyless tier.
* **Zero-Cost Expansion.** If you ever hit the out-of-the-box limit, ModSearch supports automatic failover—you can extend your free quota by signing into **Antigravity CLI** (`agy`) via browser or adding free-tier API keys from **Tavily**, **Exa**, or **Firecrawl** (none require a credit card).

Would you like to see:

How to **install ModSearch** right nowHow to **connect free backup engines** (like Tavily or Antigravity CLI) for automatic failover

Let me know what would help most!

+1

* [](https://github.com/liustack/modsearch)  
GitHub  
liustack/modsearch: The strongest free web search plugin ... - GitHub  
Free out of the box, no signup. Keyless by default: 1,000 free credits/month, no account, no API key, no card.
* [](https://docs.firecrawl.dev/rate-limits)  
Firecrawl Docs  
Rate Limits  
Keyless usage is free and capped per IP address per day by two limits, The per-minute limits are the same on every plan, so upgrad...
* [](https://www.firecrawl.dev/blog/mcp-limitations-and-challenges)  
Firecrawl  
MCP limitations and challenges in 2027: 7 problems and fixes  
Firecrawl /scrape returns Markdown by default and can strip headers, footers, and navigation. Firecrawl also returns pages as clea...

Show all