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
#define U(op) int _[] = {0, (op, 0)...};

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

auto copy_vec(auto a) {
  return a;
}

#define copy copy_vec

// string

string format_float(int number, int precision) {
  char buf[64];
  snprintf(buf, sizeof(buf), "%.*f", (precision),
           (double)(number));
  return string(buf);
}

// math

#define truediv(a, b) (float(a) / (b))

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

int comb(int n, int r, int mod = modulo) {
  if (r < 0 || r > n) return 0;
  if (r == 0 || r == n) return 1;

  if (r > n - r) {
    r = n - r;
  }

  int result = 1;
  each(i, 1, r) {
    result =
        (result * (n - r + i) * mod_inverse(i, mod)) %
        mod;
  }
  return result;
}

int perm(int n, int r, int mod = modulo) {
  if (r < 0 || r > n) return 0;

  int result = 1;
  each(i, n, n - r + 1) {
    result = (result * i) % mod;
  }
  return result;
}

auto min_seq(auto&& a, auto l, auto r) {
  auto minimum = a[l];
  each(i, l, r) {
    if (a[i] < minimum) {
      minimum = a[i];
    }
  }
  return minimum;
}

TF(int, min_){
  int minimum = inf;
  U(minimum = (v < minimum) ? v : minimum);
  return minimum
}

#define max_seq(a, l, r) (auto _ = a[l], each(i, l, r) { if (a[i] > _) { _ = a[i]; }}, _)

TF(int, max_){
  int maximum = -inf;
  U(maximum = (v < maximum) ? v : maximum);
  return maximum
}

#define floor(x) (int)floor(x)
#define ceil(x) (int)ceil(x)

// fix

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
