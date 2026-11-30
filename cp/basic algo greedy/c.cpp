#include <bits/stdc++.h>

using namespace std;

#define repeat(n) for (int _ = 0; _ < n; _ += 1)

// closed interval
#define each(i, a, b) for (int i = a; i <= b; i += 1)
#define reveach(i, b, a) for (int i = b; i >= a; i -= 1)

#define int long long
#define float double
#define seq(a, n) vector<int> a(n + 5)
#define dict unordered_map<int, int>

#define readint(...) \
  int __VA_ARGS__;   \
  read(__VA_ARGS__);
#define readfloat(...) \
  float __VA_ARGS__;   \
  read(__VA_ARGS__);
#define readstr(...)  \
  string __VA_ARGS__; \
  read(__VA_ARGS__);
#define readchar(...) \
  char __VA_ARGS__;   \
  read(__VA_ARGS__);

#define readseq(a, l, r) \
  seq(a, r);             \
  read_vec(a, l, r);

// #define last(a) ((a).size() - 1)
// #define append push_back

int modulo = 1e9 + 7;
int nil = -1;
int inf = LLONG_MAX;

int has_implemented = true;
#define todo assert(has_implemented == false);

// utils

auto read(auto&&... variables) {
  ((cin >> variables), ...);
}

auto read_vec(auto&& a, int l, int r) {
  each(i, l, r) {
    read(a[i]);
  }
}

auto readline(auto&&... s) {
  cin >> ws;  // ignore any trailing whitespace
  ((getline(cin, s)), ...);
}

auto write(auto&&... items) {
  ((cout << items), ...);
}

auto pr(auto&&... items) {
  (write(items, ' '), ...);
}

auto prn() {
  write('\n');
}

auto prn(auto&&... items) {
  (pr(items), ...);

  write('\n');
}

auto prn_vec(auto&& a, int l, int r) {
  each(i, l, r) {
    pr(a[i]);
  }
  write('\n');
}

#define print prn

// debug

#define info(...)             \
  if (should_debug) {         \
    prn("info", __VA_ARGS__); \
  }

auto force_tle() {
  while (true) {
  }
}

auto force_re() {
  assert(false);
}

auto force_mle() {
  vector<vector<int>> leak;
  while (true) {
    leak.push_back(vector<int>(1000000, 42));
  }
}

auto force_wa() {
  cout << "wrong answer";
  exit(0);
}

// std

#define parse_int stoi
#define parse_float stod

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

// string

auto format_float(auto number, auto precision) {
  char buf[64];
  snprintf(buf, sizeof(buf), "%.*f", (precision), (double)(number));
  return string(buf);
}

// math

auto truediv = [](auto a, auto b) { return double(a) / b; };

auto floordiv = [](auto a, auto b) { return floor(double(a) / b); };

auto divmod = [](auto numerator, auto denominator) {
  auto quotient = numerator / denominator, remainder = numerator % denominator;
  return pair{quotient, remainder};
};

