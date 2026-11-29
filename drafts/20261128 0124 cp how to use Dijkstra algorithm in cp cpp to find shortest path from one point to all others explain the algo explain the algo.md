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

# explain the algo

Dijkstra’s algorithm repeatedly visits the **closest vertex it knows about** and uses it to improve the distance estimates for its neighbors.

### Core idea

Keep a distance for every vertex:

- `dist[source] = 0`
- All other distances start as infinity, meaning “not known yet.”

Then use a **min-priority queue** to always pick the vertex with the smallest currently known distance.

### Step by step

Suppose the graph has these weighted edges:

```text
A --4-- B
|       |
1       2
|       |
C --5-- D
```

Start from `A`:

1. Set `dist[A] = 0`; all others are infinity.
2. Visit `A`. Its neighbors are:
   - `B`: distance `0 + 4 = 4`
   - `C`: distance `0 + 1 = 1`
3. The priority queue now has `C` at distance 1 and `B` at distance 4. Visit `C` first because it is closer.
4. From `C`, the route to `D` has distance `1 + 5 = 6`. Set `dist[D] = 6`.
5. Next visit `B`, at distance 4. From `B`, the route to `D` is `4 + 2 = 6`. This ties the existing distance, so there is no improvement.
6. Visit `D`. The distances are now finalized.

So the shortest distances from `A` are:

```text
A: 0
B: 4
C: 1
D: 6
```

### What “relaxing” an edge means

For an edge from `u` to `v` with weight `w`, check whether going through `u` gives a shorter route to `v`:

```cpp
if (dist[u] + w < dist[v]) {
    dist[v] = dist[u] + w;
}
```

If it does, update `dist[v]` and add the new distance to the priority queue.

### Why the priority queue works

It lets the algorithm process the currently closest unprocessed vertex first. With **non-negative edge weights**, once that closest vertex is selected, no later route can make its distance smaller. That’s why Dijkstra’s method is correct.

The queue may contain older distances for a vertex after its distance is improved. The check below skips those outdated entries:

```cpp
if (currentDist != dist[u]) continue;
```

Dijkstra’s algorithm requires all edge weights to be non-negative.

# explain the algo

Dijkstra finds the shortest distance from one starting vertex to every other vertex.

Think of each vertex as having a **best distance found so far**. Initially, only the start is known:

- Start vertex: distance `0`
- Every other vertex: distance `infinity`

Then repeat:

1. Pick the unprocessed vertex with the smallest known distance.
2. Look at each of its neighbors.
3. Ask: “Would reaching this neighbor through the current vertex be shorter?”
4. If yes, update that neighbor’s distance.
5. Continue until there are no more reachable vertices to process.

### Example

Edges:

```text
A --4-- B
|       |
1       2
|       |
C --5-- D
```

Starting at `A`:

- Initially: `A=0`, `B=∞`, `C=∞`, `D=∞`
- Process `A`: update `B=4`, `C=1`
- Process `C` next, because `1` is the smallest: update `D=1+5=6`
- Process `B`: the route to `D` through `B` is `4+2=6`, so `D` stays `6`
- Process `D`; there are no shorter routes to update

Final distances from `A`:

```text
A = 0
B = 4
C = 1
D = 6
```

The update step is often called **relaxing an edge**. For an edge from `u` to `v` with weight `w`, compare:

```text
dist[u] + w
```

with the current `dist[v]`. If the new route is smaller, replace `dist[v]`.

A min-priority queue makes it efficient to choose the vertex with the smallest known distance. Dijkstra works only when edge weights are **non-negative**.