# what is floyd algo shortest path

The **Floyd–Warshall algorithm** finds the shortest paths between **every pair of vertices** in a weighted graph.

It works by gradually allowing each vertex to be used as an intermediate stop. For each pair \(i,j\), it checks whether going through vertex \(k\) is shorter:

\[
d[i][j] = \min\bigl(d[i][j],\ d[i][k] + d[k][j]\bigr)
\]

**Basic setup:**
- Set \(d[i][j]\) to the edge weight if there’s a direct edge from \(i\) to \(j\).
- Set \(d[i][j] = \infty\) if there’s no direct edge.
- Set \(d[i][i] = 0\).

Then run:

```text
for k = 1 to n:
    for i = 1 to n:
        for j = 1 to n:
            d[i][j] = min(d[i][j], d[i][k] + d[k][j])
```

Its time complexity is **\(O(n^3)\)** and space complexity is **\(O(n^2)\)**. It supports negative edge weights, but not negative-weight cycles.

# why is it correct

The key idea is an **inductive invariant**.

Number the vertices \(1,\dots,n\). After processing vertex \(k\), the algorithm’s value \(d[i][j]\) is the shortest path from \(i\) to \(j\) whose **intermediate vertices** are among \(1,\dots,k\).

- **Base case:** Before any vertices are processed, only direct edges are allowed as paths. The initialization records those edge costs, plus \(0\) from each vertex to itself and infinity when there’s no edge.
- **Inductive step:** Suppose the invariant holds after processing \(k-1\). A shortest path from \(i\) to \(j\) that may use vertex \(k\) either:
  1. doesn’t use \(k\), so its best cost is the existing \(d[i][j]\); or
  2. uses \(k\), in which case it can be split into a path from \(i\) to \(k\) and one from \(k\) to \(j\). Their best combined cost is \(d[i][k]+d[k][j]\).

So taking the minimum of those two possibilities gives the correct shortest distance when \(k\) is allowed:

\[
d[i][j] = \min\bigl(d[i][j],\ d[i][k]+d[k][j]\bigr).
\]

After all \(n\) vertices are processed, every possible intermediate vertex is allowed, so \(d[i][j]\) is the shortest-path distance between every pair—provided there is no negative-weight cycle.

# why is it correct when you can have many intermediate steps