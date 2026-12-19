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

a, b in 1, e6



wont be more than 1000010000

wont be more than 25002500

each 1 50,
  each 1 50
    concat via digit count



doesnt feel such constant would work.

*/

auto ln = [](auto a) { return log(a); };

auto logab = [](auto a, auto b) { return ln(a) / ln(b); };

// // check is square
// bool check(int concat){
//   each(i, sqrt(concat) - 5, sqrt(concat) + 5){
//     if(i * i == concat){
//       return true;
//     }
//   }

//   return false;
// }
bool is_square(int n){
  int l = floor(sqrt(n)), r = ceil(sqrt(n));
  return l * l == n || r * r == n;
}

int digit_count(int n){
  return ceil(logab(n + 1, 10));
}

void solve() {
  // info(stoi("100" "100"));
  // // info(stoi("100" + "100"));

  // string a = "100";
  // string b = "100";
  // info(stoi(a + b));

  // info(check(16, 9));
  // info(check(100, 99));
  
  // info(digit_count(99));
  // info(digit_count(100));
  // info(digit_count(101));

  // vector<int> a;
  // each(i, 1, 100000 - 1){
  //   each(j, 1, pow(10, 6 - digit_count(i)) - 1){
  //     int concat = stoi(to_string(i) + to_string(j));
  //     if(check(concat)){
  //       a.push_back(concat);
  //     }
  //   }
  // }

  // sort(a, 0, a.size() - 1);

  // prn_seq(a, 0, a.size() - 1);

  ri(a, b);
  each(_, floor(sqrt(a)), ceil(sqrt(b))){
    int i = _ * _;
    int n = digit_count(i);
    each(nr, 1, n - 1){
      int _ = pow(10, nr);
      int l = i / _;
      int r = i % _;
      // int r = i % pow(10, nr); // idk

      if(l == 0 || r == 0){
        continue;
      }

      if(is_square(l) && is_square(r)){
        prn(i);
        break;
      }
    }
  }

}
