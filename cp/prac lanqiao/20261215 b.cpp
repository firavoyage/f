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

n in e5, cost, training requirement in e6, batch cost in e10

every level, you either
upgrade manually for each not already sufficient
or upgrade in batch

you sort by req decreasing and prefix sum

for each level, you bisearch req to find last >= l
either take sum or take batch cost

e6 log e5

or maybe e6 + e5, simpler.
not really. levels are discrete (e10 in total).

*/

struct item
{
  int cost;
  int req;
};


void solve() {
  ri(n, batch_cost);
  vector<item> items(n + 5);

  each(i, 1, n){
    read(items[i].cost, items[i].req);
  }

  sort(items, 1, n, [&](item a, item b){
    return a.req > b.req;
  });

  seq(sum, n);

  each(i, 1, n){
    if(i == 1){
      sum[i] = items[i].cost;
    } else {
      sum[i] = items[i].cost + sum[i-1];
      // sum[i] = items[i].cost + items[i-1].cost;
    }
  }

  info("items");
  // each(i, 1, n){
  //   prn(items[i].cost, items[i].req);
  // }

  info("prefix sum");
  // each(i, 1, n){
  //   prn(sum[i]);
  // }

  int max_req = 1e6;

  int sum_cost = 0;

  each(level, 1, max_req){
    if(level > items[1].req){
      break;
    }

    // last index of req >= level
    int l = 1, r = n;
    while(l < r){
      // too low -> r = m - 1
      // r must dec, ceil
      int m = ceil(truediv(l + r, 2));

      if(items[m].req >= level){
        l = m;
      } else {
        r = m - 1;
      }
    }
    int last_index = l;

    info("level", level, "last_index", last_index)

    sum_cost += min(batch_cost, sum[last_index]);
  }

  prn(sum_cost);
}
