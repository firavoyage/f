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

Here are examples using common integration formulas. For indefinite integrals, remember to add **\(+C\)**.

### 1. Power rule
\[
\int x^4\,dx=\frac{x^5}{5}+C
\]

### 2. Sum and constant multiple rules
\[
\int (3x^2+2\cos x)\,dx
= x^3+2\sin x+C
\]

### 3. Logarithmic formula
\[
\int \frac{5}{x}\,dx=5\ln|x|+C
\]

### 4. Substitution
Evaluate \(\int 2x\cos(x^2)\,dx\).

Let \(u=x^2\), so \(du=2x\,dx\). Then
\[
\int 2x\cos(x^2)\,dx
=\int \cos u\,du
=\sin u+C
=\sin(x^2)+C
\]

### 5. Integration by parts
Evaluate \(\int xe^x\,dx\).

Take \(u=x\) and \(dv=e^x\,dx\). Then \(du=dx\) and \(v=e^x\):
\[
\int xe^x\,dx=xe^x-\int e^x\,dx
=e^x(x-1)+C
\]

### 6. Definite integral
\[
\int_0^2 3x^2\,dx
=\left[x^3\right]_0^2
=2^3-0^3
=8
\]

### 7. Inverse-trigonometric formula
\[
\int \frac{1}{1+x^2}\,dx=\arctan x+C
\]