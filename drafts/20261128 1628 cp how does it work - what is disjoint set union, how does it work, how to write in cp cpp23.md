# what is disjoint set union, how does it work, how to write in cp cpp23

## What is DSU?

**Disjoint Set Union (DSU)**, also called **Union-Find**, maintains a collection of **disjoint sets**—sets that do not overlap.

It supports two main operations:

- **`find(x)`**: returns the representative (root) of the set containing `x`.
- **`unite(a, b)`**: merges the sets containing `a` and `b`.

A common extra operation is:

- **`same(a, b)`**: checks whether `a` and `b` are in the same set.

DSU is useful for problems involving connectivity, such as Kruskal’s minimum spanning tree algorithm or tracking connected components as edges are added.

## How it works

Each set is represented as a tree. The root is the set’s representative, and each element stores a pointer to its parent.

Two optimizations make DSU extremely fast:

1. **Path compression:** `find` makes nodes on the search path point directly to the root.
2. **Union by size:** when merging two sets, attach the smaller tree under the larger one.

With both optimizations, operations take **amortized O(α(n))**, where α is the inverse Ackermann function. In practice, it is effectively constant time.

## C++23 implementation

```cpp
#include <bits/stdc++.h>
using namespace std;

class DSU {
private:
    vector<int> parent;
    vector<int> sz;
    int components;

public:
    explicit DSU(int n) : parent(n), sz(n, 1), components(n) {
        iota(parent.begin(), parent.end(), 0);
    }

    // Return the representative of x's set.
    int find(int x) {
        if (parent[x] != x) {
            parent[x] = find(parent[x]); // Path compression
        }
        return parent[x];
    }

    // Merge the sets containing a and b.
    // Returns true if the sets were different and a merge happened.
    bool unite(int a, int b) {
        a = find(a);
        b = find(b);

        if (a == b) {
            return false;
        }

        // Union by size: keep the larger set as the root.
        if (sz[a] < sz[b]) {
            swap(a, b);
        }

        parent[b] = a;
        sz[a] += sz[b];
        --components;
        return true;
    }

    bool same(int a, int b) {
        return find(a) == find(b);
    }

    int component_size(int x) {
        return sz[find(x)];
    }

    int count_components() const {
        return components;
    }
};
```

The elements are numbered from `0` to `n - 1`.

## Example

```cpp
int main() {
    DSU dsu(5); // Elements: 0, 1, 2, 3, 4

    dsu.unite(0, 1);
    dsu.unite(1, 2);

    cout << dsu.same(0, 2) << '\n'; // 1 (true)
    cout << dsu.same(0, 3) << '\n'; // 0 (false)

    cout << dsu.component_size(1) << '\n'; // 3
    cout << dsu.count_components() << '\n'; // 3

    dsu.unite(3, 4);
    cout << dsu.count_components() << '\n'; // 2
}
```

A useful detail: `unite(a, b)` returns `false` if `a` and `b` were already in the same set. This is handy in Kruskal’s algorithm, where an edge should be used only if it joins two different components.

# how does it work

DSU stores each set as a **tree**. Every element has a `parent` entry:

- If `parent[x] == x`, then `x` is the tree’s **root**.
- That root represents the whole set.

For example, suppose the elements are `0` through `4`. Initially, each is its own set:

```text
parent: [0, 1, 2, 3, 4]
```

### `unite(a, b)`: merge two sets

To merge `0` and `1`, DSU first finds their roots. Both are their own roots, so it makes one root a child of the other:

```text
0
└── 1
```

Now `0` and `1` belong to the same set. If we then call `unite(1, 2)`, DSU finds that `1`’s root is `0`, and attaches `2` to that set:

```text
0
├── 1
└── 2
```

The actual root chosen does not matter; it is just a representative for the set.

### `find(x)`: find the set’s representative

Starting at `x`, follow parent links until reaching a node that is its own parent. That node is the root.

For example, if the links are:

```text
0 ← 1 ← 2
```

then `find(2)` follows `2 → 1 → 0` and returns `0`.

**Path compression** speeds up later lookups: while `find` walks to the root, it updates the nodes it visited to point directly to that root. Afterward, the links might be:

```text
0 ← 1
↑
2
```

### Why union by size?

When combining two sets, attach the smaller tree under the larger one. This keeps trees shallow, so `find` needs to follow fewer links.

Together, **path compression** and **union by size** make DSU operations extremely fast—amortized `O(α(n))`, effectively constant time in practice.