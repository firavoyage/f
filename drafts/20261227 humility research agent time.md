# how much time does a coding agent spend doing different things

### how much time does a coding agent spend doing different things

A coding agent spends roughly **75% to 90% of its total wall-clock time waiting on the AI model to think and generate tokens**, and only  \[Highlight start\] **10% to 25% actually executing tools** \[Highlight end\]  like reading files, editing code, or running tests. [](https://www.digitalocean.com/community/conceptual-articles/tool-calling-agent-latency)

While reading and editing files make up the vast majority of an agent's _actions_, they are nearly instantaneous on modern hardware—meaning slow runs are almost always bottlenecked by LLM reasoning or long build/test suites. 

#### 1\. Model Inference vs. Tool Execution

Telemetry from real-world sessions across agents like Claude Code, Codex, and GitHub Copilot shows a heavily skewed split between "thinking" and "doing":

* **LLM Generation & Reasoning (75%–90%).** For reasoning-heavy models, internal thinking tokens alone account for up to **70%+** of total task time, with the remaining inference time spent decoding output tokens and waiting on Time-To-First-Token (TTFT).
* **Tool Execution (10%–25%).** Running local commands, searching directories, and writing patches takes a small fraction of total elapsed time.

#### 2\. Breakdown by Action Type

When looking at both **call frequency** (how often the agent does something) and **wall-clock time** (how long it actually takes), the numbers flip dramatically: 

| Activity                            | Share of Tool Calls | Share of Total Agent Time | Typical Latency per Call               |
| ----------------------------------- | ------------------- | ------------------------- | -------------------------------------- |
| **LLM Thinking & Output**           | — (Every turn)      | **75% – 88%**             | Several seconds per turn               |
| **Running Builds, Tests & Scripts** | \~15%               | **\~10%**                 | \~0.9s (up to minutes for full suites) |
| **Waiting on Background Processes** | \~4%                | **\~6%**                  | \~14s (e.g., dev servers starting)     |
| **Reading & Searching Files**       | \~38%               | **\~2.5%**                | \~0.06s                                |
| **Web & Network Lookups**           | \~6%                | **\~2%**                  | \~3s                                   |
| **Git & Version Control**           | \~9%                | **\~1%**                  | \~0.2s                                 |
| **Editing / Writing Files**         | \~19%               | **< 0.1%**                | \~0.01s                                |

2\. Breakdown by Action Type

_(Data compiled from_ 

_[developer log analyses](https://www.wthrajat.com/blogs/where-agent-time-goes/)_

 _and_ 

_[agent latency benchmarks](https://www.digitalocean.com/community/conceptual-articles/tool-calling-agent-latency)_

 _across Claude Code, Codex, and GitHub Copilot sessions.)_ 

#### 3\. Key Takeaways on Where Time Goes

* **Reading is frequent but practically free.** Searching (`grep`/`ripgrep`) and reading files account for nearly 40% of all tool calls, yet take less than 3% of total time because local SSD reads and OS file caching are so fast.
* **Writing code takes almost zero execution time.** Applying a diff or editing a file takes milliseconds; the time cost happens _before_ the edit while the model decides what to write.
* **Verification is the biggest non-LLM bottleneck.** Running compilers, test suites, linters, or waiting for local servers to spin up consumes the vast majority of tool time.
* **Context growth slows down later turns.** A typical session grows by roughly **2,000+ tokens per turn** as file contents and command outputs accumulate. Without aggressive prompt caching, later turns spend noticeably more time just processing the growing prompt before generating a single token. [](https://www.generalcompute.com/blog/tool-calling-latency-the-bottleneck-no-one-talks-about)

If you're looking to optimize a specific workflow, let me know:

* Which **coding agent or harness** you're using (e.g., Claude Code, Cursor, Codex, custom setup)
* Whether your bottleneck is **latency/speed** or **token costs**

I can share targeted ways to cut down turn times and context bloat.

+2

* [](https://www.reddit.com/r/DataAnnotationTech/comments/1dh0fbd/whats%5Fthe%5Faverage%5Ftime%5Fspent%5Fon%5Fcoding%5Ftasks/)  
Reddit·r/DataAnnotationTech  
What's the average time spent on coding tasks? - Reddit  
Jun 16, 2024 — Depends on the project and how much expertise I have on the technologies involved the average for me is 35 minutes per task up to ...
* [](https://wattops.dev/blog/real-coding-agent-sessions)  
wattops.dev  
How long are real coding-agent sessions? - WattOps  
Dec 16, 2026 — Contexts only grow. No turn was shorter than the one before. So the memory an agent needs keeps rising until it finishes. - Turns ...
* [](https://www.wthrajat.com/blogs/where-agent-time-goes/)  
wthrajat.com  
what is my coding agent waiting on? - Rajat Khanduri  
Oct 11, 2026 — About three quarters of an agent's working time is the model writing, Reading or searching a file is the most common tool call, Mo...

Show all