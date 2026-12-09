# how to use zustand or alternatives

# Using Zustand

Zustand is a small state management library for React. You create a store with a hook, and components subscribe to the parts of state they need.

## 1. Install

```bash
npm install zustand
```

## 2. Create a store

```js
// store/useCounterStore.js
import { create } from 'zustand';

export const useCounterStore = create((set, get) => ({
  count: 0,
  name: 'Counter',

  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
  reset: () => set({ count: 0 }),

  // read current state with get()
  doubleIncrement: () => {
    get().increment();
    get().increment();
  },
}));
```

`set` merges the object you return into the existing state, so you only include the fields that change.

## 3. Use it in components

```jsx
function Counter() {
  const count = useCounterStore((s) => s.count);
  const increment = useCounterStore((s) => s.increment);

  return (
    <div>
      <p>{count}</p>
      <button onClick={increment}>+</button>
    </div>
  );
}
```

**Always select only what you need.** Selecting the whole store (`useCounterStore()`) re-renders the component on every change.

To select several values without extra re-renders, use `useShallow`:

```jsx
import { useShallow } from 'zustand/react/shallow';

const { count, increment } = useCounterStore(
  useShallow((s) => ({ count: s.count, increment: s.increment }))
);
```

## 4. Async actions

```js
const useUserStore = create((set) => ({
  user: null,
  loading: false,
  error: null,

  fetchUser: async (id) => {
    set({ loading: true, error: null });
    try {
      const res = await fetch(`/api/users/${id}`);
      const user = await res.json();
      set({ user, loading: false });
    } catch (err) {
      set({ error: err.message, loading: false });
    }
  },
}));
```

## 5. Middleware

**Persist to localStorage:**
```js
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useSettings = create(
  persist(
    (set) => ({
      theme: 'light',
      setTheme: (theme) => set({ theme }),
    }),
    { name: 'settings-storage' }
  )
);
```

**Devtools:**
```js
import { devtools } from 'zustand/middleware';

const useStore = create(devtools((set) => ({ /* ... */ })));
```

**Combining middleware:**
```js
create(devtools(persist((set) => ({ /* ... */ }), { name: 'app' })));
```

## 6. Use outside React

```js
useCounterStore.getState().increment();
const unsub = useCounterStore.subscribe((state) => console.log(state.count));
```

## 7. Structuring larger apps

Split one big store into slices and combine them:

```js
const createUserSlice = (set) => ({ user: null, setUser: (user) => set({ user }) });
const createCartSlice = (set) => ({ items: [], addItem: (i) => set((s) => ({ items: [...s.items, i] })) });

export const useStore = create((...a) => ({
  ...createUserSlice(...a),
  ...createCartSlice(...a),
}));
```

Use the TypeScript form `create<MyState>()(...)` when typing your store.

---

# Alternatives

| Library | Model | Best for | Notes |
|---|---|---|---|
| **Redux Toolkit** | Global store, reducers, actions | Large apps, teams that want strict conventions, heavy devtools needs | More boilerplate, but `createSlice` and RTK Query reduce it a lot |
| **Jotai** | Atomic (small pieces of state) | Fine-grained state, derived values, avoiding re-renders | Feels like `useState` but shareable |
| **Valtio** | Mutable proxy state | Developers who like mutating objects directly | Very little code; uses `useSnapshot` to read |
| **MobX** | Observables | OOP-style apps, complex derived state | Mutations are automatic via observables |
| **React Context + useReducer** | Built-in React | Small apps, low-frequency updates like theme or auth | Re-renders all consumers on change, so not ideal for frequent updates |
| **TanStack Query** | Server state cache | Fetching, caching, and syncing API data | Usually paired with Zustand or Jotai for client state |

### Quick Jotai example
```js
import { atom, useAtom } from 'jotai';

const countAtom = atom(0);

function Counter() {
  const [count, setCount] = useAtom(countAtom);
  return <button onClick={() => setCount((c) => c + 1)}>{count}</button>;
}
```

