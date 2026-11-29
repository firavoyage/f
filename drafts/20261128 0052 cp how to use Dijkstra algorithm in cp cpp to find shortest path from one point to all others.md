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

# how to use syntax like nested vector vector pair and priority queue

Here’s what the nested `vector` and `priority_queue` declarations mean in the Dijkstra code.

## 1. Adjacency list

```cpp
vector<vector<pair<int, long long>>> graph(n);
```

Read it from the inside out:

- `pair<int, long long>` stores **one neighbor and the edge weight**.
  - `.first` is the neighbor vertex.
  - `.second` is the weight.
- `vector<pair<int, long long>>` stores all neighbors of **one vertex**.
- `vector<vector<pair<int, long long>>>` stores that neighbor list for **every vertex**.
- `(n)` creates the outer vector with `n` empty neighbor lists.

For an edge from `u` to `v` with weight `w`:

```cpp
graph[u].push_back({v, w});
```

For an undirected graph, add the reverse edge too:

```cpp
graph[v].push_back({u, w});
```

You can also write the pair explicitly:

```cpp
graph[u].push_back(make_pair(v, w));
```

To read the neighbors of `u`:

```cpp
for (auto edge : graph[u]) {
    int v = edge.first;
    long long weight = edge.second;
}
```

Or, with C++17 structured bindings:

```cpp
for (auto [v, weight] : graph[u]) {
    // use v and weight
}
```

## 2. Min-priority queue

The standard `priority_queue` is a **max-heap**. Dijkstra needs the smallest distance first, so use this declaration:

```cpp
priority_queue<
    pair<long long, int>,
    vector<pair<long long, int>>,
    greater<pair<long long, int>>
> pq;
```

Its three types are:

```cpp
priority_queue<element_type, underlying_container, comparison>
```

Here:

- `pair<long long, int>` stores `{distance, vertex}`.
- `vector<pair<long long, int>>` is the container used internally.
- `greater<...>` makes it a min-heap.

Push and access entries like this:

```cpp
pq.push({distance, vertex});

auto [distance, vertex] = pq.top();
pq.pop();
```

The pair is ordered first by distance, then by vertex if distances tie.

You can make the declaration easier to read with an alias:

```cpp
using State = pair<long long, int>;

priority_queue<State, vector<State>, greater<State>> pq;
```

Then use it as:

```cpp
pq.push({0, source});

auto [distance, vertex] = pq.top();
pq.pop();
```

# all syntax of priority queue in cp cpp23, examples

`std::priority_queue` is a **container adaptor**: it keeps elements ordered so you can quickly access the highest-priority element. It is available from `<queue>`.

## Basic syntax

```cpp
#include <queue>
#include <vector>
#include <functional>
using namespace std;

priority_queue<int> pq;
```

By default, it is a **max-heap**: the largest element is at the top.

```cpp
pq.push(4);
pq.push(10);
pq.push(2);

cout << pq.top();  // 10
pq.pop();          // removes 10
```

`pop()` removes the top element but **does not return it**. Read `top()` before calling `pop()`.

## Common operations

```cpp
pq.push(value);        // add a copy
pq.emplace(args...);   // construct an element in the queue
pq.top();              // access top element; does not remove it
pq.pop();              // remove top element; returns nothing
pq.empty();            // true if there are no elements
pq.size();             // number of elements
pq.swap(other);        // exchange contents with another compatible queue
```

There is no direct iteration, indexing, or arbitrary-element removal.

## Min-heap

Use `greater<T>` to put the smallest element at the top:

```cpp
priority_queue<int, vector<int>, greater<int>> minpq;

minpq.push(4);
minpq.push(10);
minpq.push(2);

cout << minpq.top();  // 2
```

The template parameters are:

```cpp
priority_queue<ElementType, UnderlyingContainer, Comparator>
```

For a min-heap of `int`:

```cpp
priority_queue<int, vector<int>, greater<int>> pq;
```

The underlying container is usually `vector<T>`. The comparator controls the heap ordering.

## Using pairs: common in Dijkstra

A pair is ordered first by `.first`, then by `.second` if the first values tie.

```cpp
using State = pair<long long, int>;  // {distance, vertex}

priority_queue<State, vector<State>, greater<State>> pq;

pq.push({0, 3});
pq.push({5, 1});
pq.push({2, 4});

auto [distance, vertex] = pq.top();  // distance = 0, vertex = 3
pq.pop();
```

For Dijkstra, `greater<State>` makes the smallest distance come out first:

```cpp
while (!pq.empty()) {
    auto [distance, vertex] = pq.top();
    pq.pop();

    // Process vertex
}
```

## Custom priority order

For more complicated rules, define a comparator. It should return `true` when its first argument should have **lower priority** than its second.

Example: prioritize the item with the smaller `priority` value:

```cpp
struct Item {
    int priority;
    string name;
};

struct CompareItem {
    bool operator()(const Item& a, const Item& b) const {
        return a.priority > b.priority; // smaller priority value comes first
    }
};

priority_queue<Item, vector<Item>, CompareItem> pq;

pq.push({5, "five"});
pq.push({2, "two"});
pq.push({8, "eight"});

cout << pq.top().name;  // "two"
```

With the default comparator, the largest element is on top. For a custom min-heap, the comparison commonly uses `>` as above.

## Initialize from existing values

You can build a queue from a range of iterators:

```cpp
vector<int> values = {4, 10, 2};

priority_queue<int> maxpq(values.begin(), values.end());
priority_queue<int, vector<int>, greater<int>> minpq(
    values.begin(), values.end()
);
```

Or move in a container:

