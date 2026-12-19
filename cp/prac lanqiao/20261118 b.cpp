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

n in 50,
x in 1, 99, where neg means leftward

the rightmost ant can turn left at most once,
before turning right and no one could catch it any more
(unless all leftward)

sim 1000 secs, 50 ants.



well, you only need the number of bad ants.



the exact position doesnt matter.
the status can be leftward, rightward, or gone.
only leftmost or rightmost ones could be gone.

every round,
make all leftward on leftmost gone
make all rightward on rightmost gone
swap direction and make illness max of both

1000 rounds would suffice i guess.



read problem:
first (not leftmost) ant is ill.
it's just not initially sorted.

*/

auto sum_seq(auto&& a, int l, int r) {
  int sum = 0;
  each(i, l, r) {
    sum += a[i];
  }

  return sum;
}

void solve() {
  // riseq(n, a);

  // seq(illness, n);
  // illness[1] = true;
  riseq(n, a);
  int ill_position = a[1];
  
  seq(illness, n);
  sort(a, 1, n, [&](int a, int b){
    return abs(a) < abs(b);
  });
  each(i, 1, n){
    if(a[i] == ill_position){
      illness[i] = true;
    }
  }

  int leftward = 0;
  int rightward = 1;
  int gone = 2;
  seq(status, n);

  each(i, 1, n) {
    if (a[i] < 0) {
      status[i] = leftward;
    } else {
      status[i] = rightward;
    }
  }

  seq(prev_status, n);
  repeat(1000) {
    each(i, 1, n) {
      prev_status[i] = status[i];
    }

    each(i, 1, n) {
      if (prev_status[i] == leftward) {
        status[i] = gone;
      } else {
        break;
      }
    }
    reveach(i, n, 1) {
      if (prev_status[i] == rightward) {
        status[i] = gone;
      } else {
        break;
      }
    }

    each(i, 1, n - 1) {
      if (prev_status[i] == rightward && prev_status[i + 1] == leftward) {
        status[i] = leftward;
        status[i + 1] = rightward;

        illness[i] = max(illness[i], illness[i + 1]);
        illness[i + 1] = max(illness[i], illness[i + 1]);
      }
    }
  }

  prn(sum_seq(illness, 1, n));
}
