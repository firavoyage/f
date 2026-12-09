#include <bits/stdc++.h>

using namespace std;

#define repeat(n) for (int _ = 0; _ < n; _ += 1)

// closed interval
#define each(i, a, b) for (int i = a; i <= b; i += 1)
#define reveach(i, b, a) \
  for (int i = b; i >= a; i -= 1)

#define int long long
#define float double
#define seq(a, n) vector<int> a(n + 5)

using dict = unordered_map<int, int>;
using max_queue = priority_queue<int>;
using min_queue =
    priority_queue<int, vector<int>, greater<int>>;

#define D(key_type, type, a) \
  unordered_map<key_type, type> a;
#define V(type, a, n) vector<type> a(n + 5);

#define readint(...) \
  int __VA_ARGS__;   \
  read(__VA_ARGS__);
#define readfloat(...) \
  float __VA_ARGS__;   \
  read(__VA_ARGS__);
#define readstr(...)  \
  string __VA_ARGS__; \
  read(__VA_ARGS__);
#define readchar(...) \
  char __VA_ARGS__;   \
  read(__VA_ARGS__);

#define readseq(a, l, r) \
  seq(a, r);             \
  read_vec(a, l, r);
#define readcharseq(a, l, r) \
  char a[r + 5];             \
  each(i, l, r) {            \
    read(a[i]);              \
  }
#define readintseq(n, a) \
  readint(n);            \
  readseq(a, 1, n);

int modulo = 1e9 + 7;
int nil = -1;
int inf = LLONG_MAX;

int has_implemented = true;
#define todo assert(has_implemented == false);

// utils

#define F(name)         \
  template <class... T> \
  void name(T&&... v)

#define TF(type, name)         \
  template <class... T> \
  type name(T&&... v)

// unpack
#define U(op) int _U[] = {0, (op, 0)...};

F(read){U(cin >> v)}

#define read_vec(a, l, r) \
  each(i, l, r) {         \
    read(a[i]);           \
  }

F(readline) {
  cin >> ws;  // ignore any trailing whitespace
  U(getline(cin, v));
}

F(write) {
  U(cout << v);
}

F(pr) {
  U(write(v, ' '));
}

F(prn) {
  U(pr(v));
  write('\n');
}

#define prn_vec(a, l, r) each(i, l, r) { pr(a[i]); } write('\n');

#define print prn

// debug

#define info(...)             \
  if (should_debug) {         \
    prn("info", __VA_ARGS__); \
  }

void force_tle() {
  while (true) {
  }
}

void force_re() {
  assert(false);
}

void force_mle() {
  vector<vector<int>> leak;
  while (true) {
    leak.push_back(vector<int>(1000000, 42));
  }
}

void force_wa() {
  cout << "wrong answer";
  exit(0);
}

// std

#define parse_int stoi
#define parse_float stod

// iterables

// auto sort_arr(auto&& a, auto l, auto r) {
//   sort((a) + (l), (a) + (r) + 1);
// }

// auto sort_arr(auto&& a, auto l, auto r, auto cmp) {
//   sort((a) + (l), (a) + (r) + 1, cmp);
// }

// auto sort_vec(auto&& a, auto l, auto r) {
//   sort(a.begin() + (l), a.begin() + (r) + 1);
// }

// auto sort_vec(auto&& a, auto l, auto r, auto cmp) {
//   sort(a.begin() + (l), a.begin() + (r) + 1, cmp);
// }

// #define sort sort_vec

// string

// string format_float(int number, int precision) {
//   char buf[64];
//   snprintf(buf, sizeof(buf), "%.*f", (precision),
//            (double)(number));
//   return string(buf);
// }

// math

int pow_(int base, int exp, int mod = modulo) {
  int res = 1;
  base %= mod;

  while (exp > 0) {
    if (exp & 1) {  // exp % 2 == 1
      res = res * base % mod;
    }
    base = base * base % mod;
    exp >>= 1;  // exp /= 2;
  }
  return res;
}

int mod_inverse(int n, int mod = modulo) {
  return pow_(n, mod - 2, mod);
}

// auto min_seq(auto&& a, int l, int r) {
//   auto _ = a[l];
//   each(i, l, r) {
//     if (a[i] < _) {
//       _ = a[i];
//     }
//   }
//   return _;
// }

TF(int, min_){
  int _ = inf;
  U(_ = (v < _) ? v : _);
  return _;
}

// auto max_seq(auto&& a, int l, int r) {
//   auto _ = a[l];
//   each(i, l, r) {
//     if (a[i] < _) {
//       _ = a[i];
//     }
//   }
//   return _;
// }

TF(int, max_){
  int _ = -inf;
  U(_ = (v < _) ? v : _);
  return _;
}

// fix

#define truediv(a, b) (float(a) / (b))
#define floor(x) (int)floor(x)
#define ceil(x) (int)ceil(x)
#define pow pow_
#define min min_
#define max max_

void solve();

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



*/

void solve() {
  prn(1, 2, "foo");
}
