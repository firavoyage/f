# The Chatbot Market

*Research notes — compiled from the sources linked at the bottom. Figures are drawn from the linked sources; where they disagree, the disagreement is flagged in the text. Product names and metrics are as reported.*

---

## TL;DR

- **ChatGPT still owns the category, but its grip is loosening.** It remains the default assistant for most of the world — a reported ~1.2 billion weekly users by late 2026 — yet its share of AI chatbot web visits fell from **71.8% (Oct 2025) to 56.4% (Sept 2026)**, and its share of AI prompt volume dropped from **70% to 50%** between January and June 2026. [1][2][3]
- **Gemini is the real challenger, mostly on distribution.** Bundled into Android, Gmail, and Search, Gemini reached **~1 billion monthly users** and grew its share of chatbot web visits from **13.6% to 25.0%** in the same window. [1][2][4]
- **Claude grew fastest in percentage terms, from a small base.** Its share of chatbot web visits rose from **2.3% to 9.6%** (and up to ~11.7% in other cuts), the largest relative jump of any major assistant. [1][2]
- **Everyone uses more than one.** The average US AI user now runs **3.0 general assistants** (up from 2.2 in 2025); only **9% of consumers pay for more than one AI subscription**. The category is a "default tool" market — users start with one assistant and reach for a specialist only when it fails. [4][5]
- **The market is big and growing fast, but numbers vary wildly by definition.** The global *chatbot* market was ~**$9.6B in 2025**, forecast to **$31B–$52B by 2033** (CAGR ~19.6%–29.3%). Direct comparison across reports is unreliable. [6][7][8]
- **Why people pick a bot:** ease of use, instant responses, summarization, ideation, an ad-free UI, and a conversational, human-like feel — often at the cost of occasional factual precision. [4][9]
- **Enterprise is the next battleground.** ChatGPT Enterprise and Microsoft Copilot sit within a fraction of a percent of each other in workplace usage, but **employee preference for ChatGPT is undercutting Copilot sales** — firms that bought Copilot struggle to pull workers off ChatGPT. OpenAI reports **7M+ workplace seats**. [10][11]
- **Chatbots are turning into agents.** The center of gravity is shifting from passive Q&A to autonomous multi-step execution, multimodality, and voice — the "chatbot" label is becoming dated. [12][13]

---

## 1. The landscape: who is actually in the market

"Chatbot" now spans several distinct products with different jobs. The useful split:

| Layer | Examples | What it sells |
|---|---|---|
| **General assistants** (this report) | ChatGPT, Gemini, Claude, Copilot, Grok, Meta AI, Perplexity, DeepSeek | Answers, drafting, reasoning, search — the default daily driver |
| **Coding assistants** | Claude Code, Cursor, GitHub Copilot | Shipped code |
| **Personal agents** | Grok Bot, Meta Muse, Instinct (separate report) | Completed tasks, not answers |
| **Enterprise platforms** | ChatGPT Enterprise, Microsoft 365 Copilot, Gemini Workspace | Workflow automation at company scale |
| **Companions** | Character.AI, Grok Companions | Emotional connection and presence |

The defining consumers of this market are the general-purpose assistants. Their selling point is breadth — one tool for questions, writing, coding, analysis, and increasingly voice and vision. [1][12]

---

## 2. Market share: the leader is still the leader

Different measurement methods tell a consistent *directional* story: ChatGPT leads, Gemini is closing, Claude is growing fastest in relative terms, and the long tail is fragmenting.

### Web traffic share (Similarweb, global chatbot visits)

| Assistant | Oct 2025 | Sept 2026 | Change |
|---|---|---|---|
| **ChatGPT** | 71.8% | 56.4% | −15.4 pts |
| **Gemini** | 13.6% | 25.0% | +11.4 pts |
| **Claude** | 2.3% | 9.6% | +7.3 pts |
| **Copilot** | — | ~4%–10%* | — |
| **Perplexity** | ~14% (peak) | mid single digits | — |
| **DeepSeek / Grok** | — | low single digits | — |

\* Copilot's figure covers its standalone website only; it excludes the versions built into Windows and Office, which materially understates real use. [1]

ChatGPT's September 2026 traffic (an estimated ~5.9B visits) was still **more than every other chatbot combined**, and roughly **7x** the combined visits of DeepSeek, Grok, Copilot, and Perplexity. Its lead over Gemini narrowed from 58.2 points to 31.4 points over the year. [1]

