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

# what is neg w cycle

A **negative-weight cycle** is a loop in a graph whose edge weights add up to a negative number.

For example, a cycle with edge weights \(4\), \(-7\), and \(1\) has total weight \(4 - 7 + 1 = -2\), so it’s negative.

If you can keep looping around it, the path’s total cost can decrease without limit. That means there is no well-defined shortest path for routes that can reach the cycle and then continue to the destination.

In Floyd–Warshall, a negative-weight cycle can be detected if, after the algorithm finishes, some diagonal value \(d[i][i]\) is less than \(0\).