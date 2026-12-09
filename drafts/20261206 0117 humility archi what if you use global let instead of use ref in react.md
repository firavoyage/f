# what if you use global let instead of use ref in react

You can, and in a single-instance situation it will often appear to work. But it behaves differently from `useRef` in ways that cause bugs.

**The basic difference: scope**

- `useRef` creates one mutable object **per component instance**. It persists across re-renders of that instance and is discarded when the instance unmounts.
- A module-level `let` is created **once per module**, so every instance of the component shares it, and it never resets on unmount.

**Example with a global `let`**

```jsx
let count = 0; // module scope

function Counter() {
  const increment = () => {
    count++;
    console.log(count);
  };
  return <button onClick={increment}>Clicked</button>;
}

// Render two <Counter /> components:
// clicking either one increments the SAME variable.
```

With `useRef`:

```jsx
function Counter() {
  const countRef = useRef(0); // each instance gets its own
  const increment = () => {
    countRef.current++;
    console.log(countRef.current);
  };
  return <button onClick={increment}>Clicked</button>;
}
```

**Problems with global `let`**

1. **Shared state between instances.** Two components on the page interfere with each other.
2. **No cleanup.** The value survives unmount and remount, so stale data leaks into new instances.
3. **Server-side rendering.** On the server, the module is shared across all requests, so one user's data can leak into another user's render.
4. **Hard to reason about and test.** State lives outside React's lifecycle, so tests can pass or fail depending on execution order.
5. **Concurrent rendering.** React may render a component multiple times or discard renders. Mutating outside React makes those side effects hard to control.

**When a module-level variable is fine**

- Truly app-wide singletons, like a WebSocket connection, an analytics client, or a cache that should be shared everywhere.
- Constants or configuration.

For per-component mutable values, such as timers, previous values, DOM nodes, or instance IDs, use `useRef`. For values that should trigger re-renders, use `useState`.