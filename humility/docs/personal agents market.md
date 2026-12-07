# The Personal Agents Market

*Research notes — compiled December 2026. Figures are drawn from the sources linked at the bottom; where they disagree, that disagreement is flagged in the text. All product names are as reported.*

---

## TL;DR

- **The category flipped from "chat" to "do it for me."** Through 2026 the center of consumer AI moved from assistants that *answer* to agents that *act* — booking, buying, invoicing, negotiating, filing, and remembering. The archetype is **Grok Bot**, an agent with a persistent cloud computer and its own logins, launched by xAI/SpaceXAI on 11 August 2026. [1][2][3]
- **Growth is violent, then lumpy.** Grok Bot hit 418K weekly users by 14 Sept 2026 (+24% week-over-week) and 800K *paid* weekly users by October — Musk called it "the fastest growth of a product that I've ever seen." Meta's **Muse** reached 10M+ set-up users in six weeks and topped the App Store; **Instinct** hit a $10B valuation on ~100K users. [1][2][4][5][6]
- **The unit economics are the story.** Musk admitted "the cost of serving Grok Bot was unsustainably high relative to revenue." Zuckerberg said Muse is so compute-hungry he expects to improve efficiency **10x in a year** before it is profitable. Agents cost more to run than chatbots because they *do* work, not answer it. [1][4]
- **Trust, not capability, is the adoption ceiling.** Only 24% of US online adults trust an AI agent to make routine purchases; only 8% are comfortable with fully autonomous AI support; 85% want control over what data an agent can touch. Consumers trust **retailers** (3.76/5) far more than personal AI brands (2.42/5) to hold their data. [7][8][9][10]
- **The market is a power law.** Just 4.5% of US consumers had a paid personal AI subscription in Aug 2026; only 13% of payers pay for a second tool; the top 1% of spenders pay ~$903/month and account for ~20% of all spend. [11]
- **Whoever owns the workflow entry point wins.** The four strategies — SpaceXAI's cloud computer holding your logins, Meta's chat-app ubiquity, Anthropic's Slack membership, Instinct's SMS-and-delegation — are all bids to become the habit you can't switch away from. [2]
- **Monetization is shifting from subscriptions to commissions and ads.** CICC estimates that by 2030, 76% of China's personal-agent revenue could be *transaction commissions*, not subscriptions; Meta, Instinct, and others are already building toward that. [12][5]

---

## 1. What counts as "the market"

The phrase "personal agent" is used loosely. The useful distinction is between the assistant that **talks** and the agent that **acts**:

| Layer | Examples | What it sells |
|---|---|---|
| **General chat assistant** | ChatGPT, Gemini, Claude, Grok (the chatbot) | Answers, drafting, reasoning |
| **Personal agents** (this report) | Grok Bot, Meta Muse, Instinct, OpenAI "Aeon" | Completed tasks: booking, buying, inbox, invoices, errands |
| **Coding agents** (separate report) | Claude Code, Copilot, Cursor | Shipped code |
| **Companions** | Character.AI, Grok Companions | Emotional connection and presence |
| **Enterprise agent platforms** | Microsoft Copilot, Salesforce Agentforce | Workflow automation at company scale |

The defining technical move of the personal agent is **delegation with credentials**: the agent holds a persistent cloud computer, stores files, browser sessions and logins, and keeps working while you sleep. Grok Bot's pitch is exactly this — a bot that logs into Gmail, Calendar, Notion, Figma and *legacy sites without APIs* by controlling the mouse and keyboard, pausing only for authorization. Instinct does it by giving the agent its own phone number and computer and letting you text it. [2][5]

CICC's framework is the cleanest definition in circulation: a personal agent has four core capabilities — **long-term memory, proactive service, secure controllability, and reliable delivery**. The key word is *proactive*: it acts without a fresh prompt each time. [12]

### Market size (estimates vary widely and scope differs)

There is still no clean, widely accepted standalone number for *consumer personal agents*; most published figures cover the broader "AI assistant" or "AI agents" category. The spread is itself the story:

