# why is dijkstra fastest shortest path algo

Dijkstra is often considered fast because it avoids exploring paths that are already known to be worse.

It repeatedly picks the unvisited vertex with the smallest known distance and finalizes it. When all edge weights are nonnegative, that distance cannot later be improved—so the algorithm never needs to backtrack.

With a priority queue, its running time is typically **O((V + E) log V)**, where \(V\) is the number of vertices and \(E\) the number of edges. That’s much better than checking every possible path.

But Dijkstra is **not always the fastest** shortest-path algorithm:

- **Unweighted graphs:** BFS is usually faster: **O(V + E)**.
- **Graphs with negative edge weights:** Dijkstra may give incorrect results; Bellman–Ford works, though it’s slower.
- **Some special graphs or search tasks:** other algorithms, such as A*, can be faster.

So Dijkstra is fast and reliable for many graphs with **nonnegative weights**, not universally the fastest.

# how is it proved for some graphs

Dijkstra’s **correctness** is proved using an invariant:

> Every vertex Dijkstra has finalized has its true shortest-path distance from the source.

Initially, only the source is finalized, and its distance \(0\) is correct.

Now suppose Dijkstra chooses an unfinalized vertex \(u\) with the smallest tentative distance \(d[u]\). Assume, for contradiction, that there is a shorter path to \(u\). On that path, take the first vertex \(y\) outside the finalized set; the vertex just before it, \(x\), is finalized. When \(x\) was processed, Dijkstra considered the edge \(x \to y\), so \(y\)'s tentative distance is at most the length of the path from the source to \(y\).

Because edge weights are nonnegative, that path prefix to \(y\) cannot be longer than the whole path to \(u\). So \(y\) would have a tentative distance smaller than \(d[u]\). But Dijkstra chose \(u\) as the unfinalized vertex with the smallest tentative distance—a contradiction. Thus \(d[u]\) is the true shortest distance.

The nonnegative-weight condition matters: a negative edge could make a path shorter *after* a vertex has been finalized.

This proves Dijkstra is **correct**, not that it is always the fastest. Its usual \(O((V+E)\log V)\) bound applies when implemented with a priority queue; BFS is faster for unweighted graphs, for example.

# how is it proved to be fastest for a kind of graphs in general

You can’t prove an algorithm is “the fastest” without specifying the graph class, how graphs are represented, and the computational model. Usually, the claim is **asymptotically optimal**: the algorithm’s running time matches a lower bound for that setting.

For example, consider **dense graphs** with nonnegative weights, given explicitly. A dense graph has \(E=\Theta(V^2)\) edges. Dijkstra implemented by scanning an array for the next vertex takes \(O(V^2+E)=O(V^2)\). In the standard explicit-input model, the input itself has \(\Theta(V^2)\) edge weights to account for, giving an \(\Omega(V^2)\) lower bound in the worst case. So this implementation is asymptotically optimal for that setting: \(\Theta(V^2)\).

That does **not** mean Dijkstra is fastest for every graph:

- For unweighted graphs, BFS takes \(\Theta(V+E)\), so it’s generally preferable.
- For sparse weighted graphs, a heap-based Dijkstra may take \(O((V+E)\log V)\); whether that’s optimal depends on the model and assumptions about edge weights.

So the usual proof has two parts: show an **upper bound** for the algorithm, then show a matching **lower bound** for the problem on the graph class being discussed.

# how is it proved to be fastest for all graphs in general in cp under some constraints on such graphs

There is **no proof that Dijkstra is fastest for all graphs**, even with nonnegative edge weights. “Fastest” depends on the graph’s structure, edge-weight range, input format, and machine model. In competitive programming, you usually choose the algorithm whose complexity fits the stated constraints.

For example:

| Graph / weights | Common choice |
|---|---|
| Unweighted | BFS, \(O(V+E)\) |
| Weights are only 0 or 1 | 0–1 BFS, \(O(V+E)\) |
| Nonnegative weights, sparse graph | Dijkstra with a binary heap, \(O((V+E)\log V)\) |
| Nonnegative weights, dense graph | Array-based Dijkstra, \(O(V^2)\) |
| Small bounded integer weights | Dial’s algorithm or a radix heap may be faster |
| Negative weights | Bellman–Ford, or another method suited to the graph |

To justify an algorithm for a problem, first prove it returns the right answer, then bound its running time in terms of \(V\), \(E\), and any weight limits. If you want to claim it is *optimal*, you also need a lower bound for that exact problem and computational model. In most CP problems, you don’t prove Dijkstra is fastest; you show its complexity fits the constraints and use the simplest suitable alternative as a comparison.

# when is it fastest on worst case

For **nonnegative edge weights**, Dijkstra is often a good worst-case choice when the graph is **dense**.

- With an array-based implementation, it takes **\(O(V^2 + E)\)**, or **\(O(V^2)\)** since \(E \le V^2\).
- A dense graph has \(E=\Theta(V^2)\), so merely reading its explicit edge list takes \(\Omega(V^2)\). Thus this version of Dijkstra is **asymptotically optimal** for dense graphs in the usual input model.

For **sparse** graphs, a binary-heap version takes **\(O((V+E)\log V)\)** and is commonly the practical choice, but that does not prove it is fastest for every sparse-graph setting. Special weights or structure can make BFS, 0–1 BFS, or other methods faster.

So the clearest general case: **array-based Dijkstra is worst-case optimal for dense, explicitly represented graphs with nonnegative weights**—not for all graphs.