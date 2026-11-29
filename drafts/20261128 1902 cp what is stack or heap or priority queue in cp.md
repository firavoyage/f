# what is stack or heap or priority queue in cp

In **competitive programming (CP)**, these usually refer to data structures:

### Stack
A **last-in, first-out (LIFO)** structure: the most recently added item comes out first.

Example: putting plates on a pile—the top plate is removed first.

```cpp
stack<int> s;
s.push(10);
s.push(20);
cout << s.top(); // 20
s.pop();         // removes 20
```

Common uses: matching brackets, undoing steps, depth-first search, and next-greater-element problems.

### Heap
A **heap** is a tree-based data structure that quickly provides the largest or smallest item. It’s commonly used to implement a priority queue.

A **max-heap** keeps the largest item at the top; a **min-heap** keeps the smallest at the top.

### Priority queue
A structure where the item with the highest priority is removed first—not necessarily the item added most recently.

In C++, `priority_queue` is a max-heap by default:

```cpp
priority_queue<int> pq;
pq.push(10);
pq.push(30);
cout << pq.top(); // 30
pq.pop();
```

To make a min-heap:

```cpp
priority_queue<int, vector<int>, greater<int>> pq;
```

Typical operation costs for a heap-based priority queue:

- `top()`: **O(1)**
- `push()` and `pop()`: **O(log n)**

**In short:** a stack removes the newest item first; a priority queue removes the highest-priority item first; a heap is a common way to implement a priority queue.