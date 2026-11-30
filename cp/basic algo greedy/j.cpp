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
#define readcharseq(a, l, r) \
  char a[r + 5];             \
  each(i, l, r) {            \
    read(a[i]);              \
  }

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

for each temp, you save max value and submax value.

for each day, you take the top two picks among [1, t]



idk if such "volcano" matters.
if travelling is free it's a set anyway
and you dont have to care whether it's initially dec.

clearly i have time to sort it.



what if i create a priority queue for every temperature.
interesting.



vector initial value would not be faster than looping i guess.
and it's almost always acceptable and negligible at o(n).

times are the initial value could not be easily expressed
as a simple rvalue.
(damn how you name yourself, guys, rvalue, memset0)



how do i iterate a dict?
i dont have to.



> int similar_t = temperature[t_index];

why is it (similar_t) italic?



wait, i missed it. the magic protection could protect
any t < x, but not t <= x!
counter intuitive.


anyway.



segfault 12/30?!

well anyway many tle alongside. random distribution.



re?!

what is

> 浮点错误

quite weird.

1~10 re, 11~20 ac, 21~23 wa, 24~30 ac, 31 re.

anyway there is wa.



浮点错误 (lit. floatpoint error) is quite confusing.
in prac it's almost always out of bound access.
(likely the case here)

or div by zero.



still.



still.



wa disappears as you ignore duplicate temp properly.

still 11 re. idk.



makes no sense to skip re problems.
use what you know.
primitive arrays could never go wrong.



ah, found it.
you access by t and create by n.

*/

#define D(key_type, type, a) unordered_map<key_type, type> a;
#define V(type, a, n) vector<type> a(n + 5);

using max_queue = priority_queue<int>;
using min_queue = priority_queue<int, vector<int>, greater<int>>;

auto pop(auto&& container) {
  auto value = container.top();

  container.pop();

  return value;
}

// copy by value, if time allows
auto top_two(auto queue) {
  int sum = 0;

  // meaningful count of current best values
  int count = min(queue.size(), 2);
  repeat(count) {
    sum += pop(queue);
  }

  return sum;
}

// max index satisfying value < target in an ascending sequence
// l - 1 if such index doesnt exist
auto binary_search_strict(auto&& a, int l, int r, int target) {
  if (!(a[l] < target)) {
    return l - 1;
  }

  int mid, mid_value;

  while (l < r) {
    // ceil(avg(l, r))
    mid = (l + r + 1) / 2;
    assert(mid != l);

    mid_value = a[mid];

    if (mid_value < target) {
      l = mid;
    }
    if (mid_value >= target) {
      r = mid - 1;
    }
  }
  assert(l == r);

  return l;
}

auto top(int n, auto&&... v) {
  max_queue a;
  (a.push(v), ...);

  seq(result, n);

  each(i, 1, n){
    result[i] = pop(a);
  }
  return result;
}

void solve() {
  readint(n, day_count);
  readseq(temperature, 1, n);
  readseq(value, 1, n);

  readseq(max_temperature, 1, day_count);

  // t -> 1, 2 (max, submax)
  D(int, dict, best_values);
  // // t -> 1, 2 (max, submax)
  // // local primitive arrays are 0 by default
  // int best_values[n + 5][2 + 5];

  // calc the best two values for each t
  each(i, 1, n) {
    // current temperature, value
    int t = temperature[i];
    int v = value[i];

    auto best = top(2, v, best_values[t][0], best_values[t][1]);

    best_values[t][1] = best[1];
    best_values[t][2] = best[2];
  }

  sort(temperature, 1, n);

  int max_t = 1e5;

  // max temperature (assuming i can take it) -> max value
  dict max_value;
  // seq(max_value, n);

  // no reason to use primitive
  // when you know dict well
  dict has_seen;
  // bool has_seen[max_t + 5];

  int m = 0, sm = 0;
  each(i, 1, n) {
    int t = temperature[i];
    if (has_seen[t]) {
      continue;
    }
    has_seen[t] = true;

    int tm = best_values[t][1], tsm = best_values[t][2];

    auto best = top(2, m, sm, tm, tsm);
    m = best[1];
    sm = best[2];

    max_value[t] = m + sm;
  }

  int sum = 0;

  each(i, 1, day_count) {
    int t = max_temperature[i];

    int t_index = binary_search_strict(temperature, 1, n, t);

    int similar_t = temperature[t_index];

    info(similar_t, max_value[similar_t]);

    sum += max_value[similar_t];
  }

  prn(sum);
}
// void solve() {
//   readint(n, day_count);
//   readseq(temperature, 1, n);
//   readseq(value, 1, n);

//   readseq(max_temperature, 1, day_count);

//   // temperature -> best values (0 -> max, 1 -> submax)
//   V(dict, best_values, n);

//   // no value is identical to 0 value
//   each(i, 0, n) {
//     best_values[i][0] = 0;
//     best_values[i][1] = 0;
//   }

