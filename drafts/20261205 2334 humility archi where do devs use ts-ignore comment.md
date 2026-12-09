# where do devs use ts-ignore comment

Developers use `// @ts-ignore` in TypeScript to suppress a compiler error on the **next line**:

```ts
// @ts-ignore
legacyFunction(unknownArgument);
```

It’s usually a temporary workaround—for example, when using a library with incorrect or missing type definitions. Use it sparingly, since it can hide real mistakes.

If you expect that line to produce a TypeScript error, prefer `// @ts-expect-error`: TypeScript will report an error if the issue later disappears.

```ts
// @ts-expect-error: legacy API accepts this at runtime
legacyFunction(unknownArgument);
```

# all common scenarios

`// @ts-ignore` is placed on the line **immediately before** a line TypeScript would report an error on. It suppresses **all** TypeScript errors for that next line.

Common real-world scenarios:

1. **Third-party packages with missing/bad types**
   ```ts
   // @ts-ignore - package has no types
   import foo from 'untyped-package';

   // @ts-ignore - upstream signature is wrong
   client.doSomething({ newOption: true });
   ```

2. **Dynamic property access**
   ```ts
   // @ts-ignore - dynamic key
   obj[someKey] = value;
   ```
   Often better fixed with an index signature or `Record<string, unknown>`.

3. **Global variables / `window` augmentation**
   ```ts
   // @ts-ignore
   window.__MY_APP__ = config;

   // @ts-ignore
   globalThis.__DEV__ = true;
   ```
   Prefer `declare global`.

4. **Non-code imports without declarations**
   ```ts
   // @ts-ignore
   import styles from './Button.module.css';

   // @ts-ignore
   import logo from './logo.svg';
   ```
   Usually better handled with `*.module.css.d.ts`, `*.svg.d.ts`, etc.

5. **CommonJS / ESM interop issues**
   ```ts
   // @ts-ignore
   const pkg = require('legacy-pkg');

   // @ts-ignore
   import legacy from 'legacy-cjs-package';
   ```

6. **Migrating JavaScript to TypeScript**
   ```ts
   // @ts-ignore - TODO: type this during migration
   oldModule.legacyMethod();
   ```
   Common during incremental migration or enabling `strict` gradually.

7. **Tests and mocks**
   ```ts
   // @ts-ignore - test-only access to private field
   service['privateField'] = mockValue;

   // @ts-ignore
   jest.spyOn(obj, 'privateMethod');
   ```

8. **Monkey-patching prototypes or framework objects**
   ```ts
   // @ts-ignore
   Array.prototype.customMethod = function () {};

   // @ts-ignore - Express request augmentation
   req.user = user;
   ```

9. **Type-system limitations / complex generics**
   ```ts
   // @ts-ignore - TS can't infer this generic correctly
   return complicatedGeneric(value);
   ```
   Devs use it when a cast, overload, or helper type would be more complex than the workaround.

10. **React / JSX edge cases**
    ```tsx
    // @ts-ignore - custom element not in JSX.IntrinsicElements
    <my-custom-element prop={value} />

    // @ts-ignore - third-party ref/event type mismatch
    <ThirdPartyComponent ref={ref} />
    ```

11. **React event/ref/type mismatches**
    ```tsx
    // @ts-ignore - library event type is incomplete
    onChange={(e) => handle(e.target.value)}
    ```

12. **Node/backend patterns**
    ```ts
    // @ts-ignore
    process.env.MY_VAR;

    // @ts-ignore - dynamic require
    const mod = require(modulePath);
    ```

13. **Decorators / DI / framework metadata**
    ```ts
    // @ts-ignore - decorator metadata limitation
    @Inject()
    service: MyService;
    ```

14. **Generated code or codegen output**
    ```ts
    // @ts-ignore - generated file, do not edit
    generatedClient.call(...)
    ```
    Sometimes code generators emit `@ts-ignore` in output.

15. **After TypeScript or dependency upgrades**
    ```ts
    // @ts-ignore - TODO remove after @types/foo is fixed
    package.newApiCall(...)
    ```
    Temporary suppression while waiting for upstream type fixes.

16. **Suppressing `readonly` / `private` violations in tests**
    ```ts
    // @ts-ignore
    obj.readonlyProp = mock;
    ```

17. **Experimental syntax or features not yet typed**
    ```ts
    // @ts-ignore - experimental runtime syntax
    experimentalThing();
    ```

18. **Quick prototypes / spikes**
    ```ts
    // @ts-ignore - throwaway prototype
    hackyThing();
    ```

Important distinction:

- `// @ts-ignore` silently suppresses the error, even if the error later disappears.
- Prefer `// @ts-expect-error` when you **expect** an error; it fails if the error goes away.
  ```ts
  // @ts-expect-error - legacy API accepts this at runtime
  legacyFunction(unknownArgument);
  ```

Best practice: use `@ts-ignore` only for a specific, documented, temporary reason, and prefer `@ts-expect-error`, `declare module`, module augmentation, type assertions, `unknown`/`any` with comments, or proper declaration files when possible.