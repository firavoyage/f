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

#define vec(type, a, n) vector<type> a(n + 5)
#define seq(a, n) vec(int, a, n)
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

you may trim any lqb from the end

rev,
  if 1 to i already works, work
  if not lqb, break

work 1 to i means
  each j from 1 to i
    a[j] = a[i - j + 1]



wow tle, no wonder it's yellow on luogu

t in 10,
sigma size in e6



still one tle on hack.



maybe it looks like

llllllllllallllllllllllllllllllllll

llllllllllaaaaaaaaaaaaaallllllllll

maybe you check the first and the last non special char.



notes from editorial

a simpler approach is to check if the seq of non special char
in the middle works
and, if the prefix on the left works
that's it

*/

void solve() {
  rs(s);

  int first_a_i = 0, last_a_i = 0;
  each(i, 0, s.size() - 1) {
    if (s[i] != 'l' && s[i] != 'q' && s[i] != 'b') {
      first_a_i = i;
      break;
    }
  }
  reveach(i, s.size() - 1, 0) {
    if (s[i] != 'l' && s[i] != 'q' && s[i] != 'b') {
      last_a_i = i;
      break;
    }
  }

  reveach(i, s.size() - 1, 0) {
    // if works, yes
    bool ok = true;
    if (s[first_a_i] != s[i - first_a_i] || s[last_a_i] != s[i - last_a_i]) {
      ok = false;
    } else {
      each(j, 0, i) {
        if (s[j] != s[i - j]) {
          ok = false;
          break;
        }
      }
    }
    if (ok) {
      prn("Yes");
      return;
    }

    // if not lqb, you could not trim any more
    if (s[i] != 'l' && s[i] != 'q' && s[i] != 'b') {
      break;
    }
  }

  prn("No");
}
// void solve() {
//   rs(s);

//   reveach(i, s.size() - 1, 0){
//     // if works, yes
//     bool ok = true;
//     each(j, 0, i){
//       if(s[j] != s[i - j]){
//         ok = false;
//         break;
//       }
//     }
//     if(ok){
//       prn("Yes");
//       return;
//     }

//     // if not lqb, you could not trim any more
//     if(s[i] != 'l' && s[i] != 'q' && s[i] != 'b'){
//       break;
//     }
//   }

//   prn("No");
// }
// void solve() {
//   rs(s);

//   reveach(i, s.size() - 1, 0){
//     // if works, yes
//     bool ok = true;
//     each(j, 0, i){
//       if(s[j] != s[i - j]){
//         ok = false;
//       }
//     }
//     if(ok){
//       prn("Yes");
//       return;
//     }

//     // if not lqb, you could not trim any more
//     if(s[i] != 'l' && s[i] != 'q' && s[i] != 'b'){
//       break;
//     }
//   }

//   prn("No");
// }
