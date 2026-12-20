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
#define sqrt sqrtl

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

n in 2e5, npick, nitem in 0, 2e5, v in e9



maybe some heuristics.

maintain minq of npick.
(get npick, then pop + push when > npick, skip otherwise)
you try to yield value until npick.
you then yield ten (atmost nitem) values for each, until <= min.
you then yield all left for each, until <= min.



wtf, 1 re.
segfault invalid mem ref

yeah, it's out of bound.



maybe there is no top at all.

npick == 0?!



editorial

no heuristics at all.
you could only pick the next yield of certain card.
so you simply maintain maxq of avail cards.

struct Node{
    int val,v,k,remain;
    bool operator<(const Node& o)const{
        return val<o.val;
    }
};
priority_queue<Node>pq;



struct node {
    int val, v, cnt, idx;
    bool operator<(const node& t)const {
        return val < t.val;
    }
};



interesting,
they can bisearch v for npick
achieving nlogv
(standard approach: nlogn for maxq of n cards)
(my approach: weird/volatile, npicklognpick + ntryn + nnitem?)
CDSuperDuo
新六蒟蒻||不相信有完不成的任务，不相信有克服不了的困难，不相信有战胜不了的敌人！||壶关和其他信息见主页
关注279粉丝230排名3k等级分1152

什么？堆？标签里面居然有堆？

没听过，只好用二分了。

简单吧！
我这个五年级的蒟蒻都能 AC。





*/

void solve() {
  ri(n, npick);
  rseq(a, n);
  rseq(nitem, n);

  if(npick == 0){
    prn(0);
    return;
  }

  // prn(a[10000000000]);

  // 0..nitem
  seq(nyield, n);
  minq topk;

  // prn(topk.top());

  // yield npick
  int c = 0;
  each(i, 1, n) {
    if (c == npick) {
      break;
    }
    each(j, 1, nitem[i]) {
      if (c == npick) {
        break;
      }
      nyield[i] = j;
      topk.push(a[i] / j);
      c += 1;
      info(i, a[i], j, a[i] / j);
    }
  }

  info("yielded npick on topk");

  // yield ten for each as floor
  int ntry = 10;
  each(i, 1, n){
    each(j, nyield[i] + 1, atmost(ntry, nitem[i])){
      int v = a[i] / j;

      if(v <= topk.top()){
        break;
      } else {
        topk.pop();
        topk.push(v);
        nyield[i] += 1;
        info(i, a[i], j, a[i] / j);
      }
    }
  }

  info("yielded ten atmost");

  // yield all left
  each(i, 1, n){
    each(j, nyield[i] + 1, nitem[i]){
      int v = a[i] / j;

      if(v <= topk.top()){
        break;
      } else {
        topk.pop();
        topk.push(v);
        nyield[i] += 1;
        info(i, a[i], j, a[i] / j);
      }
    }
  }

  int sum = 0;
  repeat(npick){
    sum += topk.top();
    topk.pop();
  }

  prn(sum);
}
// void solve() {
//   ri(n, npick);
//   rseq(a, n);
//   rseq(nitem, n);

//   // 0..nitem
//   seq(nyield, n);
//   minq topk;

//   // yield npick
//   int c = 0;
//   each(i, 1, n) {
//     if (c == npick) {
//       break;
//     }
//     each(j, 1, nitem[i]) {
//       if (c == npick) {
//         break;
//       }
//       nyield[i] = j;
//       topk.push(a[i] / j);
//       c += 1;
//       info(i, a[i], j, a[i] / j);
//     }
//   }

//   info("yielded npick on topk");

//   // yield ten for each as floor
//   int ntry = 10;
//   each(i, 1, n){
//     each(j, nyield[i] + 1, atmost(ntry, nitem[i])){
//       int v = a[i] / j;

//       if(v <= topk.top()){
//         break;
//       } else {
//         topk.pop();
//         topk.push(v);
//         nyield[i] += 1;
//         info(i, a[i], j, a[i] / j);
//       }
//     }
//   }

//   info("yielded ten atmost");

//   // yield all left
//   each(i, 1, n){
//     each(j, nyield[i] + 1, nitem[i]){
//       int v = a[i] / j;

//       if(v <= topk.top()){
//         break;
//       } else {
//         topk.pop();
//         topk.push(v);
//         nyield[i] += 1;
//         info(i, a[i], j, a[i] / j);
//       }
//     }
//   }

//   int sum = 0;
//   repeat(npick){
//     sum += topk.top();
//     topk.pop();
//   }

//   prn(sum);
// }
