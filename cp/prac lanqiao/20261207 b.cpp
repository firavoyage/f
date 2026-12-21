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

n in e6.

n = a + b/c where a b c has exact 9 digits in total of 1 to 9

9! is acceptable. it's less than e8.
wait, you have to divide such perm into 3.
it's 8 * 7 / 2, still acceptable maybe.

but im not quite familiar w "next perm".



for each i in 1, n - 1, rem = n - i.
if i already invalid break,
for factor in 1, inf, if digit count exceeds break.
otherwise check whether digit cound valid (exact 9 in total),
and check the presense of each digit

digit count is floor(log10(n)) + 1

for time,
you would fill 9 digits.
for small i (e.g. e0), rem is large, and number of loops
within 8 digits are negligible.
for large i (e.g. e8), you only fill 1 digit.
for medium i (e.g. e5), you fill 4 digits via step of rem.
well it can be...

rem might not be large for i = 1. like for n = 2, i = 1.
you have to construct a/b = rem = 1;
and you literally loop from rem * e7 to rem * (e8 - 1)
e8 total. acceptable?
n. you do not. it's (i * rem)/i, so i is atmost e4.

just proceed.



interesting, just 3 test cases.



editorial

algo tag: complete search

如果这道题去枚举 a，再去一个一个枚举 b，算出 c，最后再验证，会极其的麻烦。

我们不如这样想：将 a,b,c 中的所有数字连在一起，是不是就是一个 1 ~ 9 的全排列？

我们以样例为例：对于 82+ 
197
3546
​
  而言，这个全排列就是 823546197。这样，我们去枚举 1 ~ 9 的全排列会轻松许多，时间上也会快很多。

写代码时，可以选择手打深搜，也可以用一下 next_permutation 这个函数（非常的好用）。

> 如果这道题去枚举 a，再去一个一个枚举 b，算出 c，最后再验证，会极其的麻烦。

wait really?





*/

int digit_count(int n) {
  return floor(log10(n)) + 1;
}

void solve() {
  ri(n);

  int count = 0;

  // a + b/c
  each(a, 1, n - 1) {
    int a_ok = true;

    int t = a;
    seq(has_seen, 10);
    while (t > 0) {
      if (t % 10 == 0) {
        a_ok = false;
        break;
      }

      if (has_seen[t % 10]) {
        a_ok = false;
        break;
      }
      has_seen[t % 10] = true;
      t /= 10;
    }

    if (!a_ok) {
      continue;
    }

    int rem = n - a;

    each(factor, 1, inf) {
      int b = rem * factor, c = factor;

      int ndigit = digit_count(a) + digit_count(b) + digit_count(c);
      if (ndigit > 9) {
        break;
      }

      if (ndigit != 9) {
        continue;
      }

      bool ok = true;

      seq(has_seen, 10);

      int t;

      t = a;
      while (t > 0) {
        if (t % 10 == 0) {
          ok = false;
          break;
        }

        if (has_seen[t % 10]) {
          ok = false;
          break;
        }
        has_seen[t % 10] = true;
        t /= 10;
      }

      t = b;
      while (t > 0) {
        if (t % 10 == 0) {
          ok = false;
          break;
        }

        if (has_seen[t % 10]) {
          ok = false;
          break;
        }
        has_seen[t % 10] = true;
        t /= 10;
      }

      t = c;
      while (t > 0) {
        if (t % 10 == 0) {
          ok = false;
          break;
        }

        if (has_seen[t % 10]) {
          ok = false;
          break;
        }
        has_seen[t % 10] = true;
        t /= 10;
      }

      if (ok) {
        count += 1;
      }
    }
  }

  prn(count);
}

// for each i in 1, n - 1, rem = n - i.
// if i already invalid break,
// for factor in 1, inf, if digit count exceeds break.
// otherwise check whether digit cound valid (exact 9 in total),
// and check the presense of each digit