| Source | Scope | Value | Horizon | CAGR |
|---|---|---|---|---|
| MarketsandMarkets | AI agents (enterprise + consumer) | $7.84B (2025) → $52.62B (2030) | 2030 | 46.3% |
| MarketsandMarkets | AI assistants | $3.35B (2025) → $21.11B (2030) | 2030 | 44.5% |
| The Business Research Company | Personal AI assistants | $3.4B (2025) → $4.84B (2026) → $19.63B (2030) | 2030 | 41.9% |
| market.us | Personal AI assistants | $2.23B (2024) → $56.3B (2034) | 2034 | 38.1% |
| Technavio | Personal AI assistants | +$12.36B (2025–2030) | 2030 | 34.8% |
| Gartner | Cross-functional & consumer agentic AI | $222B opportunity, 13x growth (2025–2030) | 2030 | — |
| CICC (China) | Personal agents | RMB 514B (~$72B) | 2030 | — |

Sources: [13][14][15][16][17][18][19]

Gartner's $222B figure is the broadest ("stand-alone AI agents and assistants across consumers and enterprises"); the CICC number is China-only but is the most detailed bottom-up model of *personal* agents specifically, and its mix assumption (below) is the most provocative. [18][12]

---

## 2. The products, and how popular each one is

### The head

| Product | Owner | Interface | Positioning | Late-2026 standing |
|---|---|---|---|---|
| **Grok Bot** | xAI / SpaceXAI | Standalone app + bundled in SuperGrok/Cursor | "Always-on AI team" with a persistent cloud computer; enterprise/prosumer | **418K weekly (Sept) → 800K paid weekly (Oct); enterprise fastest-growing segment** |
| **Meta Muse** | Meta | Inside Messenger + standalone app | Free, consumer, shopping-first; hooks into Meta's 3.6B-DAU graph | **10M+ set-up users, 5.2M DAU (Nov); #1 on US App Store** |
| **Instinct** | Spear Street | SMS / phone call (no app) | Delegation: hands over credit card + passwords; concierge calls | **~100K users (invite-only); $10B valuation; ~$1B+ annualized transaction volume** |
| **ChatGPT / "Aeon"** | OpenAI | App + web | The incumbent general assistant, repackaging agent capability | **1.2B weekly users; personal agent reportedly in development** |
| **Claude** | Anthropic | Web, app, Slack "member" | Team collaboration channel; agent joins Slack to receive tasks | **#3 assistant by users; strong enterprise/agentic positioning** |
| **Grok** (chatbot) | xAI | X, app, grok.com, Tesla | The general assistant, distinct from Grok Bot | **~117M monthly (Mar 2026) → ~118M (Oct); ~2% share** |

Sources: [1][2][3][4][5][6][12][20][21]

### How the general-assistant base compares

Grok Bot and the personal agents do not sit in a vacuum — they inherit users from the chatbot race. The most-cited measures of that race (end of May 2026, Sensor Tower, unique users across apps and web): **ChatGPT 46.4%** (first time below 50%), **Gemini 27.7%**, **Claude 10.3%**, with Grok, Perplexity, DeepSeek and Meta AI each **under 5%**. [22]

The measures disagree because they count different things — referrals (StatCounter), website visits (Similarweb), or people (Sensor Tower). As of September 2026, GPT was **55.5%** of generative-AI website visits (Similarweb) but **80.5%** of chatbot *referrals* (StatCounter). The robust conclusion: **ChatGPT is the leader, Gemini is the clear challenger, Claude is the clear #3, and Grok is a large-but-stalled second tier.** [21][23]

### Why Grok Bot and Muse are not comparable

It's the single most important measurement caveat:

- **Grok Bot reports *paid weekly users* and is an enterprise-framed product**, bundled into SuperGrok ($30/mo Standard, $100/mo Plus) and Cursor's plans ($20/mo individual, $40/user Teams). It is designed as a "digital chief of staff" for white-collar workers and SMBs. [3]
- **Muse reports *downloads and set-up accounts* and is free**, consumer-framed, distributed inside apps people already open. Its standalone downloads are reported at ~4x Grok Bot's. Downloads are not users; both companies use different definitions. [2][3]

Stacking the two numbers side by side as if they were the same metric is the most common error in coverage of this category. [3]

---

## 3. What different people actually choose

Preference tracks **who the buyer is, not which model is "best."** The category splits along three fault lines: consumer vs. prosumer/enterprise, trust appetite, and whether the user wants an *interface* or wants the agent to disappear.

### By buyer and job

