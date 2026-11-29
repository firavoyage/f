# why is dijkstra fastest shortest path algo

Dijkstra is often considered fast because it avoids exploring paths that are already known to be worse.

It repeatedly picks the unvisited vertex with the smallest known distance and finalizes it. When all edge weights are nonnegative, that distance cannot later be improved—so the algorithm never needs to backtrack.

With a priority queue, its running time is typically **O((V + E) log V)**, where \(V\) is the number of vertices and \(E\) the number of edges. That’s much better than checking every possible path.

But Dijkstra is **not always the fastest** shortest-path algorithm:

- **Unweighted graphs:** BFS is usually faster: **O(V + E)**.
- **Graphs with negative edge weights:** Dijkstra may give incorrect results; Bellman–Ford works, though it’s slower.
- **Some special graphs or search tasks:** other algorithms, such as A*, can be faster.

So Dijkstra is fast and reliable for many graphs with **nonnegative weights**, not universally the fastest.

# for what constraints on such graphs in cp, how is it proved to be fastest on worst case

Dijkstra is **not universally the fastest**. It is a good general-purpose choice when edge weights are **nonnegative**, but which algorithm is fastest depends on the graph and the computational model.

### When Dijkstra fits

For a single-source shortest-path problem on a directed or undirected graph with nonnegative edge weights:

- **Binary heap / priority queue:** typically \(O((n+m)\log n)\) with an indexed heap. A common “lazy” implementation may be written as \(O(m\log m)\).
- **Array-based Dijkstra:** \(O(n^2+m)\), often preferable for dense graphs.
- **Fibonacci heap:** \(O(m+n\log n)\) theoretically, but usually not the best practical choice in competitive programming.

Here \(n\) is the number of vertices and \(m\) the number of edges.

Typical CP guidance—not hard limits—is to use heap Dijkstra for sparse graphs with around \(10^5\)–\(10^6\) vertices or edges, depending on the time limit and implementation. For dense graphs, array-based Dijkstra may be competitive. Always check the actual constraints.

### Other cases can be faster

- All edges have weight 1: **BFS**, \(O(n+m)\).
- Edge weights are only 0 or 1: **0–1 BFS**, \(O(n+m)\).
- The graph is a DAG: topological-order relaxation, \(O(n+m)\), even if some weights are negative.
- Small bounded integer weights: **Dial’s algorithm** or related bucket methods may help.
- Negative edges in a general graph: Dijkstra is not valid; consider Bellman–Ford or Johnson’s algorithm, depending on the task.

### What is actually proved?

Dijkstra’s correctness follows from a greedy invariant: once the unsettled vertex with the smallest tentative distance is chosen, no later route can make its distance smaller, because every edge weight is nonnegative.

Its running-time bound is proved by counting priority-queue operations. For example, with a binary heap, there are \(O(m)\) relaxations and heap operations, each costing \(O(\log n)\) in a standard indexed-heap implementation.

That proves Dijkstra **has a particular worst-case upper bound**. It does **not** prove it is the fastest possible algorithm for every graph or every constraint. “Fastest” requires specifying the graph class, weight type, machine model, and implementation. In CP, choose the algorithm whose assumptions match the constraints, rather than assuming Dijkstra is always optimal.