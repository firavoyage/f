random daily problems

# til

11 nov 2026 a

on ascii, lowercase has higher value.

12 nov 2026 a

nlogn on e7 takes less than 50ms.

log e7 is instant, 4ms.

13 nov 2026 a

```cpp
float tolerance = 0.00000000001;
float tolerance = 0.0000000001;
```

that's the only right tolerance. (ten zeros after float point)
nine is fine.

alternatively, consider thinking in int, and cancel out exponents.

13 nov 2026 b

read problem statement carefully. check constraints first.

consider complete search.

16 nov 2026 b

read carefully.
do not work at late night.

20 nov 2026 b

global array is 0 initialized. but not fresh every run.
local modern containers are 0 by default.
local naive arrays, such as `a[n][m]`, are dirty by default.

24 nov 2026 b

use `sqrtl` instead of `sqrt` for large numbers (ll).
otherwise, it may off by one when casted to the same double.
if matters

26 nov 2026 b

validate string index carefully
esp when the index is arbitrarily moving

be clearer. avoid complex if condition.
no need to make it dry. make it self explanatory.

create more test cases.

27 nov 2026 b

think in modular math whenever relevant.
it's almost always better than observation based specific heuristics.

30 nov 2026 b

to "add current count by f(value), and count value",
you may alternatively try mul.

01 dec 2026 a

edge case: the prefix candidate of some s may be longer than s.

02 dec 2026 b

array out of bound, or **`queue.top()` when empty** will re segfault.

dont forget to count after picking.

07 dec 2026 a

when matching consecutive chars in a string,
index often has to jump on match.
keep it in mind.

07 dec 2026 b

`next_permutation(a + l, a + r + 1)` mutates the seq to its next perm, and loop. you may exit if it becomes its initial state again after processing the last case.

actually, it returns false for "last perm". they use `do while next perm`, where initial perm is 0 to n (or increasing).

08 dec 2026 b

int seq e7 mle.

10 dec 2026 b

take samples and find properties (e.g. stability)

11 dec 2026 b

"contains these n numbers" means "contains the exact n numbers, and maybe some more". not "contains every value in these numbers".

15 dec 2026 b

prefix sum: add prev sum, not prev scalar.

bisearch: not within l r edge case.

16 dec 2026 a

use `cin.peek() == '\n' or EOF` to read ints wo knowing n.

use while cin to just read to eof

use `ctrl d` to sim eof in terminal.

16 dec 2026 b

be aware of `i` or `v[i]`.

17 dec 2026 b

some repetitive cycling string can cause tle.
try some heuristics to defeat them.

20261223 a

you can safely declare e7 ll.
but make sure they are global (avoid platform quirks).

when it's close, reserve vector space, and avoid duplicate i j j i.

local vector is safe as global.

20261224 b

unlike js or py, cpp doesnt eval `a && b` to `b`.

global array is vastly faster than local vector.
seems it doesnt loop to initialize.

# wonderings

11 nov 2026 b

the greedy approach

(or the greedy proof)

13 nov 2026 b

some math insights?

27 nov 2026 a

```
c i = 1 + 2 + ... + i = (i+1)i/2
s i = sigma c j for j in 1 to i
= 1/2 * (1 * 2 + 2 * 3 + 3 * 4 + ... i * (i + 1))
```

math shortcut?

14 dec 2026 a

why does comb need mod inv?!

16 dec 2026 b

how do you build a tree if it's not sorted initially

(root on 1, ltr)

---

extended euler theorem

maybe i would have it

> stop learning useless algo

---

idk if there are some data structure 
to just keep last k in a vector

(20261208 b)

---

how much does it take to mle, practically?

(20261223 a)

# skipped

20261223 a

dont quite familiar w dsu, work on b first.



# upsolved

11 nov 2026 b

it's really math heuristics.

"obviously you can"

but why.

# thoughts

10 dec 2026

sim

easy ones

---

quite weird. no math solution. lots of awe from newbies.

https://www.luogu.com.cn/problem/solution/P10424

---

14 dec 2026 a

```cpp
#include<bits/stdc++.h>
#define int long long //一定要开long long
using namespace std;
int n,k,s[100005],ans=0,b[100005];//s前缀和数组，b用于存储前缀和的模数
signed main(){
    cin>>n>>k;
    for(int i=1,t;i<=n;i++)
        cin>>t,s[i]=s[i-1]+t; //输入并计算前缀和
    for(int i=0;i<=n;i++)//注意！必须从0开始，因为0的位置也能和后面的下标构成满足条件的子序列
        ans+=b[s[i]%k]++;//统计答案的同时也要加上当前余数，方便为以后的i服务
    cout<<ans;
    return 0;
}
```

wtf how they think

reasonable though.

# duplicates

- `20261123 b` `20261116 b`

# todo

https://www.luogu.com.cn/problem/P8648

P5490 【模板】扫描线 & 矩形面积并

https://www.luogu.com.cn/problem/P5490

---
