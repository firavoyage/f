# integral formulas

Since "integral formulas" is a broad topic, I have organized them into categories: **Fundamental Rules**, **Common Functions**, **Integration Techniques**, and **Definite Integral Properties**.

---

### 1. Fundamental Rules
These are the basic building blocks of calculus.

*   **Constant Rule:** $\int k \, dx = kx + C$
*   **Power Rule:** $\int x^n \, dx = \frac{x^{n+1}}{n+1} + C \quad (\text{for } n \neq -1)$
*   **Sum/Difference Rule:** $\int [f(x) \pm g(x)] \, dx = \int f(x) \, dx \pm \int g(x) \, dx$
*   **Constant Multiple Rule:** $\int k f(x) \, dx = k \int f(x) \, dx$

---

### 2. Common Functions
These are the standard integrals you should memorize.

#### Exponential & Logarithmic
*   **Logarithmic:** $\int \frac{1}{x} \, dx = \ln|x| + C$
*   **Exponential (Base $e$):** $\int e^x \, dx = e^x + C$
*   **Exponential (Base $a$):** $\int a^x \, dx = \frac{a^x}{\ln a} + C$

#### Trigonometric
*   $\int \sin x \, dx = -\cos x + C$
*   $\int \cos x \, dx = \sin x + C$
*   $\int \sec^2 x \, dx = \tan x + C$
*   $\int \csc^2 x \, dx = -\cot x + C$
*   $\int \sec x \tan x \, dx = \sec x + C$
*   $\int \csc x \cot x \, dx = -\csc x + C$

#### Inverse Trigonometric (Resulting in)
*   $\int \frac{1}{\sqrt{1-x^2}} \, dx = \arcsin x + C$
*   $\int \frac{1}{1+x^2} \, dx = \arctan x + C$
*   $\int \frac{1}{x\sqrt{x^2-1}} \, dx = \text{arcsec } |x| + C$

---

### 3. Integration Techniques
When a standard formula doesn't work, use these methods.

#### Integration by Parts
Used when integrating the product of two functions (derived from the product rule).
$$\int u \, dv = uv - \int v \, du$$
*Tip: Use the **LIATE** rule to choose $u$ (Logarithmic, Inverse Trig, Algebraic, Trigonometric, Exponential).*

#### Substitution Method ($u$-Substitution)
Used to reverse the **Chain Rule**.
$$\int f(g(x)) g'(x) \, dx = \int f(u) \, du, \quad \text{where } u = g(x)$$

#### Trigonometric Substitution
Used to eliminate radicals in expressions like $\sqrt{a^2 - x^2}$ or $\sqrt{x^2 + a^2}$.
*   For $\sqrt{a^2 - x^2}$, use $x = a \sin \theta$
*   For $\sqrt{a^2 + x^2}$, use $x = a \tan \theta$
*   For $\sqrt{x^2 - a^2}$, use $x = a \sec \theta$

---

### 4. Definite Integral Properties
Properties used when evaluating integrals between limits $a$ and $b$.

*   **Fundamental Theorem of Calculus:** $\int_{a}^{b} f(x) \, dx = F(b) - F(a)$, where $F$ is the antiderivative.
*   **Reversing Limits:** $\int_{a}^{b} f(x) \, dx = -\int_{b}^{a} f(x) \, dx$
*   **Zero Width:** $\int_{a}^{a} f(x) \, dx = 0$
*   **Additivity:** $\int_{a}^{c} f(x) \, dx + \int_{c}^{b} f(x) \, dx = \int_{a}^{b} f(x) \, dx$
*   **Even/Odd Functions:**
    *   If $f(x)$ is **even** ($f(-x) = f(x)$): $\int_{-a}^{a} f(x) \, dx = 2 \int_{0}^{a} f(x) \, dx$
    *   If $f(x)$ is **odd** ($f(-x) = -f(x)$): $\int_{-a}^{a} f(x) \, dx = 0$

# examples

Here are practical examples for the most common types of integrals you will encounter in calculus.

---

### 1. The Power Rule
**Problem:** Find $\int (3x^2 + 5x - 2) \, dx$

**Step-by-step:**
Apply the rule $\int x^n \, dx = \frac{x^{n+1}}{n+1}$ to each term individually:
1.  $\int 3x^2 \, dx = 3 \cdot \frac{x^3}{3} = x^3$
2.  $\int 5x \, dx = 5 \cdot \frac{x^2}{2} = \frac{5}{2}x^2$
3.  $\int -2 \, dx = -2x$

**Answer:** $x^3 + \frac{5}{2}x^2 - 2x + C$

---

### 2. $u$-Substitution (Reverse Chain Rule)
**Problem:** Find $\int 2x e^{x^2} \, dx$

**Step-by-step:**
We notice that $x^2$ is inside the exponential, and its derivative ($2x$) is also present in the integral.
1.  **Let $u = x^2$**
2.  Find $du$: $\frac{du}{dx} = 2x \implies du = 2x \, dx$
3.  **Substitute** $u$ and $du$ into the integral:
    $$\int e^u \, du$$
4.  **Integrate:** $e^u + C$
5.  **Back-substitute** $x^2$ for $u$:

