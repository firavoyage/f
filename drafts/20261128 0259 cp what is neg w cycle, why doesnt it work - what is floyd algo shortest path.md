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

# what is neg w cycle, why doesnt it work

A **negative-weight cycle** is a loop you can travel around and return to where you started, with a total edge weight below zero.

For example:

- \(A \to B\) costs \(-2\)
- \(B \to A\) costs \(1\)

The cycle costs \(-1\). Each time you go around it, your path’s total cost drops by 1. Go around it repeatedly, and the cost can become as low as you like—so there is **no finite shortest path** for routes that can use that cycle and then reach their destination.

Floyd–Warshall can still run, but its distances aren’t meaningful for those routes. You can detect a negative cycle if, after the algorithm, some \(d[i][i] < 0\): it found a way to get from a vertex back to itself with negative total cost.