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

noip 2001 p1



root in -100, 100
.00 precision
three roots guaranteed



2 wa
"too short"



given abs delta of two roots > 1



how edge can you go!



wait, a b c d in R?!



ac 100ms

*/

void solve() {
  setprecision(2);

  double a, b, c, d;
  read(a, b, c, d);
  auto f = [&](float x){
    return a * pow(x, 3) + b * pow(x, 2) + c * x + d;
  };

  float x = -100;

  float step = 0.0001;
  // float step = 0.000001;

  while(x <= 100){
    if(f(x) * f(x + step) < 0 || f(x) == 0){
      pr(x);
    }

    x += step;
  }
}
// void solve() {
//   setprecision(2);

//   int threshold = 0.0001;

//   ri(a, b, c, d);
//   auto f = [&](float x) { return a * pow(x, 3) + b * pow(x, 2) + c * x + d; };

//   float x = -100;

//   while (x <= 100) {
//     if(abs(f(x) - 0) < threshold ||
      
//     )


//     if ((f(x) * f(x + 0.01) < 0 || abs(f(x) - 0) < threshold) &&
//         abs(f(x + 0.01) - 0) >= threshold) {
//       info(f(x), f(x + 0.01), f(x) * f(x + 0.01), abs(f(x + 0.01) - 0), threshold);
//       pr(x);
//     }
//     x += 0.01;
//   }
// }
// void solve() {
//   setprecision(2);

//   int threshold = 0.0000001;

//   ri(a, b, c, d);
//   auto f = [&](float x){
//     return a * pow(x, 3) + b * pow(x, 2) + c * x + d;
//   };

//   float x = -100;

//   // info(f(-2), f(0), f(2));

//   while(x <= 100){
//     x += 0.001;

//     if(f(x) * f(x + 0.001) < 0 || abs(f(x) - 0) < threshold){
//       pr(x);
//     }
//   }
// }
// void solve() {
//   setprecision(2);

//   ri(a, b, c, d);
//   auto f = [&](float x){
//     return a * pow(x, 3) + b * pow(x, 2) + c * x + d;
//   };
//   // auto f = [&](int x){
//   //   return a * pow(x, 3) + b * pow(x, 2) + c * x + d;
//   // };

//   float x = -100;

//   // info(f(-2), f(0), f(2));

//   while(x <= 100){
//     x += 0.001;

//     if(f(x) * f(x + 0.001) < 0 || f(x) == 0){
//       // info(x, f(x), f(x + 0.001), f(x) * f(x + 0.001));
//       pr(x);
//     }
//     // if(f(x) <= 0 && f(x + 0.001) > 0){
//     //   pr(x);
//     // }
//   }
// }
