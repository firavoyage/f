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

a[i] * 2^n

= ln a[i] + n ln2



n in 2e5, v in 2^32 (int?)
y, less than int



wa 55pt
consistently less than expected



wtf, 80pt after tolerance toggle.


now more than expected.
tolerance is tricky!

interesting.



editorial

no one thinks of log trick!

well some do

sum+=ceil(log2(1.*a[i-1]/a[i]));

wtf



but anyway they have to maintain
the op count

*/

#define ln log

void solve() {
  // info(log(2.7));

  // info(to_string(pow(2, 32) / 2), INT_MAX);

  // info(to_string(ln(2147483647)), to_string(ln(2147483648)));

  ri(n);
  vector<double> a(n + 5);
  
  each(i, 1, n){
    ri(x);

    a[i] = ln(x);
  }

  float ln2 = ln(2);
  int count = 0;

  float tolerance = 0.00000000001;
  // float tolerance = 0.000000000001;
  // float tolerance = 0.000000001;

  each(i, 2, n){
    float prev = a[i - 1];
    float v = a[i];
    
    if(v < prev){
      each(j, max((prev - v) / ln2 - 5, 0), (prev - v) / ln2 + 5){
        if(v + j * ln2 >= prev - tolerance){
          count += j;
          a[i] = v + j * ln2;
          break;
        }
      }
    }
  }

  prn(count);
}
// void solve() {
//   // info(log(2.7));

//   // info(to_string(pow(2, 32) / 2), INT_MAX);

//   // info(to_string(ln(2147483647)), to_string(ln(2147483648)));

//   ri(n);
//   vector<double> a(n + 5);
  
//   each(i, 1, n){
//     ri(x);

//     a[i] = ln(x);
//   }

//   float ln2 = ln(2);
//   int count = 0;

//   float tolerance = 0;

//   each(i, 2, n){
//     float prev = a[i - 1];
//     float v = a[i];
    
//     if(v < prev){
//       each(j, max((prev - v) / ln2 - 5, 0), (prev - v) / ln2 + 5){
//         if(v + j * ln2 >= prev - tolerance){
//           count += j;
//           a[i] = v + j * ln2;
//           break;
//         }
//       }
//     }
//   }

//   prn(count);
// }
// void solve() {
//   // info(log(2.7));

//   // info(to_string(pow(2, 32) / 2), INT_MAX);

//   // info(to_string(ln(2147483647)), to_string(ln(2147483648)));

//   ri(n);
//   vector<double> a(n + 5);
  
//   each(i, 1, n){
//     ri(x);

//     a[i] = ln(x);
//   }

//   float ln2 = ln(2);
//   int count = 0;

//   // way more than ln2
//   float tolerance = 0.000001;
//   // float tolerance = 0.001;

//   each(i, 2, n){
//     float prev = a[i - 1];
//     float v = a[i];
    
//     if(v < prev){
//       each(j, max((prev - v) / ln2 - 5, 0), (prev - v) / ln2 + 5){
//         if(v + j * ln2 >= prev - tolerance){
//           count += j;
//           a[i] = v + j * ln2;
//           break;
//         }
//       }
//     }
//   }

//   prn(count);
// }
// void solve() {
//   // info(log(2.7));

//   // info(to_string(pow(2, 32) / 2), INT_MAX);

//   // info(to_string(ln(2147483647)), to_string(ln(2147483648)));

//   ri(n);
//   vector<double> a(n + 5);
  
//   each(i, 1, n){
//     ri(x);

//     a[i] = ln(x);
//   }

//   float ln2 = ln(2);
//   int count = 0;

//   // way more than ln2
//   float tolerance = 0.001;

//   each(i, 2, n){
//     float prev = a[i - 1];
//     float v = a[i];
    
//     if(v < prev){
//       each(j, max((prev - v) / ln2 - 5, 0), (prev - v) / ln2 + 5){
//         if(v + j * ln2 >= prev - tolerance){
//           count += j;
//           a[i] = v + j * ln2;
//           break;
//         }
//       }
//     }
//   }

//   prn(count);
// }
