# how do you have boolean data attrs on react jsx

In React JSX, how you write boolean `data-*` attributes depends on whether you want the attribute to be **present or absent** in the DOM (standard HTML behavior) or explicitly render as `"true"` and `"false"` strings. [](https://stackoverflow.com/questions/38659884/using-boolean-value-of-attributes-in-jsx)

Unlike standard HTML boolean attributes (like `disabled`), React renders `data-*` attributes literally onto the DOM element. Passing `data-active={false}` results in `data-active="false"` in the HTML rather than removing the attribute. [](https://www.joeltok.com/posts/2024-03-html-compliant-booleans-in-different-frameworks/)

### 1\. Presence-Based (HTML & CSS Standard)

If you use CSS selectors like `[data-active]` or JavaScript's `element.hasAttribute('data-active')`, you want the attribute completely omitted when `false`. [](https://www.joeltok.com/posts/2024-03-html-compliant-booleans-in-different-frameworks/)

* **Pass `undefined` or `null` when false.** React omits attributes whose values are `undefined` or `null`. Use a ternary operator or logical `&&` to render an empty string `""` (or `true`) when active and `undefined` when inactive. [](https://www.joeltok.com/posts/2024-03-html-compliant-booleans-in-different-frameworks/)

jsx

```
// Renders <div data-active=""> when true, and <div> when false
<div data-active={isActive ? "" : undefined} />

// Alternative using logical AND (renders <div data-active="true"> when true)
<div data-active={isActive || undefined} />

```



* **Use shorthand for static `true` values.** If a `data-*` attribute is always true, omit the value assignment entirely. One point of agreement among users on [Stack Overflow](https://stackoverflow.com/questions/38659884/using-boolean-value-of-attributes-in-jsx) is that omitting the value (e.g., `<input data-enable-time />`) is the recommended practice to avoid ESLint warnings. [](https://stackoverflow.com/questions/38659884/using-boolean-value-of-attributes-in-jsx)

jsx

```
// Renders <div data-featured="true"> in the DOM
<div data-featured />

```



### 2\. String-Based (`"true"` / `"false"`)

If your CSS targets explicit values like `[data-open="true"]` or `[data-open="false"]`, or you read `element.dataset.open === 'true'`, pass the boolean variable directly. [](https://www.joeltok.com/posts/2024-03-html-compliant-booleans-in-different-frameworks/)

* **Pass the boolean directly in curly braces.** React automatically converts boolean values on `data-*` attributes into `"true"` and `"false"` strings. [](https://www.joeltok.com/posts/2024-03-html-compliant-booleans-in-different-frameworks/)

jsx

```
// Renders <div data-open="true"> or <div data-open="false">
<div data-open={isOpen} />

```



### Quick Comparison

| JSX Syntax                        | Rendered HTML (true)    | Rendered HTML (false)    | Best Use Case                       |
| --------------------------------- | ----------------------- | ------------------------ | ----------------------------------- |
| data-state={val ? "" : undefined} | <div data-state="">     | <div>                    | CSS \[data-state\] selectors        |
| data-state={val \|| undefined}    | <div data-state="true"> | <div>                    | hasAttribute() checks               |
| data-state={val}                  | <div data-state="true"> | <div data-state="false"> | CSS \[data-state="true"\] / dataset |
| data-state (shorthand)            | <div data-state="true"> | N/A                      | Static, non-changing flags          |

### TypeScript Note

If you are using TypeScript, passing `data-active={isActive || undefined}` works out of the box, as React's `HTMLAttributes` allows `data-*` attributes to accept `boolean | string | undefined`.

Are you targeting these attributes with **CSS selectors** (like Tailwind's `data-[active]:`) or reading them via **JavaScript/DOM APIs**? Let me know so I can share the cleanest pattern for your setup.

* [](https://stackoverflow.com/questions/38659884/using-boolean-value-of-attributes-in-jsx)  
Stack Overflow  
Using boolean-value of attributes in JSX - Stack Overflow  
Jul 29, 2016 — To set a boolean attribute to \`true\` in JSX, omit the value assignment (e.g., \` \`). This is the recommended practice and avoids
* [](https://www.joeltok.com/posts/2024-03-html-compliant-booleans-in-different-frameworks/)  
Joel Tok  
Setting HTML Standards Compliant Boolean Attributes with ...  
Mar 2, 2024 — Where isOpen is simply a state variable, and passed directly into the component with curly braces.



