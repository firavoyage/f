# The Coding Agents Market

*Research notes — compiled December 2026. Figures are drawn from the sources linked at the bottom; where they disagree, that disagreement is the point and is flagged in the text.*

---

## TL;DR

- **The category went mainstream.** Coding assistants/agents are now the single most-used AI use case among developers — ahead of general chat. In Stack Overflow's 2026 survey, 66% of respondents used a coding agent at work, and 73% of those users used one daily. JetBrains' 2026 Developer Ecosystem Survey (15,000+ professional devs) found ~90% used an AI coding agent at work at least weekly and 68% daily. [1][2][3]
- **The leaderboard flipped.** GitHub Copilot entered 2025 with roughly a third of the market and a two-year head start. By late 2026, Anthropic's Claude Code is the most-used tool by most measures, Copilot and Cursor have bled share, and OpenAI's Codex is the fastest riser. The "first-mover advantage" did not hold. [4][5][6]
- **Terminal/CLI agents won the interface war.** Terminal agents went from ~21% of primary-tool usage in Jan 2026 to ~40% by Nov 2026; IDE extensions fell from ~41% to ~28%. [4]
- **Four products hold ~77% of primary-tool share**, up from ~71% in January — concentrating fast even as the order keeps changing. [4]
- **Money follows the agents.** Cursor (Anysphere) went from $0 to >$2B annualized revenue in ~4 years, was valued at $29.3B (Nov 2025), then ~$50B (Apr 2026), and agreed to be acquired by SpaceX for $60B (Jun 2026). Claude Code crossed ~$1B ARR within months of its May 2025 launch. [7][8][9][10]
- **But trust lags usage.** In Stack Overflow 2026, only 7% trust AI for important decisions; 48% trust it only when they can easily verify the output. Sonar's surveys found 96% of developers don't fully trust AI-generated code is correct. [1][11]
- **Pricing is being re-cut around tokens.** Copilot moved to usage-based "AI credits" on 1 June 2026, joining Cursor, Claude Code, and Codex — the end of flat-rate, subsidized agentic coding. [12][13]

---

## 1. What counts as "the market"

The phrase covers several distinct things, and most confused debates come from mixing them:

| Layer | Examples | What it sells |
|---|---|---|
| **Code completion** (inline in the IDE) | GitHub Copilot, Tabnine, Supermaven | Keystrokes saved; next-edit prediction |
| **Conversational/agentic coding** | Cursor, Claude Code, Codex, Windsurf, Cline | Multi-file edits, repo-scale tasks, autonomous loops |
| **AI-native IDEs** | Cursor, Windsurf, Google Antigravity, Kiro | A whole editor rebuilt around the model |
| **Cloud/background agents** | Codex cloud tasks, Copilot coding agent, Google Jules, Devin | "Assign an issue, get a PR" |
| **App builders** | Lovable, Replit, v0, Bolt | Full apps from prompts, aimed at non-devs |
| **Review/testing/security** | CodeRabbit, Qodo, Code Review | Code quality and verification |

CB Insights counts ~130 players in the coding AI agents & copilots market, with roughly 40% early-commercial pure-plays. The market is commonly segmented into **code completion (~57% of revenue)** and **conversational/agentic coding (~43%)** — though the agentic half is the one growing faster. [5][14]

### Market size (estimates vary widely)

Estimates for "AI code tools" cluster around **$7–10B in 2025–2026**, growing at **~21–27% CAGR** to somewhere between **$22B and $69B** by 2030–2036. The spread is a measure of how young and noisy the category is:

| Source | 2025/26 | 2030/36 | CAGR |
|---|---|---|---|
| Grand View Research | $4.9B (2023) → $9.8B (2026) | $26.0B (2030) | 27.1% |
| Research and Markets | $7.65B (2025) → $9.46B (2026) | $22.2B (2030) | 23.7% |
| Mordor Intelligence | $9.35B (2026) | $38.6B (2032) | 26.7% |
| H Heuristics | $7.4B (2025) | $24.0B (2030) | 26.6% |
| Research and Markets (2026 forecast) | $4.6B (2025) → $9.8B (2026) | $68.7B (2036) | 21.5% |

