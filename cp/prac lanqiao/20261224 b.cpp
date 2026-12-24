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

#define seq(a, n) vector<int> a(n + 5)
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
#define sqrt sqrtl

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
  seq(a, n);       \
  read_seq(a, 1, n);
#define riseq(n, a) \
  ri(n);            \
  rseq(a, n);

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
#define atmost min

F(int, max_) {
  int _ = -inf;
  U(_ = (v > _) ? v : _);
  return _;
}
#define max max_
#define atleast max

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

n in 10000

x1 y1 x2 y2 in 1, 10000



ive thought about rows, columns, or pixels.
i dont think it's feasible.
for example, a straight line on every odd column
when you think in rows.

ive thought about dividing into non overlapping rects
any given time. that's too complex to impl.

im thinking about intersections.
like inclusion exclusion.

i wonder if it's feasible.
intersections of intersections matter. and it would explode.

upsolve.
algo tags: segtree, scanning lines, "差分".

so they really think in pixels.
but, they only apply at last.
only care whether it's covered at least once.
rather than how many times.

specifically, they mark top left +1 and top right, bottom left -1.
(and bottom right -1)
and they chain top to bottom, ltr,
taking prev values of left, up, and left up, and itself.

> 此题为二维差分的模板

and seems it's guranteed x1 < x2, y1 < y2



<p><img src="https://oi-wiki.org/geometry/images/scanning.svg" alt="1"></p>

and you can really divide rects.
and you think in rows.
that's a bit complicated.



and you can really use 1d.
as long as you think in +1 -1.



yeah line scanning is more powerful and can work for x, y in e9.



前置
「二维前缀和」是什么？
其实就是前缀和放在了二维数组上（废话），也就是说，假设前缀和数组是 p，原数组是
a，那么有：

p
i,j
​
 =
x=1
∑
i
​

y=1
∑
j
​
 a
x,y
​

思路
~~明显扫描线。~~
我们不需要用到大炮打蚊子的做法，其实就是二维前缀和，然后把它差分看看格子是不是被涂色了。



terminated?

ah it's 1e4



tle?

wtf.

*/

const int maxn = 1e4;
// const int maxn = 1e5;

short a[maxn + 5][maxn + 5];

void solve() {
  // [y][x]
  // vector<vector<short>> a(maxn + 5, vector<short>(maxn + 5, 0));

  ri(n);
  repeat(n) {
    ri(x1, y1, x2, y2);

    // count area
    x2 -= 1;
    y2 -= 1;

    each(y, y1, y2) {
      a[y][x1] += 1;
      a[y][x2 + 1] -= 1;
      // a[y][x2] -= 1;
    }
  }

  int sum = 0;
  each(y, 0, maxn) {
    each(x, 0, maxn) {
      a[y][x] += x ? a[y][x - 1] : 0;
      // a[y][x] += x && a[y][x - 1];

      if(a[y][x]){
        sum += 1;
      }
    }
  }
  
  prn(sum);
}
// void solve() {
//   // [y][x]
//   vector<vector<short>> a(maxn + 5, vector<short>(maxn + 5, 0));

//   ri(n);
//   repeat(n) {
//     ri(x1, y1, x2, y2);

//     // count area
//     x2 -= 1;
//     y2 -= 1;

//     each(y, y1, y2) {
//       a[y][x1] += 1;
//       a[y][x2 + 1] -= 1;
//       // a[y][x2] -= 1;
//     }
//   }

//   int sum = 0;
//   each(y, 0, maxn) {
//     each(x, 0, maxn) {
//       a[y][x] += x ? a[y][x - 1] : 0;
//       // a[y][x] += x && a[y][x - 1];

//       if(a[y][x]){
//         sum += 1;
//       }
//     }
//   }
  
//   prn(sum);
// }