//   // calc the best two values for each t
//   each(i, 1, n) {
//     // current temperature, value
//     int t = temperature[i];
//     int v = value[i];

//     max_queue best;
//     best.push(best_values[t][0]);
//     best.push(best_values[t][1]);
//     best.push(v);

//     best_values[t][0] = pop(best);
//     best_values[t][1] = pop(best);
//   }

//   sort(temperature, 1, n);

//   // max temperature (assuming i can take it) -> max value
//   seq(max_value, n);

//   dict has_seen;

//   int m = 0, sm = 0;
//   each(i, 0, n) {
//     int t = temperature[i];
//     // direct access will work
//     if(has_seen[t]){
//       continue;
//     }
//     has_seen[t] = true;

//     int tm = best_values[t][0], tsm = best_values[t][1];

//     max_queue best;
//     best.push(m);
//     best.push(sm);
//     best.push(tm);
//     best.push(tsm);

//     m = pop(best);
//     sm = pop(best);

//     max_value[t] = m + sm;
//   }

//   int sum = 0;

//   each(i, 1, day_count) {
//     int t = max_temperature[i];

//     int t_index = binary_search_strict(temperature, 1, n, t);
//     if (t_index == 0) {
//       sum += 0;
//     } else {
//       int similar_t = temperature[t_index];

//       info(max_value[similar_t]);

//       sum += max_value[similar_t];
//     }
//   }

//   prn(sum);
// }
// void solve() {
//   readint(n, day_count);
//   readseq(temperature, 1, n);
//   readseq(value, 1, n);

//   readseq(max_temperature, 1, day_count);

//   // temperature -> best values (0 -> max, 1 -> submax)
//   V(dict, best_values, n);

//   // no value is identical to 0 value
//   each(i, 0, n) {
//     best_values[i][0] = 0;
//     best_values[i][1] = 0;
//   }

//   // calc the best two values for each t
//   each(i, 1, n) {
//     // current temperature, value
//     int t = temperature[i];
//     int v = value[i];

//     max_queue best;
//     best.push(best_values[t][0]);
//     best.push(best_values[t][1]);
//     best.push(v);

//     best_values[t][0] = pop(best);
//     best_values[t][1] = pop(best);
//   }

//   sort(temperature, 1, n);

//   // max temperature (assuming i can take it) -> max value
//   seq(max_value, n);

//   dict has_seen;

//   int m = 0, sm = 0;
//   each(i, 0, n) {
//     int t = temperature[i];
//     // direct access will work
//     if(has_seen[t]){
//       continue;
//     }
//     has_seen[t] = true;

//     int tm = best_values[t][0], tsm = best_values[t][1];

//     max_queue best;
//     best.push(m);
//     best.push(sm);
//     best.push(tm);
//     best.push(tsm);

//     m = pop(best);
//     sm = pop(best);

//     max_value[t] = m + sm;
//   }

//   int sum = 0;

//   each(i, 1, day_count) {
//     int t = max_temperature[i];

//     int t_index = binary_search_strict(temperature, 1, n, t);
//     if (t_index == 0) {
//       sum += 0;
//     } else {
//       int similar_t = temperature[t_index];

//       info(max_value[similar_t]);

//       sum += max_value[similar_t];
//     }
//   }

//   prn(sum);
// }
// void solve() {
//   readint(n, day_count);
//   readseq(temperature, 1, n);
//   readseq(value, 1, n);

//   readseq(max_temperature, 1, day_count);

//   // temperature -> best values (0 -> max, 1 -> submax)
//   V(dict, best_values, n);

//   // no value is identical to 0 value
//   each(i, 0, n) {
//     best_values[i][0] = 0;
//     best_values[i][1] = 0;
//   }

//   // calc the best two values for each t
//   each(i, 1, n) {
//     // current temperature, value
//     int t = temperature[i];
//     int v = value[i];

//     max_queue best;
//     best.push(best_values[t][0]);
//     best.push(best_values[t][1]);
//     best.push(v);

//     best_values[t][0] = pop(best);
//     best_values[t][1] = pop(best);
//   }

//   sort(temperature, 1, n);

//   // max temperature (assuming i can take it) -> max value
//   seq(max_value, n);

//   int m = 0, sm = 0;
//   each(i, 0, n) {
//     int t = temperature[i];

//     int tm = best_values[t][0], tsm = best_values[t][1];

//     max_queue best;
//     best.push(m);
//     best.push(sm);
//     best.push(tm);
//     best.push(tsm);

//     m = pop(best);
//     sm = pop(best);

//     max_value[t] = m + sm;
//   }

//   int sum = 0;

//   each(i, 1, day_count) {
//     int t = max_temperature[i];

//     int t_index = binary_search_strict(temperature, 1, n, t);
//     if (t_index == 0) {
//       sum += 0;
//     } else {
//       int similar_t = temperature[t_index];

//       info(max_value[similar_t]);