### Quick Redux Toolkit example
```js
import { createSlice, configureStore } from '@reduxjs/toolkit';

const counter = createSlice({
  name: 'counter',
  initialState: { value: 0 },
  reducers: {
    increment: (state) => { state.value += 1; }, // Immer lets you mutate here
  },
});

export const store = configureStore({ reducer: { counter: counter.reducer } });
export const { increment } = counter.actions;
```

---

## Which should you pick?

- **Small to medium app, want simplicity:** Zustand
- **Lots of independent, derived pieces of state:** Jotai
- **Large team, strict structure, lots of tooling:** Redux Toolkit
- **Mostly fetching server data:** TanStack Query, plus Zustand for UI state
- **Just a theme or auth value:** Context is enough

If you tell me what you're building or which framework/version you're on, I can give a more specific setup.

# compare zustand w alternatives

# Zustand vs Alternatives

## At a glance

| | **Zustand** | **Redux Toolkit** | **Jotai** | **Valtio** | **MobX** | **Context + useReducer** |
|---|---|---|---|---|---|---|
| **Mental model** | One store, hook selectors | Global store, actions and reducers | Many small atoms | Mutable proxy object | Observable objects | Built-in React state |
| **Boilerplate** | Very low | Medium (less than before) | Very low | Very low | Low to medium | Medium at scale |
| **Update style** | `set()` with immutable merge | Immer lets you "mutate" in reducers | `set` on atoms | Mutate the proxy directly | Mutate observables directly | Dispatch or setState |
| **Re-render control** | Selectors | Selectors (`useSelector`) | Atom-level, automatic | Via `useSnapshot` | Automatic tracking | Poor. All consumers re-render |
| **Derived state** | Manual, or in selectors | Selectors, `createSelector` | Built-in (derived atoms) | Manual, or via `derive` | Built-in (computed) | Manual |
| **Devtools** | Redux DevTools via middleware | Best in class | Good, via extensions | Basic | Good, via MobX DevTools | React DevTools only |
| **Persistence** | Built-in middleware | Via redux-persist | `atomWithStorage` | Via subscribe | Manual | Manual |
| **Use outside React** | Yes (`getState`, `subscribe`) | Yes | Limited | Yes | Yes | No |
| **Bundle size** | Very small | Largest of these (still reasonable) | Small | Small | Larger | None (built in) |
| **Server data** | Not included | RTK Query | Not included | Not included | Not included | Not included |
| **Learning curve** | Low | Medium | Low | Low | Medium (concepts) | Low |

## Key differences

**Zustand vs Redux Toolkit**
- Zustand has far less ceremony: no action types, no separate reducers, no providers.
- Redux Toolkit gives stronger conventions, time-travel debugging, and RTK Query for API caching. It suits large teams that want enforced structure.
- Zustand's store is a single hook; Redux's store is wired through a `<Provider>`.

**Zustand vs Jotai**
- Zustand is a central store you select from. Jotai is many independent atoms that components subscribe to directly.
- Jotai handles derived and component-scoped state well and re-renders precisely. Zustand is easier to reason about as one place for app state.
- Jotai feels like `useState` that can be shared. Zustand feels like a small global object.

**Zustand vs Valtio**
- Both are tiny and similar in spirit. Valtio lets you write `state.count++` directly, which feels natural to some developers.
- Zustand keeps updates explicit and immutable, which is often easier to debug and test. Valtio's proxies can surprise you when you read values outside a snapshot.

**Zustand vs MobX**
- MobX tracks dependencies automatically and works well for complex, interconnected domain models and class-based code.
- Zustand is simpler and doesn't require learning observables, `observer` wrappers, or decorators.

**Zustand vs Context + useReducer**
- Context needs no install, but every consumer re-renders when the value changes. That's fine for theme, locale, or auth, and poor for frequently updated state.
- Zustand selectors avoid that problem and let you read state outside components.

**Zustand vs Recoil**
- Recoil is effectively unmaintained now. Avoid it for new projects.

## Code comparison: same counter in each

**Zustand**
```js
const useStore = create((set) => ({
  count: 0,
  inc: () => set((s) => ({ count: s.count + 1 })),
}));
// component: const count = useStore((s) => s.count);
```

