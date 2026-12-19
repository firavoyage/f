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

n in 2e5, h in e18

a tree has to be trimmed several times before
dropping <= 5, then 1.

you can skip a step if adjacent trees have exact same experience
let's say i - 1, since one of them has to experience anyway
(actually simultaneously)

2 1 = 1
1 = 0
4 1 = 1
2 1 = 1
6 2 1 = 1 (skip 2)
7 2 1 = 1 (skip 2)
= 5



editorial

greedy?!

> 这种烂题解怎么被顶上去的。。。



必须挑战一波最简单的写法。

这题为什么不用 map 做呢？多方便啊。

#include<bits/stdc++.h>
using namespace std;
const int N = 2e5+10;

int n;
unordered_map<long long, int> mp[2];
long long x;
int ans;

int main() {
    cin >> n;
    for(int i = 1; i <= n; ++i) {
        mp[i & 1].clear();
        cin >> x;
        while(x > 1) {
            if(mp[i-1 & 1].count(x)==false) 
            	ans++; 
            mp[i & 1][x] = 1;
            x = sqrtl(x/2 + 1);
        }
    }
    cout << ans << endl;
    return 0;
}

seems they really like the idea of "prev",
if it's just about adjacents

sqrtl?!

well, bitwise.
just why, there is no mem limit.
clearly i would manually copy instead.



非常明显，这题是个贪心。因为这题是求最小操作次数，而且每次操作都会变小，所以肯定要优先操作大的元素，这样它变小之后才可能和其它元素一起操作以减少操作次数。

那么这个“大”的定义是什么呢？举个栗子，有三个元素，2,4,6，如果每个元素单独修改，2 可以修改成 1，只能修改一次。4 也可以修改成 1，也只能修改一次。而 6 可以修改成 2，再修改成 1，可以修改两次。如果只能修改一个，很明显，我们肯定会优先修改 6。为什么？因为 6 最大？并不是，因为 6 的还能操作的次数最大，操作后有可能和相邻的竹子能够一起砍，一起砍肯定比分开砍操作次数小。

get it



对于每段相同高度的竹子，可以用并查集去维护他们，不妨选取每段竹子最左边的竹子作为这个并查集的根，然后用堆维护这些并查集。堆的排序关键字是每段竹子的高度，和每段竹子左端点所在的位置，前者为排序第一关键字，后者为第二关键字。

wtf



*/

void solve() {
  riseq(n, a);

  vector<dict> step(n + 5);
  
  int c = 0;

  each(i, 1, n){
    while(a[i] != 1){
      step[i][a[i]] = true;
      if(!step[i - 1].count(a[i])){
        c += 1;
      }
      int next = floor(sqrt(a[i] / 2 + 1));
      a[i] = next;
    }
  }

  prn(c);
}