**Answer:** $e^{x^2} + C$

---

### 3. Integration by Parts (Reverse Product Rule)
**Problem:** Find $\int x \ln(x) \, dx$

**Step-by-step:**
Use the formula $\int u \, dv = uv - \int v \, du$.
Using **LIATE**, we choose $u$ as the Logarithmic function.
1.  **Let $u = \ln(x)$** $\implies du = \frac{1}{x} \, dx$
2.  **Let $dv = x \, dx$** $\implies v = \int x \, dx = \frac{x^2}{2}$
3.  **Apply the formula:**
    $$\text{Result} = (\ln x)(\frac{x^2}{2}) - \int (\frac{x^2}{2})(\frac{1}{x}) \, dx$$
4.  **Simplify the remaining integral:**
    $$\frac{x^2}{2}\ln x - \int \frac{x}{2} \, dx$$
    $$\frac{x^2}{2}\ln x - \frac{1}{2}(\frac{x^2}{2}) + C$$

**Answer:** $\frac{x^2}{2}\ln x - \frac{x^2}{4} + C$

---

### 4. Definite Integral (Fundamental Theorem of Calculus)
**Problem:** Evaluate $\int_{1}^{3} (4x^3) \, dx$

**Step-by-step:**
1.  **Find the antiderivative:**
    $\int 4x^3 \, dx = \frac{4x^4}{4} = x^4$
2.  **Apply the limits** $[F(b) - F(a)]$:
    $$[x^4]_{1}^{3}$$
3.  **Calculate:**
    $(3)^4 - (1)^4 = 81 - 1 = 80$

**Answer:** $80$

---

### 5. Trigonometric Integral
**Problem:** Find $\int \sin(5x) \, dx$

**Step-by-step:**
This is a simple $u$-substitution where $u = 5x$, so $du = 5 \, dx$, or $dx = \frac{1}{5} du$.
1.  $\int \sin(u) \cdot \frac{1}{5} \, du$
2.  $\frac{1}{5} (-\cos u) + C$

**Answer:** $-\frac{1}{5}\cos(5x) + C$

---

### Summary Cheat Sheet for deciding "Which method?"
| If you see... | Try this first... |
| :--- | :--- |
| A polynomial ($x^2, x^5$, etc.) | **Power Rule** |
| A function and its derivative multiplied together | **$u$-Substitution** |
| A product of two different types of functions (e.g., $x \cdot \sin x$) | **Integration by Parts** |
| $\frac{1}{x^2 + a^2}$ or $\frac{1}{\sqrt{a^2-x^2}}$ | **Inverse Trig Formula** |
| $\sqrt{a^2 - x^2}$ or $\sqrt{x^2 + a^2}$ | **Trig Substitution** |

# why is it called "Fundamental" Theorem of Calculus

It is called the **Fundamental Theorem of Calculus (FTC)** because it serves as the "bridge" that connects the two main branches of calculus, which were originally thought to be completely unrelated:

1.  **Differential Calculus:** The study of **slopes** and **rates of change** (derivatives).
2.  **Integral Calculus:** The study of **areas** and **accumulation** (integrals).

Before this theorem was formalized (primarily by Isaac Newton and Gottfried Wilhelm Leibniz), calculating the area under a curve was an incredibly difficult task involving "exhaustion"—filling a shape with infinite tiny rectangles and summing them up.

Here is why the connection is "Fundamental":

### 1. It connects Differentiation and Integration
The theorem proves that **differentiation and integration are inverse operations**, much like addition/subtraction or multiplication/division. 

*   If you take a function, integrate it, and then differentiate the result, you get back to your original function.
*   If you take a function, differentiate it, and then integrate the result, you get back to the original function (plus a constant).

**This realization turned integration from a geometry problem (finding area) into an algebra problem (finding an antiderivative).**

### 2. It provides a practical tool (The "Shortcut")
The theorem is divided into two parts, and both are essential:

**Part 1 (The existence of antiderivatives):**
It states that if you define a function as the area under a curve from a fixed point to a variable $x$, the rate at which that area grows is exactly equal to the height of the curve at $x$.
$$\frac{d}{dx} \int_{a}^{x} f(t) \, dt = f(x)$$
*This proves that every continuous function has an antiderivative.*

**Part 2 (The evaluation part):**
This is the part most students use in class. It says you don't need to draw infinite rectangles to find an area; you only need to find the antiderivative ($F$) and subtract the values at the boundaries.
$$\int_{a}^{b} f(x) \, dx = F(b) - F(a)$$
*This is a massive computational shortcut. It allows us to solve complex area problems instantly if we know how to differentiate.*

### Summary Analogy
Imagine you are tracking a car:
*   **Differentiation** is like looking at the **speedometer** (the rate of change of position).
*   **Integration** is like looking at the **odometer** (the total distance accumulated).

The **Fundamental Theorem** is the mathematical proof that if you know your speed at every moment, you can calculate exactly how far you've traveled, and if you know your distance at every moment, you can calculate exactly how fast you were going. **It proves that "how much you changed" and "how much you accumulated" are two sides of the same coin.**