**Redux Toolkit**
```js
const slice = createSlice({
  name: 'counter',
  initialState: { count: 0 },
  reducers: { inc: (s) => { s.count += 1; } },
});
// component: const count = useSelector((s) => s.counter.count);
// dispatch(slice.actions.inc())
```

**Jotai**
```js
const countAtom = atom(0);
// component: const [count, setCount] = useAtom(countAtom);
```

**Valtio**
```js
const state = proxy({ count: 0 });
// component: const snap = useSnapshot(state); // snap.count
// action anywhere: state.count++;
```

**MobX**
```js
class Store {
  count = 0;
  constructor() { makeAutoObservable(this); }
  inc() { this.count++; }
}
// component wrapped in observer(): store.count
```

## When to choose what

- **Zustand:** Most small-to-medium apps that want simple, explicit global state with minimal setup.
- **Redux Toolkit:** Large teams, complex workflows, need for strict patterns, or heavy use of RTK Query and devtools.
- **Jotai:** Many independent pieces of state, lots of derived values, or performance-sensitive UIs with fine-grained updates.
- **Valtio:** You prefer mutating objects directly and want very little code.
- **MobX:** Complex domain models, OOP style, or your team already knows it.
- **Context + useReducer:** Low-frequency global values like theme, locale, or current user.
- **TanStack Query (alongside any of the above):** Server data fetching and caching. It is not a replacement for client state libraries, and most projects benefit from pairing it with one.

## Bottom line

Zustand is the best default for most React apps because it is simple, small, fast, and flexible. Choose Redux Toolkit if you need strict structure at scale, or Jotai if your state is naturally many small atoms. Pair whichever you pick with TanStack Query for server data.

# what if you use no middleware and just use effect

Zustand works fine without middleware. Middleware such as `persist` and `devtools` just wraps the store to add features. Without it, you handle those features yourself, and `useEffect` is the usual tool.

## What you give up

- **Persistence:** `persist` handles serialization, hydration, and versioning. With effects you write all of that.
- **Devtools:** Redux DevTools integration disappears. You can add `console.log` or a custom subscriber instead.
- **Less automatic ordering:** `persist` controls when state is loaded and saved. Effects run in component lifecycle order, which can cause bugs.

## Example: manual persistence with useEffect

```jsx
const useSettings = create((set) => ({
  theme: 'light',
  setTheme: (theme) => set({ theme }),
}));

function App() {
  const theme = useSettings((s) => s.theme);

  // Load once on mount
  useEffect(() => {
    const saved = localStorage.getItem('settings');
    if (saved) useSettings.setState(JSON.parse(saved));
  }, []);

  // Save whenever theme changes
  useEffect(() => {
    localStorage.setItem('settings', JSON.stringify({ theme }));
  }, [theme]);

  return <Main />;
}
```

## The bug in that example

On mount, the load effect sets `theme` to `'dark'` from storage. But the save effect in the same render still holds the old value `'light'`, so it writes `'light'` back and overwrites the saved value.

Two ways to fix it:

**1. Guard with a ref so the save waits until after loading:**

```jsx
const loaded = useRef(false);

useEffect(() => {
  const saved = localStorage.getItem('settings');
  if (saved) useSettings.setState(JSON.parse(saved));
  loaded.current = true;
}, []);

useEffect(() => {
  if (!loaded.current) return;
  localStorage.setItem('settings', JSON.stringify({ theme }));
}, [theme]);
```

**2. Skip React entirely with a store subscription (usually better):**

```js
// settings store module
export const useSettings = create((set) => ({
  theme: 'light',
  setTheme: (theme) => set({ theme }),
}));

// load once, at app startup
const saved = localStorage.getItem('settings');
if (saved) useSettings.setState(JSON.parse(saved));

// save on every change, outside React
useSettings.subscribe((state) => {
  localStorage.setItem('settings', JSON.stringify({ theme: state.theme }));
});
```

Option 2 has no effect ordering problems, runs once no matter how many components exist, and doesn't re-run on StrictMode's double mount in development. The tradeoff is that it runs at module load, which needs a guard (`typeof window !== 'undefined'`) for SSR frameworks like Next.js.

## Other things to watch for