| Segment | Likely choice | Why |
|---|---|---|
| **Enterprise & regulated** | Grok Bot, Claude in Slack, Microsoft | Procurement, auditability, admin controls, existing contracts; businesses are Grok Bot's fastest-growing segment [1] |
| **Pros / white-collar individuals** | Grok Bot (bundled), Claude | Recurring multi-step work — inbox triage, invoices, sales-ops, bug filing [2][3] |
| **Mainstream consumers** | Meta Muse, ChatGPT | Free or already-paid, lives where they already are, low-friction shopping and scheduling [2][4] |
| **Early adopters who want full delegation** | Instinct | Willing to hand over card and passwords in exchange for "just do it" [5][6] |
| **Companionship seekers** | Character.AI, Grok Companions | Emotional, not transactional; a distinct market [24][25] |

The clearest behavioral finding: **the more sensitive the access, the more trust is required, and trust accrues to familiar brands.** In Worldpay's 2025 study across five countries, consumers trusted **retailer-provided agents most** (US score 3.76/5), **mobile/Siri-type agents next** (3.22), and **personal AI brands like ChatGPT least** (2.42). The explanation is familiarity: people already store payment details with retailers. [9]

### What people will delegate — and what they won't

Delegation is **risk-and-repetition graded**, not convenience-graded. In the same research, the tasks people will hand over first are the boring, low-stakes, reversible ones: **paying bills, transport tickets, subscription renewals, entertainment tickets**. Fraud, loss of visibility, and difficulty reversing purchases are the top fears, and only **5% globally reported no concerns at all.** [9]

Trust also has a price ceiling. In Wildfire's July 2025 survey, **61%** would let an agent buy something under $20, falling to **39%** at $100–150 and **19%** above $500. [10]

### The power-law spend pattern

For the paying minority, spend is extraordinarily concentrated. a16z's October 2026 analysis of US card data: **4.5%** of US consumers had an active paid personal subscription to ChatGPT, Gemini or Claude; **only 13%** of payers paid for two or more tools; the **top 1% of spenders paid ~$903/month** and accounted for **19.5%** of all observed consumer AI spend — more than the bottom half combined. The **median** payer spent **$25/month** and barely increased it. [11]

The practical read: the "personal agents market" is currently a **small, rich, prosumer market plus a free-to-huge mainstream market**, with surprisingly little in between. [11]

### The Instinct data point: the trust flywheel

Instinct's disclosed numbers are the most aggressive argument that delegation *is* the product: after ~3 weeks, **~40% of users hand over credit-card details**; among users who connected at least one piece of sensitive info, **retention is ~80%**; and the average user drives nearly **$10,000/year** in annualized transaction volume (≈1/6 of US per-capita consumer spending, though this is a rough comparison). About **50% of commissions come from travel.** [5][6]

This is the "data flywheel" thesis in one line: *more access → better service → more access.* It is also the thesis regulators and privacy researchers are most likely to interrogate. [5]

---

## 4. Trends

### 4.1 From chatbot to "bot as coworker"
The word itself changed. As one Latent Space episode framed it, agents are becoming "bots" — a shorter, more human word for a proactive, continually learning digital coworker that joins meetings and lives in Slack. Grok Bot, Meta's Muse, Cognition's Devin, Instinct, Dots and Duet are all versions of the same idea, and the endpoint described is "personal bots you text or call that remember things about you." [26]

### 4.2 Persistent memory + credentials are the product
Grok Bot's differentiator is not the model — it's that each bot runs its **own persistent cloud computer** with stored files, browser sessions and logins, so it keeps working when you close the app. Multi-bot collaboration (one "chief of staff" bot assigning to specialist bots in a group chat) is the upsell. The moat is state, not intelligence. [2][3]

### 4.3 The entry-point war
Four distinct strategies, all aiming at switching costs:
- **SpaceXAI** — own the cloud computer that holds all the user's login state.
- **Anthropic** — Claude joins Slack as a "member" and receives tasks in the team's collaboration channel.
- **Meta** — be inside the chat app users open every day, with billions of existing accounts and 3.6B DAU of distribution.
- **Instinct** — ask users to hand over cards and passwords for full delegation. [2][5]

Once a bot has taken over an inbox, learned your writing style and remembers your priority clients, replacement is far harder than swapping a chat app. [2]