auto pow_(int base, int exp, int mod = modulo) {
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

auto mod_inverse(int n, int mod = modulo) {
  return pow_(n, mod - 2, mod);
}

auto ln = [](auto a) { return log(a); };

auto logab = [](auto a, auto b) { return ln(a) / ln(b); };

auto comb(int n, int r, int mod = modulo) {
  if (r < 0 || r > n) return 0;
  if (r == 0 || r == n) return 1;

  if (r > n - r) {
    r = n - r;
  }

  auto result = 1;
  each(i, 1, r) {
    result = (result * (n - r + i) * mod_inverse(i, mod)) % mod;
  }
  return result;
}

auto perm(int n, int r, int mod = modulo) {
  if (r < 0 || r > n) return 0;

  auto result = 1;
  each(i, n, n - r + 1) {
    result = (result * i) % mod;
  }
  return result;
}

auto min_seq(auto&& a, auto l, auto r) {
  auto minimum = a[l];
  each(i, l, r) {
    if (a[i] < minimum) {
      minimum = a[i];
    }
  }
  return minimum;
}

auto min_(auto... numbers) {
  auto minimum = inf;

  ((minimum = (numbers < minimum) ? numbers : minimum), ...);

  return minimum;
}

auto max_seq(auto&& a, auto l, auto r) {
  auto maximum = a[l];
  each(i, l, r) {
    if (a[i] > maximum) {
      maximum = a[i];
    }
  }
  return maximum;
}

auto max_(auto... numbers) {
  auto maximum = -inf;

  ((maximum = (numbers > maximum) ? numbers : maximum), ...);

  return maximum;
}

auto floor_ = [](auto x) {
  int result = floor(x);
  return result;
};
auto ceil_ = [](auto x) {
  int result = ceil(x);
  return result;
};

// fix

#define pow pow_
#define floor floor_
#define ceil ceil_
#define min min_
#define max max_

void solve();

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

vertical max(count U or D)

horizontal max(count L or R)

you can del at most k char.
doesnt matter. del any one inc 1.

wait, but you may del more than needed.

anyway,

you del the vertical ignored then horizontal ignored, than keep

on output, you output the first existing

*/

void solve() {
  readint(n, del_count);

  char a[n + 5];
  // vector<char> a[n + 5];

  each(i, 1, n) {
    read(a[i]);
  }

  int u_count = 0, d_count = 0, l_count = 0, r_count = 0;
  // int u_count = d_count = l_count = r_count = 0;

  each(i, 1, n) {
    char c = a[i];
    // info(c);
    // auto c = a[i];

    if (c == 'U') {
      u_count += 1;
    }
    if (c == 'D') {
      d_count += 1;
    }
    if (c == 'L') {
      l_count += 1;
    }
    if (c == 'R') {
      r_count += 1;
    }
  }

  info("initial", u_count, d_count, l_count, r_count, del_count);

  // just be clear wo pointers
  char vertical_keep, horizontal_keep;

  // del count = rem del count
  if (u_count >= d_count) {
    vertical_keep = 'U';
    int current_del_count = min(del_count, d_count);
    d_count -= current_del_count;
    del_count -= current_del_count;
  } else {
    vertical_keep = 'D';
    int current_del_count = min(del_count, u_count);
    u_count -= current_del_count;
    del_count -= current_del_count;
  }

  if (l_count >= r_count) {
    horizontal_keep = 'L';
    int current_del_count = min(del_count, r_count);
    r_count -= current_del_count;
    del_count -= current_del_count;
  } else {
    horizontal_keep = 'R';
    int current_del_count = min(del_count, l_count);
    l_count -= current_del_count;
    del_count -= current_del_count;
  }

  info("after del excluded", u_count, d_count, l_count, r_count, del_count);

  if (vertical_keep == 'U') {
    int current_del_count = min(del_count, u_count);
    u_count -= current_del_count;
    del_count -= current_del_count;
  }
  if (vertical_keep == 'D') {
    int current_del_count = min(del_count, d_count);
    d_count -= current_del_count;
    del_count -= current_del_count;
  }
  if (horizontal_keep == 'L') {
    int current_del_count = min(del_count, l_count);
    l_count -= current_del_count;
    del_count -= current_del_count;
  }
  if (horizontal_keep == 'R') {
    int current_del_count = min(del_count, r_count);
    r_count -= current_del_count;
    del_count -= current_del_count;
  }
  // if (del_count > 0) {
  //   if (horizontal_keep == 'L') {
  //     int current_del_count = min(del_count, l_count);
  //     l_count -= current_del_count;
  //     del_count -= current_del_count;
  //   }
  // }

  info("after del keep", u_count, d_count, l_count, r_count, del_count);

  each(i, 1, n){
    char c = a[i];
    if(c == 'U' && u_count >= 1){
      write(c);
      u_count -= 1;
    }
    if(c == 'D' && d_count >= 1){
      write(c);
      d_count -= 1;
    }
    if(c == 'L' && l_count >= 1){
      write(c);
      l_count -= 1;
    }
    if(c == 'R' && r_count >= 1){
      write(c);
      r_count -= 1;
    }
  }
  // // printed direction count
  // int pu = 0, pd = 0, pl = 0, pr = 0;
  // each(i, 1, n){
  //   char c = a[i];
  //   if(c == 'U' && u_count > pu){
      
  //   }
  // }
}
