#include <bits/stdc++.h>
using namespace std;
#define int long long
#define float double

// int modulo = LLONG_MAX;
int modulo = 1e9 + 7;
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

n in e7.



only three cases

.
.

. .
.

.
. .

for 3, 1, it must take a "two" block to fill.

for each index, consider fit, top (overflow), bottom (overflow).
for fit, it's fit[i - 1] + top[i - 2] + bottom[i - 2]
for top, it's fit[i - 1] + bottom[i - 1]
for bottom, it's fit[i - 1] + top[i - 1]

addition is mod safe.

for fit, it's
fit[i - 2] + fit[i - 1] + top[i - 2] + bottom[i - 2]
you can actually inject two flat.



wa mle

yeah you have to mod

idk if there are some data structure 
to just keep last k in a vector



editorial

counter intuitive

#include <stdio.h>
const int mod = 1e9+7,N = 1e7;
int main()
{
    int f[N]={0,1,2,5};
    int n;
    scanf("%d",&n);
    for(int i=4;i<=n;++i)
        f[i] = (2*f[i-1]%mod+f[i-3]%mod)%mod;
    printf("%d",f[n]);
    return 0;
}

unnecessary complexity.



well, no one uses my approach.
interesting.

*/

void solve() {
  ri(n);

  // state on i = 0
  int ppfit = 0, pptop = 0, ppbottom = 0, 
  pfit = 0, ptop = 0, pbottom = 0, 
  fit = 1, top = 0, bottom = 0;
  
  each(i, 1, n){
    ppfit = pfit;
    pptop = ptop;
    ppbottom = pbottom;
    pfit = fit;
    ptop = top;
    pbottom = bottom;

    fit = pfit + ppfit + pptop + ppbottom;
    top = pfit + pbottom;
    bottom = pfit + ptop;

    fit %= modulo;
    top %= modulo;
    bottom %= modulo;

    info(i, fit, top, bottom);
  }

  prn(fit);
}
// void solve() {
//   ri(n);

//   seq(fit, n);
//   seq(top, n);
//   seq(bottom, n);

//   fit[0] = 1;

//   each(i, 1, n){
//     if(i == 1){
//       fit[i] = fit[i - 1];
//     } else {
//       fit[i] = fit[i - 1] + fit[i - 2] + top[i - 2] + bottom[i - 2];
//     }
//     top[i] = fit[i - 1] + bottom[i - 1];
//     bottom[i] = fit[i - 1] + top[i - 1];
//   }

//   each(i, 0, n){
//     info(i, fit[i], top[i], bottom[i]);
//   }

//   prn(fit[n]);
// }