### 4.4 Monetization moves from subscription to commission and ads
Every serious player is converging on the same conclusion: agents cost more than subscriptions can cover. CICC's bottom-up model is the sharpest statement — by 2030, its base case for China's personal-agent market implies **16.3% subscription, 76.2% transaction commission, and 7.5% advertising** revenue. Meta has said it intends to keep Muse free for most users and take a percentage of commerce; Instinct's founder wants a billion users on a free assistant monetized by commissions. [12][4][5]

### 4.5 The compute-cost problem is structural
Unlike a chatbot, an agent consumes compute across many steps. CICC estimates **~360M tokens/month** and **~$23/month** of hardware cost per user — above many subscription price points. Musk's admission that Grok Bot's serving cost was "unsustainably high relative to revenue," and Zuckerberg's pledge to improve Muse's cost efficiency **10x in a year**, are the same admission from two competitors. **This is the single biggest economic constraint on the category.** [1][4][12]

### 4.6 Free-and-frictionless beats paid-and-powerful, at first
Meta's distribution advantage is real: Muse hit 10M+ downloads in 40 days with only ~10.9M total (10.2M US), reached #1 on the US App Store, and stayed there for most days. It runs **better retention than ChatGPT, Claude and Grok** (30% 7-day, 23% 14-day vs. a rival average of 19% / 16%). But Evercore's analyst notes the retention curve "continues to drift lower through week 8, while ChatGPT's has largely stabilized" — the open question is whether Muse becomes habit or novelty. [2][4]

### 4.7 Agent-to-agent and "the Muse network"
Meta has begun describing going from a "single-player game" to one where "your Muses can work with your friends' and your families'" — and where, to buy something, you don't navigate to a business's website, you *talk to the business's agent*. Instinct's "trusted person network" does the same for coordinating plans. This is the first glimpse of agent-to-agent commerce as a platform strategy. [4][5]

### 4.8 Trust is the throttle, and it is not moving as fast as capability
The trust data is remarkably consistent across vendors and years:
- Only **24%** of US online adults trust AI agents to make routine purchases (Forrester). [7]
- **76%** trust a brand *more* when a human answers, and only **8%** are comfortable with fully autonomous AI support (Concentrix). [8]
- Consumers say the top requirements are **data security/privacy (57%), transparency (48%), and human oversight (46%)** (Zendesk/YouGov, ~10,000 people in 10 countries). [27]
- **85%** want visibility into and control over the data an agent collects (Visa). [28]
- Adobe's top-5 factors for trying agents: **control/approve any action (44%), saves time (44%), saves money (44%), data managed responsibly (36%), accurate/up-to-date (34%)**. [29]

The Forrester finding that **43% of consumers believe brands will eventually market directly to agents** is the tell: people expect agentic commerce to happen, they just don't yet trust it to spend their money. [7]

### 4.9 Companionship is the other demand curve
A parallel, faster-moving market is agents as companions. A 12-month longitudinal study of 2,000+ adults found that **loneliness predicts chatbot use, and increased chatbot use predicts increased loneliness four months later** — a bidirectional, self-reinforcing loop. Among US college students (N=858), **17%** reported using AI for companionship, and loneliness uniquely predicted companionship use but *not* general AI use. This is a distinct market with distinct ethics, and it is growing alongside the productivity agents. [24][25]

---

## 5. Why this is happening

1. **The model is now good enough to *act*, not just answer.** Long-horizon planning, tool use and persistent memory finally let a product log in, do a multi-step task, and follow up later without a human in the loop for every step. That is what turns an assistant into an agent. [12][26]
2. **The tasks are boring, repetitive and checkable.** Consumers delegate bills, tickets, subscriptions and reorders first because those are low-risk and easy to verify. The adoption curve follows *risk and reversibility*, not raw convenience. [9][10]
3. **The value proposition is measurable.** "Saves money" and "saves time" are consistently the top two motivators, and price sensitivity scales with transaction size. Agents that demonstrably save money get adopted first. [10][28][29]
4. **Distribution decides the early winners.** Meta's Muse is popular because Meta can force-install it into a graph of 3.6 billion daily users and spend 39% of its ad budget marketing it. Grok Bot's growth is amplified by X, social, YouTube and podcasts. Capability alone doesn't win adoption; reach does. [2][23]
5. **Credentials are the moat.** Once an agent has your inbox, calendar, card and login state, switching costs are enormous. That is why the strategies differ so much on *where* the agent lives — cloud machine, chat app, Slack, or SMS. [2][5]
6. **But the economics don't work yet.** An agent that costs ~$23/month to serve cannot be sold profitably at a $20–30 subscription. The whole industry is therefore being pushed toward commissions and ads, and toward whoever can cut inference cost fastest. [1][4][12]
7. **Trust is the real bottleneck.** Capability is no longer the limiting factor; willingness to hand over the keys is. The winners will be the brands consumers already trust with money — which is why retailers currently out-trust AI companies, and why Meta's "Confidential VM" and Instinct's data flywheel are strategic, not cosmetic. [8][9][10]

