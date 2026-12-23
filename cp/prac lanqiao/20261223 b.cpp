#include <bits/stdc++.h>
using namespace std;
#define int long long
#define float double

// int modulo = LLONG_MAX;
int modulo = 100000007;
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

n in 1000, abs sum in e9, dadd dsub in 1, e6.
doesnt have to be alternate.

sum = a[1] * n + d[1] * (n - 1) + d[2] * (n - 2)...
where a[1] is arbitrary and d must be either dadd or dsub
quite small n.

a[1] is arbitrary!
so 2^(n-1) as long as dividable by n

n | s - d[1] * (n - 1) - d[2] * (n - 2) - ... - d[n - 1] * 1
= s + 0d[0] + 1d[1] + 2d[2] + 3d[3] + (n-1)d[n-1]

you start w the smaller one. obviously -dsub.
well, simpler, you may make -dsub positive... doesnt matter.
regardless of its value 0 to (n-1) yields n distinct rem
that is ((0) + (n - 1)) * n / 2.
you start w (s + n(n-1)/2) % n. one case.
i.e count (s + n(n-1)/2) % n = 1.
(you only need adjacents)

then you compute delta of dadd - dsub.
when you replace w delta...

count % modulo.

after n, you get count[0].

for 4 10 2 3
initial rem 10 + 4 * 3 / 2 = 16 = 0
delta = 1
0: 1 0 0 0 (0 1 2 3)
1: 1 1 0 0 dr = 1
2: 1 1 1 1
3: 2 2 2 2

no. delta = dadd - (-dsub) = 5 = 1.
initial 0.
0: 1 0 0 0
5 (1): (same)

wa 30pt



damn it's 100000007, 1e8 + 7?!

i thought of it but i think it would not go that far.
damn problem giver.

yes it _is_ prime?!



editorial

#include"bits/stdc++.h"
#define N 1005
#define M 55
#define int long long
using namespace std;
int read()
{
	int x = 0, fff = 1;
	char c;
	while ((c = getchar()) < '0' || c > '9')
		if (c == '-')
			fff = -1;
	while (c >= '0' && c <= '9')
		x = (x << 3) + (x << 1) + (c ^ 48), c = getchar();
	return x * fff;
}
const int mod=1e8+7;
int n,s,a,b;
int dp[N][N];
signed main()
{
	n=read();
	s=read(),a=read(),b=read();
	dp[0][0]=1;
	for(int i=1;i<n;i++) 
		for(int j=0;j<n;j++)
			dp[i][j]=(dp[i-1][((j-i*a)%n+n)%n]+dp[i-1][((j+i*b)%n+n)%n])%mod;
	printf("%lld\n",dp[n-1][(s%n+n)%n]);
	return 0;
}

> 转移方程是错的，只是因为同余系的原因阴错阳差能过数据，正确应该是dp[i][j]=dp[i-1][j-(n-i+1)]+dp[i-1][j+(n-i+1)*b]，指的是第i个位置+a或-b对s产生的影响



*/

int rem(int a, int b) {
  return (a % b + b) % b;
}

bool is_prime(int n) {
  if (n <= 2) {
    return n == 2;
  }

  int upperbound = ceil(sqrt(n)) + 1;

  each(i, 2, upperbound) {
    if (n % i == 0 && i != 1 && i != n) {
      return false;
    }
  }

  return true;
}

void solve() {
  info(is_prime(modulo));

  ri(n, s, dadd, dsub);

  int delta = rem(dadd - (-dsub), n);
  // int delta = rem(dadd - dsub, n);

  // count of each possible rem
  seq(count, n);

  int initial_rem = rem(s + n * (n - 1) / 2, n);

  count[initial_rem] = 1;

  seq(pcount, n);
  each(i, 1, n - 1){
    each(j, 0, n - 1){
      pcount[j] = count[j];
    }

    int delta_rem = rem(i * delta, n);

    each(j, 0, n - 1){
      count[rem(j + delta_rem, n)] += pcount[j];
      // count[rem(pcount[j] + delta_rem, n)] += pcount[j];
      // count[rem(pcount[j] + delta_rem, n)] += 1;
    }

    each(j, 0, n - 1){
      count[j] %= modulo;
      // count[j] %= n;
    }

    each(j, 0, n - 1){
      info(i, j, pcount[j]);
    }
  }

  prn(count[0]);
}
// void solve() {
//   ri(n, s, dadd, dsub);

//   int delta = rem(dadd - (-dsub), n);
//   // int delta = rem(dadd - dsub, n);

//   // count of each possible rem
//   seq(count, n);

//   int initial_rem = rem(s + n * (n - 1) / 2, n);

//   count[initial_rem] = 1;

//   seq(pcount, n);
//   each(i, 1, n - 1){
//     each(j, 0, n - 1){
//       pcount[j] = count[j];
//     }

//     int delta_rem = rem(i * delta, n);

//     each(j, 0, n - 1){
//       count[rem(j + delta_rem, n)] += pcount[j];
//       // count[rem(pcount[j] + delta_rem, n)] += pcount[j];
//       // count[rem(pcount[j] + delta_rem, n)] += 1;
//     }

//     each(j, 0, n - 1){
//       count[j] %= modulo;
//       // count[j] %= n;
//     }

//     each(j, 0, n - 1){
//       info(i, j, pcount[j]);
//     }
//   }

//   prn(count[0]);
// }
// void solve() {
//   ri(n, s, dadd, dsub);

//   int delta = rem(dadd - (-dsub), n);
//   // int delta = rem(dadd - dsub, n);

//   // count of each possible rem
//   seq(count, n);

//   int initial_rem = rem(s + n * (n - 1) / 2, n);

//   count[initial_rem] = 1;

//   seq(pcount, n);
//   each(i, 1, n - 1){
//     each(j, 0, n - 1){
//       pcount[j] = count[j];
//     }

//     int delta_rem = rem(i * delta, n);

//     each(j, 0, n - 1){
//       count[rem(j + delta_rem, n)] += pcount[j];
//       // count[rem(pcount[j] + delta_rem, n)] += pcount[j];
//       // count[rem(pcount[j] + delta_rem, n)] += 1;
//     }

//     each(j, 0, n - 1){
//       count[j] %= modulo;
//       // count[j] %= n;
//     }

//     each(j, 0, n - 1){
//       info(i, j, pcount[j]);
//     }
//   }

//   prn(count[0]);
// }
