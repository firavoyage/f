# explain bellman ford shortest path algo in cp cpp23

## Bellman–Ford

Bellman–Ford finds shortest paths from one source in a weighted graph. Unlike Dijkstra’s algorithm, it supports **negative edge weights**.

The key operation is **relaxing** an edge `(u, v, w)`:

```text
if dist[u] + w < dist[v]:
    dist[v] = dist[u] + w
```

A shortest path without a cycle uses at most `V - 1` edges, so relaxing every edge `V - 1` times is enough. One additional pass checks for a reachable negative cycle: if an edge can still be relaxed, no finite shortest distance exists for at least some reachable vertices.

### C++23 implementation

This example reads `n m source`, followed by `m` directed edges `u v weight` (vertices are 0-indexed).

```cpp
#include <algorithm>
#include <iostream>
#include <limits>
#include <vector>

using namespace std;

struct Edge {
    int from, to;
    long long weight;
};

constexpr long long INF = numeric_limits<long long>::max() / 4;

// Returns false if a negative cycle reachable from source exists.
// Otherwise, fills dist and parent and returns true.
bool bellmanFord(int n, const vector<Edge>& edges, int source,
                 vector<long long>& dist, vector<int>& parent) {
    dist.assign(n, INF);
    parent.assign(n, -1);
    dist[source] = 0;

    // Relax all edges up to n - 1 times.
    for (int i = 0; i < n - 1; ++i) {
        bool changed = false;

        for (const Edge& e : edges) {
            if (dist[e.from] == INF) continue; // e.from is unreachable

            long long candidate = dist[e.from] + e.weight;
            if (candidate < dist[e.to]) {
                dist[e.to] = candidate;
                parent[e.to] = e.from;
                changed = true;
            }
        }

        // No updates means distances have stabilized.
        if (!changed) break;
    }

    // A further relaxation means a reachable negative cycle exists.
    for (const Edge& e : edges) {
        if (dist[e.from] != INF &&
            dist[e.from] + e.weight < dist[e.to]) {
            return false;
        }
    }

    return true;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m, source;
    cin >> n >> m >> source;

    vector<Edge> edges(m);
    for (Edge& e : edges) {
        cin >> e.from >> e.to >> e.weight;
    }

    vector<long long> dist;
    vector<int> parent;

    if (!bellmanFord(n, edges, source, dist, parent)) {
        cout << "A negative cycle is reachable from the source.\n";
        return 0;
    }

    for (int v = 0; v < n; ++v) {
        if (dist[v] == INF) {
            cout << v << ": unreachable\n";
        } else {
            cout << v << ": " << dist[v] << '\n';
        }
    }
}
```

### Complexity and notes

- **Time:** `O(VE)` in the worst case; the early-stop check can make it faster.
- **Space:** `O(V + E)` including the edge list.
- The cycle check only considers cycles **reachable from the source**. An unreachable negative cycle does not affect these shortest paths.
- For an undirected graph, store each edge in both directions. An undirected negative-weight edge creates a negative cycle by going back and forth.
- Make sure the problem’s weight and path bounds keep distance sums within `long long`.

# how does it work

Bellman–Ford repeatedly improves your current guess for each vertex’s distance from the source.

Imagine each edge as a possible way to reach another vertex. If you know a route to `u`, then the edge `u -> v` gives you a possible route to `v`:

```text
possible distance to v = dist[u] + weight(u, v)
```

If that is better than the distance you had, update it:

```cpp
if (dist[u] + weight < dist[v])
    dist[v] = dist[u] + weight;
```

This update is called **relaxing an edge**.

### Example

Suppose the edges are:

```text
0 -> 1  weight 4
0 -> 2  weight 5
1 -> 2  weight -2
```

We want distances from vertex `0`.

Initially:

```text
dist[0] = 0
dist[1] = INF
dist[2] = INF
```

Relaxing `0 -> 1` gives `dist[1] = 4`. Relaxing `0 -> 2` gives `dist[2] = 5`. Then relaxing `1 -> 2` gives a better route:

```text
dist[2] = dist[1] + (-2) = 2
```

So the shortest path to `2` is `0 -> 1 -> 2`, with total cost `2`.

