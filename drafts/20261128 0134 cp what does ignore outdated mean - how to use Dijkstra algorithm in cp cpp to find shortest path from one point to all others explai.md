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

# what does ignore outdated mean

When a vertex gets a shorter distance, Dijkstra pushes a **new entry** into the priority queue. The older entry stays there, but its distance is no longer the best known one.

For example, suppose the queue contains `(10, A)`, then a better route to `A` is found with distance `6`. The queue now contains both `(10, A)` and `(6, A)`. After `(6, A)` is processed, `(10, A)` may eventually be popped. This check skips it:

```cpp
if (currentDist != dist[u]) continue;
```

It avoids processing `A` again using an outdated distance. This is a common way to use C++’s `priority_queue`, which doesn’t support updating an entry already inside it.