#include <bits/stdc++.h>

using namespace std;

#define repeat(n) for (int _ = 0; _ < n; _ += 1)

// closed interval
#define each(i, a, b) for (int i = a; i <= b; i += 1)
#define reveach(i, b, a) \
  for (int i = b; i >= a; i -= 1)

#define int long long
#define float double
#define seq(a, n) vector<int> a(n + 5)

using dict = unordered_map<int, int>;
using max_queue = priority_queue<int>;
using min_queue =
    priority_queue<int, vector<int>, greater<int>>;

#define D(key_type, type, a) \
  unordered_map<key_type, type> a;
#define V(type, a, n) vector<type> a(n + 5);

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
#define readcharseq(a, l, r) \
  char a[r + 5];             \
  each(i, l, r) {            \
    read(a[i]);              \
  }
#define readintseq(n, a) \
  readint(n);            \
  readseq(a, 1, n);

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

auto copy_vec(auto a) {
  return a;
}

#define copy copy_vec

// string

auto format_float(auto number, auto precision) {
  char buf[64];
  snprintf(buf, sizeof(buf), "%.*f", (precision),
           (double)(number));
  return string(buf);
}

// math

auto truediv = [](auto a, auto b) {
  return double(a) / b;
};

auto floordiv = [](auto a, auto b) {
  return floor(double(a) / b);
};

auto divmod = [](auto numerator, auto denominator) {
  auto quotient = numerator / denominator,
       remainder = numerator % denominator;
  return make_pair(quotient, remainder);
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

auto logab = [](auto a, auto b) {
  return ln(a) / ln(b);
};

auto comb(int n, int r, int mod = modulo) {
  if (r < 0 || r > n) return 0;
  if (r == 0 || r == n) return 1;

  if (r > n - r) {
    r = n - r;
  }

  auto result = 1;
  each(i, 1, r) {
    result =
        (result * (n - r + i) * mod_inverse(i, mod)) %
        mod;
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

  ((minimum = (numbers < minimum) ? numbers : minimum),
   ...);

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

  ((maximum = (numbers > maximum) ? numbers : maximum),
   ...);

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

would be better if they swap a and b
on problem statement

wa 1/5



maybe you should bind together.

easy.

for each dmg, if it doesnt kill,
you spend another turn, if rem mul >= 2



wa 3/5

*/

void solve() {
  readint(n, m, hp);

  seq(a, n);
  seq(b, m);

  read_vec(a, 1, n);
  read_vec(b, 1, m);

  // mul
  sort(a, 1, n);
  // dmg
  sort(b, 1, m);

  int count = 0;
  int j = n;
  reveach(i, m, 1) {
    int dmg = b[i];
    if (hp > dmg && j >= 1 && a[j] >= 2) {
      count += 2;

      int mul = a[j];
      hp -= dmg * mul;
      j -= 1;
    } else {
      count += 1;

      hp -= dmg;
    }

    if (hp <= 0) {
      break;
    }
  }

  if (hp >= 1) {
    prn(nil);
  } else {
    prn(count);
  }
}
// void solve() {
//   readint(n, m, hp);

//   seq(a, n);
//   seq(b, m);

//   read_vec(a, 1, n);
//   read_vec(b, 1, m);

//   // mul
//   sort(a, 1, n);
//   // dmg
//   sort(b, 1, m);

//   int count = 0;
//   int j = n;
//   reveach(i, m, 1){
//     count += 1;
//     int dmg = b[i];
//     hp -= dmg;
//     if(hp >= 1){
//       if(j >= 1){
//         int mul = a[j];
//         if(mul >= 2){
//           count += 1;
//           hp -= dmg * (mul - 1);
//           j -= 1;
//         }
//       }
//     } else {
//       break;
//     }
//   }
//   if(hp >= 1){
//     prn(nil);
//   } else {
//     prn(count);
//   }
// }
// void solve() {
//   readint(n, m, hp);
//   // n mul, m dmg

//   seq(a, n);
//   seq(b, m);
//   seq(c, m + n);

//   read_vec(a, 1, n);
//   read_vec(b, 1, m);
//   // readseq(a, 1, n);
//   // readseq(b, 1, m);

//   sort(a, 1, n);
//   sort(b, 1, m);

//   int count = m;
//   each(i, 1, m){
//     c[i] = a[i];
//   }

//   reveach(i, m, 1){
//     int j = n - (m - i);

//     if(j < 1){
//       break;
//     }

//     int mul = a[j];
//     mul -= 1;

//     count += 1;
//     c[count] = b[i] * mul;
//   }

//   sort(c, 1, count);

//   int tc = 0; // turn count

//   reveach(i, count, 1){
//     tc += 1;
//     hp -= c[i];
//     if(hp <= 0){
//       break;
//     }
//   }
//   if(hp > 0){
//     prn(nil);
//   } else {
//     prn(tc);
//   }
// }
