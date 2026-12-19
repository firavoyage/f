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

n in e6, 5s

sim bubble sort
idk. maybe not.

i guess it's optimal to make 1 right, then 2 and 3.

every number has a delta then its expected place.
and when it moves left it makes those on its left better

then it's o(n). unlikely.

fastpass?

3 1 2
2 1 1
1: 1 step, 1 better
2: 1 step, 1 better

2 1 3
1 1 0
1: 1 step 1 better

idk, i wonder if it's sim



yeah, wa, tle.

upsolve.



wait ive misread the problem.
you can swap any two arbitrary...



heuristics.
you swap if doesnt work.
you expect accidental optimal anyway.



editorial

> 对重要结论的证明：我们发现这道题中不该在相应位置的位置，刚好形成了一个环，而且恰好每个环使用了 s−1 次边，交换了 s−1 次。时间复杂度是 O(N)。

*/

void solve() {
  ri(n);

  rseq(a, n);
  seq(loc, n);
  each(i, 1, n){
    int v = a[i];
    loc[v] = i;
  }

  int count = 0;
  each(i, 1, n){
    int v = a[i];

    if(v != i){
      int swapi = loc[i];
      int swapv = a[swapi];
      swap(a[i], a[swapi]);
      swap(loc[v], loc[swapv]);
      // info(i, v, swapi, swapv);

      count += 1;
    }
  }

  prn(count);
}
// void solve() {
//   ri(n);

//   // v in 1, n
//   // loc -> v
//   rseq(a, n);
//   // v -> location
//   seq(loc, n);
//   each(i, 1, n){
//     loc[a[i]] = i;
//   }
//   // prn_seq(loc, 1, n);

//   int count = 0;
//   each(i, 1, n){
//     while(loc[i] != i){
//       int prev = a[loc[i] - 1];
//       swap(a[loc[i]], a[loc[prev]]);
//       swap(loc[i], loc[prev]);
//       count += 1;
//     }
//   }

//   prn(count);
// }
