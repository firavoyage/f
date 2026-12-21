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

n in e5, v in 0, e8.



all must be grouped.
2gmin <= gmax

min and max are symmetric. let's think in max for min.
as humans.

let's say it can form at least one group.
every number must exist in some group.
to separate some number as min in a group,
at least 2min must exist in the group.

only numbers in the strict frist half
could be min in optimal eventual groups.
it's much easier to group as (1, 16), (2, 32)
than (1, 2), (16, 32)

7, 8, 9, 16 must be grouped together.

it's also easier to group as (1, 16), (2, 32)
than (1, 32), (2, 16).

a b c | e f g h
(a b c | e f g)

for each, you bisearch the min index on the right >= 2v
pair a b is always bad.
bcfgh can form better than cefgh.

you can always push into some formed group.
pushing wouldnt change min as you process a <= b <= c in order
and it would only increase max.

if a pairs g, bc could never pair ef.
i.e. f < 2a <= g, 2a <= 2b <= 2c

so,
for each, 
if h doesnt work (or if last pick = h),
you output the current count.
a is not special.
you bisearch in
l = last pick + 1 ?? e, r = h for min >= 2v
you simply update lastpick and inc count.

ls le rs re work for n >= 2

if it doesnt work l inc. rightward, floor.



editorial

why so many "banned" on luogu?

two pointers?!

so they exactly think in reverse.
> find max index on left that 2v <= a[r] for reveach r
specifically, they move one by one.
well, it's not any faster than bisearch.
but since it decreases steadily, bounded, acceptable.

and i think like
> find min index on right that 2v <= a[r] for each v



why so many orz on every ans?
kids?



interesting, a bisearch approach tries to search c
where first and last c should work



lots of java editorials on lq problems...



*/

void solve() {
  riseq(n, a);
  sort(a, 1, n);

  if(n <= 1){
    prn(0);
    return;
  }

  int c = 0;
  int ls = 1, le = n/2, rs = n/2 + 1, re = n;
  
  int last = le;
  each(i, ls, le){
    int v = a[i];
    if(!(2 * v <= a[re]) || last == re){
      prn(c);
      return;
    }

    int l = last + 1, r = re;
    while(l != r){
      int m = (l + r) / 2;
      if(!(2 * v <= a[m])){
        l = m + 1;
      } else {
        r = m;
      }
    }
    last = l;

    c += 1;
  }

  prn(c);
}