- **Hydration flash:** On a page load, the first render shows the default state before the saved value loads. You may need a `hydrated` flag to avoid a visual flicker.
- **Duplicate effects:** If the same sync effect lives in several components, you get duplicate writes or listeners. Put it in one place.
- **Effects for derived state:** Don't use `useEffect` to compute state from other state. Compute it in a selector or during render instead.
- **Side effects in actions:** For logic triggered by a user action, such as analytics or an API call, put it in the action function. It's more explicit than an effect that watches a value change.

```js
const useCart = create((set, get) => ({
  items: [],
  addItem: (item) => {
    set((s) => ({ items: [...s.items, item] }));
    analytics.track('item_added', { id: item.id }); // side effect in the action
  },
}));
```

## Recommendation

- For **syncing state to an external system** (localStorage, document title, a websocket), use `store.subscribe` at module level, or a single top-level `useEffect`.
- For **reacting to a user action**, put the side effect in the action.
- For **values derived from state**, use selectors, not effects.
- Reach for middleware when you need `persist` or `devtools` on several stores, or when the hand-rolled version starts getting complicated.

# what if you use no use state and always use global ones

You can do this with Zustand. Stores don't need `useState`, and components can read and write global state directly. The cost shows up in a few specific places, though.

## Where it works well

- **Genuinely shared state:** current user, cart, theme, auth, feature flags
- **Cross-component coordination:** a sidebar toggle that the header and main layout both need
- **State that should survive unmounting:** a wizard's progress, scroll position in a list

## Where it breaks down

**1. Reusable components collide.** If two instances of the same component share one flag, they interfere:

```js
const useUI = create((set) => ({
  isOpen: false,
  setOpen: (isOpen) => set({ isOpen }),
}));
// Two <Accordion /> components now open and close together.
```

The fix is to key the state by id:

```js
const useUI = create((set) => ({
  openIds: {},
  setOpen: (id, isOpen) =>
    set((s) => ({ openIds: { ...s.openIds, [id]: isOpen } })),
}));

// usage
const isOpen = useUI((s) => !!s.openIds[id]);
```

This works, but you now have to clean up keys when components unmount, or the map grows forever.

**2. Stale state after unmount.** Local state resets when a component remounts. Global state doesn't, so a modal reopens with last time's values and a form shows yesterday's draft. You have to reset it manually on mount or unmount.

**3. SSR leaks between users (Next.js and similar).** A module-level store lives on the server process, so one user's data can end up in another user's response. For per-request data, you need a store created per request, which is awkward with a plain global.

**4. Tests share state.** Every test has to reset the store, or they affect each other.

**5. The store becomes a dumping ground.** Hover state, input focus, and dropdown open/closed all end up in one file, and every change to that file touches unrelated code.

**6. Ephemeral UI doesn't need the store.** Hover, animation, and "is this tooltip visible" are cheap in local state or CSS. Putting them in global state adds bookkeeping for no benefit.

## Scoped stores: the middle ground

For reusable component trees that need their own state, Zustand supports one store per instance, shared through context. This gives you the store API without the collisions:

```jsx
import { createStore, useStore } from 'zustand';
import { createContext, useContext, useRef } from 'react';

const createWizardStore = () =>
  createStore((set) => ({
    step: 0,
    next: () => set((s) => ({ step: s.step + 1 })),
    reset: () => set({ step: 0 }),
  }));

const WizardContext = createContext(null);

export function WizardProvider({ children }) {
  const storeRef = useRef(null);
  if (!storeRef.current) storeRef.current = createWizardStore();
  return (
    <WizardContext.Provider value={storeRef.current}>
      {children}
    </WizardContext.Provider>
  );
}

export function useWizard(selector) {
  const store = useContext(WizardContext);
  return useStore(store, selector);
}

// usage
const step = useWizard((s) => s.step);
```

Each `<WizardProvider>` gets its own state, it resets when unmounted, and it's safe for SSR because the store is created per tree.

## Recommendation

- **App-wide, shared state:** one global store.
- **Per-item or per-instance state:** keyed maps in a global store, or a scoped store via context.
- **Ephemeral UI:** `useState`, `useRef`, or CSS. Keeping these local is simpler and avoids unnecessary global re-renders.
- **Values that shouldn't trigger renders:** `useRef`, or a store read with `getState()` where you don't need subscriptions.