Sources: [15][16][17][18][19]

The revenue-based "market share" figure usually quoted — a **$4B coding AI agents & copilots market** with the top three holding 70%+ — comes from CB Insights. [5]

---

## 2. The products, and how popular each one is

### The head

| Product | Owner | Interface | Signature strength | Late-2026 standing |
|---|---|---|---|---|
| **Claude Code** | Anthropic | Terminal CLI (+ web, IDE plugins) | Deep reasoning, long-horizon agentic work, CLAUDE.md rules | **#1 by primary-tool share (~30%), #1 in Stack Overflow usage (66%)** |
| **GitHub Copilot** | Microsoft/GitHub | IDE extension + cloud agent | Ubiquity, inline completion, GitHub/PR integration, enterprise procurement | **#2 overall (~22%), still #1 in large enterprises (~35%)** |
| **Cursor** | Anysphere (→ SpaceX) | AI-native IDE (VS Code fork) | Polished visual agent UX, multi-model, semantic indexing | **#3 (~12–13%), strong at startups, declining since Q4 2025** |
| **OpenAI Codex** | OpenAI | Terminal + cloud agent | Parallel cloud tasks, fast-moving model cadence | **#4 (~12.6%), fastest riser (5x adoption Jan→mid-2026)** |
| **Google Antigravity / Gemini Code Assist** | Google | AI-native IDE | Deep Gemini context, price/performance | **~6%, steadiest growth** |

### The long tail that still matters

Stack Overflow's 2026 "used in the past year" ranking shows how broad the field is beyond the head: **Open Code (13.6%), JetBrains AI (12.8%), Windsurf (6.5%), Warp (5.2%), Cline (4.5%), Pi (4.4%), Amazon Q (3.9%), Continue (3.8%), Mistral Vibe (3.2%), Kilo Code (3.2%), Devin (2.9%), Google Jules (2.5%), Replit Agent (2.3%), Tabnine (2.1%), Aider (2.1%)**. [1]

### Why the numbers depend on the question asked

This is the most important methodological caveat in the whole space. Consider the same period (late 2026):

- **Stack Overflow "have you used this in the past year"**: Claude Code 66%, Copilot 59%, Codex 30%, Cursor 26%. This measures *exposure*, and is generous to tools people tried once.
- **"Primary tool" share** (survey + seat-count model): Claude Code ~30.8%, Copilot ~21.8%, Codex ~12.6%, Cursor ~12.3%. This measures the tool a developer uses *most* — a stricter, more competitive signal. Many devs run 2–3 tools in parallel. [4]
- **GitHub-repo usage** (presence of `AGENTS.md`/`CLAUDE.md`/`GEMINI.md` rule files across 9,000 public repos, ai-coding.info): by March 2026 **Codex CLI took the #1 spot from Claude Code** (34.1% vs 32.4%), with Copilot Agent at 19% and Cursor at 6.3%. This measures committed configuration in *public* repos — a different, younger-skewed population. [20]
- **Enterprise model share**: a widely repeated "Claude has 54% of the coding market" figure comes from Menlo Ventures and measures **Anthropic's share of enterprise coding *models***, not Claude Code product usage. Reporting that as tool market share is a known error. [21]

No single number is "the" market share. The robust conclusions across all of them: **Claude Code is the momentum leader; Copilot retains the largest installed base; Cursor is the highest-profile decliner; Codex is the fastest-rising challenger.**

---

## 3. What different people actually choose

Tool preference is less about the tool than about **company size, workflow, interface, and risk tolerance**. The clearest split is by employer size. [4]

| Segment | Primary-tool leader | Pattern |
|---|---|---|
| **Startup (1–50)** | Claude Code ~38% | Optimize for capability; individuals pick tools; Cursor also strong (~20%) |
| **Small business (51–500)** | Claude Code ~34% | Still capability-led |
| **Mid-market (501–5,000)** | Claude Code ~29% | Copilot climbs to ~25% |
| **Enterprise (5,000+)** | **GitHub Copilot ~35%** | Procurement, Microsoft licensing, security review dominate; Claude Code ~23%, Cursor only ~8% |

