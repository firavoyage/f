# js error handling patterns

# JavaScript Error Handling Patterns

## 1. Basic try/catch/finally

```js
try {
  const data = JSON.parse(raw);
  process(data);
} catch (err) {
  console.error('Parse failed:', err);
  throw err; // re-throw if caller needs to know
} finally {
  cleanup(); // always runs, even on return/throw
}
```

**Gotchas:**
- `try/catch` cannot catch errors in async callbacks unless they're awaited.
- Catching without action (`catch (e) {}`) hides bugs — at minimum log or re-throw.

---

## 2. Async/await error handling

### The standard pattern
```js
async function loadUser(id) {
  try {
    const res = await fetch(`/api/users/${id}`);
    if (!res.ok) throw new HttpError(res.status, res.statusText);
    return await res.json();
  } catch (err) {
    if (err instanceof HttpError) return null; // handle known
    throw err;                                  // bubble unknown
  }
}
```

### The "safe await" helper (avoid try/catch at every call site)
```js
async function to(promise) {
  try {
    return [null, await promise];
  } catch (err) {
    return [err, null];
  }
}

const [err, user] = await to(loadUser(42));
if (err) return handle(err);
```

### Promise chain equivalents
```js
fetchUser(id)
  .then(validate)
  .catch(handleValidation)
  .catch(handleNetwork)     // separate handlers per failure type
  .finally(closeSpinner);
```

`Promise.allSettled` — when you want *all* results regardless of failures:
```js
const results = await Promise.allSettled(urls.map(fetchUrl));
results.forEach(r => r.status === 'fulfilled' ? use(r.value) : log(r.reason));
```

---

## 3. Custom error classes

Use these to distinguish *expected* failures from *bugs*.

```js
class AppError extends Error {
  constructor(message, { code, cause } = {}) {
    super(message, { cause });   // ES2022 error chaining
    this.name = this.constructor.name;
    this.code = code;
    Error.captureStackTrace?.(this, this.constructor); // V8 only
  }
}

class ValidationError extends AppError {}
class NotFoundError extends AppError {}
class NetworkError  extends AppError { constructor(m, o) { super(m, { ...o, code: 'NETWORK' }); } }
```

Then:
```js
try {
  await saveUser(input);
} catch (err) {
  if (err instanceof ValidationError) return showFieldErrors(err);
  if (err instanceof NetworkError)   return queueForRetry(err);
  throw err; // unknown — let it crash / report
}
```

Use `{ cause }` to preserve the original error while adding context:
```js
try { await db.query(sql); }
catch (e) { throw new AppError('User lookup failed', { cause: e, code: 'DB' }); }
```

---

## 4. Guard clauses / early returns

Prefer validation upfront over deep nesting:

```js
function processOrder(order) {
  if (!order) throw new ValidationError('order required');
  if (!order.items?.length) throw new ValidationError('empty order');
  if (order.total < 0) throw new ValidationError('negative total');

  return charge(order);
}
```

---

## 5. Global safety nets

These are **last resorts**, not primary handlers.

```js
// Browser
window.addEventListener('error', e => report(e.error));
window.addEventListener('unhandledrejection', e => report(e.reason));

// Node
process.on('uncaughtException', err => { log(err); process.exit(1); });
process.on('unhandledRejection', err => { log(err); process.exit(1); });
```

> Never rely on these for control flow — they mean you missed a catch.

---

## 6. Error boundaries (React)

```jsx
class Boundary extends React.Component {
  state = { error: null };
  static getDerivedStateFromError(error) { return { error }; }
  componentDidCatch(error, info) { report(error, info.componentStack); }
  render() {
    return this.state.error
      ? <Fallback error={this.state.error} />
      : this.props.children;
  }
}
```

