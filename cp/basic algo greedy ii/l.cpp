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

bool is_single_task = false;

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

for odd, it can always work.
for even n, it fails iff it has odd 0 (or odd 1) at
start.

111 100 010
111 001 010

1111 1001 1010

11111 10011 10101

111111 100111 101011 101000...
111111 100111 101011 101101 110101...
111111 100111 101011 101101 011101...
you can either swap 01 (unchanged)
or inc one by 2 and dec another by 2, (parity
unchanged).

for even, you desire n/2. it must be same parity of
initial state. 111110 100110 101010

1111111 1001111 1010111 1010100 ... 0101010
1111111 0011111 0101111 0101001 0101010

# there is only one solution for odd, and two for even.
even: 010101 or 101010
odd: 010101010 or 101010101

actually for any given odd there is only one solution.
the parity must match.
simply put, if there is even 0 initially,
it must start w 0 eventually.

for even, it doesnt matter and you may start...
well, you may just try both. (wdym)

0110 0101
1111 1001 1010
1111 0011 0101

my intuition is to start from first wrong bit.



wa 1/21

wa 3/21

still wa 3/21

*/

void flip(auto&& a, int i) {
  a[i] = !a[i];
  a[i + 1] = !a[i + 1];
}

int count(int n, auto current, auto expected) {
  int c = 0;
  each(i, 1, n - 1) {
    if (current[i] != expected[i]) {
      c += 1;
      flip(current, i);
    }
  }

  return c;
}

void solve() {
  readint(n);
  seq(a, n);
  seq(expected, n);

  each(i, 1, n) {
    readchar(c);

    a[i] = c - '0';
  }

  int zero_count = 0, one_count = 0;
  each(i, 1, n) {
    if (a[i] == 0) {
      zero_count += 1;
    }
    if (a[i] == 1) {
      one_count += 1;
    }
  }

  int result;

  if (n % 2 == 0) {
    if (zero_count % 2 != (n / 2) % 2) {
      // iff one count mismatches
      prn(nil);
      return;
    }

    // 1010
    each(i, 1, n) {
      expected[i] = i % 2;
    }

    int choice_a = count(n, a, expected);

    // 0101
    each(i, 1, n) {
      expected[i] = !(i % 2);
    }
    int choice_b = count(n, a, expected);

    result = min(choice_a, choice_b);
  } else {
    if (zero_count % 2 == (n / 2 + 1) % 2) {
      // 01010
      each(i, 1, n) {
        expected[i] = !(i % 2);
      }

      result = count(n, a, expected);
    } else {
      // 10101
      each(i, 1, n) {
        expected[i] = i % 2;
      }

      result = count(n, a, expected);
    }
    // if (zero_count % 2 == 1) {
    //   // 01010
    //   each(i, 1, n) {
    //     expected[i] = !(i % 2);
    //   }

    //   result = count(n, a, expected);
    // } else {
    //   // 10101
    //   each(i, 1, n) {
    //     expected[i] = i % 2;
    //   }

    //   result = count(n, a, expected);
    // }
  }

  prn(result);
}
// void solve() {
//   readint(n);
//   seq(a, n);

//   each(i, 1, n){
//     readchar(c);

//     a[i] = c - '0';
//   }

//   int zero_count = 0, one_count = 0;
//   each(i, 1, n){
//     if(a[i] == 0){
//       zero_count += 1;
//     }
//     if(a[i] == 1){
//       one_count += 1;
//     }
//   }

//   if(n % 2 == 0 && zero_count % 2 != (n / 2) % 2){
//     prn(nil);
//     return;
//   }

//   int count = 0; // op

//   if(n % 2 == 1){
//     if(zero_count % 2 == 1){
//       // must start w 0
//       each(i, 1, n){
//         if(i % 2 == 1 && a[i] != 0){
//           // should be zero
//           a[i + 1] = !a[i + 1];
//           count += 1;
//         }
//         if(i % 2 == 0 && a[i] != 1){
//           a[i + 1] = !a[i + 1];
//           count += 1;
//         }
//       }
//     }
//     if(zero_count % 2 == 0){
//       // must start w 1
//       each(i, 1, n){
//         if(i % 2 == 1 && a[i] != 1){
//           a[i + 1] = !a[i + 1];
//           count += 1;
//         }
//         if(i % 2 == 0 && a[i] != 0){
//           a[i + 1] = !a[i + 1];
//           count += 1;
//         }
//       }
//     }
//   }
//   if(n % 2 == 0){
//     int count_a = 0, count_b = 0;

