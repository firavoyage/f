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

what does it mean


2 3 + 1 - means
2 + 3 - 1 = 4

nadd, nsub in 0, e5, v in e9

3 + 2 - 1
sort, apply all sub
and sum



yellow?



wa 30pt.

but really what does suffix exp mean?



upsolve.



4 + 6 * 7 - 10 is written as
4 6 7 * + 10 -

dont quite get it.

just upsolve.



fine
observing op tricks you can just sub one.
really they should explain.



weird.

*/

auto sum_seq(auto&& a, int l, int r) {
  int sum = 0;
  each(i, l, r) {
    sum += a[i];
  }

  return sum;
}

void solve() {
  ri(nadd, nsub);
  int n = nadd + nsub + 1;
  rseq(a, n);

  sort(a, 1, n);

  int sum = 0;
  if (nsub != 0) {
    each(i, 1, n) {
      sum += abs(a[i]);
    }
    sum += a[n] - a[1] - abs(a[n]) - abs(a[1]);
  } else {
    each(i, 1, n) {
      sum += a[i];
    }
  }

  prn(sum);
}
// void solve() {
//   ri(nadd, nsub);
//   int n = nadd + nsub + 1;
//   rseq(a, n);

//   sort(a, 1, n);

//   int sum = 0;
//   each(i, 1, n){
//     sum += abs(a[i]);
//   }

//   sum += a[n] - a[1] - abs(a[n]) - abs(a[1]);

//   prn(sum);
// }
// void solve() {
//   ri(nadd, nsub);
//   int n = nadd + nsub + 1;
//   rseq(a, n);

//   sort(a, 1, n);

//   each(i, 1, nsub){
//     a[i] = -a[i];
//   }

//   prn(sum_seq(a, 1, n));
// }
