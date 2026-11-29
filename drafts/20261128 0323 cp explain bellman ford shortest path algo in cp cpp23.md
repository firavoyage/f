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

# what are the major ways a graph can be stored in cp

The main graph representations used in competitive programming are:

## 1. Edge list

Store every edge as a pair or struct.

```cpp
struct Edge {
    int from, to;
    long long weight;
};

vector<Edge> edges;
```

For an unweighted graph, you can store pairs:

```cpp
vector<pair<int, int>> edges;
```

**Good for:** algorithms that process every edge, such as Bellman–Ford, Kruskal’s MST, and input storage.

**Tradeoff:** finding all neighbors of a particular vertex requires scanning the whole edge list.

For an undirected edge `(u, v)`, store it once if the algorithm treats edges as undirected, or store both directions if it expects directed edges.

---

## 2. Adjacency list

For each vertex, store its neighbors. This is the most common general-purpose representation.

### Unweighted graph

```cpp
int n, m;
cin >> n >> m;

vector<vector<int>> graph(n);

for (int i = 0; i < m; ++i) {
    int u, v;
    cin >> u >> v;
    graph[u].push_back(v);
    graph[v].push_back(u); // remove this line for a directed graph
}
```

### Weighted graph

```cpp
vector<vector<pair<int, long long>>> graph(n);

for (int i = 0; i < m; ++i) {
    int u, v;
    long long w;
    cin >> u >> v >> w;
    graph[u].push_back({v, w});
    graph[v].push_back({u, w}); // remove for a directed graph
}
```

For example, `graph[u]` contains all vertices reachable directly from `u`.

**Good for:** DFS, BFS, Dijkstra, and most graph traversal problems.

**Tradeoff:** checking whether a particular edge exists may require searching through a vertex’s neighbors.

**Space:** `O(V + E)`.

---

## 3. Adjacency matrix

Store whether each pair of vertices has an edge, or store its weight.

```cpp
vector<vector<int>> matrix(n, vector<int>(n, 0));
```

For an unweighted graph:

```cpp
matrix[u][v] = 1;
matrix[v][u] = 1; // for an undirected graph
```

For a weighted graph, use a suitable “no edge” value, such as `INF`:

```cpp
const long long INF = 1'000'000'000'000'000'000LL;
vector<vector<long long>> matrix(
    n, vector<long long>(n, INF)
);

for (int i = 0; i < n; ++i)
    matrix[i][i] = 0;
```

**Good for:** dense graphs, quick edge-existence checks, and algorithms like Floyd–Warshall.

**Tradeoff:** it uses `O(V²)` space, even when the graph has few edges.

---

## 4. Adjacency set

Store neighbors in a set when you need to check for edges or prevent duplicates.

```cpp
vector<set<int>> graph(n);

graph[u].insert(v);
graph[v].insert(u); // for undirected graphs
```

**Good for:** graphs that change over time, or when duplicate edges must be avoided.

**Tradeoff:** more memory and slower operations than an adjacency list. A `set` lookup or insertion is typically `O(log degree)`.

---

## Quick comparison

| Representation | Space | Best suited for |
|---|---:|---|
| Edge list | `O(E)` | Processing all edges |
| Adjacency list | `O(V + E)` | Most sparse-graph algorithms |
| Adjacency matrix | `O(V²)` | Dense graphs and fast edge checks |
| Adjacency set | `O(V + E)` with extra overhead | Dynamic updates or avoiding duplicates |

As a rule of thumb, use an **adjacency list** for most graph problems, an **edge list** when the algorithm naturally processes edges, and a **matrix** when the graph is small or dense.