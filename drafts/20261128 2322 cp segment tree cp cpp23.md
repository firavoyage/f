# segment tree cp cpp23 struct

Here’s a reusable **sum segment tree** for C++23. It uses zero-based indices and half-open ranges `[l, r)`.

```cpp
#include <bits/stdc++.h>
using namespace std;

struct SegTree {
    using T = long long;

    int n;
    vector<T> tree;

    explicit SegTree(int n) : n(n), tree(2 * n, 0) {}

    explicit SegTree(const vector<T>& a) : n((int)a.size()), tree(2 * n) {
        copy(a.begin(), a.end(), tree.begin() + n);
        for (int i = n - 1; i > 0; --i) {
            tree[i] = tree[2 * i] + tree[2 * i + 1];
        }
    }

    // Set a[p] = value
    void set(int p, T value) {
        for (tree[p += n] = value; p > 1; p >>= 1) {
            tree[p >> 1] = tree[p] + tree[p ^ 1];
        }
    }

    // Sum over [l, r)
    T query(int l, int r) const {
        T left = 0, right = 0;

        for (l += n, r += n; l < r; l >>= 1, r >>= 1) {
            if (l & 1) left += tree[l++];
            if (r & 1) right = tree[--r] + right;
        }

        return left + right;
    }
};

// Example:
// vector<long long> a = {1, 2, 3, 4};
// SegTree st(a);
// st.set(1, 10);            // a[1] = 10
// cout << st.query(1, 4);   // sum of a[1..3]
```

For an empty range, such as `query(l, l)`, the result is `0`.

# how does it work

A segment tree stores summaries of ranges so it can answer range queries and apply updates in **O(log n)** time.

### How the storage works

For an array of length `n`, this implementation uses a flat vector of size `2 * n`:

- `tree[0]` is unused.
- `tree[n]` through `tree[2*n - 1]` hold the array elements.
- The other entries hold sums of groups of elements.
- For a node at index `i`, its children are `2*i` and `2*i + 1`.

For example, with `{1, 2, 3, 4}`, the leaves are placed at indices `4` through `7`:

```text
Index:  1   2   3   4   5   6   7
Value: 10   3   7   1   2   3   4
```

`tree[2]` is `1 + 2`, `tree[3]` is `3 + 4`, and `tree[1]` is the total sum.

### Building the tree

The constructor copies the input values into the leaf section, then works backward to calculate each parent:

```cpp
tree[i] = tree[2 * i] + tree[2 * i + 1];
```

Each parent stores the sum of its two children.

### Querying a range

`query(l, r)` returns the sum over **`[l, r)`**: it includes index `l` and excludes index `r`.

For example:

```cpp
st.query(1, 3); // sum of elements at indices 1 and 2
```

The method moves `l` and `r` up through the tree. Whenever a whole stored segment fits inside the requested range, it adds that segment’s sum to an accumulator. It uses separate left and right accumulators so segments are collected correctly.

### Updating a value

`set(p, value)` changes the leaf for index `p`, then walks upward and recalculates each parent sum. Only the nodes along that leaf’s path need updating.

### Complexity

- Build: **O(n)**
- Range sum query: **O(log n)**
- Point update: **O(log n)**

The constructor taking just `n` creates a tree of `n` zeroes. Both constructors expect valid indices and ranges.

# example

Suppose the array is:

```text
index:  0  1  2  3
value:  1  2  3  4
```

Build and query it like this:

```cpp
vector<long long> a = {1, 2, 3, 4};
SegTree st(a);

cout << st.query(1, 3) << '\n'; // 2 + 3 = 5

st.set(1, 10);                 // Change index 1 from 2 to 10

cout << st.query(1, 3) << '\n'; // 10 + 3 = 13
cout << st.query(0, 4) << '\n'; // 1 + 10 + 3 + 4 = 18
```

`query(1, 3)` means **indices 1 and 2**: the range is `[1, 3)`, so the right endpoint is excluded.

Internally, the tree stores the values at its leaves and sums in parent nodes:

```text
                 10             total sum
              /      \
             3        7         sums: 1+2, 3+4
           /  \      /  \
          1    2    3    4       array values
```