For async errors (which boundaries don't catch), use a library like `react-error-boundary` with `useErrorBoundary()`:
```jsx
const { showBoundary } = useErrorBoundary();
try { await mutate(); } catch (e) { showBoundary(e); }
```

---

## 7. Retry with backoff

```js
async function retry(fn, { attempts = 3, base = 100 } = {}) {
  let lastErr;
  for (let i = 0; i < attempts; i++) {
    try {
      return await fn();
    } catch (err) {
      lastErr = err;
      if (!isRetryable(err)) throw err;  // don't retry 4xx
      await new Promise(r => setTimeout(r, base * 2 ** i + Math.random() * 100));
    }
  }
  throw lastErr;
}
```

Only retry **idempotent** operations and **transient** failures (timeouts, 5xx, rate limits). Never retry validation errors or 400s.

---

## 8. Result / Either pattern (functional style)

Avoid exceptions for expected outcomes — model failure in the return type.

```js
const Ok  = value => ({ ok: true,  value });
const Err = error => ({ ok: false, error });

async function parseConfig(path) {
  try {
    return Ok(JSON.parse(await fs.readFile(path, 'utf8')));
  } catch (e) {
    return Err(e);
  }
}

const result = await parseConfig('./config.json');
if (!result.ok) return defaults();
use(result.value);
```

Good for parsing, validation, and any domain where "not found" is normal. Bad for truly exceptional conditions (OOM, programmer bugs).

---

## 9. Aggregating errors

Useful for form validation / batch jobs:

```js
function validateAll(input) {
  const errors = [];
  if (!input.email) errors.push(new ValidationError('email required'));
  if (!input.age)   errors.push(new ValidationError('age required'));
  return errors; // caller decides: throw new ValidationError(errors) or render
}
```

`AggregateError` (ES2021) for concurrent failures:
```js
throw new AggregateError([err1, err2], 'batch failed');
// catch (e) { e.errors.forEach(handle); }
```

---

## 10. Rules of thumb

| Situation | Pattern |
|---|---|
| Expected, recoverable failure (404, invalid input) | Return `Result` / `null` / typed value |
| Unexpected / programmer error | Throw, don't catch |
| I/O, network, DB | try/catch + retry + bubble unknown |
| Multiple independent async tasks | `Promise.allSettled` |
| React tree rendering errors | Error boundary |
| Anything reaching global handlers | Log + alert + fix the missing catch |

**Anti-patterns to avoid:**
- `catch (e) { console.log(e) }` and then continuing as if nothing failed
- Throwing strings instead of `Error` objects (loses stack)
- Catching `Error` broadly to handle one specific type
- Using exceptions for normal control flow in hot loops
- Forgetting that `return promise` inside `try` doesn't await it — errors escape the try/catch

```js
// Bug: catch will NOT fire if fetch rejects
try { return fetch(url); } catch (e) { /* misses */ }

// Fix
try { return await fetch(url); } catch (e) { /* works */ }
```

# what about just let foo, try assign foo catch, to avoid nesting

# The "declare outside, assign inside try" pattern

```js
let data;
try {
  data = riskyOperation();
} catch (e) {
  data = fallback;
}
use(data); // not nested
```

Yes, this is legitimate and common. It's essentially the JS equivalent of the `to()` / `Result` helper, done inline. But it has real tradeoffs.

## Pros

- **Tight error boundary** — the `try` wraps *only* the risky call, not the usage. If `use(data)` throws, you actually see that error instead of it being swallowed by a catch meant for `riskyOperation`.
- **No nesting** — the happy path stays at one indent level.
- **Explicit fallback** — the `catch` forces you to decide what `data` becomes.

## Cons / gotchas

**1. You lose `const`.** `let` means someone can reassign later; the compiler can't help you.

**2. The `undefined` footgun.** If the catch is empty or conditional, `data` silently becomes `undefined`, and `use(data)` blows up somewhere far away instead of here:

```js
let user;
try { user = await fetchUser(id); } catch {}   // ⚠️
render(user.name);   // TypeError 20 lines later — hard to trace
```

You must either assign unconditionally in `catch` **or** check afterwards.

**3. TypeScript narrowing is fragile.** If every path definitely assigns, TS is usually happy:

```ts
let data: Config;
try   { data = parseConfig(raw); }
catch { data = defaultConfig; }
use(data); // OK, Config
```

But if your catch does something non-exhaustive (`log(e)` only, or `return`), you get `Config | undefined` at the use site and need `data!` — which defeats the safety you were after.

**4. It invites Swallowing.** An empty or log-only catch that lets execution continue is exactly the anti-pattern from the previous answer. This pattern makes that mistake *easy* because the code structurally keeps going.

## The cleaner variant: extract to a function

Same benefit (no nesting, tight boundary), plus `const`, a testable unit, and an explicit return type:

```js
function safeParse(raw, fallback = null) {
  try {
    return JSON.parse(raw);
  } catch (e) {
    log.warn('parse failed', e);
    return fallback;
  }
}

const data = safeParse(raw);   // const, no undefined, no nesting
if (data === null) return showEmpty();
```

Async version is identical:

```js
async function safe(fn) {
  try        { return { ok: true,  value: await fn() }; }
  catch (e)  { return { ok: false, error: e }; }
}

const { ok, value, error } = await safe(() => fetchUser(id));
if (!ok) return handle(error);
```

## When to use which

| Use the `let`-outside pattern when | Use the extract-to-function pattern when |
|---|---|
| One-off, trivial fallback (`data = null`) | Reused in more than one place |
| You need the original error and the value together | The function is worth naming/testing |
| Tiny function where a helper is overkill | Return type matters (TS narrowing, `Result`) |

**Rule of thumb:** `const` + a small helper beats `let` + inline try/catch almost every time. Reach for `let ... try/catch` only for the truly one-liner case — and even then, assign in the catch so `undefined` can never leak.

# when do you rethrow, what about the idea of never rethrow and just propagate

# Rethrow vs. propagate

First, disambiguate — "propagate" means two different things depending on who's asking:

1. **Structural propagation** — don't catch; let the stack unwind naturally.
2. **Functional propagation** — return the error as a value (`Result` / `Either`).

You almost certainly mean #1. And structural propagation and rethrow are **observably identical to the caller** — the exception arrives either way. So the question collapses to:

> **Is there work worth doing at this intermediate frame?**

If not, don't catch.

## The default rule: catch only what you can handle

The only catch blocks allowed at any frame:

| Do this in the catch | Pattern |
|---|---|
| **Recover** — return a value | `catch (e) { return fallback; }` |
| **Handle a known type, propagate the rest** | `catch (e) { if (e instanceof X) return h(e); throw e; }` |
| **Enrich** with context, keep cause | `catch (e) { throw new OpError('doing Y', { cause: e }); }` |
| **Translate** to module vocabulary | `catch (e) { throw new NotFoundError(...); }` |
| **Report** at a boundary (once) | `catch (e) { log(e); throw e; }` |

Anything else is noise:

```js
catch (e) { throw e; }             // dead code — delete the try
catch (e) { throw new Error(e); }  // hostile — loses type and stack
catch (e) { console.log(e); }      // usually a swallow in disguise
```

## What "never rethrow" gets right

- **`catch (e) { throw e; }` is objectively dead code.** Delete the `try`. (Modern engines often optimize it, but don't count on it.)
- **Catching without doing is a bug, not a safeguard.** It hides failures and fragments tracebacks.
- **Default to not catching** — you force the caller to decide, which is usually correct at module boundaries.

## Where "never rethrow, just propagate" fails

**1. Propagation requires a catcher.** In a library, propagate. In an application, you need *at least one* explicit catcher per entry point: HTTP middleware, CLI `main`, React error boundary, worker loop, `uncaughtException` hook. Propagate everywhere with no boundary = `unhandledrejection` and a crash — which is a fine *policy* but must be chosen, not stumbled into.

**2. Async breaks propagation silently.** Anything not in the caller's `await` chain is a floating promise:

```js
function saveLater(data) {
  fetch('/save', { body: data });   // errors vanish into unhandledrejection
}

setTimeout(async () => { await risky(); }, 0);  // same
```

`.then(...)` without a terminal `.catch`, event listeners — all leak. These paths need explicit handling; "propagate" is silently false there.

**3. Wrapping without `cause` destroys the traceback.** This is the main historical objection to rethrow — and it's valid *only* if you do it wrong:

```js
catch (e) {
  throw new Error('failed');           // ✗ original stack gone
  throw new Error('failed', { cause: e }); // ✓ chain preserved
}
```

`{ cause }` is ES2022, Node 16.9+, and in every current browser. Use it and rethrow-with-context is honest. Skip it and you're actively hiding the failure.

**4. Boundary translation is real work — and it looks like rethrow.** A pure propagate-everything policy leaks internals: a `pg` duplicate-key error arriving at your form handler. Some module has to translate that into `ConflictError`. That's a rethrow *in effect* even if the code path never literally says `throw e` again.

**5. `finally` beats catch-rethrow for cleanup.** If your catch only exists to clean up and rethrow:

```js
try { use(); } catch (e) { close(); throw e; }   // ✗
try { use(); } finally { close(); }              // ✓
```

## Conditional rethrow is a form of propagation

Important: `catch (e) { if (...notMine) throw e; ... }` **is not the anti-pattern**. It's the correct default branch:

```js
try {
  await processOrder(order);
} catch (e) {
  if (e instanceof ValidationError) return showFormErrors(e);
  throw e;  // not mine — hand it up
}
```

The `throw e` here is your default case, not noise. Every catch block should have an implicit or explicit `throw e` fallback for the class it doesn't understand.

## Decision test

At each catch, ask: **what can I do here that the caller couldn't do better?**

- **Nothing?** Delete the `try`.
- **Recover?** Handle, don't throw.
- **Add context the caller will use?** Rethrow with `{cause}`.
- **Translate type at a module edge?** Rethrow new type.
- **Am I at a boundary and want this logged/alarmed once?** Report + rethrow.
- **Handle one class, hand everything else up?** Conditional rethrow — the canonical pattern.

## The one-liner

**Rethrow only when you add information — context, type, or a single boundary log. Otherwise propagate — but verify a catcher exists and that no async path is silently dropping the error.**

## A note on the functional sense

If "propagate" meant returning errors as values: then rethrow doesn't exist by definition — errors are just values passed up the return chain. `Result<T, E>`, `Either`, Go's `(val, err)`, Rust's `?` sugar. Different tradeoff (no control-flow exceptions, explicit in signatures, no implicit `finally`), worth a separate answer if you want to go there — but it's orthogonal to the structural question.

# what if you ban conditional rethrow and enforce abstraction archi to either fully handle or propagate

# Banning conditional rethrow: what it actually forces

The policy is coherent and points at something real. Conditional rethrow (`catch → if type X handle else throw`) exists because a layer receives error types it doesn't own. Ban it and you're forced to fix that leak — either the layer learns to own everything it receives, or it never touched the call in the first place. Both are viable; which one you get depends on a decision the ban doesn't make for you.

## The ban splits into two coherent policies

**Policy A — Result-typed expected errors, throw only for bugs.**

Expected failures (validation, conflict, not-found, network) become return values. `throw` is reserved for programmer errors (`TypeError`, assertion failures) and is never caught mid-stack — it unwinds to the top-level boundary (HTTP handler, CLI `main`, error boundary).

```js
// Repository — no throw, returns Result
async function findUser(id) {
  try {
    return Ok(await db.users.find(id) ?? null);
  } catch (e) {
    // total: every DB failure maps to a RepositoryError
    return Err(translateDbError(e));
  }
}

// Service — composes Results, no throw
async function registerUser(input) {
  if (!input.email) return Err(new ValidationError('email required'));
  const u = await findUser(input.id);
  if (!u.ok) return Err(new ServiceError('lookup failed', u.error));
  return Ok(/* ... */);
}

// Controller — the boundary, converts Result → HTTP / throws only for bugs
const r = await registerUser(body);
if (!r.ok) return res.status(statusFor(r.error)).json(...);  // fully handled
```

Under Policy A there is no `throw` inside `catch` *anywhere* — bugs just escape, because a bug's stack trace is more useful than any translation, and no layer is expected to survive one.

**Policy B — Layered translation with total conversions.**

Every module boundary is a `catch` that translates *everything* into its own closed error vocabulary — including unknown errors, which map to a `UnexpectedError` (or are rethrown raw if you prefer). The key constraint: the translation is **total**, and the boundary type is **closed**.

```js
class RepositoryError extends AppError {}    // sealed — subclasses only here
class ConflictError extends RepositoryError {}
class DbUnavailable extends RepositoryError {}

function translateDbError(e) {
  if (e.code === '23505') return new ConflictError('duplicate', { cause: e });
  if (e.code === 'ECONNREFUSED') return new DbUnavailable('down', { cause: e });
  return new UnexpectedError('db', { cause: e });  // total — no case left
}
```

Upstream, `catch (e instanceof ConflictError)` is unconditional — there is no "else" branch to rethrow, because every `RepositoryError` is by construction something the service layer handles. Bugs never reach here as `RepositoryError`; they surface as `UnexpectedError` and are handled by the same top-level crash path as Policy A.

Both policies are "fully handle or propagate." They differ in *where* the throw boundary sits — Policy A pushes exceptions all the way out, Policy B contains them at each boundary.

## What the ban forces architecturally

**1. A closed error vocabulary per layer.** For the ban to be safe, each layer's public functions must be able to answer *"what can I fail with?"* exhaustively. Rust gets this for free — `?` calls `From::from`, so the compiler checks translation completeness. In JS you enforce it by discipline: a sealed base class per layer, subclasses only defined in that layer, and a translation function whose final `return new UnexpectedError(...)` proves totality.

If you can't enumerate a layer's failure modes, you're not ready to adopt the ban — you'll smuggle conditional rethrow back in as:

```js
catch (e) {
  if (e instanceof ValidationError) return handle(e);
  throw new AppError('unexpected', { cause: e });   // ← conditional rethrow in a wig
}
```

**2. A "bugs are not errors" distinction.** Policy A requires it; Policy B strongly prefers it. The distinction is *checked by convention, not by the type system*, so it's the most fragile part of the whole arrangement. The usual rule: any error not matching a layer's contract is a bug until proven otherwise — log at the boundary with full stack, alert, rethrow as `UnexpectedError` and let it crash the request. Don't try to recover from a `TypeError` in your service.

**3. Boundary functions must be total — and tested as such.** Fuzz the translation functions. Every `RepositoryError` subclass should have a corresponding handler branch somewhere above; every branch should be reachable. Anything unreachable is a type that leaked below its handling layer.

**4. `finally`-style cleanup must be refactored.** Any `catch (e) { cleanup(); throw e; }` pattern was only ever cleanup-in-disguise. Under the ban it becomes `try { ... } finally { cleanup(); }` — no catch involved. This is the cleanest part of the migration.

## What improves

- **No swallowed errors.** The ban removes the most common way errors go missing: a partial catch that logs and falls through.
- **Tests read better.** A `Result<T, RepositoryError>` return type is exhaustive by construction — you test handle branches or you test the crash path.
- **Callsites become honest.** `if (!r.ok) return handle(r.error)` forces a decision at every call site. No more silently-ignored rejected promises.
- **Error contracts are enforced by structure.** You can't accidentally invent a new error type in a layer that doesn't own the space — the type system (or the sealed class) stops you.

## What breaks / what it costs

- **Ergonomics.** Rust has `?` and `From`; JS doesn't. Without sugar, `Result` chains are verbose:
  ```js
  const u = await findUser(id);      if (!u.ok) return Err(u.error);
  const p = await loadProfile(u.value); if (!p.ok) return Err(p.error);
  ```
  You'll build `.map` / `.andThen` combinators or an async `?` helper (a generator-based `do`-notation). Both work; both are work.
- **Loss of implicit context.** Enriched rethrow (`throw new OpError(msg, {cause})`) is one of the cheapest ways to add context. Under the ban, context must ride *on the returned error object* — so your `Result` error type needs to accumulate a context trail (`err.tag('lookup')`) or you lose diagnostic quality.
- **Boundary maintenance.** Every new error type demands a handler branch above it. Miss one and you get the "unreachable but hit" crash — which is the *correct* failure mode, but only if you treat it as a bug and not a reason to soften the ban.
- **Third-party errors.** Libraries throw whatever they want. Without a total translation wrapper at the module edge (Policy B) or a Result-returning wrapper (Policy A), the ban is unenforceable at the points you most need it.

## When the ban is worth it

Adopt it when **all** of the following are true:

- You have or want a real layered architecture — the layers exist and their error contracts are meaningfully different.
- Expected failures are a first-class concern (payments, scheduling, permissions, validation-heavy domains) — you want them as values, not control flow.
- You can afford the ergonomic tax: combinators for `Result`, discipline around "bugs are throws," a settled boundary for the crash path.

Skip it when any of these hold:

- The codebase is mostly thin scripts over I/O — the ban buys nothing and costs a `Result` wrapper everywhere.
- You have no shared error vocabulary — banning conditional rethrow before building one just produces crashes.
- You can't enforce "unexpected errors crash" — if the platform or team habit is "soften every error into a 500 response and move on," Policy A degrades to Policy B-with-extra-steps, and Policy B degrades to a pile of `UnexpectedError`s that get logged and ignored.

## The one-liner

**Banning conditional rethrow is really a mandate to make each layer's error space closed and total — either by moving expected failures into `Result` (exceptions for bugs only), or by giving every module boundary a total translation into its own vocabulary. Pick one, or the ban will just relocate the conditional rethrow one level up.**

# i mean js level propagate not result

# JS-level propagation: exceptions unwind, no catch in between

Here "propagate" means you don't catch, and the exception unwinds to the nearest boundary. Banning conditional rethrow then has a specific consequence: **every `catch` must be total.**

## Why the ban forces totality

JS `catch` has no type filter. Every `catch` receives every thrown value, including bugs like `TypeError` and `RangeError`. So `catch (e) { if (e instanceof X) return h(e); throw e; }` is the only way to handle one class and propagate the rest, and that is exactly what the ban forbids.

So a `catch` is legal only when its body handles every possible input. There are three such shapes:

| Catch shape | What it does with unknowns |
|---|---|
| **Recover** | Returns a fallback that is correct for any error |
| **Translate** | Maps known errors to your vocabulary, everything else to `UnexpectedError` (thrown) |
| **Boundary map** | Maps errors to a response or exit code, with a default (500, exit 1) |

Anything that isn't one of these is out.

```js
// Repository: translate, total
async function findUser(id) {
  try {
    return await db.users.find(id);
  } catch (e) {
    throw translateDbError(e);           // always throws a RepositoryError
  }
}

function translateDbError(e) {
  if (e.code === '23505')        return new ConflictError('duplicate', { cause: e });
  if (e.code === 'ECONNREFUSED') return new DbUnavailable('down', { cause: e });
  return new UnexpectedError('db', { cause: e });   // total: no branch left
}

// Service: no catch. Expected errors propagate unchanged.
async function registerUser(input) {
  if (!input.email) throw new ValidationError('email required');
  return db.users.insert(input);         // ConflictError passes through
}

// HTTP boundary: total mapper with a default
app.use((err, req, res, next) => {
  report(err);                           // log once
  res.status(statusFor(err)).json(body(err));   // default: 500
});
```

Upstream, the service doesn't catch `ConflictError`. The boundary middleware turns it into a 409. That's a total handler, not a rethrow.

## What this gets right

- **Bugs are never swallowed.** A `TypeError` reaches the boundary with its original stack. No middle layer can soften it.
- **Middle layers are quiet.** They have no `catch` to maintain, so the code reads as the happy path.
- **Cleanup is `finally`.** `catch { close(); throw e }` becomes `try { … } finally { close(); }`.
- **Boundaries are the only classifiers.** There's one place per entry point that decides what an error means to the outside world.

## Where JS-level propagation breaks

**1. Expected errors can't be handled in the middle.** If the service needs to react to a conflict (retry with a different ID, say), it has to catch. Under the ban, that catch must be total, so it must handle everything. In practice you can't do that, so the middle layer either propagates the conflict to the boundary or can't react to it at all.

**2. Prechecks don't replace catches.** The obvious workaround is `if (await exists(email)) throw ...` before inserting. That's a race: two requests pass the check and one hits the unique constraint. The only correct handling is to catch the DB error, and the ban says that catch must be total. So the DB layer must translate (Policy B) and the service must propagate `ConflictError`. Expected errors that depend on the database end up classified at the database layer.

**3. Third-party errors leak.** Libraries throw what they want. Without a total translation at each module edge, an `AxiosError` or `pg` error reaches the boundary and the boundary has to know about it, which couples the boundary to every library.

**4. Totality is a convention.** Nothing in JS checks that a translator covers all cases. The `return new UnexpectedError(...)` at the end of `translateDbError` is what makes it total, and someone can delete it. Tests should feed every branch and an unknown error; that's the only real check.

**5. Linting is partial.** ESLint's `no-useless-catch` flags a catch that only rethrows, but not `catch (e) { if (x) throw e; }`. A custom rule that flags `throw e`/`throw err` directly inside a catch, unless the catch is in a registered translator or boundary, gets close to enforcing the ban.

## Decision

Use JS propagation when:
- your expected failures are mostly preventable by validation or are the boundary's concern (404, 400, 401), and
- you accept that database-specific failures get classified at the database layer.

Expect trouble when the middle layer needs to react to an expected failure. You'll either move that reaction into a total translator, which is Policy B, or add a catch that the ban doesn't allow.

## One-liner

**Under JS-level propagation, the ban makes each `catch` total: it recovers, translates everything, or maps everything at a boundary. Everything else propagates. Expected errors that a middle layer must act on can't be handled there without a total catch, so they get classified at the layer that owns the failure.**

# i mean what if you ban throw in catch

# Banning `throw` inside `catch`

A `catch` body can then do only three things: recover, capture, or log. It cannot translate, enrich, or classify an error by throwing a different one. Everything that needs a thrown result has to happen outside the `catch`.

## What the ban forces

**1. Catches become recovery-only.** The catch must produce a value or complete normally:

```js
function parseOr(raw, fallback) {
  try { return JSON.parse(raw); }
  catch { return fallback; }   // recovery
}
```

Any error the catch doesn't recover from has to leave the block some other way. If it doesn't throw, it has to be captured.

**2. Capture moves the throw outside.** The natural workaround is to hoist the throw:

```js
let failure = null;
try {
  await db.users.insert(input);
} catch (e) {
  failure = translateDbError(e);   // translate, don't throw
}
if (failure) throw failure;         // throw outside the catch
```

This is the `let`-outside pattern from earlier, with the throw added after the block.

**3. Conditional rethrow comes back under a new name.** If the hoisted code is written as

```js
if (failure instanceof ConflictError) return handle(failure);
if (failure) throw failure;
```

you have the same conditional rethrow you banned, just relocated. The keyword ban changes where the throw sits, not what it does. If you want the stronger rule, you have to ban the conditional branch too, which means the layer must handle every failure it receives.

**4. The rule is easy to circumvent.** `Promise.reject(x)` inside a `.catch` callback, or `return Promise.reject(...)`, throws in effect without the `throw` keyword. A keyword ban constrains syntax, not behavior. What actually enforces the intent is review of catch bodies: they must recover or capture, and nothing else.

## What it gets right

- **Catch bodies are auditable.** Each one is either a fallback value or a captured error. There is no third option that quietly reshapes the error.
- **Translation is explicit.** `failure = translateDbError(e)` is visible, and the throw that follows is in plain sight.
- **Rethrow preserves identity.** Hoisting `throw failure` throws the same object, so stacks and `cause` chains survive.
- **Bugs are not special-cased.** A `TypeError` inside the try is captured like any other error, so the post-block logic must decide what to do with it. Unknown errors can't slip through a narrow catch, because the throw happens after the block and nothing is filtered.

## What it costs

- **Verbosity.** Every error-producing `try` gains a `let`, a capture, and a check. Multiply that across async calls and the code becomes ceremony-heavy.
- **Swallowing risk moves, not disappears.** A catch that only assigns and then falls through leaves `failure` null when nothing else throws. The bug is the same as the empty catch you wanted to avoid.
- **Catch bodies can still throw by accident.** `catch (e) { e.details.code }` throws a `TypeError` if `details` is missing. The ban doesn't see that.

## Enforcement

ESLint can ban the keyword inside catch clauses:

```js
// .eslintrc
"no-restricted-syntax": ["error", {
  selector: "CatchClause ThrowStatement",
  message: "Throw outside the catch: capture into a variable, then throw after the block."
}]
```

This also flags throws in nested functions defined inside a catch, which is usually what you want. It does not catch `Promise.reject` or throws in helpers the catch calls, so pair it with review.

## Verdict

Banning `throw` in `catch` is a cheap and useful rule when the goal is to keep catch bodies recovery-only and to make every throw visible after the block. It doesn't remove the need to classify errors, and it doesn't stop conditional handling. It only forces that handling into a separate, visible step.

## One-liner

**Banning `throw` in `catch` makes each catch either recover or capture, and moves every throw after the block where it's visible. It doesn't remove conditional rethrow; it relocates it, so the real rule still has to be that each layer handles what it receives.**