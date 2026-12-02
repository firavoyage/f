# fix vite hmr error when you change react hooks

5:05 AM

### fix vite hmr error when you change react hooks

To fix Vite HMR errors when editing React hooks,  \[Highlight start\] **move your custom hooks into separate files** away from your React components \[Highlight end\] . [](https://github.com/vitejs/vite-plugin-react/issues/243)

React Fast Refresh requires files that export components to _only_ export components. When a file exports both a component and a hook (a common pattern with Context providers), editing the hook triggers an `hmr invalidate: Could not Fast Refresh` warning or forces a full-page reload. [](https://dev.to/ttibbs/fixing-vite-hmr-issues-in-react-by-splitting-your-auth-context-56mo)

#### 1\. Separate Hooks from Components

Split mixed files so component files only export React components, and utility/hook files hold everything else. One point of agreement among users on [Reddit](https://www.reddit.com/r/reactjs/comments/1cma02h/vite%5Fhmr%5Finvalidate%5Fcould%5Fnot%5Ffast%5Frefresh/) is that custom hooks should be placed in their own separate files distinct from React components. [](https://www.reddit.com/r/reactjs/comments/1cma02h/vite%5Fhmr%5Finvalidate%5Fcould%5Fnot%5Ffast%5Frefresh/)

* **Create a dedicated hook file.** Move your custom hook (and any associated `createContext` calls) into a `.ts` or `.js` file rather than a `.tsx` or `.jsx` file.
* **Keep component files pure.** Ensure your `.tsx` or `.jsx` files only export React components (such as your `<AuthProvider>` or UI components). [](https://dev.to/ttibbs/fixing-vite-hmr-issues-in-react-by-splitting-your-auth-context-56mo)

**Example Split:**

ts

```
// src/hooks/useAuth.ts (Exports only the hook and context)
import { createContext, useContext } from 'react';

export const AuthContext = createContext(null);

export function useAuth() {
  return useContext(AuthContext);
}

```



tsx

```
// src/components/AuthProvider.tsx (Exports only the component)
import { AuthContext } from '../hooks/useAuth';

export function AuthProvider({ children }) {
  return <AuthContext.Provider value={{}}>{children}</AuthContext.Provider>;
}

```



#### 2\. Follow React Naming Conventions

* **Use PascalCase for components.** React Fast Refresh identifies components by their capital first letter. If a helper function or context object starts with a lowercase letter and is exported alongside a component, Fast Refresh fails to recognize it. [](https://stackoverflow.com/questions/77197604/why-am-i-getting-hmr-invalidate-could-not-fast-refresh-error-in-vite-react-i-tri)
* **Use `camelCase` starting with `use` for hooks.** Always name custom hooks starting with `use` (e.g., `useFetchData`) so React's compiler and ESLint rules track hook state changes properly during hot updates.

#### 3\. Check for Circular Dependencies and Runtime Hook Errors

If your hooks are already in separate files and HMR still breaks or crashes when you edit them:

* **Break circular imports.** If `HookA` imports from `FileB`, and `FileB` imports from `HookA`, Vite's HMR graph can break and fail to update the module. [](https://github.com/vitejs/vite/issues/18217)
* **Avoid changing hook order during edits.** If you add, remove, or conditionally wrap a built-in hook (`useState`, `useEffect`) inside a custom hook while the app is running, React will throw a _"Rendered more/fewer hooks than during the previous render"_ error. Vite will usually recover on its own, though a quick manual browser refresh clears the stale component state.
* **Enable the ESLint Fast Refresh plugin.** Install `eslint-plugin-react-refresh` (included by default in modern Vite React templates) to get immediate editor warnings whenever a file exports incompatible mixes of components and hooks.

If you're seeing a specific error message in your console or terminal, share the **exact error text** and the **file structure** where the hook lives, and I can help pinpoint the exact fix.

+4

## how to just force it

how to just force it

5:08 AM

### how to just force it

You can force Vite to do a full page reload whenever a hook or specific file changes instead of failing with a Fast Refresh error.

The cleanest way is to **use the `@refresh reset` directive** inside the file, or write a small custom Vite plugin in `vite.config.ts` to force reloads for all hook files.

#### Option 1: Per-File Reset (Fastest)

Add the `// @refresh reset` comment to the very top of the file containing your hook or component.

tsx

```
// @refresh reset
import { useState } from 'react';

export function useMyHook() {
  // Editing this will now force a clean component remount/reset
}

```



* **What it does:** It tells React Fast Refresh not to preserve state for that file and instead completely remount the components using it, avoiding hook-mismatch crashes.

#### Option 2: Force Full Page Reload for All Hooks (Global)

If you want Vite to automatically hard-reload the browser whenever you edit _any_ file in your `hooks` folder, add a tiny custom plugin to your `vite.config.ts`:

ts

```
// vite.config.ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'force-reload-hooks',
      handleHotUpdate({ file, server }) {
        // Adjust the path check to match where your hooks live
        if (file.includes('/hooks/') || file.match(/use[A-Z].*\.(ts|tsx|js|jsx)$/)) {
          server.ws.send({ type: 'full-reload' });
          return [];
        }
      },
    },
  ],
});

```



* **What it does:** Intercepts Vite's HMR update whenever a hook file is saved, cancels Fast Refresh, and triggers an immediate browser refresh (`full-reload`).

#### Option 3: Disable Fast Refresh Completely

If you don't care about preserving React state during edits and just want traditional live-reloading across the whole app, remove `@vitejs/plugin-react` from your `vite.config.ts` (though you will need to ensure JSX is still handled by esbuild):

ts

```
// vite.config.ts
import { defineConfig } from 'vite';

export default defineConfig({
  esbuild: {
    jsx: 'automatic',
  },
});

```



* **What it does:** Compiles JSX cleanly without injecting React Fast Refresh boundaries, causing Vite to fall back to standard full-page reloads whenever React files change.

Would you like help **adjusting the file path regex** in Option 2 to match your project's specific folder structure?

## what will happen when you go option 3

what will happen when you go option 3

5:09 AM

### what will happen when you go option 3

When you go with Option 3,  \[Highlight start\] **React Fast Refresh is completely turned off** \[Highlight end\] , turning Vite's hot module replacement into a traditional full-page browser refresh whenever you edit a JS/TS/JSX/TSX file.

Here is exactly what changes in your workflow:

#### 1\. Every Code Edit Triggers a Full Page Reload

* **State is wiped:** Any active React state (`useState`, `useReducer`), open modals, active tabs, or text typed into form inputs will reset to their initial values every time you hit save.
* **No more hook errors:** Because the entire page reloads from scratch, you will never see `"Rendered more/fewer hooks"` or `"Could not Fast Refresh"` errors again.
* **CSS still updates instantly:** Editing `.css`, `.scss`, or Tailwind classes will still hot-swap immediately without reloading the page.

#### 2\. Slower Feedback Loop

* **App re-initialization:** Every save re-runs your entire app startup—re-fetching initial API calls, re-running `useEffect` mount logic, and re-authenticating if auth state isn't persisted in `localStorage`.
* **Scroll position resets:** Depending on your browser and routing setup, saving a file may jump your viewport back to the top of the page.

#### 3\. Build & Plugin Trade-offs

* **Production builds stay the same:** `vite build` does not use Fast Refresh anyway, so your production bundle is unaffected.
* **Lost plugin features:** Removing `@vitejs/plugin-react` means you also lose any Babel plugins or React Compiler configurations you may have passed into it. _(Note: If you use `@vitejs/plugin-react-swc`, removing it removes SWC transforms in dev and falls back to esbuild)._

#### Summary Comparison

| Behavior                  | Default (plugin-react) | Option 2 (Hook Reload) | Option 3 (No Fast Refresh) |
| ------------------------- | ---------------------- | ---------------------- | -------------------------- |
| **Editing UI Components** | Preserves state        | Preserves state        | Full page reload           |
| **Editing Hooks**         | Often breaks / errors  | Full page reload       | Full page reload           |
| **Editing CSS**           | Instant swap           | Instant swap           | Instant swap               |
| **Hook mismatch errors**  | Common when editing    | Never                  | Never                      |

If you want to avoid hook crashes without losing your UI state every time you tweak CSS or JSX, **Option 2** is usually the better middle ground.

If you use any **Babel plugins, SWC, or the React Compiler** in your `vite.config.ts`, share your config file and I can show you how to disable Fast Refresh without losing those features.

## why not just full page load

why not just full page load

5:10 AM

### why not just full page load

Doing a full page reload is **completely fine—and honestly the better choice** if your app is fast to boot and you value stability over preserving UI state.

Hot Module Replacement (HMR) and Fast Refresh exist purely as a convenience, not a requirement. Forcing a full reload makes total sense in several situations:

* **Your app loads fast:** In Vite, a full page reload often takes less than 200–500 milliseconds. If you aren't waiting on heavy initial network requests, you barely notice the difference.
* **Your state is in the URL or storage:** If your app relies on URL parameters (e.g., `/dashboard?tab=settings`) or `localStorage`, a full reload puts you right back where you were anyway.
* **You want zero "ghost" bugs:** Fast Refresh can occasionally leave behind stale event listeners, duplicate intervals, or half-updated hook states that trick you into debugging a problem that doesn't actually exist. A full reload guarantees a clean slate every single time.

#### When You Might Miss Fast Refresh

The only time developers usually regret turning off Fast Refresh is when working on **deeply nested UI states**—for example, tweaking a button inside Step 4 of a multi-step checkout modal, where a full reload forces you to click through Steps 1, 2, and 3 again after every save.

If you aren't dealing with tedious multi-step UI flows, **go ahead and use full page reloads**. It's simpler, predictable, and eliminates HMR headaches completely.

If you decide to switch to full reloads, let me know which **React plugin** you're using in `vite.config.ts` (`@vitejs/plugin-react` or `@vitejs/plugin-react-swc`), and I can give you the exact one-line config change.

## No overload matches this call. The last overload gave the following error. Object literal may only specify known properties, and 'jsx' does not exist in type 'ESBuildOptions'.ts(2769)

No overload matches this call. The last overload gave the following error. Object literal may only specify known properties, and 'jsx' does not exist in type 'ESBuildOptions'.ts(2769)

5:11 AM

### No overload matches this call. The last overload gave the following error. Object literal may only specify known properties, and 'jsx' does not exist in type 'ESBuildOptions'.ts(2769)

That TypeScript error occurs because Vite's `ESBuildOptions` type definition does not expose the `jsx` property (and in newer versions of Vite, `esbuild` has been deprecated in favor of `oxc`). [](https://vite.dev/guide/migration)

Instead of configuring `esbuild`, keep your React plugin in `vite.config.ts` and **use a custom `handleHotUpdate` plugin** to force a full page reload on every file save:

ts

```
// vite.config.ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react'; // or '@vitejs/plugin-react-swc'

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'force-full-reload',
      handleHotUpdate({ server }) {
        server.ws.send({ type: 'full-reload' });
        return [];
      },
    },
  ],
});

```



#### Why This Works Better

* **Zero TypeScript errors:** It uses standard Vite plugin types without touching `esbuild` or `oxc` compiler options.
* **Keeps your React setup intact:** Your JSX transforms, Babel/SWC plugins, and production build settings remain completely untouched.
* **Forces a clean refresh:** Intercepting `handleHotUpdate` without any `if` conditions tells Vite to immediately trigger a full browser reload whenever any file in your project changes. [](https://github.com/vitejs/vite/issues/9743)

_(Note: If you still want CSS changes to update instantly without a full reload, add `if (!file.endsWith('.css'))` around the `server.ws.send` block.)_

If you run into any issues with this config or want to exclude certain file types (like CSS or JSON) from triggering full reloads, let me know!