### Why repeat the edge scans?

A shortest path can use several edges. One scan might discover a distance for a vertex, and a later scan can use that new distance to improve another vertex.

After `k` full scans, the algorithm has found shortest paths that use up to `k` edges. A shortest path can be chosen without repeating vertices, so it uses at most `V - 1` edges. That’s why Bellman–Ford scans all edges up to `V - 1` times.

The order of edges can affect how quickly distances improve, but not the final answer after enough scans.

### Why check once more?

If a distance can still improve after `V - 1` scans, the improvement must come from a cycle. If that cycle has a negative total weight, going around it repeatedly makes the path cost smaller forever. There is then no finite shortest path for vertices reachable through that cycle.

One detail in the code: it only checks edges whose starting vertex is reachable from the source. So it reports a negative cycle only if the source can reach it.

# how does spfa work

**SPFA** (Shortest Path Faster Algorithm) is a queue-based version of Bellman–Ford. It finds shortest paths with negative edge weights, but—like Bellman–Ford—cannot produce finite shortest paths if a reachable negative cycle exists.

### The idea

Bellman–Ford repeatedly scans *every* edge. SPFA instead puts a vertex in a queue when its distance improves. When that vertex is taken from the queue, SPFA tries relaxing only its outgoing edges.

If a vertex’s distance hasn’t changed, processing it again would do no useful work, so SPFA avoids that.

### Steps

1. Set the source distance to `0`; all other distances are infinity.
2. Put the source in a queue.
3. Take a vertex `u` from the queue.
4. For each edge `u -> v` with weight `w`, try:
   ```text
   dist[u] + w < dist[v]
   ```
5. If it improves `dist[v]`, update it and add `v` to the queue if it isn’t already there.
6. Continue until the queue is empty.

### C++23 example

This uses an adjacency list. It returns `false` if it detects a reachable negative cycle.

```cpp
#include <iostream>
#include <limits>
#include <queue>
#include <vector>

using namespace std;

struct Edge {
    int to;
    long long weight;
};

constexpr long long INF = numeric_limits<long long>::max() / 4;

bool spfa(const vector<vector<Edge>>& graph, int source,
          vector<long long>& dist) {
    int n = static_cast<int>(graph.size());

    dist.assign(n, INF);
    vector<bool> inQueue(n, false);

    // Tracks the number of edges in the walk that produced the latest update.
    vector<int> pathLength(n, 0);

    queue<int> q;
    dist[source] = 0;
    q.push(source);
    inQueue[source] = true;

    while (!q.empty()) {
        int u = q.front();
        q.pop();
        inQueue[u] = false;

        for (const Edge& e : graph[u]) {
            long long candidate = dist[u] + e.weight;

            if (candidate < dist[e.to]) {
                dist[e.to] = candidate;
                pathLength[e.to] = pathLength[u] + 1;

                // A strictly improving walk with at least n edges indicates
                // a reachable negative cycle.
                if (pathLength[e.to] >= n) {
                    return false;
                }

                if (!inQueue[e.to]) {
                    q.push(e.to);
                    inQueue[e.to] = true;
                }
            }
        }
    }

    return true;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m, source;
    cin >> n >> m >> source;

    vector<vector<Edge>> graph(n);

    for (int i = 0; i < m; ++i) {
        int u, v;
        long long w;
        cin >> u >> v >> w;
        graph[u].push_back({v, w});
    }

    vector<long long> dist;

    if (!spfa(graph, source, dist)) {
        cout << "Reachable negative cycle\n";
        return 0;
    }

    for (int v = 0; v < n; ++v) {
        if (dist[v] == INF) {
            cout << v << ": unreachable\n";
        } else {
            cout << v << ": " << dist[v] << '\n';
        }
    }
}
```

The `inQueue` flag prevents adding the same vertex to the queue multiple times at once. It may be added again later if its distance improves.

### Complexity and practical note

SPFA is often fast on some graphs, but its worst-case time is still **`O(VE)`**, and it can be slower than ordinary Bellman–Ford on adversarial inputs. For competitive programming, use it when the constraints or problem are suited to it—not as a guaranteed improvement over Bellman–Ford.