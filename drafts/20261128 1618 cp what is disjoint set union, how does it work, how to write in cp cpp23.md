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

# compare struct and class

In C++, `struct` and `class` are almost identical. Both can have data members, functions, constructors, inheritance, templates, and access control.

The main difference is the **default access level**:

| Feature | `struct` | `class` |
|---|---|---|
| Default member access | `public` | `private` |
| Default inheritance access | `public` | `private` |

```cpp
struct A {
    int value; // public by default
};

class B {
    int value; // private by default
};
```

You can explicitly set access in either one:

```cpp
struct C {
private:
    int value;

public:
    int get_value() const {
        return value;
    }
};

class D {
public:
    int value;
};
```

So your DSU works as a `struct` because its members are public by default. A common convention is to use `struct` for simple data-oriented types and `class` when you want to hide implementation details—but that’s a style choice, not a strict rule.