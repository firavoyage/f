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

quite awkward problem desc



wa 25pt



n in e18.
max number of numbers you can take from seq 1 to n
that no pair would add to muliple of 2026

(1..1012) 1013 (1014..2025) -> 2026
(1..2025) 2026 (2027..4051) -> 4052
(1..3038) 3039 (3040..6077) -> 6078

you would take the larger part.

if you kill the lower part on the last one,
no prev would pair (1012, 2025 < 3038)

i think it's the last
where l = last multiple of 2026 within

what about n = 2000
you would not drop 1. maybe you drop none prematurely.
last multiple is 0.
within rem, maybe you take lower instead.
i.e. you take first 1013, and drop 1014..2000.

n = 4000.
within last = 2026
drop 1..1012, take 1013..2025, and 2026.
then you could not take 2027..4051 - 1012.
messy

what if you think in 3039?
n = 4000.
you try to drop 1..3038 and take 3040..4000.
it's safe. it's not optimal.
since 4001..6077 would not be paired anyway,
you may take some dropped.

n = 2000.
try to drop 1..1012 and take 1014..2025
you may say youve taken 1013..2025
instead of 1013..2000 and 1..(some lower)

n = 4000.
try to drop 1..3038 and take 3039..6077.

n = 2026. (expected 1014)
1013..2025, 2026

n = 2027. (expected 1015)
1..1013, 2026..2027

n = 3000.

(1..1012) 1013 (1014..2025) -> 2026
                  (1..2025) 2026 (2027..4051) -> 4052
                              (1..3038) 3039 (3040..6077) -> 6078

1..1013, 2026..3000

n = 4000

1..1013, 2026..3039
optimal.
(
max half within 1..1013, 1013..2025,
max half within 1013..2026, 2026..3038,
max half within 2026..3039, 3039..4000 (or 3039..4051)
)
(
max half within 1..1013, 1013..2026,
max half within 1013..2026, 2026..3039,
max half within 2026..3039, 3039..4052
and youve made it all.
)

it's clear now i think.

(1 1013) 2026
1013 (2026 3039)
(2026 3039) 4052
3039 (4052 5065)
(4052 5065) 6078
5065 (6078 7091)
(6078 7091) 8104
7091 (8104 9117)

(1 1013) 2026
(2026 3039) 4052
(4052 5065) 6078
(6078 7091) 8104
# (6078 7000) for 7000
# (6078 7091) for 8000
7091 (8104 9117)
# (8104 9000) for 9000
# (8104 9117) for 9200

1014 * (n / 2026)
+ atmost(n % 2026 + 1, 1013 + 1)
- 1 # you could not take 0



wa 30pt, > expected

1000 -> 1..1000 = 1000
2000 -> 1..1013
3000 -> 1..1013, 2026..3000

wait well you can absolutely pair
farther than 1013 adjacent



let's think in mod math.

you always pair a smaller one w a larger one.
for b in 1..1012, k in Z
k * 2026 + b can pair n * 2026 - b for all n >= k
for b = 1013, k in Z
k * 2026 + b can pair n * 2026 - b for all n > k
for b in 1014..2025 (or -b in 1..1012),
k * 2026 + b can pair n * 2026 - b for all n > k

-b is symmetric but awkward. let's say, wait...
for mod = 1013, k in Z
for b = 0,
k * 2026 + b can pair n * 2026 - b for all n > k
for b != 0, or b in 1..1012,
k * 2026 + b can pair n * 2026 - b for all n >= k
k * 2026 - b can pair n * 2026 + b for all n > k

for example, for x = 2026,
-1, 1, x - 1, x + 1, 2x - 1, 2x + 1...
you can take either all -1 or 1 variations within the chain.
since 0x -1 doesnt exist, seems always better to take 1.
and that's true for all b in 1..1012
(clearly 1014..2025 are included as neg in the chain)
for b = 0, for y = x / 2, that is
y, 2y, 3y, 4y, ... # 0 doesnt exist
# you can take at most y and 2y.
well, actually you may take all 2y, 4y, 6y onward since 0 doesnt...
n. 2y and 4y can pair.
so yes. you can take atmost y and 2y.

so for any given n, you take, where z = y - 1,
1..z, x + 1..z, 2x + 1..z, ..., (3x+1)...(3x + z atmost n)
plus y and 2y if possible.

# where q, r = (n - 1)//x
where q = n//x
i.e. q * z
# + if r != 0, (qx + z atmost n - (qx + 1) + 1)
+ (qx + z atmost n) - (qx + 1) + 1
+ n//y atmost 2



editorial

most use for loop wo knowing it's optimal to take first half
they almost always intuitively write >= 1013, >= 2026
wo atmost tricks

x = int(input())
print(x // 2026 * 1012 + min(1012, x % 2026) + (x >= 1013) + (x >= 2026))


*/

void solve() {
  ri(n);

  int x = 2026, y = x / 2, z = y - 1;
  int q = n / x;
  prn(q * z + (atmost(q * x + z, n) - (q * x + 1) + 1) + atmost(n / y, 2));

  // each(n, 1, 10000){
  //   if(n % 1000 == 0){
  //     info(n);
  //     prn(1014 * (n / 2026) + atmost(n % 2026 + 1, 1013 + 1) - 1);
  //   }
  // }
}
// void solve() {
//   ri(n);
//   prn(1014 * (n / 2026) + atmost(n % 2026 + 1, 1013 + 1) - 1);

//   // each(i, 0, 10){
//   //   prn(1013 * (i - 1), 1013 * i, 1013 * (i + 1));
//   //   // info(i, 1013 * i);
//   // }
// }
// void solve() {
//   ri(n);

//   prn(min(n, 1013));
// }
