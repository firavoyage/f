# how to use Dijkstra algorithm in cp cpp to find shortest path from one point to all others

Dijkstra finds the shortest distance from one source vertex to every other vertex in a graph with **non-negative edge weights**.

### C++ template

```cpp
#include <bits/stdc++.h>
using namespace std;

using ll = long long;
const ll INF = LLONG_MAX;

int main() {
    int n, m;
    cin >> n >> m;  // vertices and edges

    vector<vector<pair<int, ll>>> graph(n);

    for (int i = 0; i < m; i++) {
        int u, v;
        ll w;
        cin >> u >> v >> w;

        // For a 0-indexed, undirected graph:
        graph[u].push_back({v, w});
        graph[v].push_back({u, w});

        // For a directed graph, remove the second push_back.
    }

    int source;
    cin >> source;

    vector<ll> dist(n, INF);
    priority_queue<pair<ll, int>,
                   vector<pair<ll, int>>,
                   greater<pair<ll, int>>> pq;

    dist[source] = 0;
    pq.push({0, source});

    while (!pq.empty()) {
        auto [currentDist, u] = pq.top();
        pq.pop();

        // Ignore an outdated queue entry.
        if (currentDist != dist[u]) continue;

        for (auto [v, weight] : graph[u]) {
            if (dist[u] + weight < dist[v]) {
                dist[v] = dist[u] + weight;
                pq.push({dist[v], v});
            }
        }
    }

    for (int v = 0; v < n; v++) {
        if (dist[v] == INF)
            cout << v << ": unreachable\n";
        else
            cout << v << ": " << dist[v] << '\n';
    }
}
```

`dist[v]` is the shortest distance from `source` to vertex `v`. If it remains `INF`, that vertex cannot be reached from the source.

The algorithm runs in **O((n + m) log n)** with an adjacency list and a priority queue. Dijkstra does **not** work correctly with negative edge weights.

# why does it run in log

The **`log`** comes from the priority queue, which is usually implemented as a binary heap. A heap with \(k\) items has about \(\log_2 k\) levels, so adding an item (`push`) or removing the smallest item (`pop`) takes \(O(\log k)\).

In Dijkstra:

- Each edge is checked when its vertex is processed, for \(O(m)\) edge checks.
- Successful distance updates add entries to the queue. With the usual “lazy” priority queue shown above, there can be up to \(O(m)\) entries, so there are \(O(m)\) pushes and pops.

That gives a precise bound of **\(O((n+m)\log m)\)** for this implementation. It’s commonly written as **\(O((n+m)\log n)\)**, or **\(O(m\log n)\)** for a connected graph, especially when the graph is simple (no parallel edges). The `log` reflects the cost of maintaining the priority queue—not the cost of checking each edge.

# how many times will the loop run

The `while (!pq.empty())` loop runs **once per priority-queue entry popped**, not necessarily once per vertex.

- Each reachable vertex is processed with its current shortest distance at most once.
- Some vertices may also have **stale entries** popped, which are skipped by `if (currentDist != dist[u]) continue;`.
- With this implementation, there are at most about **one push per successful edge relaxation**, so the loop runs **O(m + 1)** times for a directed graph. For an undirected graph, each edge is stored twice, so it’s **O(m + 1)** up to that factor of two.

In practice, the exact count depends on the graph; it can be much less.