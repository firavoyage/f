# how does prime sieve algo work

The **Sieve of Eratosthenes** finds all prime numbers up to a limit \(n\) by repeatedly crossing out multiples of known primes.

### How it works

1. Make a list of numbers from 2 to \(n\), initially marking them all as potentially prime.
2. Start with 2. Cross out its multiples: 4, 6, 8, and so on.
3. Move to the next number that hasn’t been crossed out. It’s prime; cross out its multiples.
4. Continue until the number you’re checking is greater than \(\sqrt n\).
5. The numbers left uncrossed are prime.

For example, up to 30, you cross out multiples of 2, then 3, then 5. The remaining numbers are **2, 3, 5, 7, 11, 13, 17, 19, 23, 29**.

You can start crossing out multiples of a prime \(p\) at \(p^2\): smaller multiples of \(p\) were already crossed out by smaller primes.

```python
def primes_up_to(n):
    is_prime = [True] * (n + 1)
    if n >= 0:
        is_prime[0] = False
    if n >= 1:
        is_prime[1] = False

    p = 2
    while p * p <= n:
        if is_prime[p]:
            for multiple in range(p * p, n + 1, p):
                is_prime[multiple] = False
        p += 1

    return [i for i, prime in enumerate(is_prime) if prime]
```

Its time complexity is about **\(O(n \log \log n)\)**, and it uses **\(O(n)\)** space.

# why such time complexity

For each prime \(p\), the sieve crosses out its multiples. There are roughly \(n/p\) of them, so the total work is approximately

\[
\sum_{\substack{p\le n\\p\text{ prime}}}\frac{n}{p}
= n\sum_{p\le n}\frac{1}{p}.
\]

The key fact is that the sum of the reciprocals of primes up to \(n\) grows roughly like \(\log\log n\). So the total work is

\[
O(n\log\log n).
\]

Intuitively, primes become less frequent as numbers get larger—around size \(x\), their density is about \(1/\log x\). This makes the reciprocal-prime sum behave roughly like

\[
\int_2^n \frac{1}{x\log x}\,dx
= \log\log n - \log\log 2,
\]

which explains the extra \(\log\log n\) factor.

Some multiples are crossed out more than once, but that’s already accounted for in this total-work estimate. The scan through the list adds only \(O(n)\), which is smaller than \(O(n\log\log n)\).

# how is it proved

Let \(W\) be the number of times the sieve marks a multiple. For each prime \(p\le\sqrt n\), it starts at \(p^2\), so it marks at most \(n/p\) numbers. Therefore

\[
W\le n\sum_{\substack{p\le\sqrt n\\p\text{ prime}}}\frac1p.
\]

The key estimate is that the sum of reciprocals of primes up to \(n\) is \(O(\log\log n)\). Here’s one way to see the upper bound.

Set \(s=1+1/\ln n\). For every prime \(p\le n\),

\[
\frac1p\le \frac{e}{p^s},
\]

because \(p^{s-1}\le n^{1/\ln n}=e\). Also, the Euler product for the zeta function gives

\[
\sum_p \frac1{p^s}\le \ln\zeta(s),
\]

and the integral bound \(\zeta(s)\le 1+\frac1{s-1}\) gives

\[
\ln\zeta(s)\le\ln(1+\ln n)=O(\log\log n).
\]

So the marking work is \(O(n\log\log n)\). Scanning the list adds \(O(n)\), which doesn’t change the overall bound.

In fact, the standard sieve’s running time is \(\Theta(n\log\log n)\). The matching lower bound uses the estimate \(\sum_{p\le x}1/p=\log\log x+O(1)\), a result about how frequently primes occur.

# how is "how frequently primes occur" proved

The usual route is to use the **Prime Number Theorem** and then convert its estimate into a sum of reciprocals.

The Prime Number Theorem says that the number of primes up to \(t\), written \(\pi(t)\), satisfies

\[
\pi(t)\sim \frac{t}{\log t}.
\]

Partial summation gives

\[
\sum_{p\le x}\frac1p
=
\frac{\pi(x)}x+\int_2^x\frac{\pi(t)}{t^2}\,dt.
\]

Substitute \(\pi(t)\sim t/\log t\). The integral then behaves like

\[
\int_2^x\frac{dt}{t\log t}
=
\log\log x-\log\log 2,
\]

so

\[
\sum_{p\le x}\frac1p\sim\log\log x.
\]

That’s the “frequency” fact used in the sieve analysis: primes thin out roughly like \(1/\log t\), and summing their contributions \(1/p\) produces a \(\log\log x\) factor.

The Prime Number Theorem itself is a substantial result. A standard proof route studies the Riemann zeta function: its connection to primes comes from the Euler product, and its behavior—especially the fact that it has no zeros on the line \(\operatorname{Re}(s)=1\)—leads to the prime-counting estimate. Also, the sharper statement \(\sum_{p\le x}1/p=\log\log x+O(1)\) needs a quantitative version of the prime-counting estimate; the basic PNT gives the asymptotic equivalence above.