---

## 6. Bottom line

Personal agents are the first consumer AI category where the product is **delegation itself** — holding your logins, spending your money, and continuing to work while you're gone. Adoption is moving fast at the top (hundreds of thousands to tens of millions of users in weeks) and the strategic battles are already drawn around four entry points: the cloud computer, the chat app, the team workspace, and the phone.

Two constraints will decide the next twelve months. The first is **unit economics**: agents consume far more compute than chatbots, current subscriptions don't cover it, and the whole industry is pivoting toward commissions and advertising as the real business model. The second is **trust**: the majority of consumers are not yet willing to hand over their credentials, and the brands they trust to do so are not, so far, the AI companies. Whoever solves the cost problem *and* earns the keys — not just the demo — wins.

---

## Sources

1. Yahoo Finance — "Grok Bot is growing fast—but Elon Musk says its costs are 'unsustainably high'" (Nov 2026): https://finance.yahoo.com/technology/ai/articles/grok-bot-growing-fast-elon-190316873.html
2. Tiger Brokers — "The Battle for Personal AI Agents Heats Up: Grok Bot Surges in Weekly Users, Muse Tops the App Store…" (Sept 2026): https://www.itiger.com/news/1144446269
3. Barchart — "Grok Bot Sees User Base Extend 400K. What This Means for SPCX Stock" (Sept 2026): https://www.barchart.com/story/news/4798588/grok-bot-sees-user-base-extend-400k-what-this-means-for-spcx-stock
4. TechCrunch — "Meta says Muse has over 10M users, with shopping a top activity" (Oct 2026): https://techcrunch.com/2026/10/21/meta-says-muse-has-over-10m-users-with-shopping-a-top-activity/ ; TechCrunch — "Meta's Muse hits 10M US downloads in 40 days" (Oct 2026): https://techcrunch.com/2026/10/20/metas-muse-hits-10m-u-s-downloads-in-40-days/ ; Yahoo Finance — "Everyone stopped talking about Meta's Muse AI…" (Nov 2026): https://finance.yahoo.com/markets/article/everyone-stopped-talking-about-metas-muse-ai-the-usage-data-tells-a-different-story-155853511.html
5. TechCrunch — "Viral AI agent Instinct raises $1B Series C at a $10B valuation" (Sept 2026): https://techcrunch.com/2026/09/28/viral-ai-agent-instinct-raises-1b-series-c-at-a-10b-valuation/ ; 36Kr — "Silicon Valley's Top Post-2000s Talent Unveils 5 Non-Consensus AI Assistant Viewpoints" (Oct 2026): https://eu.36kr.com/en/p/4019986928029832
6. PYMNTS — "Personal AI Agent Instinct Ups Valuation to $10 Billion in 1 Month" (Sept 2026): https://www.pymnts.com/news/artificial-intelligence/2026/personal-ai-agent-instinct-quadruples-valuation-to-10-billion-in-1-month/ ; Tech Funding News (Sept 2026): https://techfundingnews.com/ai-agent-instinct-jumps-to-10b-valuation-with-1b-led-by-sequoia-benchmark-and-coatue/
7. Forrester — "Many US Consumers Believe In Agentic Commerce, But Few Trust It To Make Purchases" (Nov 2025): https://www.forrester.com/report/many-us-consumers-believe-in-agentic-commerce-but-few-trust-it-to-make-purchases/RES188737
8. Concentrix — Consumer survey on agentic AI (May 2025): https://www.concentrix.com/about/news/concentrix-consumer-survey-results-highlight-agentic-ai/
9. Worldpay — "Who do consumers trust with their data?" (Aug 2025): https://www.worldpay.com/en/insights/articles/who-do-consumers-trust-with-their-data
10. Wildfire Systems — "The AI Shopping Shift" (2025 survey): https://www.wildfire-corp.com/hubfs/Content%20Offers/The-AI-Shopping-Shift-Wildfire-Systems-2025-Survey-Report-Whitepaper.pdf
11. a16z — "The Top 100 Gen AI Consumer Apps — 7th Edition" (Oct 2026): https://a16z.com/100-gen-ai-apps-7/
12. CICC — "AI 十年展望（三十一）：Personal Agent——消费级 AI 的破晓时分" (Nov 2026): https://finance.sina.cn/2026-11-04/detail-inixpmfh1799413.d.html ; English summary: https://news.platform.elebank.com/en/post/1003375313/cicc-s-10-year-ai-outlook-personal-agents-the-dawn
13. MarketsandMarkets — AI agents market to 2030: https://www.researchandmarkets.com/reports/6007585/ai-agents-market-agent-role-productivity-and ; AI Assistant Market release: https://www.prnewswire.com/news-releases/ai-assistant-market-worth-21-11-billion-by-2030--marketsandmarkets-302526251.html
14. The Business Research Company — Personal AI Assistant Market Report 2026: https://www.researchandmarkets.com/reports/6226037/personal-ai-assistant-market-report
15. market.us — Personal AI Assistant Market: https://market.us/report/personal-ai-assistant-market/
16. Technavio — Personal AI Assistant Market 2026–2030: https://www.technavio.com/report/personal-ai-assistant-market-industry-analysis
17. TIN Research — AI agents market forecast (Oct 2026) — see also EarlyConviction's summary: https://earlyconviction.com/future/personal-ai-agents/
18. Gartner — "Forecasting the $222 Billion Opportunity for Cross-Functional & Consumer Agentic AI" (Aug 2026): https://www.gartner.com/en/documents/8262857
19. EarlyConviction — "The Future: Personal AI agents" (Oct 2026): https://earlyconviction.com/future/personal-ai-agents/
20. IBTimes — "ChatGPT vs Gemini vs Grok vs Claude: Which AI Grew Fastest in 2026" (Dec 2026): https://www.ibtimes.com.au/ai-chatbot-race-gemini-claude-gain-chatgpt-1879954
21. Whizi Research — "AI Chatbot Market Share: ChatGPT 46% to 80% by Source" (Oct 2026): https://whizi.io/resources/ai-chatbot-market-share/
22. TechCrunch — "ChatGPT's market share slips below 50% for first time" (Jun 2026): https://techcrunch.com/2026/06/16/chatgpts-market-share-slips-below-50-for-first-time/
23. Business of Apps — Grok Revenue and Usage Statistics (2026): https://www.businessofapps.com/data/grok-statistics/
24. Folk & Dunn — "How Does Turning to AI for Companionship Predict Loneliness and Vice Versa?" (Psychological Science, 2026): https://journals.sagepub.com/doi/full/10.1177/09567976261427747
25. Liu et al. — "Loneliness and generative AI use for companionship among college students" (2026): https://doi.org/10.1016/j.chbah.2026.100348
26. Latent Space — "Why AI Agents Are Turning Into Bots" (Dec 2026): https://finance.biggo.com/podcast/83b2241759df3e85
27. Zendesk / YouGov — Global survey on consumer trust in personal AI assistants (Jun 2025): https://www.zendesk.com/newsroom/press-releases/global-survey-reveals-growing-consumer-trust-in-personal-ai-assistants/
28. Visa — "Earning Consumer Trust In The Age Of Agentic Commerce" (2025): https://corporate.visa.com/content/dam/VCOM/corporate/products/documents/earning-consumer-trust-in-the-age-of-agentic-commerce.pdf
29. Adobe — "Assistants to Agents: The AI Evolution in Australia" (Jul 2025): https://news.adobe.com/news/downloads/pdfs/2025/07/07022025-assistants-to-agents-the-ai-evolution-in-australia-report.pdf
30. Bain & Company — "Agentic AI Commerce Hinges on Consumer Trust" (Jul 2025): https://www.bain.com/insights/agentic-ai-commerce-hinges-on-consumer-trust/
31. FourWeekMBA — "JPMorgan: Muse's Second 10M Downloads Took 28 Days, Not 40" (Nov 2026): https://fourweekmba.com/ai-jpmorgan-muses-second-10m-downloads-took-28-days-not-40/
32. The Verge — "10 million people have already set up Muse agents" (Oct 2026): https://www.theverge.com/tech/1016029/10-million-people-have-already-set-up-muse-agents
