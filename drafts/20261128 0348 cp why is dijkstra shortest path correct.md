# why is dijkstra shortest path correct

Dijkstra’s algorithm is correct when **all edge weights are nonnegative**.

It maintains a tentative distance `d[v]` for each vertex. Each time it selects the unvisited vertex `u` with the smallest tentative distance and marks it final.

Why is that distance truly shortest? Consider a shortest path from the start to `u`. Along that path, take the first vertex `x` that hasn’t been finalized yet; its predecessor `y` has been finalized. When `y` was finalized, the algorithm relaxed the edge `y → x`, so `d[x]` is no greater than the length of that path up to `x`. Since edge weights are nonnegative, that prefix cannot be longer than the whole path to `u`. But `u` was selected as the unvisited vertex with the smallest tentative distance, so `d[u] ≤ d[x]`. Together, these facts show `d[u]` is no greater than the true shortest-path distance to `u`.

And `d[u]` is always the length of some actual path, so it cannot be *less* than the true shortest-path distance. Therefore, `d[u]` equals the shortest-path distance, and it is safe to finalize `u`.

The nonnegative-weight condition matters: a negative edge could make a vertex’s distance smaller after it has already been finalized.