When you call `set(1, 10)`, it changes the leaf from `2` to `10`, then recalculates the sums above it:

```text
                 18
              /      \
            11        7
           /  \      /  \
          1   10    3    4
```

Queries and updates take **O(log n)** time.

# explain the algo in detail

A segment tree stores values for ranges of the array. This version uses an **iterative layout**: leaves hold the original elements, and parent nodes hold sums of groups of elements.

Use this array as an example:

```text
index:  0  1  2  3
value:  1  2  3  4
```

## 1. How the tree is stored

For `n = 4`, the vector has `2 * n` entries. Index `0` is unused; the array values are stored starting at index `n`:

```text
tree index:  1   2   3   4   5   6   7
tree value: 10   3   7   1   2   3   4
```

- Indices `4`–`7` are the original values: `1, 2, 3, 4`.
- `tree[2] = tree[4] + tree[5] = 1 + 2 = 3`.
- `tree[3] = tree[6] + tree[7] = 3 + 4 = 7`.
- `tree[1] = tree[2] + tree[3] = 3 + 7 = 10`.

So the tree represents:

```text
                 10
              /      \
             3        7
           /  \      /  \
          1    2    3    4
```

The diagram shows the range represented by each parent: for example, node `2` holds the sum of array indices `0` and `1`.

## 2. Building the tree

The constructor first copies the array into the leaf positions, then calculates parent sums from right to left:

```cpp
copy(a.begin(), a.end(), tree.begin() + n);

for (int i = n - 1; i > 0; --i) {
    tree[i] = tree[2 * i] + tree[2 * i + 1];
}
```

Each node is computed from its children. This takes **O(n)** time.

## 3. Querying a range

The query function uses a **half-open range** `[l, r)`: it includes `l` but excludes `r`.

```cpp
st.query(1, 3);
```

This asks for indices `1` and `2`, so the answer should be `2 + 3 = 5`.

The query starts at the leaves corresponding to the range:

```text
l = 1 + n = 5
r = 3 + n = 7
```

It then moves upward through the tree. Whenever a complete stored segment belongs to the query, it adds that node’s sum to the result.

| Step | `l` | `r` | What gets added |
|---|---:|---:|---|
| Start | 5 | 7 | — |
| Check boundaries | 5 | 7 | `tree[5] = 2` and `tree[6] = 3` |
| Move up | 3 | 3 | Range is finished |

The result is `2 + 3 = 5`.

The relevant code is:

```cpp
if (l & 1) left += tree[l++];
if (r & 1) right = tree[--r] + right;
l >>= 1;
r >>= 1;
```

- If `l` is odd, its node is a complete segment at the left edge, so it can be added immediately.
- If `r` is odd, the node just before `r` is a complete segment at the right edge, so it can be added.
- Then both boundaries move to their parents by dividing by two.

The loop repeats until the entire range has been covered. The two accumulators collect the selected segments; for sums, they are combined at the end:

```cpp
return left + right;
```

A full-range query, `st.query(0, 4)`, returns `10`, the root’s total sum.

## 4. Updating a value

To set index `1` to `10`:

```cpp
st.set(1, 10);
```

The leaf for index `1` is at `1 + n = 5`. The update changes that leaf, then recomputes its parents:

```text
Before: tree[5] = 2
After:  tree[5] = 10

tree[2] = tree[4] + tree[5] = 1 + 10 = 11
tree[1] = tree[2] + tree[3] = 11 + 7 = 18
```

The tree now represents:

```text
                 18
              /      \
            11        7
           /  \      /  \
          1   10    3    4
```

Only the updated leaf and its ancestors need recalculating, so an update takes **O(log n)** time. A range query also takes **O(log n)** time.

# why does it work

It works because every range can be split into a small number of **complete segments already stored in the tree**. The query collects those segments without skipping or counting anything twice.

### Why a query returns the right answer

Think of `l` and `r` as the boundaries of the part of the tree we have not processed yet. Initially, for `query(1, 3)` with `n = 4`:

```text
Requested array range: [1, 3) = elements 1 and 2
Tree positions:         l = 1 + 4 = 5, r = 3 + 4 = 7
```

At each level, the algorithm checks the boundaries:

```cpp
if (l & 1) left += tree[l++];
if (r & 1) right = tree[--r] + right;
l >>= 1;
r >>= 1;
```

- If `l` is odd, its node is a complete segment at the left edge of the requested range. The algorithm adds it and moves `l` past it.
- If `r` is odd, the node just before `r` is a complete segment at the right edge. The algorithm adds it and moves `r` before it.
- Then both boundaries move up to their parents.

For our example, both boundaries are odd, so it collects:

```text
tree[5] = 2
tree[6] = 3
```

The boundaries meet, meaning the range is fully covered. The answer is `2 + 3 = 5`.

The key idea: each collected node represents a whole segment that lies inside the requested range, and together the collected segments cover the range exactly once.

### Why building works

Each parent stores the sum of its children:

```cpp
tree[i] = tree[2 * i] + tree[2 * i + 1];
```

The leaves contain the original values, so parents contain sums of those values. Repeating this up to the root builds summaries for larger groups.

### Why updates work

Changing one array element changes only the tree nodes whose segments include that element: its leaf and its ancestors. Recalculating those sums from their children restores the same rule throughout the affected path.

For sums, a query and an update each take **O(log n)** time because the tree has about `log₂(n)` levels.

# segment tree cp cpp23 struct no bitwise op add comments in code

```cpp
#include <algorithm>
#include <vector>

struct SegTree {
    using T = long long;

    int n;
    std::vector<T> tree;

    // Build a segment tree from the input array.
    // This tree uses zero-based indices and half-open ranges [left, right).
    explicit SegTree(const std::vector<T>& values)
        : n(static_cast<int>(values.size())),
          tree(4 * std::max(1, n), 0) {
        if (n > 0) {
            build(1, 0, n, values);
        }
    }

    // Set the value at index pos.
    void update(int pos, T value) {
        update(1, 0, n, pos, value);
    }

    // Return the sum of values in [left, right).
    T query(int left, int right) const {
        if (left == right) {
            return 0;
        }
        return query(1, 0, n, left, right);
    }

private:
    // Build the node covering [left, right).
    void build(int node, int left, int right,
               const std::vector<T>& values) {
        // A range of length one is a leaf containing one array value.
        if (right - left == 1) {
            tree[node] = values[left];
            return;
        }

        int middle = left + (right - left) / 2;

        // Build the two child ranges.
        build(node * 2, left, middle, values);
        build(node * 2 + 1, middle, right, values);

        // The parent stores the sum of its children.
        tree[node] = tree[node * 2] + tree[node * 2 + 1];
    }

    // Update one array position and recalculate sums on its path to the root.
    void update(int node, int left, int right, int pos, T value) {
        if (right - left == 1) {
            tree[node] = value;
            return;
        }

        int middle = left + (right - left) / 2;

        if (pos < middle) {
            update(node * 2, left, middle, pos, value);
        } else {
            update(node * 2 + 1, middle, right, pos, value);
        }

        tree[node] = tree[node * 2] + tree[node * 2 + 1];
    }

    // Return the sum for the requested range [queryLeft, queryRight).
    T query(int node, int left, int right,
            int queryLeft, int queryRight) const {
        // The current node's range exactly matches the requested range.
        if (queryLeft <= left && right <= queryRight) {
            return tree[node];
        }

        int middle = left + (right - left) / 2;

        // The requested range lies entirely in the left child.
        if (queryRight <= middle) {
            return query(node * 2, left, middle, queryLeft, queryRight);
        }

        // The requested range lies entirely in the right child.
        if (queryLeft >= middle) {
            return query(node * 2 + 1, middle, right,
                         queryLeft, queryRight);
        }

        // The requested range crosses the middle, so combine both parts.
        return query(node * 2, left, middle, queryLeft, queryRight)
             + query(node * 2 + 1, middle, right, queryLeft, queryRight);
    }
};

// Example:
// std::vector<long long> a = {1, 2, 3, 4};
// SegTree st(a);
//
// st.query(1, 3);  // Returns 5: values at indices 1 and 2.
// st.update(1, 10); // Sets index 1 to 10.
// st.query(1, 3);  // Returns 13.
```