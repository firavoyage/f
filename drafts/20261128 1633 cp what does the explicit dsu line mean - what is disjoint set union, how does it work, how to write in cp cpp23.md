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

# can you use struct instead of class

Yes. In C++, `struct` members are `public` by default, so you can write the DSU like this:

```cpp
#include <bits/stdc++.h>
using namespace std;

struct DSU {
    vector<int> parent;
    vector<int> sz;
    int components;

    explicit DSU(int n) : parent(n), sz(n, 1), components(n) {
        iota(parent.begin(), parent.end(), 0);
    }

    int find(int x) {
        if (parent[x] != x) {
            parent[x] = find(parent[x]); // Path compression
        }
        return parent[x];
    }

    // Returns true if a merge happened.
    bool unite(int a, int b) {
        a = find(a);
        b = find(b);

        if (a == b) {
            return false;
        }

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

Usage is the same:

```cpp
DSU dsu(5);
dsu.unite(0, 1);

cout << dsu.same(0, 1) << '\n'; // 1 (true)
```

# what does the explicit dsu line mean

`explicit` tells C++ **not to use this constructor for automatic conversions**.

```cpp
explicit DSU(int n) : parent(n), sz(n, 1), components(n) { ... }
```

It means you should create a DSU directly:

```cpp
DSU dsu(5);    // OK
DSU dsu{5};    // OK
```

But this implicit conversion is disallowed:

```cpp
DSU dsu = 5;   // Error because the constructor is explicit
```

Without `explicit`, C++ could treat an integer as a `DSU` in some contexts by calling `DSU(5)` automatically. Here, `explicit` helps prevent accidental conversions.

# what is components for, what does it mean

`components` stores the **number of separate sets** currently in the DSU.

When you create `DSU dsu(n)`, each element starts in its own set, so there are `n` components:

```cpp
explicit DSU(int n) : parent(n), sz(n, 1), components(n) {
    iota(parent.begin(), parent.end(), 0);
}
```

Whenever `unite(a, b)` successfully merges two different sets, the number of components decreases by one:

```cpp
--components;
```

If `a` and `b` are already in the same set, nothing merges, so `components` stays the same.

For example, with five elements:

```text
Initially:       {0} {1} {2} {3} {4}   components = 5
unite(0, 1):     {0,1} {2} {3} {4}     components = 4
unite(1, 2):     {0,1,2} {3} {4}       components = 3
unite(0, 2):     no change              components = 3
```

You can get the current count with:

```cpp
dsu.count_components();
```

# when do you need components

You need `components` when you want to quickly know how many separate sets (connected components) remain.

For example, if you process graph edges with DSU, it can tell you how many connected groups the graph has:

```cpp
DSU dsu(n);

for (auto [u, v] : edges) {
    dsu.unite(u, v);
}

cout << dsu.count_components() << '\n';
```

It’s also useful for checking whether all vertices are connected:

```cpp
if (dsu.count_components() == 1) {
    cout << "Connected\n";
}
```

If your problem only asks whether two elements are connected, or asks you to merge sets, you don’t need `components`. You can omit it and the `count_components()` method.