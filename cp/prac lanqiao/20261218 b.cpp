#include <bits/stdc++.h>
using namespace std;
#define int long long
#define float double

int modulo = LLONG_MAX;
// int modulo = 1e9 + 7;
int nil = -1;
int inf = LLONG_MAX;

#define repeat(n) for (int _ = 0; _ < n; _ += 1)
#define each(i, a, b) for (int i = a; i <= b; i += 1)
#define reveach(i, b, a) for (int i = b; i >= a; i -= 1)

#define vec(type, a, n) vector<type> a(n + 5)
#define seq(a, n) vec(int, a, n)
#define dict unordered_map<int, int>
#define maxq priority_queue<int>
#define minq priority_queue<int, vector<int>, greater<int>>

#define F(type, name)   \
  template <class... T> \
  type name(T&&... v)
#define VF(name) F(void, name)

#define U(op) int _U[] = {0, (op, 0)...};

// fix

#define truediv(a, b) (float(a) / (b))
#define floor(x) (int)floor(x)
#define ceil(x) (int)ceil(x)

#define setprecision(p) write(fixed, setprecision(p));

// utils

#define ri(...)    \
  int __VA_ARGS__; \
  read(__VA_ARGS__);
#define rf(...)      \
  float __VA_ARGS__; \
  read(__VA_ARGS__);
#define rs(...)       \
  string __VA_ARGS__; \
  read(__VA_ARGS__);
#define rc(...)     \
  char __VA_ARGS__; \
  read(__VA_ARGS__);

#define rseq(a, n) \
  seq(a, n);          \
  read_seq(a, 1, n);
#define riseq(n, a) \
  ri(n);       \
  rseq(a, 1, n);

#define read_seq(a, l, r) \
  each(i, l, r) {         \
    read(a[i]);           \
  }

VF(read){U(cin >> v)}

VF(readline) {
  cin >> ws;
  U(getline(cin, v));
}

VF(write) {
  U(cout << v);
}

VF(pr) {
  U(write(v, ' '));
}

VF(prn) {
  U(pr(v));
  write('\n');
}

#define prn_seq(a, l, r) \
  each(i, l, r) {        \
    pr(a[i]);            \
  }                      \
  write('\n');

#define print prn

// debug

int has_implemented = true;
#define todo assert(has_implemented == false);

#define info(...)             \
  if (should_debug) {         \
    prn("info", __VA_ARGS__); \
  }

// math

F(int, min_) {
  int _ = inf;
  U(_ = (v < _) ? v : _);
  return _;
}
#define min min_

F(int, max_) {
  int _ = -inf;
  U(_ = (v > _) ? v : _);
  return _;
}
#define max max_

auto min_seq(auto&& a, int l, int r) {
  auto _ = a[l];
  each(i, l, r) {
    if (a[i] < _) {
      _ = a[i];
    }
  }
  return _;
}

auto max_seq(auto&& a, int l, int r) {
  auto _ = a[l];
  each(i, l, r) {
    if (a[i] > _) {
      _ = a[i];
    }
  }
  return _;
}

void solve();

// iterables

auto sort_arr(auto&& a, auto l, auto r) {
  sort((a) + (l), (a) + (r) + 1);
}

auto sort_arr(auto&& a, auto l, auto r, auto cmp) {
  sort((a) + (l), (a) + (r) + 1, cmp);
}

auto sort_vec(auto&& a, auto l, auto r) {
  sort(a.begin() + (l), a.begin() + (r) + 1);
}

auto sort_vec(auto&& a, auto l, auto r, auto cmp) {
  sort(a.begin() + (l), a.begin() + (r) + 1, cmp);
}

#define sort sort_vec

// entry

bool is_single_task = true;
bool should_debug = true;

signed main() {
  ios_base::sync_with_stdio(false);
  cin.tie(nullptr);

  int t = 1;

  if (!is_single_task) {
    read(t);
  }
  repeat(t) {
    solve();
  }
}

// solution

/*

n in e5, 1 <= cost <= req <= 1000

sort and greedy?

by req?
10 5
7 1
take 10, you need at least 12.
take 7, you need at least 11.

10 1
7 5
10 first -> 10
7 first -> 15

by cost?
7 1
10 5

10 1
7 5
y maybe

3 1
10 5
3 first -> 11
10 first -> 10
not really

to take,
you need max(req, cost + take next)



e5 implies a simple sort. maybe delta.
10 5 = 5
7 1 = 6 f

10 1 = 9 f
7 5 = 2

3 1 = 2
10 5 = 5 f

y, max delta?

max req a, cost a + max (req b, cost b)
= max req a, cost a + req b

min
max req a, cost a + req b
max req b, cost b + req a
=
min
max c a + d a, c a + c b + d b
max c b + d b, c b + c a + d a
=
min
max c a + d a, c a + c b + d b
max c b + d b, c a + c b + d a

when da >= db
=
min
max c a + d a, c a + c b + d b
c a + c b + d a
=
max c a + d a, c a + c b + d b

that's it.

for three or more, it's just higher cb.
but it's irrelevant.

so we have the order.

res = max 
  ra
  ca + max 
    rb
    cb + max
      rc
      ...

we may go rtl
every step, we take max ri, ri + res[i + 1]
where res[n + 1] = 0



我们先来考虑第一个问题：假设任务次序已经确认，该如何求解所需的最小能量？

很明显，假设能量 x 可以完成所有任务，那么能量大于 x 时一定可以。假设能量 y 不能完成所有任务，那么小于 x 时一定也不可以。举有单调性，可以使用二分求解。

insane

不对吧，
感谢指正



假设任务的顺序已经确定，容易得到答案为  
i=1
max
n
​
 {sy 
i−1
​
 +x 
i
​
 }，其中 sy 
k
​
 = 
i=1
∑
k
​
 y 
i
​
  为 y 的前缀和。特别地，规定 sy 
0
​
 =0。只需要确定任务的最优顺序即可得到答案。

我们断言将所有任务按照 x−y 降序排序一定不劣。下面给出证明：

wtf

*/

struct item {
  int r;
  int c;
};

void solve() {
  ri(n);

  vector<item> a(n + 5);
  each(i, 1, n){
    read(a[i].r, a[i].c);
  }

  sort(a, 1, n, [&](item a, item b){
    return a.r - a.c > b.r - b.c;
  });

  seq(result, n);
  reveach(i, n, 1){
    result[i] = max(a[i].r, a[i].c + result[i + 1]);
  }

  prn(result[1]);
}
