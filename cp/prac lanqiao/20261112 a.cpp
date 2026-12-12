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

#define rseq(a, l, r) \
  seq(a, r);          \
  read_seq(a, l, r);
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

n in e7

24 ->
0_ (5)
+ 2_ = f(4) = 2
-> 7

2024 ->
0___ (5^3 = 125)
f(2024 - 2000) = f(24) = 7
-> 150

why

1 3 5 7 9
0 2 4 6 8

2024 = f(1 ~ 1999) + f(2000 ~ 2024) = f(1 ~ 1999) + 0

1 3 5 7 9 (0)
0 2 4 6 8



(you may think like "discuss..., calc and discuss fixed", same)

# no highest digit available for _
2024 =
calc ____ = 1 * 5^3
calc 2___ = 0 # 0 is highest digit, try -1
calc 20__ # 0 already invalid
calc 202_ # 0 already invalid
+
# 0 on odd digit (but not first digit, since 0 is a number)
calc 0__ # 5^2


4 3 2 1
2024 =
____ +
2___ +
20__ +
202_ +
2024

n in 1, e7

for each digit 0 to 4,
check all higher digits, if existing, are correct
possible variation =
v/2 for odd digit (excluding v)
(v+1)/2 for even digit
* 5^i

plus cases for 0 on odd digit.
for i in 3...digit, odd
pow 5^(i-1)

*/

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
#define pow pow_

void solve() {
  ri(n);

  seq(a, 7);
  // digit from last
  int digit = 0;

  while (n > 0) {
    digit += 1;
    a[digit] = n % 10;
    n /= 10;
  }

  // info(pow(5, -1));

  int sum = 0;

  each(i, 0, digit) {
    // check higher fixed digits
    bool ok = true;

    each(j, i + 1, digit) {
      int v = a[j];
      if (j % 2 != v % 2) {
        ok = false;
      }
    }

    // count
    int c;
    int v = a[i];
    if (i % 2 == 1) {
      c = v / 2 * pow(5, i - 1) * ok;
    } else {
      c = (v + 1) / 2 * pow(5, i - 1) * ok;
    }

    // info(i, c, v, ok);

    sum += c;
  }

  each(i, 3, digit) {
    if (i % 2 != 1) {
      continue;
    }

    sum += pow(5, i - 1);
  }

  prn(sum);
}