Going all-global is workable for a small, single-page app with no SSR and few reusable components. Beyond that, the local-state cases above are where it causes real bugs.

# what if you only have one zustand global store

A single global store is a good default for most apps. Zustand's selectors keep components from re-rendering on unrelated changes, so one store doesn't cost much in performance. The work is in organizing it so it doesn't become one giant file.

## Structure it with slices

Split the store by feature in code, but combine everything into one store:

```
src/store/
  index.js        # combines slices into one store
  slices/
    authSlice.js
    cartSlice.js
    uiSlice.js
```

```js
// slices/cartSlice.js
export const createCartSlice = (set, get) => ({
  items: [],
  addItem: (item) => set((s) => ({ items: [...s.items, item] })),
  removeItem: (id) =>
    set((s) => ({ items: s.items.filter((i) => i.id !== id) })),
  clearCart: () => set({ items: [] }),
  total: () => get().items.reduce((sum, i) => sum + i.price, 0),
});

// slices/authSlice.js
export const createAuthSlice = (set) => ({
  user: null,
  login: (user) => set({ user }),
  logout: () => set({ user: null }),
});
```

```js
// store/index.js
import { create } from 'zustand';
import { createAuthSlice } from './slices/authSlice';
import { createCartSlice } from './slices/cartSlice';
import { createUISlice } from './slices/uiSlice';

export const useStore = create((...a) => ({
  ...createAuthSlice(...a),
  ...createCartSlice(...a),
  ...createUISlice(...a),
}));
```

Each slice gets the same `set` and `get`, so any slice can read or update any other.

## Using it

```jsx
const user = useStore((s) => s.user);
const addItem = useStore((s) => s.addItem);

// several values at once
const { items, clearCart } = useStore(
  useShallow((s) => ({ items: s.items, clearCart: s.clearCart }))
);
```

Actions are stable references, so selecting them is free. Avoid selecting derived values that create new objects or arrays unless you wrap the selector in `useShallow`.

## Benefits over multiple stores

- **Cross-feature logic is easy.** For example, `logout` can clear the cart:
  ```js
  logout: () => {
    set({ user: null });
    get().clearCart();
  },
  ```
- **One persistence config.** Use `persist` with `partialize` to choose what to save:
  ```js
  persist(
    (...a) => ({ ...createAuthSlice(...a), ...createCartSlice(...a) }),
    {
      name: 'app',
      partialize: (s) => ({ user: s.user, items: s.items }),
    }
  )
  ```
- **One devtools timeline** showing every action in order.
- **One import path** (`useStore`) across the app.

## Things to watch

- **File and name sprawl.** Keep slices small, and prefix action names when they could collide (`cartClear` vs. `clear`).
- **Hidden coupling.** A slice can reach into any other slice through `get()`. Keep cross-slice calls to a few clear places, or the dependencies become hard to follow.
- **Ephemeral state in the store.** Hover, focus, and tooltip state still belong in local state. A single store doesn't mean everything goes in it.
- **Reusable components.** Two instances of the same component share a flag unless you key the state by id, as covered earlier.
- **Tests need a reset.** Export the initial state and reset between tests:
  ```js
  const initial = useStore.getState();
  afterEach(() => useStore.setState(initial, true));
  ```
- **SSR in Next.js.** A module-level store is shared across requests on the server. If you use SSR with per-user data, create the store per request with a context provider, or keep server-fetched data in a server-data library such as TanStack Query.
- **Typing gets long.** In TypeScript, define a `State` type that combines the slice types, and use `create<State>()(...)`.

## When to split into multiple stores

Keep one store until one of these is true:

- A part of the state needs different persistence or a different lifecycle.
- A feature is self-contained and gets reused in another app or package.
- You need per-instance or per-request state, which requires scoped stores.
- Unrelated slices cause problems, such as frequent updates in one area forcing extra work elsewhere.

Until then, one store with slices is simpler to maintain than several, and it's what the Zustand docs recommend for most apps.