The through-line: **the best tool for an individual is not the tool an enterprise buys.** Copilot wins enterprises because it's already inside the Microsoft/GitHub contract; Claude Code and Cursor win developers because they feel more capable. Cursor shows the steepest segment gradient of any tool (~2.6x stronger at startups than enterprises).

### By role and motivation

- **Enterprise / .NET / regulated teams** → Copilot. Deepest IDE and GitHub integration, IP indemnity, SSO, and (increasingly) pooled usage budgets. It's the safe, defensible default.
- **Senior engineers doing hard, repo-scale work** → Claude Code (and increasingly Codex). Terminal agents win on refactors, migrations, debugging loops, and anything where running the build/test and fixing the error matters.
- **Developers who want to *see* the diff** → Cursor (and Windsurf). The AI-native IDE remains the best visual review experience; strong for feature work where you accept/reject edits file by file.
- **Open-source / self-host / privacy-minded** → Open Code, Cline, Aider, Continue. Moderate adoption, high loyalty.
- **Non-developers / "vibe coding"** → Lovable (38% of no-code-agent users), Replit (28%), v0 (28%), Bolt (17%). A separate market with a separate buyer. [1]
- **Review and verification specialists** → CodeRabbit, Qodo, and now Claude Code Code Review (GA on Team/Enterprise in Oct 2026).

Survey data on *why* developers use these tools at all: **code faster (75%), reduce repetitive tasks (56%), prototype quickly (56%), understand existing code (47%), generate tests/docs (44%), learn (42%), improve quality (33%)**. The average user picks 3.8 reasons. [22]

And on why people **switch**: **better output quality (25%)** is by far the top reason — more than organization mandate (11%), better workflow integration (7%), or cost (6%). Once developers have switched, though, **34% keep their original tool** — friction and habit are real. [1]

---

## 4. Trends

### 4.1 Agents beat autocomplete
The defining move of 2025–2026 is from *completion* to *delegation*. Terminal/CLI agents went from ~21% to ~40% of primary-tool usage in ten months, while IDE extensions fell from ~41% to ~28% and AI-native IDEs from ~25% to ~19%. Cloud/background agents grew from ~5% to ~9%. [4] The product center of gravity is now a loop that reads, edits, runs, tests, and self-corrects — not a suggestion box.

### 4.2 The leaderboard can flip in months
Copilot peaked around 36% (Q3 2025) and fell to ~22% (Nov 2026). Claude Code went 8% → ~31% over the same window. Cursor peaked Q4 2025 and has declined every month since. Codex went ~2% → ~13% and passed Cursor in Nov 2026. The market is young enough that a single product or model release moves rankings. [4]

### 4.3 Consolidation at the top, turbulence inside it
The four largest tools now hold ~77% of primary-tool share, up from ~71% in January 2026. But the composition of that top four has changed completely. Concentration and churn are happening at once. [4]

### 4.4 Multi-tool is the norm
Developers report using an average of ~2.4 coding tools; Stack Overflow found 34% use two and 41% use three to five AI tools of all kinds. Few teams standardize on one. [1][23]

### 4.5 The interface is disappearing into the terminal (and the cloud)
CLI agents fit SSH, containers, CI, and remote work — places IDE extensions can't reach. The rise of "assign a task, walk away" cloud agents (Codex cloud, Copilot agent, Jules) is the next surface. Anthropic's own 2026 outlook predicts single agents becoming coordinated teams, and task horizons stretching from minutes to days. [24][25]

