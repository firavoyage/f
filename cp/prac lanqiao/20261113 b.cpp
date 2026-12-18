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

take all smaller ones first.
(otherwise you can always rp larger w rem smaller ones)

assume va < vb

fill smaller backpack first.



0 4 6
3 4
0 3 3 -> no space left for 4
0 4 3*2 -> great

you try to fill in as many larger one as possible.
if not possible, you try to make space by moving to right.

it's impossible to move to left



wa 35pt
consistently less
quite messy code isnt it

maybe it's just incorrect
(rather than impl wrong)

it's not optimal to fill as many b as possible rtl

4 4 6
2*3 inf*4
3 3 0 -> 3 3 4 -> .
4 4 3*2 ideally

i think it's more about rem delta than simple ltr rtl

what about the idea
to make it bigger whenever it can



idk, rather upsolve
it's yellow. im overthinking.

what? complete search?

t in 100, capacity in e9, v in e9, n in 1000



you dont even apply any heuristics!
(like, is it solvable for nfilla, nfillb)

you iterate the na1 na2 na3

n^2 (they say n^3, it's incorrect)

and it's just e8 in total.

deliberate constraints!



wait, tle?

idk. i think they could tle on worst case anyway.

yeah, still tle.

i dont think they could bypass it via conditional early break.
and yet i dont think e8 would fail.



wait, it is n^2 to place two separators.
but you dont have to take all 1000.



it works?!
via global allocation?

#include<bits/stdc++.h>
using namespace std;
int t,bags[5],va,vb,a,b,ans=INT_MIN;
signed main()
{
    cin>>t;
    while(t--)
    {
        ans=INT_MIN;
        cin>>bags[1]>>bags[2]>>bags[3]>>a>>b>>va>>vb;
        for(int i=0;i<=a&&i*va<=bags[1];i++)
            for(int j=0;j<=a-i&&j*va<=bags[2];j++)
                for(int k=0;k<=a-i-j&&k*va<=bags[3];k++)
                    ans=max(ans,i+j+k+min(b,(bags[1]-i*va)/vb)+min(b-min(b,(bags[1]-i*va)/vb),(bags[2]-j*va)/vb)+min(b-min(b,(bags[1]-i*va)/vb)-min(b-min(b,(bags[1]-i*va)/vb),(bags[2]-j*va)/vb),(bags[3]-k*va)/vb));
        cout<<ans<<'\n';
    }
    return 0;//完结撒花
}

and why int min? it's not even correct.
well, it does run at least once on 0 0 0.
so it accidentally fixes it.

(well it really works, reaching 2.84s)
constants are wicked.

yeah, it should be a little greedy.
and in 1s instead of 3.



a solution uses dp and prefix sum
but it's still o n^2

*/

void solve() {
  ri(x, y, z);

  ri(na, nb);

  ri(va, vb);

  if (va > vb) {
    swap(na, nb);
    swap(va, vb);
  }

  int count = 0;

  each(i, 0, na) {
    if (va * i > x) {
      break;
    }
    int nbx = (x - va * i) / vb;
    each(j, 0, na - i) {
      if (va * j > y) {
        break;
      }
      int nby = (y - va * j) / vb;

      int k = min(z / va, na - i - j);
      int nbz = (z - va * k) / vb;

      count = max(i + j + k + min(nbx + nby + nbz, nb), count);
    }
  }

  prn(count);
}
// void solve() {
//   ri(x, y, z);

//   ri(na, nb);

//   ri(va, vb);

//   int count = 0;

//   each(i, 0, na) {
//     if(va * i > x){
//       break;
//     }
//     each(j, 0, na - i) {
//       if(va * j > y){
//         break;
//       }
//       each(k, 0, na - i - j) {
//         if (va * k > z) {
//           break;
//         }

//         count = max(
//             i + j + k +
//                 min((x - va * i) / vb + (y - va * j) / vb + (z - va * k) /
//                 vb,
//                     nb),
//             count);
//       }
//     }
//   }

//   prn(count);
// }
// void solve() {
//   // rseq(a, 3);
//   // rseq(capacity, 3);
//   ri(x, y, z);

//   ri(na, nb);

//   ri(va, vb);

//   int count = 0;

//   each(i, 0, na) {
//     each(j, 0, na - i) {
//       each(k, 0, na - i - j) {
//         if (va * i > x || va * j > y || va * k > z) {
//           continue;
//         }

//         count = max(
//             i + j + k +
//                 min((x - va * i) / vb + (y - va * j) / vb + (z - va * k) /
//                 vb,
//                     nb),
//             count);
//       }
//     }
//   }

//   prn(count);
// }

// auto sum_seq(auto&& a, int l, int r) {
//   int sum = 0;
//   each(i, l, r) {
//     sum += a[i];
//   }

//   return sum;
// }

// void solve() {
//   rseq(capacity, 3)

//   ri(na, nb);
//   ri(va, vb);

//   sort(capacity, 1, 3);
//   if(va > vb){
//     swap(na, nb);
//     swap(va, vb);
//   }

//   // int count = 0;
//   seq(count, 3);

//   each(i, 1, 3){
//     int nfill = min(capacity[i] / va, na);
//     capacity[i] -= va * nfill;
//     count[i] += nfill;
//     na -= nfill;
//   }

//   reveach(i, 3, 1){
//     // make space by moving right
//     each(j, i + 1, 3){
//       int nmove = min(capacity[j] / va, count[i]);

//       count[i] -= nmove;
//       count[j] += nmove;
//       capacity[i] += nmove * va;
//       capacity[j] -= nmove * va;
//     }

//     // a bit awkward (should be counta, countb)
//     // but would work i guess
//     int nfill = min(capacity[i] / vb, nb);

//     capacity[i] -= nfill * vb;
//     count[i] += nfill;
//     nb -= nfill;
//   }

//   prn(sum_seq(count, 1, 3));
// }
// void solve() {
//   rseq(capacity, 3)

//   ri(na, nb);
//   ri(va, vb);

//   sort(capacity, 1, 3);
//   if(va > vb){
//     swap(na, nb);
//     swap(va, vb);
//   }

//   // int count = 0;
//   seq(count, 3);

//   each(i, 1, 3){
//     int nfill = min(capacity[i] / va, na);
//     capacity[i] -= va * nfill;
//     count[i] += nfill;
//     na -= nfill;
//   }

//   reveach(i, 3, 1){
//     // make space by moving right
//     each(j, i + 1, 3){
//       int nmove = min(capacity[j] / va, count[i]);

//       count[i] -= nmove;
//       count[j] += nmove;
//       capacity[i] += nmove * va;
//       capacity[j] -= nmove * va;
//     }

//     // a bit awkward (should be counta, countb)
//     // but would work i guess
//     int nfill = min(capacity[i] / vb, nb);

//     capacity[i] -= nfill * vb;
//     count[i] += nfill;
//     nb -= nfill;
//   }

//   prn(sum_seq(count, 1, 3));
// }