//       sum += max_value[similar_t];
//     }
//   }

//   prn(sum);
// }
// void solve() {
//   readint(n, day_count);
//   readseq(temperature, 1, n);
//   readseq(value, 1, n);

//   readseq(max_temperature, 1, day_count);

//   // temperature -> best values (0 -> max, 1 -> submax)
//   V(dict, best_values, n);

//   // no value is identical to 0 value
//   each(i, 0, n) {
//     best_values[i][0] = 0;
//     best_values[i][1] = 0;
//   }

//   // calc the best two values for each t
//   each(i, 1, n) {
//     // current temperature, value
//     int t = temperature[i];
//     int v = value[i];

//     max_queue best;
//     best.push(best_values[t][0]);
//     best.push(best_values[t][1]);
//     best.push(v);

//     best_values[t][0] = pop(best);
//     best_values[t][1] = pop(best);
//   }

//   sort(temperature, 1, n);

//   // max temperature (assuming i can take it) -> max value
//   seq(max_value, n);

//   int m = 0, sm = 0;
//   each(i, 0, n) {
//     int t = temperature[i];

//     int tm = best_values[t][0], tsm = best_values[t][1];

//     max_queue best;
//     best.push(m);
//     best.push(sm);
//     best.push(tm);
//     best.push(tsm);

//     m = pop(best);
//     sm = pop(best);

//     max_value[t] = m + sm;
//   }

//   int sum = 0;

//   each(i, 1, day_count) {
//     int t = max_temperature[i];

//     int t_index = binary_search_strict(temperature, 1, n, t);
//     // if(t_index == 0){

//     // }

//     int similar_t = temperature[t_index];

//     info(max_value[similar_t]);

//     sum += max_value[similar_t];
//   }

//   prn(sum);
// }
// void solve() {
//   readint(n, day_count);
//   readseq(temperature, 1, n);
//   readseq(value, 1, n);

//   readseq(max_temperature, 1, day_count);

//   // temperature -> best values (0 -> max, 1 -> submax)
//   // no value is identical to 0 value
//   V(dict, best_values, n);
//   // V(vector<int>, best_values, n);

//   each(i, 1, n) {
//     best_values[i][0] = 0;
//     best_values[i][1] = 0;
//   }

//   each(i, 1, n) {
//     // current temperature, value
//     int t = temperature[i];
//     int v = value[i];

//     // max, submax
//     best_values[t][1] = max(best_values[t][1], v);

//     int a = best_values[t][0], b = best_values[t][1];
//     // max, submax
//     int m = max(a, b), sm = min(a, b);

//     best_values[t][0] = m;
//     best_values[t][1] = sm;
//   }

//   // seq(existing_tempature, n);
//   // each(i, 1, n){
//   //   exist
//   // }

//   // copy

//   sort(temperature, 1, n);

//   // max temperature -> max value
//   seq(max_value, n);

//   // max_queue current_best;
//   int m = 0, sm = 0;
//   each(i, 1, n) {
//     int t = temperature[i];

//     int tm = best_values[t][0], tsm = best_values[t][1];

//     max_queue current_best;
//     current_best.push(m);
//     current_best.push(sm);
//     current_best.push(tm);
//     current_best.push(tsm);

//     m = pop(current_best);
//     sm = pop(current_best);

//     max_value[t] = m + sm;
//   }

//   int sum = 0;

//   each(i, 1, day_count) {
//     int t = max_temperature[i];

//     int t_index = binary_search_strict(temperature, 1, n, t);
//     int similar_t = temperature[t_index];

//     info(max_value[similar_t]);

//     sum += max_value[similar_t];
//   }

//   prn(sum);
// }
// void solve() {
//   readint(n, day_count);
//   readseq(temperature, 1, n);
//   readseq(value, 1, n);

//   readseq(max_temperature, 1, day_count);

//   // temperature -> best values
//   V(max_queue, best_values, n + 5);

//   each(i, 1, n) {
//     // current temperature, value
//     int t = temperature[i];
//     int v = value[i];

//     best_values[t].push(v);
//   }

//   // seq(existing_tempature, n);
//   // each(i, 1, n){
//   //   exist
//   // }

//   // copy

//   sort(temperature, 1, n);

//   // max temperature -> max value
//   seq(max_value, n);

//   max_queue current_best;
//   each(i, 1, n) {
//     int t = temperature[i];

//     // meaningful count of best values of t
//     int count = min(best_values[t].size(), 2);
//     repeat(count) {
//       current_best.push(pop(best_values[t]));
//     }

//     max_value[t] = top_two(current_best);
//   }

//   int sum = 0;

//   each(i, 1, day_count){
//     int t = max_temperature[i];

//     int t_index = binary_search_strict(temperature, 1, n, t);
//     int similar_t = temperature[t_index];

//     info(max_value[similar_t]);

//     sum += max_value[similar_t];
//   }

//   prn(sum);
// }
