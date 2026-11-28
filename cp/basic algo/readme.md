learn basic algorithms

[ref](https://www.luogu.com.cn/training/2929)

# til

# P3371 shortest path from single source to all others

- use `auto&&` for any non primitives
- you may initialize all elements in a vector like `vector<int> foo(n + 5, inf)`. always write `n + 5` instead of `n`.
- alternatively, you may use `vec.assign(n, value)`
- maximum safe int `INT_MAX` = `2^31 - 1`, maximum safe long long `LLONG_MAX` = `2^63 - 1`
- no special case. you reach some destination at distance. you reach source at 0. (rather than you either go from source, or go from source through some intermediate steps)

<!-- seems the term "relaxing" (i.e. improving) is confusing in both zh and en community... -->

<!-- you may call it edges for the serialized input data, and graph (or neighbors), when indexed. -->

proof of dijkstra

(formally, proof by contradiction)

> <!-- given some finalized points that are global minimums (and increasing), some currently unfinalized points, and some currently unreachable points -->
> 
> you always finalize the one of min distance in unfinalized set.
> 
> it could not be smaller if you reach it via some others in the unfinalized set, which is already longer than it. <!-- what if it's shorter when finalized? possible, but would be still longer than it, since the finalized seq is increasing. -->
> 
> and it has been improved by all intermediate parents before it, one by one.
> 
> the base case is when you finalize source itself at distance zero.
> 
> <!-- you may not rely on "it's globally increasing" in an inductive setup to prove case k -> case k + 1 (if you assume the invariant will hold true globally, it makes no sense you already assume what you are gonna prove.). but anyway, you must reach future points through some other points, and "prev ones are globally minimum" (it's valid and doesnt look past the current) so it must be at least >= all prev and current. you may take a future point though, e.g. point a has distance 10, b also 10, and b has a path of 0 weight to a, if constraints allow. -->

bellman algo

- in one round, you iterate all edges
  - if start can be reached, you improve distance to end by such candidate path
- you iterate at most point count - 1 times
  - a shortest path wo a cycle uses at most n - 1 edges
- you can early return when nothing changes during the last round
- to detect neg cycles, you may take one more round and see if anything happens

# P3367 disjoint set union

- prefer `struct` over `class` in cp <!-- unlike llms -->
- struct initializer syntax `dsu(int n): parent(n + 5), size(n + 5) {}`
  - no type prefix
  - `struct_name(params): size struct containers by params { do sth... }`
  - `structure(n): container_foo(n + 5), container_bar(n + 5) { do sth... }`

# P1226 pow

already done.

# P1177 (q)sort

stl.

# P3370 string hash <!-- skipped -->

?

unordered map?

idk.

# P3378 heap (priority queue)

stl.

# P3383 prime sieve

- 1e8 int can mle on 512mb
- you can have 1e8 bool + 6e6 int

# P3366 min tree on a graph <!-- skipped -->

?

...

what a problem description.

> please output its min generated tree

# wonderings

# P3383 prime sieve

seems you can have "euler sieve" in O(n), rather than the naive sieve.

seems it reorders some of the filtering to reduce duplicates maybe.