//     auto tmp = copy(a);
//     each(i, 2, n){
//       if(tmp[i] == tmp[i - 1]){
//         tmp[i] = !tmp[i];
//         tmp[i + 1] = !tmp[i + 1];
//         count_a += 1;
//       }
//     }

//     tmp = copy(a);
//     tmp[1] = !tmp[1];
//     if(n >= 2){
//       tmp[2] = !tmp[2];
//     }
//     each(i, 2, n){
//       if(tmp[i] == tmp[i - 1]){
//         tmp[i] = !tmp[i];
//         tmp[i + 1] = !tmp[i + 1];
//         count_b += 1;
//       }
//     }

//     count = min(count_a, count_b);
//   }

//   prn(count);
// }
// void solve() {
//   readint(n);
//   seq(a, n);

//   each(i, 1, n){
//     readchar(c);

//     a[i] = c - '0';
//   }

//   int zero_count = 0, one_count = 0;
//   each(i, 1, n){
//     if(a[i] == 0){
//       zero_count += 1;
//     }
//     if(a[i] == 1){
//       one_count += 1;
//     }
//   }

//   if(n % 2 == 0 && zero_count % 2 != (n / 2) % 2){
//     prn(nil);
//     return;
//   }

//   int count = 0; // op

//   if(n % 2 == 1){
//     if(zero_count % 2 == 1){
//       // must start w 0
//       each(i, 1, n){
//         if(i % 2 == 1 && a[i] != 0){
//           // should be zero
//           a[i + 1] = !a[i + 1];
//           count += 1;
//         }
//         if(i % 2 == 0 && a[i] != 1){
//           a[i + 1] = !a[i + 1];
//           count += 1;
//         }
//       }
//     }
//     if(zero_count % 2 == 0){
//       // must start w 1
//       each(i, 1, n){
//         if(i % 2 == 1 && a[i] != 1){
//           a[i + 1] = !a[i + 1];
//           count += 1;
//         }
//         if(i % 2 == 0 && a[i] != 0){
//           a[i + 1] = !a[i + 1];
//           count += 1;
//         }
//       }
//     }
//   }
//   if(n % 2 == 0){
//     each(i, 2, n){
//       if(a[i] == a[i - 1]){
//         a[i] = !a[i];
//         a[i + 1] = !a[i + 1];
//         count += 1;
//       }
//     }
//     // int count_a = 0;

//     // seq(c, n); // copy
//     // each(i, 1, n){
//     //   c[i] = a[i];
//     // }
//     // each(i, 2, n){
//     //   if(c[i] == c[i - 1]){
//     //     c[i] = !c[i];
//     //     count_a += 1;
//     //   }
//     // }
//   }

//   prn(count);
// }
// void solve() {
//   readint(n);
//   seq(a, n);

//   each(i, 1, n){
//     readchar(c);

//     a[i] = c - '0';
//   }

//   int zero_count = 0, one_count = 0;
//   each(i, 1, n){
//     if(a[i] == 0){
//       zero_count += 1;
//     }
//     if(a[i] == 1){
//       one_count += 1;
//     }
//   }

//   if(n % 2 == 0 && zero_count % 2 != (n / 2) % 2){
//     prn(nil);
//     return;
//   }

//   int count = 0; // op

//   if(n % 2 == 1){
//     if(zero_count % 2 == 1){
//       // must start w 0
//       each(i, 1, n){
//         if(i % 2 == 1 && a[i] != 0){
//           // should be zero
//           a[i + 1] = !a[i + 1];
//           count += 1;
//         }
//         if(i % 2 == 0 && a[i] != 1){
//           a[i + 1] = !a[i + 1];
//           count += 1;
//         }
//       }
//     }
//     if(zero_count % 2 == 0){
//       // must start w 1
//       each(i, 1, n){
//         if(i % 2 == 1 && a[i] != 1){
//           a[i + 1] = !a[i + 1];
//           count += 1;
//         }
//         if(i % 2 == 0 && a[i] != 0){
//           a[i + 1] = !a[i + 1];
//           count += 1;
//         }
//       }
//     }
//   }
//   if(n % 2 == 0){
//     each(i, 2, n){
//       if(a[i] == a[i - 1]){
//         a[i] = !a[i];
//         count += 1;
//       }
//     }
//   }

//   prn(count);
// }
