#include <bits/stdc++.h>
using namespace std;
#define int long long
#define float double

int modulo = 1e9 + 7;
int nil = -1;
int inf = LLONG_MAX;

#define repeat(n) for (int _ = 0; _ < n; _ += 1)
#define each(i, a, b) for (int i = a; i <= b; i += 1)
#define reveach(i, b, a) for (int i = b; i >= a; i -= 1)

#define vec(type, a, n) vector<type> a(n + 5)
#define seq(a, n) vec(int, a, n)
#define dict unordered_map<int, int>
#define max_queue priority_queue<int>
#define min_queue priority_queue<int, vector<int>, greater<int>>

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

#define rseq(a, l, r) \
  seq(a, r);          \
  read_seq(a, l, r);
#define riseq(n, a) \
  readint(n);       \
  readseq(a, 1, n);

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
  U(_ = (v < _) ? v : _);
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
    if (a[i] < _) {
      _ = a[i];
    }
  }
  return _;
}

void solve();

// iterables

#define sort(a, l, r) sort(a.begin() + (l), a.begin() + (r) + 1);

// entry

bool is_single_task = false;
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

wow, t in e5, n in e9.



for 2, floor truediv is floordiv

a = (b + c) / 2 = b/2 + c/2
b = (a + c) / 2 = a/2 + c/2
c = (a + b) / 2 = a/2 + b/2

a = ((a + c) / 2 + (a + b) / 2) / 2
  = a/2 + b/4 + c/4
b = b/2 + a/4 + c/4
c = c/2 + a/4 + b/4

a = a/4 + b * 3/8 + c * 3/8
b = b/4 + a * 3/8 + c * 3/8
c = c/4 + a * 3/8 + b * 3/8

a = a * 3/8 + b * 5/16 + c * 5/16

a = a * 5/16 + b * 11/32 + c * 11/32

fibonacci?

a = a * 0/1 + b * 1/2 + c * 1/2
a = a * 1/2 + b * 1/4 + c * 1/4
a = a * 1/4 + b * 3/8 + c * 3/8
a = a * 3/8 + b * 5/16
a = a * 5/16 + b * 11/32
a = a * 11/32 + b * 21/64
a = a * 21/64 + b * 43/128

maybe not the case.

alternatively let's consider parity.

a b c odd -> 

let's take some samples

5 5 5 -> stable forever

10 20 30
25 20 15
17 20 22
21 19 18
18 19 20
19 19 18
18 18 19
18 18 18

it might not decrease fast enough.
but it would soon become stable, ~~or semistable~~.



fastpass?

*/

void solve() {
  ri(a, b, c, n);

  repeat(n){
    // new a
    int na = floor(truediv(b + c, 2));
    int nb = floor(truediv(a + c, 2));
    int nc = floor(truediv(a + b, 2));
    // int na = floor(truediv(b + c, 2));
    // int nb = floor(truediv(a + c, 2));
    // int nc = floor(truediv(a + b, 2));

    a = na;
    b = nb;
    c = nc;

    if(a == b && b == c){
      break;
    }
  }

  prn(a, b, c);
}
// void solve() {
//   ri(a, b, c, n);

//   repeat(n){
//     // new a
//     int na = floor(truediv(b + c, 2));
//     int nb = floor(truediv(a + c, 2));
//     int nc = floor(truediv(a + b, 2));

//     a = na;
//     b = nb;
//     c = nc;
//   }

//   prn(a, b, c);
// }
