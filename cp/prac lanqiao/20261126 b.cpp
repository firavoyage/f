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
bool should_debug = false;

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

wa 20pt



still?



be clearer



still?!



it seems it only works for ninject = 1

*/

void solve() {
  ri(ns, ninject);

  rs(s, inject);

  sort(inject, 0, ninject - 1);

  info("s", s);
  info("inject", inject);

  int n = ns + ninject;

  char result[n + 5];
  // vector<char> result(n + 5);

  int si = 0, injecti = 0;

  each(i, 1, n){
    if(
      injecti > ninject - 1 ||
      injecti <= ninject - 1 && si <= ns - 1 && s[si] < inject[injecti]
    ){
      info(i, "si", si, s[si]);
      result[i] = s[si];
      si += 1;
    } else {
      info(i, "injecti", injecti, inject[injecti]);
      result[i] = inject[injecti];
      injecti += 1;
    }
  }

  each(i, 1, n){
    write(result[i]);
  }
}
// void solve() {
//   ri(ns, ninject);

//   rs(s, inject);

//   sort(inject, 0, ninject - 1);

//   info("s", s);
//   info("inject", inject);

//   int n = ns + ninject;

//   char result[n + 5];
//   // vector<char> result(n + 5);

//   int si = 0, injecti = 0;

//   each(i, 1, n){
//     if(
//       injecti > ninject - 1 ||
//       injecti <= ninject - 1 && si <= ns - 1 && s[si] < inject[injecti]
//     ){
//       info(i, "si", si, s[si]);
//       result[i] = s[si];
//       si += 1;
//     } else {
//       info(i, "injecti", injecti, inject[injecti]);
//       result[i] = inject[injecti];
//       injecti += 1;
//     }
//   }

//   each(i, 1, n){
//     write(result[i]);
//   }
// }
// void solve() {
//   ri(ns, ninject);

//   rs(s, inject);

//   sort(inject, 0, ninject - 1);

//   info("s", s);
//   info("inject", inject);

//   int n = ns + ninject;

//   char result[n + 5];
//   // vector<char> result(n + 5);

//   int si = 0, injecti = 0;

//   each(i, 1, n){
//     if(injecti > ninject - 1 || si <= ns - 1 && s[si] < inject[injecti]){
//       info(i, "si", si, s[si]);
//       result[i] = s[si];
//       si += 1;
//     } else {
//       info(i, "injecti", injecti, inject[injecti]);
//       result[i] = inject[injecti];
//       injecti += 1;
//     }
//   }

//   each(i, 1, n){
//     write(result[i]);
//   }
// }
// void solve() {
//   ri(ns, ninject);

//   rs(s, inject);

//   sort(inject, 0, ninject - 1);

//   int n = ns + ninject;

//   vector<char> result(n + 5);

//   int si = 0, injecti = 0;

//   each(i, 1, n){
//     if(injecti > ninject - 1 || s[si] < inject[injecti]){
//       result[i] = s[si];
//       si += 1;
//     } else {
//       result[i] = inject[injecti];
//       injecti += 1;
//     }
//   }

//   each(i, 1, n){
//     write(result[i]);
//   }
// }