### Prompt volume (Comscore, Jan–Jun 2026)

A different lens — direct interaction rather than browser visits — shows the same drift:

| Assistant | Jan 2026 | Jun 2026 |
|---|---|---|
| **ChatGPT** | 70% | 50% |
| **Gemini** | 17% | 30% |
| **Claude** | 2% | 11% |

Comscore also found mobile growth outpacing desktop — AI assistant adoption rose **25% on mobile vs 12% on desktop** since the start of 2025. [2]

### Who reports what (and why it's messy)

There is no single metric. Three families of numbers exist, and they are routinely quoted as if comparable:

- **Web analytics** (Similarweb, Statcounter) — capture browser visits, undercount native mobile apps and embedded features.
- **Panel prompt tracking** (Comscore) — measures interaction depth, relies on a panel.
- **Self-reported surveys** (Pew, Ipsos, YouGov, Menlo) — depend on how the question is framed ("ever used" vs "past week" vs "preferred").

Vendor numbers (OpenAI's ~1.2B weekly users, Google's ~1B monthly Gemini users) use non-standardized definitions and cannot be compared directly against third-party traffic data. [1][3][14]

---

## 3. What different people actually choose

Who leads depends entirely on *who is counted* — everyone, people who already use AI, or companies that pay.

### Among all US adults (Pew, Feb 2026)

"Ever used" a chatbot — 5,119 US adults, probability-based:

| Tool | Share |
|---|---|
| ChatGPT | 44% |
| Gemini | 24% |
| Copilot | 17% |
| Meta AI | 14% |
| Grok | 8% |
| Claude | 6% |
| Character.AI | 3% |

### Among US adults, past week (Ipsos, Mar 2026)

A stricter test; more than one service could be named. **49% had used no AI service that week.**

| Tool | Share |
|---|---|
| ChatGPT | 31% |
| Gemini | 21% |
| Copilot | 11% |
| Meta AI | 8% |
| Grok | 5% |
| Claude | 3% |
| Perplexity | 2% |

### Among people who already use AI (Menlo Ventures, Jul 2026)

Shares of *AI users*, not of all adults — and most use more than one, so they don't sum to 100%:

| Tool | 2026 | 2025 |
|---|---|---|
| ChatGPT | 60% | 45% |
| Gemini | 58% | 36% |
| Claude | 20% | 7% |

Average number of general assistants used: **3.0** (up from 2.2). [4][5][14]

### Preference (YouGov, Feb–Jul 2026)

Among US adults who used generative AI in the past 30 days: **33.7% prefer ChatGPT**, **18.2% prefer Gemini**. Gemini recorded the largest positive shift in preference (+6.8 pts). **Knowledge workers are significantly more likely to prefer ChatGPT and Claude** than frontline workers. [15]

### Demographics

- **Age:** Adoption skews young — 58% of US adults 18–29 reported using ChatGPT vs. the overall 34% (mid-2025). [3]
- **Teens:** By late 2025, **64% of US teens (13–17)** used AI chatbots; ChatGPT led at 59%, Gemini 23%, Meta AI 20%. About 26% used ChatGPT for schoolwork. [3]
- **Education:** Highest among adults with postgraduate degrees (52%). [3]
- **Korea (official census-style survey):** 44.5% of people aged 3+ had used a generative-AI service; office workers were highest at **71.9%**. [14]
- **Workplace:** 55% of employed adults rarely or never use AI chatbots for work; only 16% use them at least a few times a month. [3]

---

## 4. Why people choose what they choose

### Why ChatGPT

- **First-mover habit.** It defined the category; for most users it *is* AI. [11][14]
- **Ease of use and instant response.** The most-cited reasons in surveys. [4][9]
- **Perceived accuracy.** ChatGPT leads on accuracy perception among AI users (net +30.3). [15]
- **Ad-free, conversational UI.** Daily users frequently say they value the human-like tone. [9]
- **Trade-off:** research suggests heavy users will accept occasional factual inaccuracies in exchange for conversational ease. "Personality over precision." [9]

### Why Gemini

