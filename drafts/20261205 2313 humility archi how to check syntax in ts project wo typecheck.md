# how to use deprecated base url anyway in tsconfig and check surface semantic errors like undeclared varables 

In TypeScript 6.0+, keep `baseUrl` and suppress its deprecation warning with `ignoreDeprecations`:

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    },
    "ignoreDeprecations": "6.0",
    "noEmit": true,
    "strict": true
  },
  "include": ["src/**/*.ts", "src/**/*.tsx"]
}
```

`ignoreDeprecations` suppresses the warning; it doesn’t disable `baseUrl`. For earlier TypeScript versions, remove that option if the compiler rejects it.

Run the project’s type and semantic checks with:

```sh
npx tsc --noEmit
```

An undeclared identifier in a TypeScript file will normally produce an error such as `Cannot find name ...`. Make sure the file is covered by `include` (or otherwise part of the project). For JavaScript files, enable `"allowJs": true` and `"checkJs": true` to type-check them too.