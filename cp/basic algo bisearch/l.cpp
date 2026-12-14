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

ambiguous.
does "multiples" include exact x?



wa 30% ?!

fine, not output issue.



unlikely range issue either. wait...

n, k, x in e9

l, r must be within 1, 2 * e9 - 1



wa 30%

idk



ah, maybe you could not guarantee l = x * 2.



greedy. math shortcut.



wa 85%?!



wtf.

*/

void solve() {
  ri(n, len, x);

  int l, r, last;
  l = x * 1, r = l + len - 1;

  last = x * (n);

  if(last <= r && last + x > r){
    prn(l, r);
    return;
  }
  
  l = 1, r = l + len - 1;

  last = x * (n);

  if(last <= r && last + x > r){
    prn(l, r);
    return;
  }
  
  write(nil);
}
// void solve() {
//   ri(n, len, x);

//   int l, r, last;
//   l = x * 2, r = l + len - 1;

//   last = x * (2 + n - 1);

//   if(last <= r && last + x > r && r <= 2e9 - 1){
//     prn(l, r);
//     return;
//   }
  
//   l = x * 2 + 1, r = l + len - 1;

//   last = x * (2 + n);

//   if(last <= r && last + x > r && r <= 2e9 - 1){
//     prn(l, r);
//     return;
//   }
  
//   write(nil);
// }
// void solve() {
//   // int a = 2e9;
//   // info(a);

//   ri(n, len, x);

//   // l = x * 2, r = l + len - 1
//   // n multiples of x within
//   // i.e. x * (2 + n - 1)
//   int l = x * 2, r = l + len - 1;

//   int last = x * (2 + n - 1);

//   if(last <= r && last + x > r && r <= 2e9 - 1){
//     prn(l, r);
//   } else {
//     write(nil);
//   }
// }
// void solve() {
//   ri(n, len, x);

//   // l = x * 2, r = l + len - 1
//   // n multiples of x within
//   // i.e. x * (2 + n - 1)
//   int l = x * 2, r = l + len - 1;

//   int last = x * (2 + n - 1);

//   if(last <= r && last + x > r){
//     prn(l, r);
//   } else {
//     write(nil);
//   }
// }
// void solve() {
//   ri(n, len, x);

//   // l = x * 2, r = l + len - 1
//   // n multiples of x within
//   // i.e. x * (2 + n - 1)
//   int l = x * 2, r = l + len - 1;

//   int last = x * (2 + n - 1);

//   if(last <= r && last + x > r){
//     prn(l, r);
//   } else {
//     prn(nil);
//   }
// }
