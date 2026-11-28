learn basic algorithms

ref https://www.luogu.com.cn/training/2929

# templates

## P3371 shortest path from one point to all others

- use `auto&&` for any non primitives
- you may initialize all elements in a vector like `vector<int> foo(n + 5, inf)`. always write `n + 5` instead of `n`.
- maximum safe int `INT_MAX` = `2^31 - 1`, maximum safe long long `LLONG_MAX` = `2^63 - 1`

<!-- seems the term "relaxing" (i.e. improving) is confusing in both zh and en community... -->

<!-- you may call it edges for the serialized input data, and graph (or neighbors), when indexed. -->

proof of dijkstra

(formally, proof by contradiction)

you always finalize the one of min distance in unfinalized set.

it could not be smaller if you reach it via some others in the unfinalized set, which is already longer than it.

and it has been improved by all intermediate parents before it, one by one.

the base case is when you finalize source itself at distance zero.
