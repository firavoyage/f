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

c i = 3i + 1

h i = sigma c j for j in 0, i - 1

n



c i = 1 + 2 + ... + i = (i+1)i/2
s i = sigma c j for j in 1 to i
= 1/2 * (1 * 2 + 2 * 3 + 3 * 4 + ... i * (i + 1))

wait, i dont have to...



just bisearch 20230610



wa?

read 6 expected 4 l1c1



editorial

ah it's introductory,
because you only need the last result so
a basic loop would suffice

*/

auto prefix_sum(auto&& a, int l, int r) {
  seq(sum_a, r);

  each(i, l, r) {
    if (i == l) {
      sum_a[i] = a[i];
    } else {
      sum_a[i] = sum_a[i - 1] + a[i];
    }
  }

  return sum_a;
}

// max index satisfying value <= target in an ascending sequence
// l - 1 if such index doesnt exist
int bisearch(auto&& a, int l, int r, int target) {
  if (!(a[l] <= target)) {
    return l - 1;
  }

  int mid, mid_value;

  while (l < r) {
    // ceil(avg(l, r))
    mid = (l + r + 1) / 2;
    assert(mid != l);

    mid_value = a[mid];

    if (mid_value <= target) {
      l = mid;
    }
    if (mid_value > target) {
      r = mid - 1;
    }
  }
  assert(l == r);

  return l;
}

void solve() {
  int n = 10000;

  seq(a, n);
  seq(s, n);
  
  each(i, 1, n){
    a[i] = (i + 1) * i / 2;
  }

  s = prefix_sum(a, 1, n);

  // prn_seq(s, 1, n);
  // info(bisearch(a, 1, n, 20230610));
  // prn(a[6360]);
  // prn(a[6361]);

  // prn_seq(s, 1, 10);
  prn(bisearch(s, 1, n, 20230610));
}
// void solve() {
//   int n = 10000;

//   seq(a, n);
//   seq(s, n);
  
//   each(i, 1, n){
//     a[i] = (i + 1) * i / 2;
//   }

//   s = prefix_sum(a, 1, n);

//   // prn_seq(s, 1, n);
//   // info(bisearch(a, 1, n, 20230610));
//   // prn(a[6360]);
//   // prn(a[6361]);

//   prn(bisearch(a, 1, n, 20230610));
// }
