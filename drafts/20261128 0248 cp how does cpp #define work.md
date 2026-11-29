# how does cpp #define work

`#define` creates a **preprocessor macro**. Before the C++ compiler processes your code, the preprocessor replaces each use of the macro with its replacement text.

```cpp
#define SIZE 10

int values[SIZE];  // becomes: int values[10];
```

A macro is **text substitution**, not a variable: it has no type, and it doesn’t obey ordinary C++ scope rules in the same way variables do.

### Function-like macros

You can also define a macro that takes arguments:

```cpp
#define SQUARE(x) ((x) * (x))

int result = SQUARE(4);  // becomes: ((4) * (4))
```

Parentheses matter. Without them, operator precedence can cause surprising results. Even with parentheses, macros can evaluate an argument more than once:

```cpp
int i = 3;
int result = SQUARE(i++);  // i++ appears twice in the replacement
```

For ordinary calculations, a C++ function is usually safer:

```cpp
constexpr int square(int x) {
    return x * x;
}
```

### Common uses

Macros are still useful for conditional compilation and include guards:

```cpp
#ifndef MY_HEADER_H
#define MY_HEADER_H

// declarations

#endif
```

For constants, prefer `constexpr` in modern C++:

```cpp
constexpr int SIZE = 10;
```

In short: `#define` tells the preprocessor to replace text; it doesn’t declare a normal C++ variable or function.

# when does it replace or not

The preprocessor replaces a macro **before the compiler compiles the code**. A macro only applies **after its `#define`** and until it’s undefined or the file ends.

```cpp
int a = LIMIT;       // LIMIT is not defined here yet

#define LIMIT 10

int b = LIMIT;       // replaced with 10
#undef LIMIT
int c = LIMIT;       // no longer replaced
```

It replaces macro names in **code**, but not text inside string literals or comments:

```cpp
#define NAME Alex

NAME                 // replaced with Alex
"NAME"               // stays "NAME"
// NAME              // stays a comment
```

For a function-like macro, the name must be followed by `(` when used:

```cpp
#define DOUBLE(x) ((x) * 2)

DOUBLE(3)    // replaced
DOUBLE (3)   // also replaced
DOUBLE       // not replaced as a function-like macro
```

One more case: macros inside `#if` directives can control which code is included:

```cpp
#define DEBUG

#ifdef DEBUG
    // included by the preprocessor
#endif
```

So, roughly: **the preprocessor scans the source in order, replacing eligible macro names wherever they appear in active code.**

# compare define and typedef

`#define` and `typedef` do different jobs:

| | `#define` | `typedef` |
|---|---|---|
| What it does | Replaces text before compilation | Gives an existing type another name |
| Example | `#define LIMIT 10` | `typedef unsigned int Count;` |
| Type-checked? | No—it's just text substitution | Yes—the alias is treated as a type |
| Scope | Preprocessor-based; often lasts until `#undef` or the end of the file | Follows C++ scope rules |

```cpp
#define LIMIT 10
typedef unsigned int Count;

Count items = LIMIT;
```

After preprocessing, `LIMIT` becomes `10`; `Count` remains a type alias that the compiler understands.

A classic macro pitfall is pointer declarations:

```cpp
#define IntPtr int*
IntPtr a, b;  // expands to: int* a, b;  Only a is a pointer.
```

With a type alias, both declarations are pointers:

```cpp
typedef int* IntPtr;
IntPtr a, b;
```

In modern C++, `using` is often preferred over `typedef` because it can be easier to read:

```cpp
using Count = unsigned int;
```

# compare using and typedef

In C++, `using` and `typedef` both create **type aliases**. They don’t create a new type.

```cpp
typedef unsigned int Count;
using Count = unsigned int;  // same meaning
```

`using` is often preferred because the alias name comes before the type, making it easier to read—especially for pointers:

```cpp
typedef int* IntPtr;
using IntPtr = int*;
```

The key difference is that `using` supports **alias templates**, while `typedef` does not:

```cpp
template <typename T>
using PairList = std::vector<std::pair<T, T>>;
```

So for simple aliases, either works; in modern C++, `using` is generally the clearer choice. `using` aliases have been available since C++11.