### 4.6 Agents write a growing share of the code
Estimates of AI-authored code rose fast:
- Sonar: 42% of committed code AI-generated/assisted (Jan 2026) → **65% by Nov 2026**, a level respondents had expected in **2027**. 76% of teams now use AI tools for business- or mission-critical services (up from 58%). [11][26]
- DX (telemetry, 400+ companies): **51.9% of code AI-authored in Q2 2026**, roughly double the prior year — and median ~50% across all company sizes. [27]
- JetBrains: developers self-report **~47% fully agent-generated + ~38% AI-assisted**, with ~27% fully manual. ~31% are "agentic coders" (>80% agent-written); ~23% remain "manual coders." Go/JS/TS devs are the most agentic (~54–55%); C/C++ the least. [2][28]

Treat these as directional — they're self-reported and bucket-based — but the direction is unanimous.

### 4.7 Trust is the bottleneck, and it isn't closing as fast as usage
- Stack Overflow 2026: 48% trust AI "when I can easily verify the output"; only **7%** trust it with important decisions. Positive sentiment (~62%) trails usage. [1]
- Sonar: 96% don't fully trust AI code is correct; 95% spend effort reviewing; 59% call that effort moderate/substantial; 38% say reviewing AI code takes *more* effort than reviewing a colleague's. [11]
- Multiple studies: developers exclude AI from **security-critical** paths (auth, authorization, data exposure) and treat responsibility as non-transferable — "I would not feel comfortable saying 'AI wrote this, so it is fine.'" Trust is fragile: several "three good recommendations to build trust versus one bad to lose it" moments. [29][30]
- Sonar frames the gap bluntly: AI hit 65% of committed code **a year early**, but verification did not keep pace. [26]

### 4.8 The economics got real — usage-based pricing everywhere
The era of flat-rate, VC-subsidized agentic coding ended in 2026:
- **GitHub Copilot**, 1 June 2026: replaced "premium requests" with **GitHub AI Credits** (1 credit = $0.01), priced per token by model. Base seat prices held (Pro $10, Pro+ $39, Business $19, Enterprise $39), but each plan now grants credits equal to its price; Beyond that, overages are billed unless admins hard-cap. Free models were removed; annual plans retired. Gartner called it "the end of subsidized AI coding." [12][13][31]
- **Cursor** moved to credit pools in June 2025 (with a public apology/refunds after overages). [12]
- **Claude Code** prices by token via the API with capped subscription tiers; Opus 4.7's new tokenizer raised effective costs ~12–27% without a list-price change, and Pro/Max quotas tightened. [32]
- **Codex** moved Business/Enterprise to token rates; Plus/Pro stayed message-based with session limits. [32]
- **Google** removed Gemini Pro models from the free tier on 1 April 2026. [32]

The pattern: vendors still compete on headline subscription price, but real cost is drifting upward through token accounting, model selection, and quota tightening.

### 4.9 Economics and ownership
- Cursor's $2B+ ARR (Mar 2026), $50B valuation talks (Apr 2026), and **$60B SpaceX acquisition agreement** (Jun 2026) made it the category's headline M&A event. [7][8][9][10]
- Anthropic's Claude Code reached ~$1B ARR within months of launch and reportedly contributes ~10% of Anthropic's revenue. [5]
- Cursor's negative gross margins on individual accounts, offset by profitable enterprise deals, illustrate the core structural tension: **model providers can undercut the apps that depend on them.** Cursor's Composer model is a direct attempt to stop being replaced by its own supplier. [8]

### 4.10 Regional and stack variation
- Claude Code adoption is highest in the **US (~47%)**, lower in China; Cursor's adoption dropped sharply in China (28% → 16% in early 2026). [3]
- **India** is Google Antigravity's stronghold (≈ third-most-popular there). [3]
- Agentic coding skews toward **Go, JavaScript, TypeScript**; **C/C++** developers remain the most manual. [2]

---

## 5. Why this is happening

