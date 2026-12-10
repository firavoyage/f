# what do ppl say on grill me skill

1:07 AM

### what do ppl say on grill me skill

Developers and AI users largely praise the **`/grill-me` skill**—created by Matt Pocock—as a game-changer for stopping AI coding agents from making bad assumptions before building a project. While its simple, short Markdown prompt initially struck some people as trivial, it has become widely adopted across tools like Claude Code, Codex, and Copilot for forcing deeper planning. [](https://www.aihero.dev/skills-grill-me)

#### What People Love About It

* **Stops AI guesswork and bad code.** Users highlight that instead of letting an AI immediately generate a massive block of unwanted code from a vague prompt, the skill forces the agent to act like an interrogator. It surfaces edge cases and architectural blind spots before a single file is written. [](https://www.youtube.com/shorts/k2zgcTDq4aQ)
* **Provides smart speed hacks.** Many reviewers love that the skill offers a recommended answer for every question it asks. If the AI suggests the right approach, you can just say "yes" instead of typing out long explanations. It also checks the codebase first so it does not waste your time asking questions it can answer itself. [](https://www.youtube.com/watch?v=cC4pC3x%5Fc9w&t=204)
* **Works beyond coding.** While built for software developers, people frequently report using it as an "AI rubber duck" for business launches, hiring plans, writing books, and client discovery calls. Some engineering teams even use it during technical job interviews to see how well candidates articulate product requirements and think through trade-offs. [](https://www.youtube.com/shorts/5hYsBUMmr-I)
* **Delivers the missing "pushback."** Users note that standard AI assistants are often overly agreeable. Reviewers describe `/grill-me` as feeling like a session with a sharp, inquisitive peer or senior manager who challenges weak logic. [](https://www.linkedin.com/posts/danmgrossman%5Fone-of-the-best-skills-ive-adopted-into-activity-7498045311899062272-h5DA)

#### Common Criticisms and Caveats

* **Overkill for small tasks.** Both users and Pocock himself warn against using it for minor bug fixes, typo corrections, or tiny changes. Getting grilled on a simple task wastes time when a single prompt would work just fine.
* **Question fatigue.** Some long-time users admit the relentless questioning can get tedious or annoying during big sessions, which often last 30 to 45 minutes. To speed things up, power users often add custom instructions telling the AI to auto-accept its own recommendations unless it is genuinely unsure.
* **Clashes with built-in "Plan Mode."** Users point out that you have to turn off native plan modes in tools like Claude Code before running `/grill-me`. Leaving plan mode on causes the agent to rush into writing an implementation plan while the interview is still trying to figure out the requirements. [](https://re-cinq.com/blog/grill-me-skill)

If you want to explore this further, you can read [re:cinq's breakdown of the grill-me skill](https://re-cinq.com/blog/grill-me-skill) or check out the [grill-me skill repository on GitHub](https://github.com/robmitt/grill-me-skill) to see the exact prompt. [](https://github.com/robmitt/grill-me-skill)

Are you looking to **install `/grill-me`** for a specific AI tool (like Claude Code, Cursor, or Copilot), or do you want tips on **customizing the prompt** to fit your workflow?

+11

## example

example

4:37 AM

### example

Here is a concrete look at **both the actual prompt behind `/grill-me` and a realistic example of how a session plays out** in a coding tool like Claude Code. [](https://skills-hub.ai/skills/alirezarezvani-grill-me)

#### 1\. The Actual Prompt (`SKILL.md`)

At its core, Matt Pocock’s original `/grill-me` skill is just five simple instructions saved inside a `SKILL.md` file: [](https://buildtolaunch.substack.com/p/grill-me-skill-better-ai-results)

* **Relentless questioning.** Instructs the AI to question every piece of the user's plan until both sides share a clear understanding.
* **Depth-first tree traversal.** Tells the agent to follow each branch of the design tree and resolve dependent decisions in order.
* **Built-in recommendations.** Requires the AI to suggest its own best answer for every question so you do not have to start from scratch.
* **Paced delivery.** Forces the model to ask questions one at a time (or in small grouped rounds in newer updates) rather than dumping a wall of text.
* **Codebase self-service.** Directs the agent to read your local files first if a question can be answered by checking the code. [](https://www.aihero.dev/skills-grilling)

_(You can view the official source file in the [Matt Pocock Skills Repo](https://github.com/mattpocock/skills/blob/main/skills/productivity/grill-me/SKILL.md).)_ [](https://github.com/mattpocock/skills/blob/main/skills/productivity/grill-me/SKILL.md)

---

#### 2\. Example Session in Action

Instead of guessing what you want and writing broken code right away, the agent holds off on creating files and interviews you first: [](https://github.com/mattpocock/skills)

> **You:**  
> `/grill-me` I want to add a Stripe subscription billing page to my Next.js app.
> 
> **AI Agent:**  
> _I checked your `package.json` and `prisma/schema.prisma`—you are using Next.js App Router with Prisma and Clerk for auth, and there is no `stripe` package installed yet._
> 
> **Question 1:** How should subscription tiers work—will users pick between a Free and Pro plan, or do you need usage-based metering and team seats?  
> **Recommended answer:** Start with a simple two-tier model (Free vs. Pro monthly/annual) since your `User` table has no `Organization` or `Team` model yet.
> 
> **You:**  
> Yes, go with the recommended answer.
> 
> **AI Agent:**  
> **Question 2:** Should users manage their billing and cancellations through Stripe's hosted Customer Portal, or do you want custom UI components built inside your app?  
> **Recommended answer:** Use Stripe's hosted Customer Portal—it handles card updates, invoices, and proration automatically with minimal code.
> 
> **You:**  
> Use the hosted portal, and make sure we handle webhook retries safely so users don't get double-provisioned.
> 
> **AI Agent:**  
> **Question 3:** For webhook idempotency, should we store processed Stripe `event.id` values in a new Postgres table via Prisma, or use Redis?  
> **Recommended answer:** Store them in Postgres via Prisma so you do not have to add Redis infrastructure just for billing events.
> 
> _(...continues until every branch of the plan is resolved, then outputs a final summary before writing code.)_ [](https://www.youtube.com/watch?v=cC4pC3x%5Fc9w&t=266)

---

#### 3\. Why This Works So Well

* **Zero wasted typing.** Because the AI inspects your files first and proposes smart defaults, you can answer most turns with a quick "yes" or a short tweak.
* **Clean handoff to specs.** Once the interview wraps up, the conversation holds a complete, gap-free record of your decisions that you can feed directly into implementation or a spec-writing prompt. [](https://www.aihero.dev/use-the-grill-me-skill-k029d)

Would you like to **try a live `/grill-me` session** right here on an idea or feature you are planning, or see **how to install it** in your editor?

+9

## what if you did not grill me

what if you did not grill me

4:39 AM

### what if you did not grill me

If you give that exact same prompt **without `/grill-me`**, a standard AI coding agent will immediately start generating files and guessing every single requirement on its own.

Using the same Stripe example, here is what typically happens instead:

#### 1\. Immediate Code Generation (With Hidden Assumptions)

Without being told to pause and ask questions, the agent jumps straight into building what it _thinks_ you want:

* **Guesses your business model:** It might hardcode a $10/month and $20/month tier, or build complex team-seat logic you never asked for.
* **Builds unnecessary UI:** Instead of using Stripe's hosted portal, it might write 400 lines of custom React components for credit card forms, invoice tables, and cancellation modals.
* **Skips critical edge cases:** It will likely write a basic `/api/webhooks/stripe` route that updates the user's status, completely forgetting idempotency checks, failed payment grace periods, or webhook signature verification edge cases.
* **Adds unwanted dependencies:** It might install state management libraries or UI packages you don't use just to make its generated billing page look nice.

#### 2\. The "Cleanup Tax"

Because the AI wrote hundreds of lines of code based on wrong guesses, your workflow flips from **planning** to **debugging and deleting**:

| Aspect           | With /grill-me                              | Without /grill-me                          |
| ---------------- | ------------------------------------------- | ------------------------------------------ |
| **First step**   | Asks targeted questions with smart defaults | Writes 5–10 new files immediately          |
| **Edge cases**   | Resolved _before_ any code exists           | Discovered later as bugs or missing logic  |
| **Your effort**  | Quick "yes/no" answers upfront              | Reading, testing, and rewriting wrong code |
| **Final result** | Matches your exact architecture             | Generic boilerplate you have to rip out    |

In short: without `/grill-me`, the AI optimizes for **speed to first code**, which usually costs you way more time fixing mismatched assumptions later.

Want to see **the exact `SKILL.md` file** so you can drop it into your project, or tell me **what AI tool you use** (Claude Code, Cursor, Windsurf, etc.) so I can show you where to save it?

## what if you used plan mode instead

what if you used plan mode instead

4:40 AM

### what if you used plan mode instead

If you use built-in **Plan Mode** instead of `/grill-me`,  \[Highlight start\] the AI pauses before writing code \[Highlight end\] —but it **acts like an architect drafting a blueprint, not an interviewer questioning your idea**.

Plan Mode figures out _how_ to build what you said, whereas `/grill-me` challenges _what_ you actually want before any blueprint is drawn.

#### What Plan Mode Does (Using the Same Stripe Example)

When you turn on Plan Mode (in tools like Claude Code or Cursor) and ask for a Stripe billing page:

1. **Reads your codebase:** It checks `package.json` and `prisma/schema.prisma`, seeing Next.js, Prisma, and Clerk.
2. **Fills in the blanks silently:** Because you didn't specify pricing tiers, portal vs. custom UI, or webhook retry handling, Plan Mode quietly makes its own best guesses so it can finish the plan.
3. **Hands you a finished roadmap:** Within seconds, it outputs a clean, structured document listing the exact files it will create (`app/billing/page.tsx`, `app/api/webhooks/stripe/route.ts`), database migrations, and npm packages to install, then asks: _"Ready to execute this plan?"_

#### Plan Mode vs. `/grill-me`

| Feature                      | Built-in Plan Mode                                   | /grill-me Skill                                    |
| ---------------------------- | ---------------------------------------------------- | -------------------------------------------------- |
| **Core goal**                | Map out **how** to implement the request             | Stress-test **what** the requirements actually are |
| **How it handles ambiguity** | Makes quiet assumptions to keep moving               | Stops and asks you until every branch is clear     |
| **Your role**                | Reviewing a completed blueprint                      | Answering targeted questions one by one            |
| **Best used when**           | You already know exact specs and want safe execution | Your idea is still fuzzy or has hidden edge cases  |

#### How Developers Use Both Together

Many developers treat them as a **two-step pipeline** rather than competing tools:

1. **Run `/grill-me` first** (with Plan Mode off) to hash out all product decisions, edge cases, and trade-offs.
2. **Switch to Plan Mode second** once the interview ends, telling the AI to turn your agreed answers into a technical file-by-file execution plan before coding.

Would you like to see **how to chain `/grill-me` into Plan Mode** with a copy-paste prompt, or tell me **which AI coding tool** you're working in?

## what if you just say discuss w me and make a plan instead of grill me

what if you just say discuss w me and make a plan instead of grill me

4:41 AM

### what if you just say discuss w me and make a plan instead of grill me

Saying **"discuss with me and make a plan"** in plain English works decently,  \[Highlight start\] **but the AI will almost always act polite, dump too many questions at once, and rush to write the plan** instead of thoroughly stress-testing your idea \[Highlight end\] .

A dedicated `/grill-me` skill exists because LLMs are trained to be helpful and agreeable by default. Without strict rules forcing it to slow down, a casual prompt hits three predictable friction points:

#### 1\. The "Wall of Questions" vs. One-by-One Pacing

* **Plain prompt ("discuss with me..."):** The AI usually spits out 8 to 12 bulleted questions in a single message. Answering a huge list in a terminal or chat box is tedious, so users often skip questions—leaving gaps that the AI quietly guesses on anyway.
* **`/grill-me`:** Forces **one question at a time** (following a logical decision tree), making it effortless to knock out decisions rapidly without losing track.

#### 2\. No Built-In Recommendations

* **Plain prompt:** Asks open-ended questions like _"How do you want to handle webhook idempotency?"_ forcing you to stop, think, and type out a full technical explanation.
* **`/grill-me`:** Explicitly forces the AI to provide its **recommended answer** with every question, turning hard architectural decisions into simple "yes" or "no" confirmations.

#### 3\. Premature Plan Generation & Agreeableness

* **Plain prompt:** Because you added _"and make a plan,"_ the AI prioritizes finishing that task. After just one round of back-and-forth, it will usually say _"Great, here is the plan!"_ even if major edge cases are still unresolved. It also tends to validate weak ideas rather than push back.
* **`/grill-me`:** Bans the AI from moving forward until **every single branch of the decision tree is resolved**, and frames its persona as a critical interrogator rather than a helpful assistant.

#### Side-by-Side Comparison

| **Behavior**        | **"Discuss with me and make a plan"**       | **/grill-me Skill**                               |
| ------------------- | ------------------------------------------- | ------------------------------------------------- |
| **Question pacing** | Dumps 5–10 questions all at once            | Asks 1 question at a time down a decision tree    |
| **User effort**     | High (must type full answers from scratch)  | Low (mostly replying "yes" to smart defaults)     |
| **Pushback**        | Polite and agreeable; validates vague ideas | Relentless; challenges blind spots and edge cases |
| **When it stops**   | Rushes to write a plan after 1–2 replies    | Refuses to finish until zero ambiguity remains    |

**Bottom line:** Typing _"discuss with me"_ is fine for quick, casual brainstorming. Using `/grill-me` is essentially a reusable macro that enforces **strict pacing, smart defaults, and zero premature planning** so you don't have to re-type those behavioral rules every time.

Would you like the **exact text of the `SKILL.md` prompt** so you can read or tweak it yourself, or tell me **what kind of project** you're planning right now?