```cpp
vector<int> values = {4, 10, 2};

priority_queue<int> pq(less<int>{}, move(values));
```

## C++23: `push_range`

C++23 adds `push_range`, which adds elements from a range. Compiler and standard-library support may vary.

```cpp
vector<int> values = {4, 10, 2};

priority_queue<int> pq;
pq.push_range(values);
```

Compile with C++23 enabled, for example:

```bash
g++ -std=c++23 main.cpp
```

## Important notes

- Default `priority_queue<T>` is a **max-heap**.
- Use `greater<T>` for a **min-heap**.
- `top()` only looks at the top element; `pop()` removes it.
- The queue does not support finding or changing an arbitrary element efficiently. In Dijkstra, the usual approach is to push improved distances and skip outdated entries when they are popped.

# what does cmp do by what it returns, why does it put larger first when you cmp a > b on sort

The key difference is: **`sort` uses the comparator to decide which element comes first; `priority_queue` uses it to maintain its heap, and exposes the top of that heap.**

### With `sort`

```cpp
sort(v.begin(), v.end(), [](int a, int b) {
    return a > b;
});
```

The comparator returning `true` means **“put `a` before `b`.”** So larger numbers come first: descending order.

### With `priority_queue`

```cpp
priority_queue<int, vector<int>, greater<int>> pq;
```

Here, `greater<int>` returns `true` when `a > b`. But that does **not** mean “put `a` at the top.” In a priority queue, the top is the element that comes **last** under the comparator’s ordering. So with `greater<int>`, the smallest number is at the top.

```cpp
pq.push(8);
pq.push(3);
pq.push(5);

cout << pq.top(); // 3
```

A useful way to think about the heap rule: if `cmp(parent, child)` is `true`, the child can be promoted above the parent.

| Declaration | Comparator | `top()` |
|---|---|---|
| `priority_queue<int> pq;` | `less<int>` by default | Largest |
| `priority_queue<int, vector<int>, greater<int>> pq;` | `greater<int>` | Smallest |

So `a > b` means **descending order in `sort`**, but using `greater` in a `priority_queue` makes it a **min-heap**. The same comparison is used differently by the two algorithms.

# what is a priority queue

A **priority queue** is a container where you can quickly access and remove the element with the **highest priority**.

Unlike a regular queue, which removes elements in the order they were added (FIFO), a priority queue removes elements according to their value or a comparison rule.

```cpp
priority_queue<int> pq;  // max-heap by default

pq.push(4);
pq.push(10);
pq.push(2);

cout << pq.top(); // 10: highest value
pq.pop();         // removes 10
cout << pq.top(); // 4
```

In C++, the usual operations are:

- `push(x)` — add an element
- `top()` — look at the highest-priority element
- `pop()` — remove that element
- `empty()` and `size()` — check the queue

A `priority_queue` is typically implemented as a **heap**. Adding or removing an element takes **O(log n)** time; looking at `top()` takes **O(1)**.

By default, the largest value has the highest priority. To make the smallest value come first, use a min-heap:

```cpp
priority_queue<int, vector<int>, greater<int>> pq;
```

That version is useful in Dijkstra’s algorithm, where you repeatedly want to process the vertex with the smallest known distance.

# what does the three params of pq mean

The full `priority_queue` syntax is:

```cpp
priority_queue<ElementType, ContainerType, Comparator> pq;
```

For example:

```cpp
priority_queue<int, vector<int>, greater<int>> pq;
```

The three parameters mean:

1. **`ElementType`** — what each item stores. Here, `int`.
2. **`ContainerType`** — the underlying container that holds the items. Usually `vector<ElementType>`.
3. **`Comparator`** — the ordering rule used by the heap.

With the default comparator, `less<int>`, the largest value is on top:

```cpp
priority_queue<int> maxpq; // same as priority_queue<int, vector<int>, less<int>>
```

Using `greater<int>` puts the smallest value on top:

```cpp
priority_queue<int, vector<int>, greater<int>> minpq;
```

For Dijkstra, a common choice stores `{distance, vertex}` pairs:

```cpp
using State = pair<long long, int>;

priority_queue<State, vector<State>, greater<State>> pq;
```

Here, `greater<State>` makes the pair with the smallest distance come out first. The container parameter is usually left as `vector`; you mainly change the comparator when you need a min-heap or a custom ordering.

# how does pq work

In C++, `priority_queue` is usually implemented as a **binary heap** stored in a `vector`. The heap keeps its highest-priority item at the top; it does not keep every item fully sorted.

For the default max-heap:

```cpp
priority_queue<int> pq;
```

the largest number is always at `top()`.

### What happens during operations

- **`push(x)`**: adds `x` at the end, then moves it upward until the heap rule is restored. This takes **O(log n)**.
- **`top()`**: reads the item at the top without removing it. This takes **O(1)**.
- **`pop()`**: removes the top, moves the last item to the top, then moves it downward to restore the heap. This takes **O(log n)**.

For a max-heap, each parent is at least as large as its children. The vector representation uses these index relationships:

```text
parent of i:      (i - 1) / 2
left child of i:  2 * i + 1
right child of i: 2 * i + 2
```

### Example

```cpp
priority_queue<int> pq;

pq.push(4);
pq.push(10);
pq.push(2);

cout << pq.top(); // 10
pq.pop();         // removes 10
cout << pq.top(); // 4
```

To get the smallest item first, use a min-heap:

```cpp
priority_queue<int, vector<int>, greater<int>> pq;
```

Now `top()` is the smallest value. For Dijkstra, this is commonly used with `{distance, vertex}` pairs so the vertex with the smallest current distance is processed first.