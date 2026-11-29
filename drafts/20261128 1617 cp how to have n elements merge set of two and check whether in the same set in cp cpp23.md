# how to have n elements merge set of two and check whether in the same set in cp cpp23

Use a **Disjoint Set Union (DSU)**, also called **Union-Find**. It supports merging two sets and checking whether two elements belong to the same set, both in nearly constant amortized time.

```cpp
#include <iostream>
#include <numeric>
#include <vector>

class DSU {
    std::vector<int> parent;
    std::vector<int> size;

public:
    explicit DSU(int n) : parent(n), size(n, 1) {
        std::iota(parent.begin(), parent.end(), 0);
    }

    int find(int x) {
        if (parent[x] != x)
            parent[x] = find(parent[x]); // Path compression
        return parent[x];
    }

    // Merge the sets containing a and b.
    void unite(int a, int b) {
        a = find(a);
        b = find(b);

        if (a == b) return;

        if (size[a] < size[b])
            std::swap(a, b);

        parent[b] = a;
        size[a] += size[b];
    }

    // Check whether a and b are in the same set.
    bool same(int a, int b) {
        return find(a) == find(b);
    }
};

int main() {
    DSU dsu(5); // Elements 0 through 4

    dsu.unite(0, 1);
    dsu.unite(1, 2);

    std::cout << std::boolalpha << dsu.same(0, 2) << '\n'; // true
    std::cout << dsu.same(0, 3) << '\n';                 // false
}
```

`unite(a, b)` merges the sets containing `a` and `b`; `same(a, b)` checks whether they’re already in the same set. This implementation uses **path compression** and **union by size**, giving amortized `O(α(n))` time per operation, where `α` is the inverse Ackermann function.