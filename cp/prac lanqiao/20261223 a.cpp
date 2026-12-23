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

F(float, min_) {
  float _ = inf;
  U(_ = (v < _) ? v : _);
  return _;
}
#define min min_
#define atmost min

F(float, max_) {
  float _ = -inf;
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

n in 5000, abs v in 2000, r in 20

n^2

distance - r1 - r2 atleast 0

maybe connect two way / 2



that's not correct. all must be connected.
and it might connect just 1 2 and 3 4.
certainly you dont have to connect rightward.
you may connect 1 2, 1 3, and 1 4.



dsu?
you iterate parts npart^2 and 
connect min.
until only one part.



yeah, dsu.
to connect you assign parrent
to find root you traverse and flatten parent

you sort all distance between two.
and connect if not already.

e6 would not mle i think. idk.



a variable declared with an auto type specifier cannot appear in its own initializerC/C++(1586)
long long find(long long i)



mle?!

fine. you need n - 1 edge atmost.
wait, what if n - 1 points are interconnected of d 0
and the n point is of high d.

that's 25e6. quite close.
and it's deliberately 512 instead of 256.


what if you toggle
- define int ll (define float double)
- reserve
- i j deduplicate

all on -> 288mb
clearly #3 must on.
what about reserve. you can turn if off! -> 386mb.
maybe it 3x (or 2x) reserved long before it could run out.
and maybe i would never have to reserve in cp.

no define int ll or define float double -> random wa.
no define int ll -> random wa. (why?)

maybe irrelevant.



submissions

it's not filtered by myself.
(even more, i have to manually fill in my username/id)

interesting, some use rust. and they can go w 1mb.



editorial

"min tree"?
same idea of dsu + sort.

ll isnt needed. but my template implicitly rely on ll somewhere.
e.g. inf = LL max, though i dont see it

seems there are a few ways to do "min tree"

"prim". "kruskal".



well seems it's just some graph optimization.
(drop some irrelevant edges)

*/

struct edge {
  int i;
  int j;
  float d;
};

struct dsu {
  vector<int> parent;
  vector<int> size;

  dsu(int n) : parent(n + 5), size(n + 5) {
    each(i, 1, n) {
      parent[i] = i;
      size[i] = 1;
    }
  }

  // find root of i, compact path alongside if needed
  auto find(int i) {
    if (parent[i] == i) {
      return i;
    }

    parent[i] = find(parent[i]);
    return parent[i];
  }

  // move elements of set of b to set of a
  auto unite(int a, int b) {
    int parent_a = find(a);
    int parent_b = find(b);

    if (size[parent_a] < size[parent_b]) {
      swap(parent_a, parent_b);
    }

    parent[parent_b] = parent_a;

    size[parent_a] += size[parent_b];
    size[parent_b] = 0;
  }

  auto is_united(int a, int b) { return find(a) == find(b); }
};

void solve() {
  setprecision(2);

  ri(n);
  
  vector<float> x(n + 5);
  vector<float> y(n + 5);
  vector<float> r(n + 5);

  each(i, 1, n){
    read(x[i], y[i], r[i]);
  }

  vector<edge> e;
  e.reserve((n + 5) * (n + 5));

  each(i, 1, n){
    each(j, i + 1, n){
      float dx = x[i] - x[j];
      float dy = y[i] - y[j];
      
      float d = atleast(sqrt(dx * dx + dy * dy) - r[i] - r[j], 0);

      edge ce;
      ce.i = i;
      ce.j = j;
      ce.d = d;

      e.push_back(ce);
    }
  }

  sort(e, 0, e.size() - 1, [&](edge a, edge b){
    return a.d < b.d;
  });

  dsu points(n);

  float sum = 0;
  each(ei, 0, e.size() - 1){
    auto [i, j, d] = e[ei];

    if(!points.is_united(i, j)){
      points.unite(i, j);
      
      sum += d;
    }
  }

  prn(sum);
}
// void solve() {
//   // vector<int> a(5);
//   // a.push_back(1);
//   // a.push_back(2);
//   // prn_seq(a, 1, 5);

//   setprecision(2);

//   ri(n);
  
//   vector<float> x(n + 5);
//   vector<float> y(n + 5);
//   vector<float> r(n + 5);

//   each(i, 1, n){
//     read(x[i], y[i], r[i]);
//   }

//   vector<edge> e;
//   // vector<edge> e(n * n);
//   // edge e[n + 5][n + 5];

//   each(i, 1, n){
//     each(j, 1, n){
//       if(i == j){
//         continue;
//       }

//       float dx = x[i] - x[j];
//       float dy = y[i] - y[j];
      
//       float d = atleast(sqrt(dx * dx + dy * dy) - r[i] - r[j], 0);

//       edge ce;
//       ce.i = i;
//       ce.j = j;
//       ce.d = d;

//       e.push_back(ce);
//     }
//   }

//   sort(e, 0, e.size() - 1, [&](edge a, edge b){
//     return a.d < b.d;
//   });

//   dsu points(n);

//   float sum = 0;
//   each(ei, 0, e.size() - 1){
//     auto [i, j, d] = e[ei];

//     if(!points.is_united(i, j)){
//       points.unite(i, j);
      
//       sum += d;
//     }
//   }

//   prn(sum);
// }
// void solve() {
//   setprecision(2);

//   ri(n);
  
//   vector<float> x(n + 5);
//   vector<float> y(n + 5);
//   vector<float> r(n + 5);

//   float sum = 0;

//   each(i, 1, n){
//     read(x[i], y[i], r[i]);
//   }

//   each(i, 1, n){
//     // min distance - r1 - r2
//     float md = 1e5;

//     each(j, 1, n){
//       if(i == j){
//         continue;
//       }

//       float dx = x[i] - x[j];
//       float dy = y[i] - y[j];
      
//       float d = atleast(sqrt(dx * dx + dy * dy) - r[i] - r[j], 0);

//       info(i, j, d);

//       md = min(md, d);
//     }

//     info(i, md);

//     sum += md;
//   }

//   prn(sum);
//   // prn(sum / 2);
// }
