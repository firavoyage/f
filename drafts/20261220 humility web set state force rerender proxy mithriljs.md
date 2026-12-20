# what can you know from react internals on what it's currently doing

6:19 PM

### what can you know from react internals on what it's currently doing

By inspecting React’s internals (specifically the Fiber tree and shared internals), you can see  \[Highlight start\] **the exact state of the UI, pending updates, active renders, and component lifecycles** at any given millisecond \[Highlight end\] .

Here is a breakdown of what is exposed inside React's internal structures (such as `__REACT_DEVTOOLS_GLOBAL_HOOK__`, `__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED`, and the `__reactFiber$` properties attached to DOM nodes):

#### 1\. The Component Tree & Hierarchy (Fiber Nodes)

Every DOM element rendered by React has a hidden property (e.g., `__reactFiber$<randomId>`) pointing to its internal **Fiber node**. Traversing this linked list reveals:

* **Component Identity:** The exact function or class definition (`fiber.type`), display name, and source file/line number (in development builds via `_debugSource`).
* **Hierarchy:** The parent (`return`), first child (`child`), and next sibling (`sibling`) pointers, allowing you to reconstruct the entire virtual component tree—including non-DOM components like Context Providers, Fragments, and Suspense boundaries.
* **Props & State:** Both the current props/state (`memoizedProps`, `memoizedState`) and the incoming props/state currently being processed (`pendingProps`).

#### 2\. Hooks & Local State

For function components, `fiber.memoizedState` is a singly linked list of **Hook objects**. Inspecting this list shows:

* Every `useState` and `useReducer` value, along with their queued state updates (`queue.pending`).
* Every `useEffect`, `useLayoutEffect`, and `useInsertionEffect`—including their dependency arrays, cleanup functions, and whether they are flagged to run after the current commit.
* `useMemo` and `useCallback` cached values and dependencies.
* `useRef` current mutable objects.

#### 3\. Active Work & Scheduling (What it's doing _right now_)

React’s reconciler tracks work using bitmasks called **Lanes** and **Flags**:

* **Current Execution Phase:** By checking `ReactSharedInternals` (like `ReactCurrentDispatcher` or `ReactCurrentOwner`), you can tell if React is currently inside the **Render phase** (executing component functions), the **Commit phase** (mutating the DOM / running layout effects), or idle.
* **Pending Work & Priority (`lanes` / `childLanes`):** You can see if a component or its subtree has scheduled updates waiting to be processed, and their priority level (e.g., `SyncLane` for discrete user clicks vs. `TransitionLane` for `startTransition`).
* **Side Effects (`flags` / `subtreeFlags`):** Bitmasks on each Fiber show what React is about to do to the DOM during the next commit—such as `Placement` (inserting a node), `Update` (changing attributes/text), `Deletion`, or `Passive` (scheduling a `useEffect`).

#### 4\. Double Buffering (Current vs. Work-In-Progress)

React maintains two trees during an update:

* **`current` tree:** What is currently painted on the screen.
* **`workInProgress` (`alternate`) tree:** The draft tree React is actively building in memory.  
Comparing `fiber` and `fiber.alternate` shows the exact diff React is computing before it commits changes to the DOM.

#### 5\. Suspense, Transitions, and Context

* **Suspense Status:** You can see if a subtree is currently suspended (waiting on a thrown Promise) and inspect the fallback state on `SuspenseComponent` fibers.
* **Context Dependencies:** `fiber.dependencies` lists every React Context a component subscribes to, allowing you to trace why a component re-rendered when a Provider value changed.

---

#### How to inspect this safely

In practice, tools like **React DevTools**, **Million Lint**, or **React Scan** hook into `window.__REACT_DEVTOOLS_GLOBAL_HOOK__` to listen to `onCommitFiberRoot` events rather than relying on `__SECRET_INTERNALS__` (which frequently changes names and shapes across React 18 and React 19 releases).

If you let me know what you're trying to accomplish—such as **debugging unnecessary re-renders**, **building a custom profiler/devtools extension**, or **automated testing/scraping**—I can share the specific internal properties or hook patterns to use.

## to have a global variable of state. a proxy. rerender whenever get or set. but skip while actively rendering.

to have a global variable of state. a proxy. rerender whenever get or set. but skip while actively rendering.

6:20 PM

### to have a global variable of state. a proxy. rerender whenever get or set. but skip while actively rendering.

To detect whether React is actively rendering from inside a JavaScript `Proxy`, you can inspect React's shared internals for the active **Dispatcher** or **Owner**.

React swaps these internal pointers from `null` to active objects _only_ while executing a component's render function, and resets them back to `null` the instant rendering finishes.

#### 1\. Detecting the Active Render Phase