1. **The tasks fit.** Survey after survey shows AI is trusted for *verifiable* technical work — code generation in familiar areas, debugging/refactoring, tests, answering straightforward questions — and distrusted for communication, design, and high-stakes decisions. Coding is full of checkable answers, which is exactly where models shine. [1][22]
2. **The interface matured.** Rules files (`CLAUDE.md`, `AGENTS.md`, `.cursor/rules`), MCP tool use, and headless/SDK modes let agents run reliably inside real workflows. Terminal agents especially benefit because they can run the build and see the error. [24]
3. **Switching is driven by capability, not cost.** Developers move for better output (25%), above all else. Vendors that ship the strongest model + agent loop fastest win — which is why an 8-month-old product can top the chart. [1]
4. **Procurement vs. preference.** Enterprises buy on integration, compliance, and existing contracts (Copilot); individuals buy on capability (Claude Code, Cursor). This split explains most of the apparent contradictions in the data.
5. **Trust and verification are the throttle.** The category's growth ceiling isn't model capability or willingness to adopt; it's the cost of *checking* AI output. Sonar's finding that 38% of devs find reviewing AI code *harder* than reviewing human code is the single most important brake on the market. [11]
6. **Agents are becoming the unit of work.** Anthropic's research: developers use AI in ~60% of their work but can "fully delegate" only 0–20% of tasks. The value is shifting from writing code to orchestrating, reviewing, and directing agents. [25]

---

## 6. Bottom line

The coding-agents market is past the experiment phase and into a fast-shuffling consolidation. **Usage is near-universal (65–90% of professional developers), agentic workflows are the default, and terminal/cloud agents have displaced IDE autocomplete as the center of gravity.** The competitive order is unstable — Copilot's first-mover lead is gone, Claude Code leads on momentum, Codex is the fastest riser, Cursor is the highest-profile decliner — but the top four are entrenching.

The two forces that will decide the next year are **trust/verification** (the real adoption ceiling) and **unit economics** (usage-based pricing and the model-provider-vs-app tension). Whoever lowers the cost of confidently shipping AI-written code — not just generating it — wins the next round.

---

## Sources

