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

#define rseq(a, l, r) \
  seq(a, r);          \
  read_seq(a, l, r);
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

bool is_single_task = false;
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

1 1 1 -> 0 1 2

1 1 1 1 1 -> -1 0 1 2 3

1 1 1 2 -> 0 1 2 3

1 1 1 2 2 -> 0 1 2 ? -> -1 0 1 3 4

1 1 1 2 2 2 -> 0 1 2 ? -> -1 ...



you can not iterate k by 1. it's o n if all same.

can i say it's iff a -> [a, a + 2k]. no.

1 1 1 1 -> -1 0 1 2 | 0 1 2 3



sort.
bisearch k (just take 0 to n),
greedy. make every number min.
if max >= last break
try max(min, last + 1)

if doesnt work, k is too small.
otherwise, constraint r = k.

*/

// max index satisfying value <= target in an ascending sequence
// l - 1 if such index doesnt exist
auto binary_search(auto&& a, int l, int r, int target) {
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
  riseq(n, a);

  sort(a, 1, n);

  int k;
  int l = 0, r = n;

  // guaranteed exist in [0, n]
  while(l < r){
    int m = floor(truediv(l + r, 2));
    info(l, r, m);

    // if does work, r = m, otherwise l = m + 1
    bool does_work = true;
    int last = -inf;
    each(i, 1, n){
      // current max, current min
      int cmax = a[i] + m, cmin = a[i] - m;
      // int cmax = a[i] + k, cmin = a[i] - k;
      if(cmax <= last){
        does_work = false;
        break;
      }

      last = max(cmin, last + 1);
      info(i, last);
    }

    if(does_work){
      r = m;
    } else {
      l = m + 1;
    }
  }
  // l == r
  k = l;

  prn(k);
}