Because React 18 and React 19 renamed the internal properties, you should check both to remain version-compatible: [](https://github.com/bpmn-io/variable-outline/issues/102)

javascript

```
import React from 'react';

function isReactRendering() {
  const internals =
    React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE || // React 19+
    React.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED; // React 18

  if (!internals) return false;

  // React 19 uses .H (Dispatcher) and .A (Owner)
  // React 18 uses .ReactCurrentDispatcher.current and .ReactCurrentOwner.current
  const dispatcher = internals.H || internals.ReactCurrentDispatcher?.current;
  const owner = internals.A || internals.ReactCurrentOwner?.current;

  return Boolean(dispatcher || owner);
}

```



_Note: Checking `dispatcher` catches any render (even a top-level component without a parent owner), while `owner` specifically tells you if a component is currently executing._

---

#### 2\. Building the Global State Proxy

You can pair `isReactRendering()` with a `Proxy` and a subscriber set (compatible with `useSyncExternalStore` or a root force-update):

javascript

```
const listeners = new Set();
let version = 0;

function notify() {
  // Skip triggering re-renders if React is currently in the middle of a render
  if (isReactRendering()) return;

  version++;
  listeners.forEach((listener) => listener());
}

export function createGlobalProxy(initialState) {
  return new Proxy(initialState, {
    get(target, prop, receiver) {
      // Trigger re-render on read, unless currently rendering
      notify();
      return Reflect.get(target, prop, receiver);
    },
    set(target, prop, value, receiver) {
      const result = Reflect.set(target, prop, value, receiver);
      // Trigger re-render on write, unless currently rendering
      notify();
      return result;
    },
  });
}

// Hook to connect any component (or your root App) to the proxy
export function useGlobalProxy() {
  React.useSyncExternalStore(
    (callback) => {
      listeners.add(callback);
      return () => listeners.delete(callback);
    },
    () => version
  );
}

```



---

#### Two Important Caveats to Watch Out For

1. **Triggering re-renders on `get` outside of render:** If an event handler, `useEffect`, or `setInterval` reads a property on your proxy (`console.log(state.count)`), your `get` trap will fire while `isReactRendering()` is `false` and trigger a re-render—even though nothing changed. (Libraries like [Valtio](https://valtio.dev/docs/introduction/getting-started) avoid this by only tracking reads _during_ render to subscribe specific components, and only triggering updates on `set`.)
2. **Infinite loops in `useEffect` / `useLayoutEffect`:** During the Commit phase (`useEffect` or `useLayoutEffect`), React is **not** rendering, so `isReactRendering()` returns `false`. If you read or write to the proxy inside an effect without a proper dependency array, it will trigger a re-render and cause an infinite loop. [](https://github.com/pmndrs/valtio/blob/main/README.md)

If you'd like to refine this pattern, let me know:

* Whether you want **fine-grained component updates** (only re-rendering components that read a specific property) or a **single global app re-render**
* If your state needs **nested object/array reactivity**

* [](https://github.com/bpmn-io/variable-outline/issues/102)  
GitHub  
React 19 incompatibility: bundled JSX runtime reads removed ...  
React 18's classic/dev JSX runtime, In React 19 the internals property was renamed from. Because the package consumes the host Rea...
* [](https://stackoverflow.com/questions/54553967/rerender-when-global-variable-change)  
Stack Overflow  
Rerender when global variable change - Stack Overflow  
This answer is not useful. Save this answer. Loading when this answer was accepted… Show activity on this post. If you want to mak...
* [](https://github.com/pmndrs/valtio/blob/main/README.md)  
GitHub  
valtio/README.md at main - GitHub  
read from snapshots in render function, The component will only re-render when the parts of the state you access have changed, it ...

## simpler like let rerender, state: data = proxy data get set rerender?.(), app use state rerender = \_ -> \_ + 1.

simpler like let rerender, state: data = proxy data get set rerender?.(), app use state rerender = \_ -> \_ + 1.

6:24 PM

### simpler like let rerender, state: data = proxy data get set rerender?.(), app use state rerender = \_ -> \_ + 1.

You can wire that up directly in just a few lines by checking React's internal dispatcher/owner before calling `rerender?.()`:

javascript

```
import React, { useState } from 'react';

let rerender;

const isRendering = () => {
  const i =
    React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE || // React 19+
    React.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED; // React 18
  return !!(i?.H || i?.A || i?.ReactCurrentDispatcher?.current || i?.ReactCurrentOwner?.current);
};

export const state = new Proxy(
  { count: 0 },
  {
    get(target, prop) {
      if (!isRendering()) rerender?.();
      return target[prop];
    },
    set(target, prop, value) {
      target[prop] = value;
      if (!isRendering()) rerender?.();
      return true;
    },
  }
);

export function App() {
  const [, setTick] = useState(0);
  rerender = () => setTick((n) => n + 1);

  return (
    <button onClick={() => state.count++}>
      Count: {state.count}
    </button>
  );
}

```



#### How it behaves:

* **Inside `App` (during render):** `isRendering()` is `true`, so reading `state.count` skips `rerender?.()` and avoids an infinite loop.
* **Inside `onClick` (outside render):** `isRendering()` is `false`, so `state.count++` runs `get` and `set`, calling `rerender?.()`. React automatically batches both `setTick((n) => n + 1)` calls into a single re-render.

_(Note: In React 18+, `React.StrictMode` renders components twice and logs a warning if `setState` is called during render—checking `isRendering()` prevents that warning too.)_

If you need **deep reactivity** for nested objects or arrays (like `state.user.name = 'Sam'`), let me know and I can show you how to wrap nested properties recursively in one extra line.

## what about ts, i wanna the proxy to behave identically like plain obj of data

what about ts, i wanna the proxy to behave identically like plain obj of data

6:25 PM

### what about ts, i wanna the proxy to behave identically like plain obj of data

In TypeScript, `new Proxy(target, handler)` automatically preserves the exact type `T` of `target`. To ensure it behaves identically to a plain object at runtime (handling getters/setters with proper `this` binding, `delete`, and nested objects), type a generic helper function with `T extends object`:

tsx

```
import React, { useState } from 'react';

let rerender: (() => void) | undefined;

const isRendering = (): boolean => {
  const r = React as any;
  const i =
    r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE ||
    r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
  return Boolean(
    i?.H || i?.A || i?.ReactCurrentDispatcher?.current || i?.ReactCurrentOwner?.current
  );
};

function createProxy<T extends object>(data: T): T {
  return new Proxy(data, {
    get(target, prop, receiver) {
      if (!isRendering()) rerender?.();
      const value = Reflect.get(target, prop, receiver);
      return typeof value === 'object' && value !== null ? createProxy(value) : value;
    },
    set(target, prop, value, receiver) {
      const ok = Reflect.set(target, prop, value, receiver);
      if (!isRendering()) rerender?.();
      return ok;
    },
    deleteProperty(target, prop) {
      const ok = Reflect.deleteProperty(target, prop);
      if (!isRendering()) rerender?.();
      return ok;
    },
  });
}

// Typed identically to `{ count: number; user: { name: string } }`
export const state = createProxy({
  count: 0,
  user: { name: 'Alex' },
});

export function App() {
  const [, setTick] = useState(0);
  rerender = () => setTick((n) => n + 1);

  return (
    <button
      onClick={() => {
        state.count++;
        state.user.name = 'Sam';
      }}
    >
      {state.user.name}: {state.count}
    </button>
  );
}

```



#### Why this matches a plain object in TS and runtime:

* **Exact Type Inference:** `createProxy<T extends object>(data: T): T` returns `T` directly, giving you full autocomplete, type checking, and compatibility anywhere the plain type is expected.
* **`Reflect.get` / `Reflect.set` with `receiver`:** Preserves `this` context if your plain object has class methods or `get` / `set` accessors.
* **Recursive wrapping + `deleteProperty`:** Ensures nested object mutations (`state.user.name = ...`), array methods (`state.items.push(...)`), and `delete state.prop` behave and trigger updates just like top-level properties.

If your state object contains **built-in objects like `Date`, `Map`, `Set`, or DOM nodes** (which throw errors if wrapped in a standard `Proxy`), let me know and I can add a quick guard for them.

## what about just using the prev version wo ts tricks

what about just using the prev version wo ts tricks

6:26 PM

### what about just using the prev version wo ts tricks

You don't need any generic helper functions or extra TypeScript syntax—`new Proxy(data, ...)` already infers and returns the exact type of `data` out of the box.

The only types you need are `(() => void) | undefined` for `rerender` and `(React as any)` to read the hidden internals without a TS property error:

tsx

```
import React, { useState } from 'react';

let rerender: (() => void) | undefined;

const isRendering = () => {
  const i =
    (React as any).__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE ||
    (React as any).__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
  return !!(i?.H || i?.A || i?.ReactCurrentDispatcher?.current || i?.ReactCurrentOwner?.current);
};

const data = { count: 0 };

export const state = new Proxy(data, {
  get(target, prop, receiver) {
    if (!isRendering()) rerender?.();
    return Reflect.get(target, prop, receiver);
  },
  set(target, prop, value, receiver) {
    const ok = Reflect.set(target, prop, value, receiver);
    if (!isRendering()) rerender?.();
    return ok;
  },
});

export function App() {
  const [, setTick] = useState(0);
  rerender = () => setTick((n) => n + 1);

  return (
    <button onClick={() => state.count++}>
      Count: {state.count}
    </button>
  );
}

```



#### Why this works cleanly in TypeScript:

* **Automatic Type Inference:** TypeScript's built-in `ProxyConstructor` signature is `new <T extends object>(target: T, handler: ProxyHandler<T>): T`, so `state` is automatically typed as `{ count: number }` with zero annotations.
* **No `any` errors on property access:** Using `Reflect.get` and `Reflect.set` avoids TypeScript complaining about indexing `target[prop]` with a `string | symbol`.

If you run into any strict TypeScript compiler flags (like `noImplicitAny` or `strictNullChecks`) or want to see how it handles **optional properties**, let me know and I can adjust it.

## maybe let data = {}. data = proxy data

maybe let data = {}. data = proxy data

6:26 PM

### maybe let data = {}. data = proxy data

**Yes—re-assigning `let data = ...` directly to `new Proxy(data, ...)` works cleanly in TypeScript** with zero type annotations, since `new Proxy(data, ...)` returns the exact same inferred type as `data`.

tsx

```
import React, { useState } from 'react';

let rerender: (() => void) | undefined;

const isRendering = () => {
  const i =
    (React as any).__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE ||
    (React as any).__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
  return !!(i?.H || i?.A || i?.ReactCurrentDispatcher?.current || i?.ReactCurrentOwner?.current);
};

let data = { count: 0 };

data = new Proxy(data, {
  get(target, prop, receiver) {
    if (!isRendering()) rerender?.();
    return Reflect.get(target, prop, receiver);
  },
  set(target, prop, value, receiver) {
    const ok = Reflect.set(target, prop, value, receiver);
    if (!isRendering()) rerender?.();
    return ok;
  },
});

export function App() {
  const [, setTick] = useState(0);
  rerender = () => setTick((n) => n + 1);

  return (
    <button onClick={() => data.count++}>
      Count: {data.count}
    </button>
  );
}

```



#### One detail to keep in mind:

* **Object literal inference:** Initialize `data` with its initial properties (`let data = { count: 0 }`) rather than an empty `let data = {}` so TypeScript infers the shape of your properties automatically without needing a separate `interface` or `type`.

If you plan to **export `data`** across multiple files (note that TypeScript/ES modules sometimes warn or behave differently with exported mutable `let` bindings vs `const`), let me know and I can show you the cleanest way to structure that.

## when will it work or break

when will it work or break

6:26 PM

### when will it work or break

This pattern **works well for simple, flat state mutated in event handlers, timers, or async callbacks**, but **breaks when read inside effects, passed to memoized children, or used with nested objects.**

Here is the exact breakdown of where it holds up and where it fails:

#### When It Works

* **Event handlers (`onClick`, `onChange`, etc.):** React is not rendering (`isRendering()` is `false`), so mutating `data.count++` triggers `rerender?.()`, and React batches multiple reads/writes into a single render.
* **Async callbacks & timers (`fetch`, `setTimeout`, `WebSocket`):** Updates happening outside React's render cycle cleanly trigger a root re-render.
* **Top-level primitive properties:** Reading or writing `data.count`, `data.name`, or `data.isOpen` directly in `App` or child components works predictably.
* **React 18 & 19 Strict Mode:** Because `isRendering()` returns `true` during both Strict Mode double-render passes, reading `data` during render won't trigger infinite loops or React's _"Cannot update a component while rendering"_ warning.

---

#### When It Breaks

1. **Reading `data` inside `useEffect` or `useLayoutEffect` (Infinite Loop):**  
During the Commit phase (`useEffect`), React has already finished rendering, so `isRendering()` is `false`. If you read `data.count` inside an effect without a proper dependency array, the `get` trap fires `rerender()`, causing an infinite render loop.
  * _Fix:_ Only call `rerender?.()` inside `set`, not `get`.
2. **Nested Objects & Arrays (`data.user.name = 'Sam'` or `data.items.push(1)`):**  
A single-level `Proxy` only intercepts top-level property access. Reading `data.user` triggers `get` (which only works if you are mutating via `data.user.name = ...` because `data.user` is read first!), **but** if you hold a reference (`const user = data.user; user.name = 'Sam'`), the Proxy won't see the mutation at all.
3. **`React.memo` and `useMemo` / `useEffect` Dependencies:**  
Because `data` is mutated in place, its object reference (`data === data`) never changes. Any child wrapped in `React.memo` receiving `data` as a prop—or a `useEffect(() => ..., [data])`—will think nothing changed and skip updating.
4. **Destructuring Outside Render:**  
If you destructure `const { count } = data` inside a callback or closure, `count` becomes a plain primitive number and loses its connection to the proxy.
5. **Pre-mount / Unmounted State:**  
Before `App` mounts for the first time (or after it unmounts), `rerender` is `undefined` (or points to an unmounted component), though `rerender?.()` safely no-ops without crashing.
6. **Future React Major Versions:**  
React's internal property names (`__CLIENT_INTERNALS...` / `.H` / `.A`) are undocumented and can be renamed in future major releases (e.g., React 20), which would cause `isRendering()` to always return `false` and trigger an infinite loop on render.

If you'd like to harden any of those weak spots—such as **removing `rerender` from `get`** (so effects never loop) or **adding `useSyncExternalStore`** so you don't rely on React's private internals at all—let me know!

## must fire on get, since i dont wanna care mutative or non mutative methods. maybe it could work if you write it right regardless of use case. code examples when it will work or break

must fire on get, since i dont wanna care mutative or non mutative methods. maybe it could work if you write it right regardless of use case. code examples when it will work or break

6:28 PM

### must fire on get, since i dont wanna care mutative or non mutative methods. maybe it could work if you write it right regardless of use case. code examples when it will work or break

Firing `rerender?.()` on `get` is actually a clever trick for arrays and built-ins—calling `data.items.push(1)` or `data.items.filter(...)` reads `data.items` first, triggering `get` automatically without needing deep proxies or worrying whether a method mutates in place.

However, because `get` cannot tell _why_ a property was read (a harmless `console.log` vs. a `.push()`), **there is no way to write `get` so it works across every possible use case without side effects.**

Here are concrete code examples of **where firing on `get` shines** and **where it breaks**.

---

#### Where Firing on `get` Works Great

##### 1\. Array Methods (Mutative & Non-Mutative)

Because accessing `data.items` fires `get`, both in-place mutations (`.push`, `.splice`) and non-mutative chains trigger an update:

tsx

```
let data = { items: ['a', 'b'] };
// ... proxy setup ...

function App() {
  const [, setTick] = useState(0);
  rerender = () => setTick((n) => n + 1);

  return (
    <>
      {/* Works: .push reads `data.items` -> fires `get` -> rerenders */}
      <button onClick={() => data.items.push('c')}>Add</button>

      {/* Works: .sort() mutates in place -> fires `get` -> rerenders */}
      <button onClick={() => data.items.sort()}>Sort</button>

      <div>{data.items.join(', ')}</div>
    </>
  );
}

```



##### 2\. Nested Object Mutations (When Accessed from Root)

Even without a recursive proxy, mutating a nested property via the root object works because reading `data.user` triggers `get`:

tsx

```
let data = { user: { name: 'Alex' } };

// Works: reading `data.user` fires `get` right before `.name = 'Sam'` runs
<button onClick={() => { data.user.name = 'Sam'; }}>
  {data.user.name}
</button>

```



##### 3\. External / Async State Updates

tsx

```
// Works: outside render, `isRendering()` is false, so assigning triggers `set`
setInterval(() => {
  data.count++;
}, 1000);

```



---

#### Where Firing on `get` Breaks

##### 1\. Reading `data` Inside `useEffect` (Infinite Render Loop)

During `useEffect`, React has finished rendering (`isRendering()` is `false`). Any read triggers a re-render, which runs the effect again:

tsx

```
function App() {
  const [, setTick] = useState(0);
  rerender = () => setTick((n) => n + 1);

  // BREAKS: Infinite loop!
  // 1. Render finishes -> useEffect runs (isRendering() is false)
  // 2. Reading `data.count` fires `get` -> calls rerender()
  // 3. Component re-renders -> useEffect runs again -> repeat forever
  useEffect(() => {
    console.log('Current count:', data.count);
  });

  return <div>{data.count}</div>;
}

```



##### 2\. Caching a Nested Reference Before Mutating

If you store a nested object or array in a variable during render (when `isRendering()` is `true`), mutating it later won't touch the top-level `data` proxy:

tsx

```
function App() {
  const [, setTick] = useState(0);
  rerender = () => setTick((n) => n + 1);

  // Read happens DURING render -> `get` is skipped!
  const items = data.items;

  // BREAKS: `items` is the raw array, not the proxy.
  // Clicking this mutates the array silently with NO re-render.
  return <button onClick={() => items.push('x')}>Add</button>;
}

```



##### 3\. `React.memo` Child Components

Because `data` is mutated in place, its reference never changes (`Object.is(prevProps.data, nextProps.data)` is `true`):

tsx

```
const Child = React.memo(({ user }: { user: { name: string } }) => {
  return <div>{user.name}</div>;
});

function App() {
  const [, setTick] = useState(0);
  rerender = () => setTick((n) => n + 1);

  // BREAKS: App re-renders, `data.user` is read (skipping `get` during render),
  // and `Child` skips re-rendering because `data.user` is the exact same object reference.
  return (
    <>
      <button onClick={() => { data.user.name = 'Sam'; }}>Rename</button>
      <Child user={data.user} />
    </>
  );
}

```



##### 4\. Harmless Reads Outside Render (Unnecessary Re-renders)

Any diagnostic read, analytics log, or conditional check outside render forces a full app re-render:

tsx

```
// BREAKS (Performance): Reading `data.count` just to log it forces React to re-render
window.addEventListener('keydown', () => {
  if (data.count > 10) {
    console.log('Over 10');
  }
});

```



##### 5\. Asynchronous Reads After Render (e.g., `requestAnimationFrame` / Microtasks)

tsx

```
function App() {
  const [, setTick] = useState(0);
  rerender = () => setTick((n) => n + 1);

  // BREAKS: Scheduled during render, executes right AFTER render when `isRendering()` is false -> Infinite loop
  queueMicrotask(() => {
    void data.count;
  });

  return <div>{data.count}</div>;
}

```



If you want to keep this exact minimal API while fixing the **cached nested reference (#2)** and **`useEffect` infinite loop (#1)** issues, let me know and I can show you a 5-line tweak using a microtask batcher or a read-lock flag.

# what does react do when you set state in a row

6:21 PM

### what does react do when you set state in a row

When you call `setState` (or a `useState` setter) multiple times in a row,  \[Highlight start\] [React](https://react.dev/) **batches them into a single re-render** \[Highlight end\]  to improve performance.

Instead of re-rendering your component after every single state update, React waits until all synchronous code in your event handler or function finishes running, applies all the updates together, and re-renders the component just once.

#### How Multiple State Updates Behave

##### 1\. Setting the Same State Variable Multiple Times

If you pass a direct value multiple times, the last update wins because state snapshots don't change mid-function:

jsx

```
// If count starts at 0:
setCount(count + 1); // sets to 0 + 1
setCount(count + 1); // sets to 0 + 1
setCount(count + 1); // sets to 0 + 1
// Result after 1 re-render: count is 1

```



If you pass an **updater function** (`prev => prev + 1`), React queues each function and runs them in order during the next render:

jsx

```
// If count starts at 0:
setCount(prev => prev + 1); // 0 -> 1
setCount(prev => prev + 1); // 1 -> 2
setCount(prev => prev + 1); // 2 -> 3
// Result after 1 re-render: count is 3

```



##### 2\. Setting Different State Variables

If you update multiple separate state variables in a row, React groups them so the component still only re-renders once with all the new values ready:

jsx

```
setName('Alex');
setAge(30);
setIsLoggedIn(true);
// Result: 1 single re-render with all three updated values

```



##### 3\. Automatic Batching Everywhere (React 18+)

In React 18 and newer, automatic batching works everywhere—not just inside React event handlers (`onClick`, `onChange`), but also inside `setTimeout`, `Promise` callbacks (`fetch`), and native event listeners.

_(Note: If you ever intentionally need React to force an immediate synchronous DOM update between two `setState` calls, you can wrap an update in `flushSync` from `react-dom`, though this is rarely needed.)_

If you're running into a specific bug or unexpected behavior, share your **code snippet** or let me know which **React version** you're using, and I can help troubleshoot it!

## how does it work

how does it work

6:21 PM

### how does it work

Under the hood, [React](https://react.dev/) accomplishes batching using an **update queue**, **state snapshots**, and a **scheduler** tied to the browser's event loop.

#### 1\. State as a "Snapshot"

When React renders your component, it passes you the state values for _that specific render_. Calling `setState` does not mutate the variable in your current function; it schedules a change for the _next_ render.

* Every line of code inside your function sees the exact same `count` value from when the function started.
* That is why `setCount(count + 1)` called three times evaluates `0 + 1` three separate times.

#### 2\. The Update Queue (Linked List)

Under the hood (in React's Fiber architecture), every `useState` hook maintains a **queue of pending updates** structured as a circular linked list.

When you call a setter function in a row:

1. React creates an **update object** for each call (e.g., `{ action: 1 }`, or `{ action: prev => prev + 1 }`).
2. It appends each update object to the end of that hook's queue without running your component yet.
3. It marks the component (the Fiber node) as "dirty" (needing an update).

#### 3\. Scheduling and the Microtask Queue

Instead of rendering immediately when the first `setState` runs, React tells its internal scheduler to schedule a render pass.

* **During a synchronous block:** While your JavaScript function is still executing on the call stack, React just keeps collecting updates into the queue.
* **Once the call stack clears:** React's scheduler runs at the end of the current browser tick (via a microtask or MessageChannel). Because all your `setState` calls happened before the call stack cleared, they are all waiting in the queue when the scheduler finally wakes up.

#### 4\. Processing the Queue on Re-render

When React finally starts the single re-render:

1. It loops through the hook's update queue from first to last.
2. If an update is a **raw value**, it overwrites the running state with that value.
3. If an update is an **updater function**, it passes the result of the _previous_ step into the function (`newState = action(previousState)`).
4. Once the queue is empty, React hands the final calculated value to your component and renders the UI once.

If you'd like to dive deeper into any part of this, let me know if you want to explore:

How **React Fiber** tracks dirty componentsHow **event loop microtasks** trigger the render passHow **`useReducer`** uses this exact same queue mechanism

I can walk through the internals with a code trace!

## so is it true that set state internal isnt sync

so is it true that set state internal isnt sync

6:22 PM

### so is it true that set state internal isnt sync

 \[Highlight start\] **Yes, that is essentially true—** \[Highlight end\] **`setState` is asynchronous in terms of when it triggers a re-render and updates the UI**, though the act of _queuing_ the update happens synchronously.

Here is the exact distinction between what happens synchronously and asynchronously when you call `setState`:

#### 1\. Synchronous Part: Queuing the Request

The moment JavaScript hits the line `setCount(1)`, React **synchronously** creates an update object and drops it into the component's update queue. It also marks the component as needing a re-render and schedules work with React's scheduler. This takes microseconds and doesn't wait for anything.

#### 2\. Asynchronous Part: Rendering and Updating State

React **does not** pause your function to re-render the component or change the `count` variable right away. Instead:

* It lets the rest of your current synchronous code finish running.
* It waits until the current browser task finishes, then **asynchronously** runs the render phase (calculating the new state from the queue and updating the DOM) in a future tick/microtask.

Because the actual state calculation and re-render are deferred, trying to read the state variable on the very next line will still give you the old value:

jsx

```
console.log(count); // 0
setCount(1);        // Synchronously queued, render scheduled for later
console.log(count); // Still 0! (The re-render hasn't happened yet)

```



_(Note: Even if you use `flushSync` to force React to update the DOM synchronously before the next line of code runs, the `count` variable inside that currently running function scope will still hold the old snapshot value—only the DOM and child components will reflect the update immediately.)_

If you're trying to run code right after a state update finishes, let me know your **use case** (like fetching data, focusing an input, or logging), and I can show you the cleanest React pattern for it!

# what is the js framework that has no state but plain variables and auto redraw on events

### what is the js framework that has no state but plain variables and auto redraw on events

You are thinking of 

[Mithril.js](https://mithril.js.org/)

. [](https://mithril.js.org/autoredraw.html)

Unlike frameworks that rely on explicit state wrappers (`useState`), signals, or proxies to track changes, 

[Mithril.js](https://mithril.js.org/autoredraw.html)

 uses plain JavaScript variables and objects for data, paired with a global **auto-redraw system**. 

#### How Mithril.js Works

* **Plain JavaScript data.** You store and mutate standard variables, arrays, and objects directly without calling setter functions or wrapping them in reactive primitives.
* **Automatic redraws on events.** When an app is initialized with `m.mount` or `m.route`, Mithril automatically runs a virtual DOM diff and updates the UI immediately after any DOM event handler (like `onclick`) or built-in network request (`m.request`) finishes executing.
* **Manual control when needed.** If you update variables outside of Mithril's event handlers (such as inside a `setTimeout` or third-party WebSocket callback), you trigger an update by calling `m.redraw()`.

Would you like to see a quick **code example** of Mithril's event-driven redrawing, or are you comparing it against **other lightweight frameworks**?

AI can make mistakes, so double-check responses 

* [](https://jesperhoy.hashnode.dev/my-thoughts-on-mithriljs)  
Hashnode  
My thoughts on Mithril.js - Jesper's dev blog  
Oct 28, 2023 — Mithril. js does not update the UI in response to changes in application state / variables. Dynamic and automatic UI updates - wit...
* [](https://handsontable.com/blog/top-9-javascript-frameworks-in-2024/)  
Handsontable  
Top 9 JavaScript frameworks in 2024 - Handsontable  
Feb 7, 2024 — Vue.js is a progressive JavaScript framework used for building user interfaces. The core library focuses on the view layer only. T...
* [](https://mithril.js.org/autoredraw.html)  
JS.ORG  
The auto-redraw system - Mithril.js  
Mithril. js employs an auto-redraw system that synchronizes the DOM whenever changes are made in the data layer.

# what do ppl say on mithriljs

8:22 PM

### what do ppl say on mithriljs

Developers generally describe **[Mithril.js](https://mithril.js.org/) as a fast, lightweight, "no-magic" framework** that gets out of your way, though its small ecosystem and niche adoption make it a tough sell for large teams. [](https://github.com/MithrilJS/mithril.js/discussions/2723)

#### What Developers Love

* **Zero "magic" and vanilla JS state.** Commenters on [Hacker News](https://news.ycombinator.com/item?id=43550317) note that Mithril is completely data-agnostic. You manage state with plain JavaScript objects and classes without worrying about hooks, stale closures, signals, or complex state-management libraries. [](https://news.ycombinator.com/item?id=43550317)
* **Batteries included in \~9 KB.** Despite its tiny footprint (under 10 KB gzipped), it ships with routing and XHR/HTTP utilities built in, meaning you do not have to stitch together a dozen third-party packages.
* **No build step required.** Developers on [DEV Community](https://dev.to/jesperhoy/my-thoughts-on-mithriljs-319f) highlight that you can drop it into a page via a `<script>` tag and write plain JavaScript views without JSX compilers or bundlers. [](https://dev.to/jesperhoy/my-thoughts-on-mithriljs-319f)
* **Fast and stable.** It uses an optimized virtual DOM and an explicit redraw cycle (`m.redraw()`). Commenters on [Reddit's r/javascript](https://www.reddit.com/r/javascript/comments/urn2yw/mithriljs%5Frelease%5Fa%5Fnew%5Fversion%5Fafter%5Fnearly%5F3/) point out that it is mature enough to power demanding production apps like Google's Perfetto trace viewer. [](https://mithril.js.org/framework-comparison.html)

#### Common Criticisms & Drawbacks

* **Tiny ecosystem and job market.** On [Reddit's r/webdev](https://www.reddit.com/r/webdev/comments/tz00pp/does%5Fanyone%5Fuse%5Fmithriljs/), users frequently note that while Mithril is pleasant for solo or personal projects, finding ready-made UI component libraries, tutorials, or jobs compared to React or Vue is difficult.
* **Hyperscript syntax fatigue.** Writing UI with nested `m('div', ...)` function calls instead of HTML-like templates or JSX can become hard to read and maintain in deeply nested layouts (though JSX is supported if you add a build step).
* **Few guardrails.** One [Hacker News](https://news.ycombinator.com/item?id=29392037) commenter compared it to a "sushi chef knife"—great if you are experienced and want total architectural freedom, but easy to make a mess with if a team lacks strict conventions.
* **Dated built-ins.** Some developers feel its built-in XHR wrapper and hash-bang routing feel slightly dated in an era of native `fetch` and modern history APIs. [](https://news.ycombinator.com/item?id=29392037)

Are you evaluating Mithril.js for a specific type of project (like a **personal app**, **embedded widget**, or **team product**)? If you let me know your constraints, I can help compare it against alternatives like Preact, Svelte, or Alpine.js.

+7

* [](https://github.com/MithrilJS/mithril.js/discussions/2723)  
GitHub  
Reasons we use Mithril #2723 - GitHub  
Mithril is a metal that is Light, Flexible, Strong. to be able to perform very fast on rendering … enjoyable. Great documentation ...
* [](https://news.ycombinator.com/item?id=43550317)  
Hacker News  
Mithril.js: small (8.96 KB gzipped) modern client-side ...  
only does rendering cycles while being completely data-agnostic. Mithril is fantastic. A much better library for frontend developm...
* [](https://dev.to/jesperhoy/my-thoughts-on-mithriljs-319f)  
DEV Community  
My thoughts on Mithril.js - DEV Community  
client-side JavaScript framework … no build-tools required. (requires build-tools) Pros: plain JavaScript, easier debugging/refact...

Show all

## when can it auto redraw or not

when can it auto redraw or not

8:26 PM

### when can it auto redraw or not

[Mithril.js](https://mithril.js.org/) **automatically redraws only after Mithril-managed DOM events, `m.request` completions, and route changes**, provided your app was initialized with `m.mount` or `m.route`. Anything outside Mithril's direct control requires a manual `m.redraw()` call. [](https://mithril.js.org/autoredraw.html)

#### When It Auto-Redraws

* **DOM event handlers in views.** Any standard event handler attached in a Mithril view (like `onclick` or `oninput`) triggers an asynchronous redraw once it finishes. _(You can opt out for a specific event by setting `e.redraw = false` inside the handler.)_
* **`m.request` completion.** When an HTTP request made via `m.request()` resolves or rejects, Mithril automatically redraws. _(You can opt out by passing `{ background: true }` in the request options.)_
* **Route changes.** Navigating via `m.route.set()` or clicking an `m.route.Link` automatically triggers a redraw.

#### When It Does NOT Auto-Redraw

In all of these cases, [Mithril](https://lotr.fandom.com/wiki/Mithril) has no way of knowing your state changed, so you must call `m.redraw()` manually: 

* **Timers and animation frames.** Callbacks inside `setTimeout`, `setInterval`, or `requestAnimationFrame`.
* **Native `fetch` and raw Promises.** Using standard `fetch()` or custom `new Promise()` chains instead of `m.request()`.
* **Third-party libraries and external events.** Callbacks from WebSockets (like [Socket.io](http://Socket.io)), `window.addEventListener`, or non-Mithril DOM plugins.
* **Component lifecycle methods.** Code running inside `oninit`, `oncreate`, `onupdate`, or `onremove` does not trigger a follow-up redraw automatically.
* **Apps mounted with `m.render()`.** The auto-redraw system only works with `m.mount()` and `m.route()`. If you use the low-level `m.render()` function directly, Mithril never auto-redraws.

_(Note: Multiple redraw triggers within the same animation frame are automatically batched into a single DOM update via `requestAnimationFrame`.)_ [](https://mithril.js.org/redraw.html)

Are you running into a **specific redraw issue** with async code or a third-party library, or just learning how Mithril's rendering lifecycle works? Share a code snippet if you want help troubleshooting!

AI responses may include mistakes. For financial advice, consult a professional. [Learn more](https://support.google.com/websearch?p=aimode&gl=us)

* [](https://mithril.js.org/autoredraw.html)  
JS.ORG  
The auto-redraw system - Mithril.js  
You can disable an auto-redraw for a specific request. After route changes Mithril. js automatically redraws after m. route. In th...
* [](https://mithril.js.org/redraw.html)  
JS.ORG  
redraw() - Mithril.js  
You DO need to call it in setTimeout / setInterval / requestAnimationFrame callbacks, or callbacks … redraw only works if you used...
* [](https://mtsknn.fi/blog/how-to-debounce-events-in-mithriljs/)  
mtsknn.fi  
How to debounce events in Mithril.js  
Disable auto-redraw with event. redraw = false and use a timeout. You can disable an auto-redraw for specific events by setting e.

## code examples

code examples

8:29 PM

### code examples

Here are practical **code examples demonstrating when Mithril automatically redraws versus when you must manually call `m.redraw()`**.

#### 1\. When It Auto-Redraws (No `m.redraw()` Needed)

##### Mithril DOM Events (`onclick`, `oninput`, etc.)

Mithril wraps event handlers defined inside views and triggers a redraw once they complete.

javascript

```
let count = 0;

const Counter = {
  view: () => m("div", [
    m("p", `Count: ${count}`),
    // Auto-redraws after onclick finishes
    m("button", { onclick: () => count++ }, "Increment"),
    
    // Opt-out of auto-redraw for a specific event
    m("button", { 
      onclick: (e) => { 
        count++; 
        e.redraw = false; // UI won't update until the next redraw
      } 
    }, "Silent Increment")
  ])
};

m.mount(document.body, Counter);

```



##### `m.request` Completion

When an HTTP request via `m.request` finishes, Mithril updates the view automatically.

javascript

```
let user = null;

const UserProfile = {
  oninit: () => {
    // Auto-redraws when the request resolves
    m.request({ method: "GET", url: "/api/user/1" })
      .then(data => { user = data; });
  },
  view: () => m("div", user ? `Hello, ${user.name}` : "Loading...")
};

m.mount(document.body, UserProfile);

```



---

#### 2\. When It Does NOT Auto-Redraw (`m.redraw()` Required)

##### Timers (`setTimeout` / `setInterval`)

Because `setTimeout` is a native browser API, Mithril does not know when the callback runs.

javascript

```
let seconds = 0;

const Timer = {
  oninit: () => {
    setInterval(() => {
      seconds++;
      m.redraw(); // REQUIRED: Without this, the screen stays at 0
    }, 1000);
  },
  view: () => m("p", `Elapsed: ${seconds}s`)
};

m.mount(document.body, Timer);

```



##### Native `fetch` or `async/await`

Unlike `m.request`, native `fetch` does not hook into Mithril's redraw system.

javascript

```
let posts = [];

async function loadPosts() {
  const res = await fetch("/api/posts");
  posts = await res.json();
  m.redraw(); // REQUIRED: Tells Mithril the async data has arrived
}

const Feed = {
  oninit: loadPosts,
  view: () => m("ul", posts.map(p => m("li", p.title)))
};

m.mount(document.body, Feed);

```



##### External Event Listeners & WebSockets

Global listeners (like `window.resize`) or external streams sit outside Mithril's virtual DOM tree.

javascript

```
let windowWidth = window.innerWidth;

const WindowTracker = {
  oncreate: () => {
    window.addEventListener("resize", () => {
      windowWidth = window.innerWidth;
      m.redraw(); // REQUIRED: External DOM event
    });
  },
  view: () => m("p", `Width: ${windowWidth}px`)
};

m.mount(document.body, WindowTracker);

```



---

#### 3\. `m.mount` vs `m.render`

If you initialize your app with `m.render` instead of `m.mount`, auto-redraw is completely disabled—even for Mithril `onclick` events.

javascript

```
let count = 0;

function renderApp() {
  // m.render is low-level and never auto-redraws
  m.render(document.body, m("button", {
    onclick: () => {
      count++;
      renderApp(); // Must manually re-invoke m.render
    }
  }, `Clicked ${count} times`));
}

renderApp();

```



Would you like to see how **async/await works inside `onclick` handlers** (a common gotcha where only the code _before_ the first `await` auto-redraws), or how to structure **reusable components with local state**?

## why do ppl use mithril instead of react

why do ppl use mithril instead of react

8:41 PM

### why do ppl use mithril instead of react

Developers choose [Mithril.js](https://mithril.js.org/) **over React**  \[Highlight start\] when they want **zero build tooling, minimal bundle size (\~9 KB), and predictable vanilla JavaScript state** without React's hooks, compiler rules, or heavy ecosystem overhead \[Highlight end\] .

While React dominates enterprise hiring and large-scale component ecosystems, Mithril appeals to developers who prefer simplicity and direct control.

#### Key Reasons Developers Pick Mithril Over React

* **No Build Step Required:** React practically requires a bundler (Vite, Webpack) and a compiler (Babel, SWC) to transform JSX. Mithril uses plain JavaScript hyperscript (`m("div", ...)`), so you can drop a single `<script>` tag into an HTML file and start coding immediately.
* **Dramatically Smaller Footprint:** Mithril is under **10 KB gzipped** and includes routing and HTTP requests (`m.request`) out of the box. React + ReactDOM alone is \~45+ KB gzipped before you even add a router (`react-router`) or data-fetching library.
* **No Hooks or Stale Closure Gotchas:** React components re-run their entire function body on every render, requiring `useState`, `useEffect`, `useMemo`, and dependency arrays to avoid infinite loops or stale variables. Mithril uses plain JS objects/closures and a single global redraw cycle—your data lives wherever you put it, and `view()` just reads it.
* **Predictable Rendering:** In React, deciding _when_ and _why_ a component re-renders involves memoization and context rules. In Mithril, the rule is simple: `view()` runs on events, `m.request`, or when you explicitly call `m.redraw()`.
* **Faster Raw Performance:** In standard JS framework benchmarks, Mithril consistently outperforms React in startup time, memory usage, and DOM update speed because it avoids React's fiber reconciliation and synthetic event overhead.

#### Mithril vs. React at a Glance

| Feature                   | Mithril.js                           | React                                                |
| ------------------------- | ------------------------------------ | ---------------------------------------------------- |
| **Bundle Size (gzipped)** | \~9 KB (includes router + XHR)       | \~45 KB+ (UI only; router/fetch extra)               |
| **Build Step**            | Optional (works via <script> tag)    | Effectively required (JSX / bundling)                |
| **State Management**      | Plain JS variables, objects, classes | Hooks (useState, useReducer) + external stores       |
| **Learning Curve**        | Tiny API (\~15 functions total)      | Steeper (hooks rules, lifecycles, server components) |
| **Ecosystem & Jobs**      | Very small; mostly DIY               | Massive; thousands of libraries and jobs             |

Mithril vs. React at a Glance

#### When React Is Still the Better Choice

Most developers still stick with React when:

* Working on large teams where strict conventions and TypeScript/JSX tooling help prevent spaghetti code.
* Needing pre-built UI kits (like MUI, Shadcn, or Radix) rather than building components from scratch.
* Hiring developers or building a resume for the job market.

Are you trying to decide **which framework to use for an upcoming project**, or curious about how Mithril handles **TypeScript and larger app architecture** compared to React?

# history of mithriljs

8:25 PM

### history of mithriljs

 \[Highlight start\] [Mithril.js](https://mithril.js.org/) **was created by Leo Horie in 2013–2014** \[Highlight end\]  as a fast, lightweight, and unopinionated client-side JavaScript framework for building Single Page Applications (SPAs). Born during a period when front-end frameworks were growing increasingly heavy and complex, Mithril stood out by offering a virtual DOM, routing, and XHR utilities in a tiny package (under 10 KiB gzipped) with zero external dependencies. [](https://news.ycombinator.com/item?id=17780897)

#### Origins & Early Era (2013–2016)

* **Creation and Philosophy.** [Leo Horie](https://github.com/lhorie) began developing Mithril in late 2013 and published its initial v0.1 releases in 2014\. Horie's goal was to provide a pragmatic tool that stayed close to standard JavaScript rather than locking developers into heavy abstractions or complex build steps. [](https://github.com/lhorie)
* **Hyperscript & Virtual DOM.** Unlike AngularJS (which dominated the era with two-way data binding and HTML templates), Mithril embraced a virtual DOM architecture using `m()` hyperscript functions. This allowed developers to write views as plain JavaScript expressions, though JSX was also supported via Babel. [](https://mithril.js.org/)
* **Early Adoption.** Because of its speed and tiny footprint, Mithril quickly gained traction among performance-conscious projects. Notable early adopters included the open-source chess platform [Lichess](https://lichess.org) (and its mobile client Lichobile), the forum software [Flarum](https://discuss.flarum.org/), and UI components for _Guild Wars 2_.

#### The v1.0 Rewrite (2017)

* **Architectural Overhaul.** In early 2017, Mithril released **v1.0.0**, marking a major rewrite of the framework's internals and API.
* **Key Changes.** The v1.0 release replaced the older `controller`/`view` structure with unified component objects and standardized lifecycle hooks (`oninit`, `view`, `oncreate`, `onupdate`, `onremove`). It also extracted `m.prop` into an independent reactive stream utility (`mithril/stream`) and refined the auto-redrawing engine to be more predictable. [](https://x.com/LeoHorie)

#### v2.0 & Feature Completeness (2019–Present)

* **Mithril v2.0.** Released in July 2019, v2.0 focused on edge-case bug fixes, performance optimizations, and API consistency—such as making `m.redraw()` consistently asynchronous and tightening `vnode.state` rules. [](https://mithril.js.org/changelog.html)
* **Intentional Stability.** Following the v2.0.4 release in August 2019, Mithril went nearly three years without a new release before publishing v2.2 in May 2022\. In a [Reddit r/javascript discussion](https://www.reddit.com/r/javascript/comments/urn2yw/mithriljs%5Frelease%5Fa%5Fnew%5Fversion%5Fafter%5Fnearly%5F3/), core contributors explained that this hiatus reflected functional completeness and satisfaction with its design rather than abandonment. [](https://www.reddit.com/r/javascript/comments/urn2yw/mithriljs%5Frelease%5Fa%5Fnew%5Fversion%5Fafter%5Fnearly%5F3/)
* **Ongoing Maintenance.** Today, Mithril remains actively maintained by community stewards (such as James Forbes) on the [Mithril.js GitHub repository](https://github.com/MithrilJS/mithril.js/releases), receiving steady maintenance and patch updates through the v2.3.x series. It continues to serve as a stable, minimalist alternative to larger frameworks like React and Vue, with interactive documentation available on the [official Mithril.js website](https://mithril.js.org/). [](https://github.com/MithrilJS/mithril.js/releases)

If you're exploring Mithril.js further, let me know if you'd like to:

Compare **Mithril's architecture** directly with React, Preact, or VueWalk through **code examples** of its hyperscript syntax, routing, and auto-redrawingSee **migration tips** between Mithril v0.2, v1, and v2

+10

* [](https://news.ycombinator.com/item?id=17780897)  
Hacker News  
Mithril.js – A modern client-side Javascript framework  
Essentially from learning by reading, and becoming overwhelmed. There is a strong desire for simplicity and a strong anti bloat se...
* [](https://mithril.js.org/)  
JS.ORG  
Introduction - Mithril.js  
Modern client-side JavaScript framework for Single Page Applications; 8.8 KiB gzip; fast; built-in routing and XHR utilities; used...
* [](https://www.reddit.com/r/javascript/comments/urn2yw/mithriljs%5Frelease%5Fa%5Fnew%5Fversion%5Fafter%5Fnearly%5F3/)  
Reddit·r/javascript  
r/javascript - Mithril.js release a new version after nearly 3 years  
nearly three-year gap between Mithril.js releases reflects satisfaction with its idiomatic design and functional completeness rath...

Show all

# how well do llms know mithriljs

8:29 PM

### how well do llms know mithriljs

LLMs generally know  \[Highlight start\] [Mithril.js](https://mithril.js.org/) **surprisingly well** \[Highlight end\] , despite it having a much smaller footprint than React or Vue. Because Mithril’s API is tiny, stable, and relies heavily on standard JavaScript rather than complex build tooling or magic syntax, LLMs can generate clean, idiomatic Mithril code with relatively few hallucinations.

#### Where LLMs Excel with Mithril

* **Minimalist API surface.** Mithril’s core features—hyperscript (`m()`), components, routing (`m.route`), and XHR requests (`m.request`)—fit easily into an LLM's context and training weights without a sprawling ecosystem of competing libraries.
* **Pure JavaScript structure.** Because Mithril views are just JavaScript functions returning virtual DOM nodes, LLMs rarely struggle with syntax errors compared to custom templating languages.
* **High signal-to-noise training data.** Developers have noted on [Hacker News](https://news.ycombinator.com/item?id=47826179) that LLMs often generate cleaner code for smaller, opinionated frameworks like Mithril than for React. Because Mithril has less beginner "tutorial bloat" on the web, the training data it _does_ have tends to be higher quality.
* **API stability.** Mithril v2 has remained remarkably consistent for years, meaning LLMs do not suffer from the version-churn confusion that often plagues React (e.g., mixing class components, older hooks, and Server Components) or Next.js. [](https://news.ycombinator.com/item?id=47826179)

#### Common Pitfalls & Limitations

* **v0.2 / v1.x vs. v2.x syntax mixing.** Occasionally, a model might slip in deprecated patterns from Mithril v0.2 (like `m.prop()` instead of standard closures/streams, or `controller` functions instead of `oninit` lifecycle methods).
* **Auto-redraw system nuances.** LLMs sometimes forget when Mithril automatically triggers a redraw (e.g., after DOM event handlers or `m.request`) versus when you need to call `m.redraw()` manually (such as inside `setTimeout`, native `fetch`, or third-party event listeners).
* **Component state patterns.** Because Mithril allows object-literal, closure (function), and ES6 class components, an LLM might inconsistently mix styles across files unless you specify which pattern you prefer in your prompt.
* **TypeScript definitions.** While `@types/mithril` is well-known, LLMs can sometimes trip over strict typing for `m.Component` attributes (`vnode.attrs`) in complex nested components. [](https://dev.to/sho%5Fcarter/my-thoughts-on-mithril-hed)

#### Tips for Getting the Best Results

* **Specify the version and component style.** Mention **"Mithril v2 using closure components"** (or POJO components) in your system prompt or project rules.
* **Provide a small reference snippet.** Because Mithril files are compact, pasting one existing component or your `m.route` setup gives the LLM enough context to match your exact architecture and state management style.

Are you evaluating Mithril.js for a **new AI-assisted project**, or working with an **existing codebase**? If you share your setup (e.g., **plain JS vs. TypeScript**, or **bundler setup**), I can give you a tailored system prompt or rules file to keep the LLM's output consistent.

* [](https://news.ycombinator.com/item?id=47826179)  
Hacker News  
I think most people would agree. However it is less clear on ...  
There's less training data but it is better training data. LLMs were trained on really bad pandas code, so they're really really g...
* [](https://dev.to/sho%5Fcarter/my-thoughts-on-mithril-hed)  
DEV Community  
My thoughts on: Mithril  
There are three ways to create a component in Mithril. Object literal const Component = 'object literal component' }, The Mithril ...

## how well do llms know Mithril compared w vanillajs, react, vue, solidjs, svelte

how well do llms know Mithril compared w vanillajs, react, vue, solidjs, svelte

8:31 PM

### how well do llms know Mithril compared w vanillajs, react, vue, solidjs, svelte

**LLMs know** [Mithril](https://en.wikipedia.org/wiki/Mithril) **far better than its small market share suggests**, often outperforming their reliability on larger frameworks due to its tiny, stable API—though it still trails Vanilla JS and React in raw training volume and ecosystem tooling.

#### Framework Comparison for LLM Code Generation

| Framework      | LLM Proficiency     | Key Strengths                                                                                  | Common LLM Failure Modes                                                                                                    |
| -------------- | ------------------- | ---------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| **Vanilla JS** | **Highest**         | Zero framework magic; massive training corpus; works without build steps.                      | Over-engineering state synchronization or manual DOM updates on complex UIs.                                                |
| **React**      | **Very High**       | Deepest ecosystem knowledge (UI kits, state libraries); strong TypeScript inference.           | Mixing outdated patterns (classes, old useEffect habits, Pages vs. App router) and hallucinating props.                     |
| **Vue**        | **High**            | Clean Single-File Component (SFC) separation; predictable Composition API (<script setup>).    | Mixing Options API with Composition API, or confusing Vue 2 and Vue 3 reactivity syntax.                                    |
| **Svelte**     | **Medium-High**     | Concise syntax; fewer files to manage.                                                         | **Version churn:** Frequently mixing Svelte 4 (export let, $:) with Svelte 5 Runes ($state, $props).                        |
| **Mithril.js** | **High (for core)** | Tiny, pure-JS API (m()); almost zero version churn since v2; very little "bad tutorial" noise. | Mixing v0.2/v1 syntax (m.prop) with v2, or forgetting manual m.redraw() after async calls.                                  |
| **SolidJS**    | **Medium**          | Looks like React JSX, making initial scaffolding fast.                                         | **Reactivity traps:** Destructuring props (which breaks Solid's reactivity) or treating components like React render loops. |

Framework Comparison for LLM Code Generation

---

#### How Mithril Stacks Up Against Specific Tiers

* **Compared to Vanilla JS:** Vanilla JS is the undisputed king for LLMs because every web example ever written contributes to it. Mithril is the closest framework equivalent to Vanilla JS—it is just plain JavaScript objects and functions—so LLMs rarely make syntax errors, though they are slightly better at Vanilla JS edge cases.
* **Compared to React & Vue:** React and Vue have vastly more training data, meaning LLMs know every third-party library (Tailwind integrations, data tables, form validators) for them. However, React's massive volume includes years of bad tutorials and breaking paradigm shifts. Mithril has far less ecosystem knowledge, so the LLM will write things from scratch rather than pulling in an npm package—which often results in cleaner, dependency-free code.
* **Compared to Svelte & SolidJS:** LLMs often struggle with **Svelte** and **SolidJS** because both rely on compiler magic or strict reactivity rules that look deceivingly like standard JS or React. LLMs frequently break SolidJS reactivity by destructuring props, or mix Svelte 4 and Svelte 5 syntax. Mithril avoids both traps because it has no compiler and uses a straightforward virtual DOM redraw cycle.

#### The Bottom Line

If you are building a complex app that relies on heavy third-party UI libraries (like charts, rich text editors, or complex data grids), **React or Vue** will give you a smoother AI workflow because the LLM knows the surrounding ecosystem. If you want a lightweight frontend where the LLM writes self-contained, zero-build, bug-free UI logic without hallucinating complex hooks or compiler syntax, **Mithril and Vanilla JS** are arguably the most reliable choices.

Are you trying to **pick a stack for an AI-heavy workflow** (like Cursor, Claude Code, or v0)? If you share **what kind of app you're building** and whether you want a **no-build setup or a modern bundler**, I can recommend which of these will give you the least friction.

# tech stack of lichess

8:34 PM

### tech stack of lichess

[Lichess](https://lichess.org/) is a fully open-source chess server built around a **Scala and Rust backend, a TypeScript frontend, and MongoDB/Redis for data storage**. The platform prioritizes performance, low-latency real-time gameplay, and minimal framework bloat. [](https://lichess.org/source)

#### Backend & Microservices

* **Core Server (`lila`).** Written in **Scala 3** running on the JVM, using **Liplay** (a modified version of the Play 2.8 framework), **Scalatags** for HTML generation, and **Pekko Streams** for asynchronous processing. [](https://www.youtube.com/watch?v=7VSVfQcaxFY)
* **Chess Logic (`scalachess`).** A dedicated Scala library that handles chess rules, move validation, and variants. [](https://news.ycombinator.com/item?id=41922928)
* **High-Performance Services.** Many standalone microservices are written in **Rust** for speed and low memory overhead, including the HTTP reverse proxy (`lila-http`), opening explorer, endgame tablebase servers, Web Push notifications, GIF generator, and DDoS mitigation (`leroyjenkins`).
* **Real-Time Communication.** A dedicated WebSocket server (`lila-ws`) built in Scala handles live game moves, clocks, and chat, backed by **Redis** pub/sub for inter-service messaging and zero-downtime deployments.

#### Frontend (Web)

* **Language & DOM.** Built with **TypeScript** and **Snabbdom** (a lightweight virtual DOM library chosen over heavier frameworks like React or Angular).
* **Chessboard & Rules.** Uses **Chessground** (TypeScript) for the interactive UI board and **Chessops** (TypeScript) for client-side move validation and rules.
* **Styling.** Uses **Sass/SCSS** compiled with **Lightning CSS**.
* **Client-Side Analysis.** Runs **Stockfish** directly in the user's browser using **C++ compiled to WebAssembly (WASM)** and JavaScript. [](https://github.com/lichess-org/lila)

#### Databases & Infrastructure

* **Primary Database.** **MongoDB** stores over 12 billion games, user profiles, puzzles, and forums.
* **Search & Caching.** **Elasticsearch** powers game and forum search, while **Redis** handles caching and real-time state.
* **Hosting & Proxying.** **Nginx** acts as the web server and reverse proxy, running primarily on bare-metal servers (hosted via OVH) rather than expensive cloud platforms.

#### Chess Engines & Mobile

* **Distributed Analysis (`fishnet`).** A distributed network written in **Rust** that farms out post-game computer analysis to volunteers running **Stockfish** and **Fairy-Stockfish** (C++).
* **Mobile App.** The modern Lichess mobile app is built with **Flutter and Dart**, utilizing custom Dart bindings (`dart-multistockfish` and `dart-lc0`) to run Stockfish and Leela Chess Zero locally on devices.

You can explore the complete list of repositories on the official [Lichess Source Code Page](https://lichess.org/source) or inspect the main codebase on [GitHub (lichess-org/lila)](https://github.com/lichess-org/lila). 

If you're interested in a specific part of the architecture, let me know:

**Contributing** to the open-source codebase**How WebSockets and lag compensation** work for bullet chess**Database scaling** for billions of games

I can break down the technical details for that area.

+2

* [](https://lichess.org/forum/general-chess-discussion/what-software-stack-does-lichess-use)  
Lichess.org  
What software stack does Lichess use?  
I'm curious what software Lichess is written in, i.e. what software stack it uses both on the back-end and front-end (if there are...
* [](https://lichess.org/source)  
Lichess.org  
Source code • lichess.org  
Main backend and frontend (Scala) Chess and chess variant rules and operations (Scala) Compression algorithms for chess moves and ...
* [](https://www.youtube.com/watch?v=7VSVfQcaxFY)  
YouTube·Tom Delalande  
How 1 Software Engineer Outperforms 138 - Lichess Case Study  
the current stack reflects a prioritization of tools that scale well and minimize long-term maintenance burden.  
22:28

Show all

## what tech stack would you choose if written today

what tech stack would you choose if written today

8:36 PM

### what tech stack would you choose if written today

If building a high-concurrency, real-time platform like [Lichess](https://lichess.org/) from scratch today, I would choose a  \[Highlight start\] **full-stack Rust backend paired with a TypeScript and SolidJS frontend** \[Highlight end\] .

Lichess’s existing architecture is remarkably well-engineered, so the core philosophy—minimal bloat, bare-metal efficiency, and client-side heavy lifting—remains the gold standard. However, building today allows us to unify the backend and adopt modern web primitives.

#### 1\. Backend: Unified Rust

Lichess currently splits its backend between Scala (for business logic) and Rust (for performance-critical microservices). Today, the Rust web ecosystem is mature enough to handle both seamlessly.

* **Web & WebSockets:** **Axum** or **Actix-web** built on the **Tokio** async runtime. Rust eliminates JVM garbage collection pauses—which are notorious for causing micro-stutters in fast bullet chess—while matching Scala's strong type safety.
* **Shared Core Logic:** A single Rust crate (`chess-core`) could handle move validation and rules. This same crate can be compiled to **WebAssembly (WASM)** for the frontend and via FFI for mobile apps, eliminating the need to maintain separate rule engines in Scala, TypeScript, and Dart.

#### 2\. Frontend: TypeScript + SolidJS (or Svelte 5)

Lichess avoided React because Virtual DOM diffing was too slow for rapid 60fps chessboard animations, opting for Snabbdom instead.

* **UI Framework:** **SolidJS** or **Svelte 5** (with Runes). Both compile away the framework overhead and use fine-grained reactivity to update the DOM directly without a Virtual DOM, giving Lichess-level performance with much better developer ergonomics.
* **Board & Engine:** Keep **TypeScript** for the UI layer, **WebAssembly** for running Stockfish locally in the browser, and **WebGPU** to accelerate neural-network engines (like Leela Chess Zero) directly on the user's graphics card.

#### 3\. Data & Messaging: PostgreSQL + Dragonfly + NATS

While MongoDB works well for Lichess’s document-heavy game logs, relational databases have caught up significantly in JSON performance and horizontal scaling.

* **Primary Database:** **PostgreSQL** (using `JSONB` for flexible game metadata and table partitioning for billions of rows) paired with **ClickHouse** for fast analytical queries, opening explorers, and cheat-detection telemetry.
* **In-Memory Cache & Pub/Sub:** **Dragonfly** (a modern, multi-threaded, drop-in replacement for Redis) paired with **NATS** for ultra-low-latency inter-service messaging between game servers.

#### 4\. Mobile & Infrastructure

* **Mobile:** **Flutter** remains the strongest choice here, as Lichess’s own migration proved. It provides native compilation, consistent custom canvas rendering for the chessboard, and easy C++/Rust FFI integration for local engines.
* **Hosting:** Stick to **bare-metal dedicated servers** (like OVH or Hetzner) orchestrated with lightweight tools like **Nomad** or **Docker Swarm** rather than Kubernetes. For a high-bandwidth, low-margin operation, avoiding AWS/GCP egress fees is critical to survival.

#### Summary Comparison

| Layer             | Lichess (Current) | Modern Rebuild                | Why Change?                                                   |
| ----------------- | ----------------- | ----------------------------- | ------------------------------------------------------------- |
| **Core Backend**  | Scala 3 + Rust    | **100% Rust (Tokio/Axum)**    | Eliminates JVM GC pauses; unifies backend languages.          |
| **Game Rules**    | Scala + TS + Dart | **Single Rust Crate -> WASM** | Write chess rules once; run on server, web, and mobile.       |
| **Web Frontend**  | TS + Snabbdom     | **TS + SolidJS / Svelte 5**   | Fine-grained reactivity without Virtual DOM overhead.         |
| **Primary DB**    | MongoDB           | **PostgreSQL + ClickHouse**   | Stronger data integrity + faster analytical/explorer queries. |
| **Real-Time Bus** | Redis             | **Dragonfly + NATS**          | Multi-threaded memory efficiency and faster pub/sub routing.  |

Summary Comparison

Are you planning to build a **real-time multiplayer game** or **high-concurrency app** of your own? If you share your **expected scale** or **team's language preferences**, I can tailor a lighter or more specific architecture for you.

## does react really matter

does react really matter

8:38 PM

### does react really matter

**Not anymore for 95% of the application, provided you keep the chessboard itself outside of React’s render loop.**

In 2014, when Lichess was re-architected, avoiding React made complete sense. Today, modern hardware, the React Compiler, and proper architectural boundaries make React a totally viable—and often smarter—choice.

#### When React Does _Not_ Matter

Most of a chess site consists of standard UI: navigation bars, tournament brackets, forum threads, settings pages, and user profiles.

* **Modern Performance:** With modern JavaScript engines and React 19+ (which includes automatic memoization via the React Compiler), rendering static or moderately dynamic pages is practically instantaneous.
* **Ecosystem & Contributors:** If you are building an open-source project or hiring a team, choosing React gives you access to the largest pool of developers and UI libraries on the planet. Snabbdom (what Lichess uses) has a tiny community by comparison.

#### Where React _Would_ Cause Problems (And How to Bypass It)

If you naively built a chessboard where every piece is a React component and every move triggers a React state update (`setBoardState`), you would run into issues during high-speed bullet chess (where players make multiple pre-moves per second) or while streaming live engine evaluations (updating 10+ times a second).

To use React without sacrificing speed, you simply **isolate the high-frequency elements**:

* **The Chessboard (`Chessground`):** Mount the board inside a `useRef` container and let a vanilla TypeScript library manipulate the DOM directly using hardware-accelerated CSS transforms (`translate3d`). React only renders the wrapper `<div>` once and never touches the pieces.
* **Clocks & Engine Lines:** Update countdown timers and live Stockfish depth numbers by mutating `textContent` directly via refs or external stores, bypassing React's Virtual DOM reconciliation entirely.

#### The Verdict

If you were building a chess platform today, **choosing React wouldn't hold back your performance** as long as you keep the board rendering decoupled. The main reason to pick SolidJS or Svelte instead isn't raw survival—it's simply to avoid having to write "escape hatch" code (like `useRef` DOM manipulation) when updating fast-moving clocks and evaluation bars.

Are you trying to decide between **React and a lighter framework** for a project right now? Tell me a bit about **your team's background** or **what kind of real-time features** you're building, and I can help you weigh the trade-offs.

## does react really matter even for the board

does react really matter even for the board

8:39 PM

### does react really matter even for the board

**On modern devices, no—for 99% of chess games, even a pure React chessboard is fast enough.**

If you render an 8x8 grid and 32 pieces as standard React components, a modern laptop or flagship phone can re-render that small DOM tree in **less than 1 millisecond**. Because humans only make a move every few hundred milliseconds (even in fast bullet chess), React easily keeps up.

However, at Lichess’s scale and competitive standards, pure React still introduces subtle friction in three edge cases:

#### 1\. Mid-Drag Physics & 120Hz Displays

When a user drags a piece across the board on a 120Hz screen, the browser only has **8.3 milliseconds** per frame to calculate the cursor position, update the piece's coordinates, and paint the screen.

* If dragging a piece triggers `setState` on every `mousemove` event, React has to run its reconciliation diffing loop 120 times a second.
* On a budget Android phone with background tabs open, a minor garbage-collection pause during that React render loop causes a noticeable **frame drop (micro-stutter)** while dragging. Direct DOM manipulation (`element.style.transform = ...`) skips React completely and talks straight to the browser's GPU compositor.

#### 2\. Multi-Premove & Engine Storms

During a frantic 15-second bullet time-scramble, a player might queue 4 premoves while receiving WebSocket opponent moves, clock ticks, and arrow drawings simultaneously. Or, while analyzing a game, Stockfish might emit 20+ evaluation updates per second.

* If all of those events funnel through React state, React batches and re-renders the board tree constantly, burning unnecessary CPU and **draining mobile battery life** much faster than direct DOM updates.

#### 3\. Animation State Management

Chessboard animations—like a piece sliding smoothly from `e2` to `e4`, fading out a captured piece, or snapping back an illegal move—are much harder to coordinate declaratively in React than imperatively.

* In React, you have to track "previous square" vs. "current square" across render cycles to calculate CSS transitions.
* Libraries like `Chessground` do this imperatively in a few lines of vanilla TypeScript by reading the DOM element's current bounding box and applying a CSS transform immediately.

#### The Bottom Line

If you are building a chess app, a puzzle trainer, or a turn-based game, **building the board directly in React is completely fine**—and much faster to develop. You only need to ditch React for the board if you are targeting competitive ultra-bullet players on low-end mobile hardware or trying to minimize battery drain during hours-long sessions.

Are you building a **chess interface or grid-based game** right now? Let me know if you want to see how to structure **smooth drag-and-drop or animations** in React without hitting performance bottlenecks.

# tech stack of lichess web

8:35 PM

### tech stack of lichess web

The web tech stack of [Lichess](https://lichess.org/) is  \[Highlight start\] built around a core **Scala backend and a TypeScript frontend**, supplemented by **Rust microservices, MongoDB, and Redis** \[Highlight end\] . [](https://lichess.org/source)

The architecture prioritizes speed, low overhead, and strong typing to handle millions of daily games with a very small core engineering team. [](https://www.youtube.com/watch?v=7VSVfQcaxFY)

#### Backend & Core Server

* **Primary Language & Framework.** The main server (`lila`) is written in **Scala 3** running on the JVM, using **Liplay** (a customized fork of the Play Framework), **Pekko Streams** for concurrency, and **Scalatags** for server-side HTML templating.
* **Chess Logic.** Move validation, variant rules, and board operations are handled by **Scalachess**, a dedicated Scala library.
* **WebSockets & Real-Time Traffic.** Real-time gameplay and live updates are routed through a separate Scala WebSocket server (`lila-ws`). [](https://news.ycombinator.com/item?id=41922928)

#### Frontend & Client-Side

* **Language & UI Library.** The frontend is written in **TypeScript** using **Snabbdom**, a lightweight virtual DOM library chosen over heavier frameworks like React or Angular for raw performance and simplicity.
* **Chessboard & Rules.** The interactive board is powered by **Chessground** (a custom TypeScript chessboard library), paired with **Chessops** for client-side rule and move validation.
* **Styling.** Stylesheets are written in **SCSS/Sass** and compiled using **Lightning CSS**.
* **Client-Side Analysis.** Local browser analysis runs **Stockfish** compiled to **WebAssembly (WASM)** and JavaScript. [](https://github.com/lichess-org/lila)

#### Microservices & Chess Engines

* **Rust Services.** High-throughput auxiliary services are written in **Rust**, including DDoS mitigation (`leroyjenkins`), HTTP routing (`lila-http`), the opening explorer, endgame tablebase servers, push notifications, and GIF generation.
* **Distributed Analysis.** Server-side game analysis is powered by **Fishnet** (written in Rust and C++), which distributes workloads to volunteer-run **Stockfish** and **Fairy-Stockfish** engines.

#### Databases & Infrastructure

* **Primary Database.** **MongoDB** stores over 12 billion games, user accounts, and site data.
* **Caching & Pub/Sub.** **Redis** handles caching and inter-service messaging (allowing zero-downtime deployments for WebSocket connections).
* **Search & Hosting.** **Elasticsearch** powers site search, while **Nginx** serves as the reverse proxy on bare-metal servers hosted primarily in an **OVH** datacenter with **Cloudflare** for DNS.

You can explore the complete, open-source codebase directly on the [Lichess Source Code page](https://lichess.org/source) or the main [lichess-org/lila GitHub repository](https://github.com/lichess-org/lila).

Would you like to dive deeper into any specific part of the architecture, such as:

How **WebSocket lag compensation** and clock timing workSetting up a **local development environment** with DockerThe **mobile app** tech stack (Flutter/Dart)

+3

* [](https://lichess.org/forum/general-chess-discussion/what-software-stack-does-lichess-use)  
Lichess.org  
What software stack does Lichess use?  
I'm curious what software Lichess is written in, i.e. what software stack it uses both on the back-end and front-end (if there are...
* [](https://lichess.org/source)  
Lichess.org  
Source code • lichess.org  
Main backend and frontend (Scala) Frontend modules (TypeScript, Sass) compiled for modern browsers (C++, WebAssembly, JavaScript) ...
* [](https://www.youtube.com/watch?v=7VSVfQcaxFY)  
YouTube·Tom Delalande  
How 1 Software Engineer Outperforms 138 - Lichess Case Study  
The core of Lichess is primarily powered by the Scala programming language. Scala was chosen for its strong typing, expressive nat...  
22:28

Show all

# tech stack of lichess web frontend

8:35 PM

### tech stack of lichess web frontend

The [Lichess web frontend](https://lichess.org/source) is built for minimal overhead and maximum speed, avoiding heavy frameworks like React or Vue in favor of **TypeScript**, **Snabbdom**, and custom chess libraries. [](https://lichess.org/source)

#### Core UI & Rendering

* **TypeScript.** The primary language used across the client-side codebase (`lila` UI modules) to ensure strong typing and maintainability.
* **Snabbdom.** A lightweight, modular virtual DOM library used for fast UI rendering (replacing Mithril.js, which Lichess used in earlier versions).
* **Scalatags.** Server-side HTML generation written in Scala, used to render initial page templates before client-side scripts hydrate interactive components. [](https://github.com/lichess-org/lila)

#### Styling & Build Tools

* **Sass (SCSS).** Used for writing stylesheets across the platform.
* **Lightning CSS & Sasso.** Used for bundling, transforming, and minifying CSS assets.

#### Specialized Chess & Client Libraries

* **Chessground.** Lichess’s custom, open-source TypeScript chessboard UI library built specifically for high-speed interactions like premoves and dragging.
* **Chessops.** A client-side TypeScript library that handles chess and chess-variant rules, move validation, and PGN/FEN parsing.
* **Stockfish Web (WebAssembly).** C++ Stockfish compiled to WASM and JavaScript so users can run local browser-based engine analysis.
* **Chart.js.** Used for rendering rating histories, accuracy graphs, and statistical charts.
* **WebSockets (`wss`).** Handles low-latency, real-time bidirectional communication for live moves, clocks, and chat.

If you're interested, I can break down:

How the **Scala backend** connects to the frontendDetails on **Chessground's architecture**How to **set up the local dev environment** to contribute

Let me know what you'd like to explore next.

+4

* [](https://lichess.org/forum/general-chess-discussion/what-software-stack-does-lichess-use)  
Lichess.org  
What software stack does Lichess use?  
I'm curious what software Lichess is written in, i.e. what software stack it uses both on the back-end and front-end (if there are...
* [](https://lichess.org/source)  
Lichess.org  
Source code  
Chess and chess variant rules and operations (Scala) Compression algorithms for chess moves and clocks (Scala) compiled for modern...
* [](https://www.youtube.com/watch?v=7VSVfQcaxFY)  
YouTube·Tom Delalande  
How 1 Software Engineer Outperforms 138 - Lichess Case Study  
Myithril.js, Snapdom, an even simpler and faster virtual DOM library with a greater focus on simplicity, allowing developers to op...  
22:28

Show all

## compare snabbdom and mithril

compare snabbdom and mithril

8:36 PM

### compare snabbdom and mithril

The main difference is scope:  \[Highlight start\] **Snabbdom is a pure, modular virtual DOM library, while** [Mithril](https://lotr.fandom.com/wiki/Mithril) **is a complete, batteries-included micro-framework** \[Highlight end\] **.** [](https://news.ycombinator.com/item?id=22777299)

While both are lightweight alternatives to heavy frameworks like React, they solve different layers of frontend architecture. [](https://mithril.js.org/framework-comparison.html)

| Feature                   | Snabbdom                                            | Mithril.js                                           |
| ------------------------- | --------------------------------------------------- | ---------------------------------------------------- |
| **Core Identity**         | Low-level Virtual DOM library                       | Full SPA micro-framework                             |
| **Built-in Routing**      | No                                                  | Yes (m.route)                                        |
| **Built-in HTTP / XHR**   | No                                                  | Yes (m.request)                                      |
| **Redraw / State Model**  | Manual patching (patch(oldVnode, newVnode))         | Automatic global redraw system after events/requests |
| **Modularity**            | Opt-in modules (classes, props, styles, attributes) | Monolithic core (everything bundled together)        |
| **Bundle Size (gzipped)** | \~3–4 KB (depending on active modules)              | \~9–10 KB                                            |
| **TypeScript Support**    | Native TypeScript codebase                          | Community-maintained (@types/mithril)                |

compare snabbdom and mithril

#### Key Architectural Differences

* **Scope & Control.** Snabbdom only cares about diffing virtual nodes and updating the real DOM. You control when and how updates happen by explicitly calling `patch()`. Mithril includes a client-side router, an XHR utility, and an opinionated lifecycle that automatically triggers redraws after DOM events or network requests resolve.
* **Modularity.** Snabbdom is broken into tiny plugins. If you don't need inline style diffing or dataset attributes, you don't import those modules, keeping execution overhead minimal. Mithril ships its rendering, routing, and request layers in one unified package.
* **Why Lichess Switched.** Lichess originally used Mithril (v0.2) because it was fast and simple. However, as Lichess evolved, they didn't need Mithril's router or XHR layer—their Scala backend handled routing, and WebSockets handled data. Moving to Snabbdom gave them direct, manual control over render cycles, native TypeScript support, and slightly faster, lower-overhead DOM patching for real-time chess updates.

#### Which to Choose?

* **Choose Snabbdom** if you already have your own state management, routing, or WebSocket layer and just want the fastest, smallest possible DOM diffing engine.
* **Choose Mithril** if you are building a standalone Single Page Application (SPA) from scratch and want routing, HTTP requests, and automatic view updates out of the box without configuring a heavy toolchain.

If you're evaluating these for a project or exploring Lichess's setup, I can show:

**Code examples** comparing how components and updates look in bothHow **Snabbdom handles DOM diffing** under the hoodOther **lightweight alternatives** like Preact or SolidJS

Let me know what would be most helpful.

* [](https://news.ycombinator.com/item?id=22777299)  
Hacker News  
This library isn't meant to have full parity with React, but it's a great ...  
simple a naive VDOM diff/patch is to implement. It has a substantially smaller, aggressively optimized codebase. easier to audit a...
* [](https://mithril.js.org/framework-comparison.html)  
JS.ORG  
Framework comparison - Mithril.js  
Vue 2 uses a fork of Snabbdom as its virtual DOM system. In addition, Vue also provides tools for routing and state management as ...
* [](https://www.reddit.com/r/javascript/comments/6kn5y9/any%5Frecommendations%5Ffor%5Fa%5Fstandalone%5Fvirtual%5Fdom/)  
Reddit·r/javascript  
Any recommendations for a standalone virtual dom? : r/javascript  
Standalone Virtual DOM Libraries: Commenters recommend several lightweight, framework-independent virtual DOM libraries, including...

## why lichess migrated

why lichess migrated

8:37 PM

### why lichess migrated

Lichess migrated from Mithril to Snabbdom  \[Highlight start\] to gain **explicit control over rendering cycles, native TypeScript support, and smaller bundle sizes** without the overhead of unused framework features \[Highlight end\] .

#### 1\. Eliminating Unused Framework Overhead

* **Redundant routing and XHR.** Mithril comes with a built-in client-side router (`m.route`) and HTTP request wrapper (`m.request`). Lichess didn't need either—its Scala backend handled page routing, and real-time game data moved over WebSockets.
* **Paying for unused code.** Shipping Mithril meant bundling features Lichess never touched, whereas Snabbdom is strictly a virtual DOM diffing engine.

#### 2\. Explicit Control Over Redraws

* **Avoiding automatic redraw loops.** Mithril automatically triggers a global redraw whenever a DOM event fires or an HTTP request resolves. In a fast-paced chess app with ticking millisecond clocks, rapid premoves, and constant WebSocket messages, automatic redraws can create unnecessary DOM checks or require manual overrides (`m.redraw.strategy("none")`).
* **Manual, predictable patching.** Snabbdom requires you to explicitly call `patch(oldVnode, newVnode)`. This gave Lichess developers exact control over _when_ and _what_ parts of the screen updated—crucial for keeping 60fps performance during bullet games.

#### 3\. TypeScript & Modularity

* **Native TypeScript alignment.** As Lichess migrated its frontend JavaScript codebase to TypeScript for better maintainability and type safety, Snabbdom's TypeScript-first architecture fit seamlessly into their build pipeline.
* **Modular plugins.** Snabbdom splits features like class toggling, attribute updates, and inline styles into separate opt-in modules, allowing Lichess to load only the exact DOM diffing capabilities each widget needed.

#### 4\. Mithril v0.2 to v1.0 Breaking Changes

* **The timing of the rewrite.** Lichess was running on the older Mithril `0.2.x` branch. When Mithril released `1.0` with major breaking API changes, upgrading already required a significant rewrite—making it the ideal moment to switch to a leaner library tailored to their exact architecture.

If you're curious about the technical details, I can walk through:

How **Lichess structures a Snabbdom component** (e.g., their game board or clock)How **WebSockets trigger Snabbdom patches** in real timeWhy Lichess **never adopted React or Vue**

Let me know what you'd like to dive into next.

# history of lichess

### history of lichess

 \[Highlight start\] **Lichess was founded in 2010 by French programmer Thibault Duplessis** as an open-source hobby project \[Highlight end\] . The name combines "live," "light," and "libre" with "chess," reflecting its core commitment to remaining 100% free, ad-free, and open-source. [](https://www.youtube.com/watch?v=H39AHPSBcGc&t=106)

#### Early Development (2010–2015)

* **Experimental beginnings.** Duplessis built the site in 2010 to experiment with real-time browser communication. The earliest version didn't even enforce chess rules and allowed illegal moves. [](https://www.youtube.com/watch?v=LZgyVadkgmI)
* **Community-driven features.** After noticing a user playing on the site via server logs, Duplessis added a chat box to communicate. Feedback from early players directly shaped the addition of bug fixes, rule enforcement, Stockfish integration, forums, and tournaments. [](https://lichess.org/forum/off-topic-discussion/the-history-of-lichess)
* **Accessibility and mobile.** In 2014 and 2015, Lichess became the first major chess server to introduce dedicated accessibility features for blind and visually impaired players. Official mobile apps for Android and iOS followed in early 2015. [](https://en.wikipedia.org/wiki/Lichess)

#### Nonprofit Transition and Growth (2016–2019)

* **Nonprofit status.** To cover rising server costs that Duplessis had been paying out of pocket, Lichess officially registered as a nonprofit organization in 2016, relying entirely on voluntary user donations ("Patrons"). [](https://lichess.org/about)
* **Titled Arenas.** In December 2017, Lichess launched its monthly Titled Arena tournaments with cash prizes. World Champion Magnus Carlsen won the inaugural event and became a regular competitor alongside top grandmasters like Alireza Firouzja and Fabiano Caruana.
* **Platform overhaul.** In 2019, the site released "Lichess v2," a major redesign that modernized the user interface and improved server performance.

#### Modern Era (2020–Present)

* **The 2020 chess boom.** During the COVID-19 pandemic and the popularity of _The Queen's Gambit_, Lichess saw massive traffic spikes, jumping from roughly 44 million to over 70 million rated games per month.
* **Continued independence.** Today,  
[Lichess](https://lichess.org/about)  
 hosts over five million games daily. A small team of paid staff and dozens of open-source volunteers maintain the platform, following Duplessis's strict rules: no ads, no tracking, and no paywalled features. In June 2024, the team also launched a completely rebuilt mobile app. [](https://www.chess.com/forum/view/community/whats-the-story-behind-lichess-org)

For a deeper look at how the platform evolved from a coding experiment into the world's largest chess charity, watch this documentary on the history of Lichess:

1m

[](https://www.youtube.com/watch?v=H39AHPSBcGc&t=106)

The story of Lichess | 4k Documentary

68K views · 2 years ago

YouTube · Lichess

Are you interested in exploring a specific part of Lichess's history, such as:

Its **open-source tech stack** and volunteer development modelMajor **tournaments and rivalries** (like the Titled Arenas)How its **nonprofit funding** compares to commercial sites like Chess.com

+5

* [](https://en.wikipedia.org/wiki/Lichess)  
Wikipedia  
Lichess - Wikipedia  
Lichess was founded in 2010 by French programmer Thibault Duplessis. The software running Lichess and the design are open source u...
* [](https://www.youtube.com/watch?v=H39AHPSBcGc&t=106)  
YouTube·Lichess  
The story of Lichess | 4k Documentary  
Aug 4, 2024 — Lichess, founded in 2010 by Thibault Duplessis as an open-source project, started as a chessboard experiment to explore real-time ...  
1m
* [](https://lichess.org/forum/off-topic-discussion/the-history-of-lichess)  
Lichess.org  
The history of Lichess • page 1/1 • Off-Topic Discussion  
Feb 12, 2024 — 2010 lichess was created, not much players were on it, Lichess looks like the blind mood today - 2011 you can now play games with ...

Show all

# history of chesscom

### history of chesscom

 \[Highlight start\] 

[Chess.com](http://Chess.com)

 **was founded in 2005 by Erik Allebest and Jay Severson and officially launched in May 2007** \[Highlight end\] , growing from a bootstrapped project into the world's largest online chess platform with over 250 million registered users. [](https://www.chess.com/blog/YChessTV/the-history-of-chess-com-from-1994)

#### Early Origins & Founding (1994–2007)

* **Original Domain.** The `chess.com` domain was first registered in 1994 by Aficionado, which used it to sell chess software called Chess Mentor.
* **The Buyout.** In 2005, Erik Allebest—who had previously run an e-commerce store called Wholesale Chess—bought the domain name out of bankruptcy for $56,000. [](https://www.youtube.com/watch?v=dR0r1rOSzWI)
* **Bootstrapping.** Allebest partnered with his college friend Jay Severson (who built the site's code) to create a modern, social-network-style hub for chess. Venture capitalists declined to invest, so they funded the project using Allebest's savings and a $70,000 personal loan. [](https://www.chess.com/about)
* **Official Launch.** After working with a small, fully remote team,  
[Chess.com](https://www.chess.com/about)  
 launched to the public in May 2007, with International Master Danny Rensch joining early on as a key partner and eventual Chief Chess Officer. [](https://en.wikipedia.org/wiki/Chess.com)

#### Steady Growth & Key Acquisitions (2008–2019)

* **Freemium Model.** Within 18 months of launching, the site became profitable by offering free gameplay alongside paid memberships for video lessons, puzzles, and deeper game analysis.
* **Major Events.** In 2016, the platform launched the annual  
[Speed Chess Championship](https://en.wikipedia.org/wiki/Chess.com)  
, pitting top grandmasters like Magnus Carlsen and Hikaru Nakamura against each other in fast-paced online brackets.
* **Feature Expansion.** In May 2018,  
[Chess.com](http://Chess.com)  
 acquired the popular chess engine **Komodo** and introduced **Puzzle Rush**, a fast-paced tactical mode that became a staple for players and streamers.

#### The Chess Boom & Consolidation (2020–Present)

* **2020 Surge.** During the COVID-19 lockdowns,  
Chess.com  
 partnered with Twitch streamers for the **PogChamps** amateur tournament. Combined with the October 2020 release of Netflix’s _The Queen’s Gambit_, new registrations skyrocketed, adding millions of new players a month and pushing the platform's infrastructure to its limits.
* **Acquiring Play Magnus Group.** In December 2022,  
Chess.com  
 closed a landmark \~$80 million merger to acquire Magnus Carlsen's **Play Magnus Group**, bringing rival site chess24, the Champions Chess Tour, and the training platform Chessable under its umbrella.
* **Viral Moments & Modern Era.** In January 2023, the release of the deceptive "Mittens" bot triggered another massive wave of viral traffic. Today, the company operates as a global, fully remote organization with over 650 employees, hosting more than 10 million games daily.

Would you like to dive deeper into any specific part of Chess.com's history, such as:

**Key features** (like how Game Review and bots evolved)**Major tournaments** (like Titled Tuesday or the Speed Chess Championship)**Business strategy** and its rivalry with platforms like Lichess

+8

* [](https://www.chess.com/blog/YChessTV/the-history-of-chess-com-from-1994)  
Chess.com  
The History of Chess.com from 1994 - Chess.com  
Dec 20, 2022 — Erik Allebest and Jay Rosenkrantz launched May 2007\. Features and acquisitions: video lessons (2009), Chess Vibes (2013), Live Clu...
* [](https://en.wikipedia.org/wiki/Chess.com)  
Wikipedia  
Chess.com - Wikipedia  
Founded | May 2007 |. Founders | Erik Allebest Jay Severson | | CEO | Erik Allebest | | Key people | Jay Severson (Chief Technical...
* [](https://www.youtube.com/watch?v=dR0r1rOSzWI)  
YouTube·Chess.com  
The History Of Chess.com | Celebrating 100 Million Members!  
Dec 16, 2022 — The History Of Chess.com | Celebrating 100 Million Members! and compete." And I was like "Oh. I really want to do a chess communit...  
01:25:26

Show all

# what will happen if you turn off noImplicitAny on tsconfig

1:37 AM

### what will happen if you turn off noImplicitAny on tsconfig

When you set `"noImplicitAny": false` in your `tsconfig.json`,  \[Highlight start\] **TypeScript stops throwing errors when it cannot infer a type and silently assigns the**  \[Highlight end\] **`any` type instead.**

#### What Changes in Your Code

* **No Errors on Untyped Parameters:** Function parameters without explicit types will compile cleanly as `any`.  
typescript  
```  
// With noImplicitAny: true -> Error: Parameter 'x' implicitly has an 'any' type.  
// With noImplicitAny: false -> Compiles fine (x is treated as any).  
function logValue(x) {  
  console.log(x);  
}  
```  

* **Variables Default to `any`:** Variables declared without an initial value or type annotation become `any` permanently, rather than evolving based on what you assign to them later.
* **Object Indexing Loosens:** Accessing properties dynamically on objects without an index signature (e.g., `myObj[dynamicKey]`) will fall back to `any` instead of flagging a compiler error.

#### The Practical Trade-offs

| Benefit                                                                                                                                     | Drawback                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Faster JS-to-TS Migration:** Lets you rename .js files to .ts and get a green build immediately without typing every function right away. | **Loss of Type Safety:** Because any disables type checking, bugs like typos in property names (user.naem) or invalid method calls slip through to runtime. |
| **Fewer Immediate Compiler Errors:** Reduces friction when working with poorly typed third-party libraries or legacy code.                  | **Degraded Autocomplete:** Your IDE loses IntelliSense and autocomplete suggestions wherever an implicit any is introduced.                                 |

The Practical Trade-offs

#### Note on `strict` Mode

If you have `"strict": true` enabled in your `tsconfig.json`, `noImplicitAny` is turned on automatically. Setting `"noImplicitAny": false` explicitly overrides just that specific rule while keeping the other strict checks (like `strictNullChecks`) active.

Are you trying to **migrate a JavaScript project to TypeScript**, or troubleshoot a **specific compiler error**? If you share your situation, I can suggest a safer way to handle it without losing type safety across your whole codebase.

## what are the rules on strict, what does each flag

what are the rules on strict, what does each flag

1:38 AM

### what are the rules on strict, what does each flag

Setting `"strict": true` in your `tsconfig.json` is a shorthand that enables **9 individual type-checking flags** at once. You can override any of them individually if needed. [](https://www.typescriptlang.org/tsconfig/strict.html)

#### The 9 Flags Enabled by `strict: true`

* **`noImplicitAny`:** Throws an error when TypeScript cannot infer a type and would otherwise silently fall back to `any`.
* **`strictNullChecks`:** Treats `null` and `undefined` as distinct types. You cannot assign them to normal variables (like `string` or `number`) unless you explicitly include them in a union type (e.g., `string | null`).
* **`strictPropertyInitialization`:** Requires every class property to be initialized either inline or inside the `constructor`, unless explicitly marked optional (`?`) or definitely assigned (`!`).
* **`strictFunctionTypes`:** Enforces stricter parameter type checking when assigning functions or callbacks. It prevents passing a function that expects a specific subtype where a function expecting a broader base type is required.
* **`strictBindCallApply`:** Checks that the built-in JavaScript methods `.bind()`, `.call()`, and `.apply()` are invoked with the exact argument types the underlying function expects.
* **`noImplicitThis`:** Raises an error whenever the `this` keyword is used in a context where its type cannot be inferred and defaults to `any`.
* **`useUnknownInCatchVariables`:** Changes the default type of caught errors in `try { ... } catch (err)` blocks from `any` to `unknown`. This forces you to verify the error's type before accessing properties like `err.message`.
* **`strictBuiltinIteratorReturn`:** Types the return value of built-in iterators (like `Array.prototype.values()`) as `undefined` instead of `any` when iteration finishes.
* **`alwaysStrict`:** Parses all files in ECMAScript strict mode and emits `"use strict";` at the top of every compiled JavaScript file. _(Note: This flag is always enabled by default in modern TypeScript versions.)_ [](https://www.typescriptlang.org/tsconfig/)

---

#### Popular "Stricter Than Strict" Flags

Because `strict: true` does not cover every safety check in the [TypeScript TSConfig Reference](https://www.typescriptlang.org/tsconfig/), many teams add these extra flags alongside it: [](https://gist.github.com/dilame/32709f16e3f8d4d64b596f5b19d812e1)

| Flag                           | What It Does                                                                                                                                 |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------- |
| **noUncheckedIndexedAccess**   | Adds undefined to the type of any array element or dictionary property accessed by index (e.g., arr\[0\] becomes T \| undefined).            |
| **exactOptionalPropertyTypes** | Prevents assigning undefined explicitly to optional properties (e.g., { age?: number } allows omitting age, but rejects { age: undefined }). |
| **noImplicitOverride**         | Requires the override keyword when a subclass overrides a method from its parent class, preventing accidental overrides.                     |
| **noImplicitReturns**          | Ensures every code path inside a function explicitly returns a value if any path returns one.                                                |

Popular "Stricter Than Strict" Flags

Are you trying to **adopt strict mode in an existing project**, or configure a **new codebase**? If you share your setup, I can recommend the safest way to roll out these flags without getting overwhelmed by errors.

AI responses may include mistakes. For legal advice, consult a professional. [Learn more](https://support.google.com/websearch?p=aimode&gl=us)

+7

* [](https://www.typescriptlang.org/tsconfig/)  
TypeScript  
TSConfig Reference - Docs on every TSConfig option - TypeScript  
alwaysStrict is deprecated as of TypeScript 7.0 and is always enabled. Ensures that your files are parsed in the ECMAScript strict...
* [](https://www.typescriptlang.org/tsconfig/strict.html)  
TypeScript  
TSConfig Option: strict  
The strict flag enables a wide range of type checking behavior … enabling all of the strict mode family options, You can then turn...
* [](https://gist.github.com/dilame/32709f16e3f8d4d64b596f5b19d812e1)  
GitHub  
The most strict TypeScript tsconfig mode - GitHub Gist  
The most strict TypeScript tsconfig mode tsconfig.json. Strict Checks | | | "alwaysStrict": true, | | | "noImplicitAny": true, | |

Show all

## code examples when you turn strict off

code examples when you turn strict off

1:42 AM

### code examples when you turn strict off

When you set `"strict": false` in your `tsconfig.json`, **TypeScript allows several risky patterns to compile without errors that would otherwise fail at runtime.**

Here are concrete code examples showing what compiles cleanly when `strict` is turned off, compared to what `strict: true` catches.

---

#### 1\. `strictNullChecks: false` (Null & Undefined Crashes)

With `strict` off, `null` and `undefined` can be assigned to any type, hiding common "Cannot read properties of undefined" runtime errors.

typescript

```
function getUser(id: number): { name: string } | undefined {
  return undefined; 
}

const user = getUser(1);

// strict: false -> Compiles fine! Crashes at runtime with TypeError.
// strict: true  -> Error: 'user' is possibly 'undefined'.
console.log(user.name.toUpperCase());

```



---

#### 2\. `noImplicitAny: false` (Silent `any` Fallback)

Parameters and variables without type annotations silently become `any`, disabling autocomplete and typo checks.

typescript

```
// strict: false -> 'item' silently becomes 'any'. Typos like 'item.pric' compile fine.
// strict: true  -> Error: Parameter 'item' implicitly has an 'any' type.
function calculateTotal(item) {
  return item.pric * item.quantity; 
}

```



---

#### 3\. `strictPropertyInitialization: false` (Uninitialized Class Properties)

Classes can leave properties completely `undefined` when instantiated, even if they are typed as required values.

typescript

```
class Account {
  owner: string; // Never assigned a value!

  printOwner() {
    // strict: false -> Compiles fine! Crashes at runtime when calling .toLowerCase() on undefined.
    // strict: true  -> Error: Property 'owner' has no initializer and is not definitely assigned in the constructor.
    console.log(this.owner.toLowerCase());
  }
}

const acc = new Account();
acc.printOwner();

```



---

#### 4\. `useUnknownInCatchVariables: false` (Unsafe Error Handling)

Caught errors default to `any` instead of `unknown`, letting you assume every thrown object is a standard `Error` instance.

typescript

```
try {
  throw "Something went wrong"; // Throwing a plain string, not an Error object
} catch (err) {
  // strict: false -> Compiles fine! Logs 'undefined' at runtime because strings don't have .message.
  // strict: true  -> Error: 'err' is of type 'unknown'.
  console.log(err.message);
}

```



---

#### 5\. `strictBindCallApply: false` (Wrong Arguments in `.call` / `.apply`)

TypeScript stops checking whether the arguments passed to `.call()`, `.apply()`, or `.bind()` match the target function's signature.

typescript

```
function greet(name: string, age: number) {
  console.log(`Hello ${name}, you are ${age}`);
}

// strict: false -> Compiles fine despite passing a string instead of a number and missing an argument!
// strict: true  -> Error: Argument of type 'string' is not assignable to parameter of type 'number'.
greet.call(null, "Alice", "not-a-number");

```



---

#### 6\. `noImplicitThis: false` (Lost `this` Context)

Using `this` inside standalone functions or detached methods defaults to `any` instead of warning you that `this` might be `undefined` at runtime.

typescript

```
const userObj = {
  name: "Sam",
  sayHi() {
    return function () {
      // strict: false -> Compiles fine! 'this' is 'any' (and undefined at runtime).
      // strict: true  -> Error: 'this' implicitly has type 'any' because it does not have a type annotation.
      console.log(this.name);
    };
  },
};

```



---

#### 7\. `strictFunctionTypes: false` (Unsafe Callback Assignments)

Allows assigning a function that expects a specific subtype to a variable expecting a broader base type.

typescript

```
interface Animal { name: string; }
interface Dog extends Animal { bark(): void; }

// strict: false -> Compiles fine!
// strict: true  -> Error: Property 'bark' is missing in type 'Animal' but required in type 'Dog'.
let handleAnimal: (a: Animal) => void = (d: Dog) => d.bark();

// Crashes at runtime when passed a plain Animal without .bark()
handleAnimal({ name: "Goldfish" });

```



Would you like to see **how to fix these examples** under `strict: true`, or learn how to **gradually enable strict mode** one flag at a time in an existing codebase?