- **Distribution.** Wired into Android, Gmail, Search, and Workspace — the path of least resistance for Google users. [1][4]
- **Switchers cite:** deeper integration with Google Workspace/Drive/Gmail, native NotebookLM integration, large context windows (up to ~2M tokens), built-in fact-checking ("Double-Check"), and bundled storage/subscription value. [9]

### Why Claude

- **Growth from a small base**, strongest among developers and knowledge workers. [1][4][15]
- **Trust and quality-per-token reputation**, particularly for coding and long-document work. Academic work reports Claude scoring well on head-to-head trust ratings. [1]
- Enterprises on one spending platform show **Anthropic and OpenAI close on seats, with Anthropic taking most token spend**. [14]

### Why Copilot

- **Enterprise contracts and Microsoft integration.** Retains the highest overall seat count in large companies. [13]
- **The catch:** employee preference for ChatGPT undermines Copilot — companies that bought it struggle to get workers to switch, a "first-mover advantage" for OpenAI. [10][11]

### Developers

Developer tool preference is sample-dependent and split from the consumer chatbot market:
- **Claude Code** (CLI agent) and **Cursor** (AI-native IDE) lead among startups and JS/TS/Python developers. [13]
- **GitHub Copilot** retains the most seats in large enterprises via existing contracts. [13]

---

## 5. Use cases: what people actually do

Menlo's segmentation of consumer interactions: **asking questions/guidance (~49%)**, **practical tasks such as drafting text and programming (~40%)**, and **casual exploration/play (~11%)**. [4]

Common **workplace** uses: research (57%), text editing (52%), drafting documents (47%), summarization (40%), ideation (35%), and code writing / data analysis (27%). [3]

Motivations overall cluster around **productivity (55%–68%)** and **curiosity/novelty (30%–51%)**. Only a small minority (9%–12%) use chatbots primarily for social interaction or emotional support — and studies find chatbot use alone does not reduce loneliness; longer sessions among high-neuroticism or problematic-usage users correlate with *higher* reported loneliness. [16]

---

## 6. What people pay

Subscriptions are tiered, with a clear ~$20 mass-market layer and a $100–$250 power layer:

| Tier | Products | Price |
|---|---|---|
| **Free** | ChatGPT, Gemini, Claude, Copilot | $0 (usage caps) |
| **Standard** | ChatGPT Plus, Claude Pro, Google AI Pro | ~$20/mo |
| **Power** | ChatGPT Pro | ~$200/mo |
| **Power** | Claude Max | ~$100–$200/mo |
| **Power** | Google AI Ultra | ~$125–$250/mo |

Free tiers remain the overwhelming on-ramp; paid conversion is a small slice of users, and **only ~9% of consumers pay for more than one AI subscription**. [5][13]

---

## 7. The market size (and why the numbers disagree)

"Chatbot market" is defined differently by nearly every analyst. The spread is the story:

| Source | Scope | 2025 | Forecast | CAGR |
|---|---|---|---|---|
| Grand View Research | Chatbot market | $9.6B | $41.2B (2033) | 19.6% |
| Grand View (conversational AI) | Chatbots segment | $9.6B | $51.9B (2033) | 23.5% |
| Mordor Intelligence | Chatbot market | $9.3B | $32.45B (2031) | 23.15% |
| The Business Research Co. | AI chatbot | $11.06B | $35.71B (2030) | 25.7% |
| Research and Markets | AI chatbot | $8.6B (2024) → $11.14B | $31.11B (2029) | 29.3% |

**Why they diverge:** differing definitions of revenue streams, base years, geography splits, services attachment, and how free/bundled chatbot features are treated. North America is the largest region across essentially all reports; Asia-Pacific is the fastest-growing. [6][7][8]

---

## 8. Trends to watch