1. Stack Overflow Developer Survey 2026 — AI data: https://survey.stackoverflow.co/2026/ai/data ; coding agents: https://survey.stackoverflow.co/2026/ai/data/ai-code-agent ; overview: https://survey.stackoverflow.co/2026/ai
2. JetBrains — "How Much Code Do Developers Really Let Agents Write?" (Aug 2026): https://blog.jetbrains.com/research/2026/08/how-much-code-do-developers-really-let-agents-write/
3. JetBrains — "AI Coding Agents: Adoption Trends" (Aug 2026): https://blog.jetbrains.com/research/2026/08/ai-coding-agent-adoption-2026/
4. FirstPageSage — "AI Coding Assistant Market Share: December 2026": https://firstpagesage.com/seo-blog/ai-coding-assistant-market-share ; and crushpress summary (Oct 2026): https://crushpress.ai/2026/10/08/ai-coding-assistant-market-share-who-leads-in-2026/
5. CB Insights — "Who's winning the AI coding race?" (Dec 2025): https://www.cbinsights.com/research/report/coding-ai-market-share-december-2025/
6. Visual Studio Magazine — "GitHub Copilot Swamps Gemini Code Assist…" (Jul 2025): https://visualstudiomagazine.com/articles/2025/07/09/github-copilot-swamps-gemini-code-assist-amazon-q-among-engineers-ai-coding-survey-says.aspx
7. TechCrunch — "Cursor has reportedly surpassed $2B in annualized revenue" (Mar 2026): https://techcrunch.com/2026/03/02/cursor-has-reportedly-surpassed-2b-in-annualized-revenue/
8. TechCrunch — "Cursor in talks to raise $2B+ at $50B valuation" (Apr 2026): https://techcrunch.com/2026/04/17/sources-cursor-in-talks-to-raise-2b-at-50b-valuation-as-enterprise-growth-surges/
9. Forbes — "SpaceX Strikes Deal To Buy Cursor For $60 Billion" (Jun 2026): https://www.forbes.com/sites/siladityaray/2026/06/16/spacex-will-buy-ai-coding-firm-cursor-for-60-billion/
10. TechCrunch/other coverage of the Anysphere–SpaceX merger filing (Jun 2026)
11. Sonar — State of Code Developer Survey reports: https://www.sonarsource.com/blog/state-of-code-developer-survey-report-the-current-reality-of-ai-coding/ ; https://www.sonarsource.com/blog/ai-coding-trust-gap/
12. Ars Technica — "GitHub will start charging Copilot users based on their actual AI usage" (Apr 2026): https://arstechnica.com/ai/2026/04/github-will-start-charging-copilot-users-based-on-their-actual-ai-usage/
13. InfoWorld — "GitHub shifts Copilot to usage-based billing" (Apr 2026): https://www.infoworld.com/article/4164236/github-shifts-copilot-to-usage-based-billing-signaling-new-cost-model-for-enterprise-ai-tools.html
14. Menlo Ventures / aimap.space segment breakdown: https://aimap.space/en/industry/ai-coding-agent/
15. Grand View Research — AI Code Tools Market: https://www.grandviewresearch.com/industry-analysis/ai-code-tools-market-report
16. Research and Markets — AI Code Tools Market Report 2026: https://www.researchandmarkets.com/reports/6225896/ai-code-tools-market-report
17. Mordor Intelligence — AI Code Tools Market: https://www.mordorintelligence.com/industry-reports/artificial-intelligence-code-tools-market
18. H Heuristics — The AI Coding Agents Market (Jul 2026): https://www.marketresearch.com/HHeuristics-v4344/AI-Coding-Agents-45668688/
19. GlobeNewswire / Research and Markets — AI Code Assistants Market to 2036 (Oct 2026): https://www.globenewswire.com/news-release/2026/10/30/3392471/0/en/ai-code-assistants-market-global-forecast-to-2036-agentic-coding-and-legacy-modernization-fuel-21-5-cagr-creating-a-usd-68-71-billion-opportunity.html
20. ai-coding.info — "Claude Code falls from the top. Codex becomes No. 1 in market share" (Apr 2026): https://ai-coding.info/en/reports/articles/20260403 ; Dec 2025: https://ai-coding.info/en/reports/articles/20251231
21. for.you.com — "AI Coding Assistant Market Share: Claude Code Overtakes Copilot" (Oct 2026): https://for.you.com/posts/ai-coding-assistant-market-share-claude-code-overtakes-9c1b7ce3
22. State of Code 2025 results: https://www.stateofcode.ai/2025/survey/result
23. State of Code 2025 (agent/IDE tool usage): https://www.stateofcode.ai/2025/ ; uvik.net 2026 comparison: https://uvik.net/blog/claude-code-vs-cursor-vs-copilot-vs-codex-2026/
24. Anthropic — agentic coding trends 2026 (via published outlook)
25. Anthropic research on developer delegation (summarized in the 2026 outlook)
26. Sonar — "AI hit 65% of committed code a year early" (Nov 2026): https://www.sonarsource.com/blog/state-of-code-developer-survey-report-2027/
27. DX — "AI-authored code has nearly doubled, but so has PR size" (Jun 2026): https://getdx.com/blog/ai-authored-code-has-nearly-doubled/
28. JetBrains Developer Ecosystem 2026 — AI section: https://devecosystem.jetbrains.com/artificial-intelligence
29. ACM / CHI and FSE studies on trust in AI code generation: https://dl.acm.org/doi/10.1145/3630106.3658984 ; https://dl.acm.org/doi/10.1145/3772363.3799079
30. arXiv — "Using AI-Based Coding Assistants in Practice" (2024): https://arxiv.org/abs/2406.07765
31. Gartner — "First Take: 1 June Marks the End of Subsidized AI Coding" (2026): https://www.gartner.com/en/documents/7774853
32. Sven Roth — "The Silent Price Hike: How AI Coding Tools Got More Expensive Without Changing Their Pricing Pages" (2026): https://www.svenroth.ai/post/silent-price-hikes-coding-ai
33. GitKraken — State of AI 2026: https://www.gitkraken.com/reports/state-of-ai
34. Cyberhaven Labs — 2026 AI Adoption & Risk Report, Six-Month Update
35. visualstudiomagazine / Jellyfish 2025 State of Engineering Management (usage shares)
