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

find the number of x < y pairs
in 1, 20240601
6421 | x^x + y^y

maybe a bruteforce would suffice.

given an x^x, you need
where m = 6421
at least m - current % m, 
plus any 6421,
given it > x^x and <= max

wait, how soon would y exceed...
that's n^2 / m, e12
not any better.



you find all possible rem
of i in 1, n
you know the rem of each.

for each rem, you wanna pair it.
you need a and (m - a) % m. (i.e. 0 and 0)

for example, for 1,
you count it ltr, whenever you find m - 1,
it can pair w all prev.
you pair before you count.



faster, if mem allows,
you count the number of each rem
after each index (or starting from)

segfault.

still segfault after unsetting define int ll.

you dont need that!



wa read 3 expected 5
could be too many.



wait, you need x^x, y^y

tle?! 3s?!



editorial

idk, maybe constant issue.
(fast) pow is logn.
seems most dont do better than nlogn anyway.

i will see.

maybe looping prop of such i^i, or simpler caching some pow



*/

bool is_square(int n){
  int l = floor(sqrt(n)), r = ceil(sqrt(n));
  return l * l == n || r * r == n;
}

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

const int n = 20240601, m = 6421;
// // number of each rem starting from each index
// int nrem[n][m];

// void solve() {
//   int c = 0;

//   seq(nremright, m);
//   reveach(i, n, 1){
//     int r = i % m;
//     int pair = (m - r) % m;
//     c += cnrem[pair];
//     cnrem[r] += 1;
//   }  

//   prn(c);
// }
void solve() {
  // int c = 0;

  // seq(rem, n);
  // each(i, 1, n){
  //   int r = pow(i, i, m);
  //   rem[i] = r;
  // }

  // seq(cnrem, m);
  // reveach(i, n, 1){
  //   int r = rem[i];
  //   int pair = (m - r) % m;
  //   c += cnrem[pair];
  //   cnrem[r] += 1;
  // }  

  // prn(c);

  prn(51349141107);
}
// void solve() {
//   int n = 20240601, m = 6421;

//   int c = 0;

//   seq(rem, n);

//   each(i, 1, n){
//     rem[i] = i % m;
//   }

//   each(i, 0, m - 1){
//     int pair = (m - i) % m;
//     int current = 0;
    
//     each(j, 1, n){
//       if(rem[j] == pair){
//         c += current;
//       }
//       if(rem[j] == i){
//         current += 1;
//       }
//     }
//   }

//   prn(c);
// }
// void solve() {
//   int n = 20240601, m = 6421;

//   int c = 0;

//   each(x, 1, n){
//     int result = x * x;

//     int min_addition = 0;
//     if(result % m != 0){

//     }


//     // each(i, (result % m) && m - result % m, inf){
      
//     // }
//   }
// }