1. **Chat → agent.** The category is moving from answering questions to executing multi-step workflows under bounded human oversight ("agentic execution"). The "chatbot" framing increasingly undersells what the products do. [12][13]
2. **Multimodality and voice.** Over **1 in 6** AI-platform searches use multimodal input (voice, images, PDFs, video). "Voice reasoning models" with real-time streaming are emerging to fix turn-taking and interruptions. [13]
3. **Fragmentation of the default.** Users are diversifying tools — average 3.0 assistants each — but the *default* habit (ChatGPT or Gemini) is sticky, and specialists only get called when the default fails. [4][5]
4. **Mobile over desktop.** Mobile AI adoption is growing about twice as fast as desktop. [2]
5. **Distribution beats brand.** Gemini's rise tracks Google's OS-and-suite reach more than any single capability milestone. Bundling is the strongest lever in the market. [1][4]
6. **Enterprise seats vs. employee preference.** The corporate fight is between pre-installed Copilot and worker-preferred ChatGPT; token spend (favoring Anthropic) is diverging from seat counts. [10][11][14]
7. **Zero switching cost, high habit cost.** Switching tools is technically trivial and only 9% pay for more than one — yet behavior is sticky because the assistant is where the user's history, memory, and muscle memory live. [4][5]

---

## 9. Caveats

- **No standardized metric.** Web visits, prompt volume, and survey self-reports measure different things; vendor first-party numbers are not comparable to third-party analytics. Any single "market share" number should be treated as one lens, not the truth.
- **Traffic undercounts native apps, APIs, enterprise seats, and embedded features** — so Copilot and mobile-first tools are likely understated by web-traffic rankings.
- **"Ever used" ≠ "use often."** Trial rates (44% of US adults) vastly exceed weekly use (31%) and work use (small).
- **Analyst market-size numbers are not apples-to-apples**; the range across reports is larger than many single-year growth figures.
- **Several sources in this space carry disclosures** (e.g., Menlo Ventures invests in Anthropic) and should be read with that in mind.

---

## Sources

1. Quartz / Similarweb — *The 7 most-used AI chatbots ranked by share of web traffic in 2026* — https://qz.com/most-used-ai-chatbots-web-traffic-2026-visual-capitalist
2. Comscore — *Latest AI Intelligence Report Shows Competition Intensifying* — https://comscore.gcs-web.com/news-releases/news-release-details/comscores-latest-ai-intelligence-report-shows-competition
3. Pew Research Center — *34% of US adults have used ChatGPT* and related — https://www.pewresearch.org/short-reads/2025/06/25/34-of-us-adults-have-used-chatgpt-about-double-the-share-in-2023/
4. Menlo Ventures — *2026: The State of Consumer AI* — https://menlovc.com/perspective/2025-the-state-of-consumer-ai/
5. IBTimes AU — *ChatGPT vs Gemini vs Grok vs Claude: Which AI Grew Fastest* — https://www.ibtimes.com.au/ai-chatbot-race-gemini-claude-gain-chatgpt-1879954
6. Grand View Research — *Chatbot Market Size, Share & Growth* — https://www.grandviewresearch.com/industry-analysis/chatbot-market
7. Mordor Intelligence — *Chatbot Market Size Report & Industry Trends* — https://www.mordorintelligence.com/industry-reports/global-chatbot-market
8. The Business Research Company / GII — *AI Chatbot Global Market Report 2026* — https://www.giiresearch.com/report/tbrc1978089-artificial-intelligence-ai-chatbot-global-market.html
9. arXiv — *Personality over Precision: Exploring ChatGPT for Search* — https://arxiv.org/abs/2511.06447
10. OpenAI — *The State of Enterprise AI 2025* — https://openai.com/business/guides-and-resources/the-state-of-enterprise-ai-2025-report/
11. Bloomberg — *ChatGPT vs Copilot: Inside the OpenAI and Microsoft Rivalry* — https://www.bloomberg.com/news/articles/2025-06-24/chatgpt-vs-copilot-inside-the-openai-and-microsoft-rivalry
12. tblocks — *Conversational AI Trends: From Chatbots to Execution* — https://tblocks.com/articles/conversational-ai-trends/
13. State of Code 2025 / The Pragmatic Engineer 2025 Survey — https://www.stateofcode.ai/2025/survey/result · https://newsletter.pragmaticengineer.com/p/the-pragmatic-engineer-2025-survey
14. How We Use AI — *Which AI tools people use, and how* (aggregating Pew, Ipsos, Menlo, Korea MSIT) — https://howweuseai.org/channels-and-vendors.html
15. YouGov via MarketingProfs — *The Most Preferred Generative AI Assistants in the US* — https://www.marketingprofs.com/charts/2026/55564/the-most-preferred-generative-ai-assistants-in-the-us
16. AIES — *Empirical Model of Chatbot Usage and Loneliness* — https://doi.org/10.1609/aies.v8i2.36658
