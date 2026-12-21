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

n in e6.

n = a + b/c where a b c has exact 9 digits in total of 1 to 9

9! is acceptable. it's less than e8.
wait, you have to divide such perm into 3.
it's 8 * 7 / 2, still acceptable maybe.

but im not quite familiar w "next perm".



for each i in 1, n - 1, rem = n - i.
if i already invalid break,
for factor in 1, inf, if digit count exceeds break.
otherwise check whether digit cound valid (exact 9 in total),
and check the presense of each digit

digit count is floor(log10(n)) + 1

for time,
you would fill 9 digits.
for small i (e.g. e0), rem is large, and number of loops
within 8 digits are negligible.
for large i (e.g. e8), you only fill 1 digit.
for medium i (e.g. e5), you fill 4 digits via step of rem.
well it can be...

rem might not be large for i = 1. like for n = 2, i = 1.
you have to construct a/b = rem = 1;
and you literally loop from rem * e7 to rem * (e8 - 1)
e8 total. acceptable?
n. you do not. it's (i * rem)/i, so i is atmost e4.

just proceed.



interesting, just 3 test cases.



editorial

algo tag: complete search

如果这道题去枚举 a，再去一个一个枚举 b，算出 c，最后再验证，会极其的麻烦。

我们不如这样想：将 a,b,c 中的所有数字连在一起，是不是就是一个 1 ~ 9 的全排列？

我们以样例为例：对于 82+ 
197
3546
​
  而言，这个全排列就是 823546197。这样，我们去枚举 1 ~ 9 的全排列会轻松许多，时间上也会快很多。

写代码时，可以选择手打深搜，也可以用一下 next_permutation 这个函数（非常的好用）。

> 如果这道题去枚举 a，再去一个一个枚举 b，算出 c，最后再验证，会极其的麻烦。

wait really?

how fast is it. maybe 9! * 8 * 7 / 2.

and my approach takes n * e4?. maybe actually
n 
+ valid n (= perm n out of 9, approxeq 9!)
* sqrt(rem digits (= e(9 - digit(1 to n)) = ne(9-n) avg)
/rem (approxeq 1, or sqrtn actually 
since rem is smallest for most i in n*e-1, n)
or maybe some 1/1 + 1/2 + 1/3... int?)
= 9! * sqrt(ne(9 - n) / sqrt(n))

just similar.

bench:
15ms mine
182ms theirs

so actually it's quite significant. idk.
math proof of time complexity is hard!

pxb0801
爱过了，就不遗憾 || 我常常追忆过去 || 生活既可以朝九晚五，又可以浪迹天涯
关注162粉丝352排名136等级分1836

创建时间：2022-11-03 23:17

pjr_freopen
3 年前
%%%初二六班pxb



> 一看到这道题时限 3 秒，我们就可以枚举出 1~9 的全排列。
really?
well it _is_ 1s. 
> 原题时限 3 秒, 64M。蓝桥杯 2013 年第四届省赛



对于全排列，可以使用 STL 中的 next_permutation 函数，可以给出当前排列的下一个排列。如果已是最后一个排列，则返回 false。

int main(){
	cin>>N;
	do{
		for(int i=1;i<=7;i++){
			for(int j=i+1;j<=8;j++){//拆分
				int a=tonum(1,i);
				int b=tonum(i+1,j);
				int c=tonum(j+1,9);
				if((N-a)*c==b) ans++;//因为是int类型，除法不方便，所以转换为等价的乘法
			}
		}
	}while(next_permutation(num+1,num+10));//找下一个全排列函数
	cout<<ans;
	return 0;
}



递归
每次在还没有使用过的数中选择一个，确认一下这个数有没有被用过，然后选择把它放在整数部分，分子还是分母。

计算带分数的值的时候，用分子除以分母，加上整数部分，与原数比较。注意判断一下是否能够整除。

结果TLE了（时间复杂度和给定的正整数无关，跑出来 1.05s 左右）

话说本题时限不是3s吗

思考一下有没有可以剪枝的地方？

我们可以按照顺序，先枚举整数，再枚举分子，最后枚举分母。

也就是说，如果在这一步选择把这个数放在了分子，就不能把下一步选择的数重新放在整数部分。

我们知道，带分数三个部分都不能出现 0 ，这意味着如果把所有的数码全部枚举完毕之后，还没有数字出现在分母位置上，即：分母为 0 ，这种方案就必定挂了。

往前推，如果第 8 个数码枚举完毕后还没有数字在分子位置上，那么第 9 个数码必定要摆在分子位置上，但是这样分母为 0 了。

如果把它摆在分母位置上则分子为 0 。所以，检查第 8 个数码是否摆在整数部分，如果是，那么就可以舍弃这种状态。

a bit messy idea.
maybe same approach.

dfs?

void dfs(int step,int type){
	if(step==9&&type==2)return;//剪枝 
	if(step==8&&type==1)return;
	if(step>9){
		if(type!=3)return;//如果分母没有数字，肯定挂了 
		if(mtype[9]!=3)return;
		int sum=0,i=1,reg1=0,reg2=0;
		while(mtype[i]==1)//整数部分 
			sum=sum*10+mry[i++];
		while(mtype[i]==2)//分子 
			reg1=reg1*10+mry[i++];
		while(mtype[i]==3)//分母 
			reg2=reg2*10+mry[i++];
		if(reg1%reg2!=0)return;//如果不是整数，必定不符合要求 
		sum+=reg1/reg2;
		if(sum==n)cnt++;
		return;
	}
	for(int i=1;i<=9;i++){
		if(used[i])continue;
		used[i]=1;
		mry[step]=i;
		mtype[step]=type;
		for(int j=type;j<=3;j++)//枚举不同位置 
			dfs(step+1,j);
		used[i]=0;
		mry[step]=0;
		mtype[step]=0;
	}
}



#include<bits/stdc++.h>
#define stoi(str,pos,len) atoi(str.substr(pos,len).c_str())//子串转整数
using namespace std;
int main()
{
	string s="123456789";
	int n,t=0,a,b,c,i,j;
	cin>>n;
	while(next_permutation(s.begin(),s.end()))//枚举全排列
	for(i=1;i<=7;i++)
	{
		a=stoi(s,0,i);
		if(a>=n) break;
		for(j=1;j<=8-i;j++)
		{
			b=stoi(s,i,j);
			c=stoi(s,i+j,9-i-j);
			if(b%c==0&&a+b/c==n) t++;
		}
	}
	printf("%d\n",t);  
	return 0;
}

*/

int digit_count(int n) {
  return floor(log10(n)) + 1;
}

void solve() {
  ri(n);

  int count = 0;

  // a + b/c
  each(a, 1, n - 1) {
    int a_ok = true;

    int t = a;
    seq(has_seen, 10);
    while (t > 0) {
      if (t % 10 == 0) {
        a_ok = false;
        break;
      }

      if (has_seen[t % 10]) {
        a_ok = false;
        break;
      }
      has_seen[t % 10] = true;
      t /= 10;
    }

    if (!a_ok) {
      continue;
    }

    int rem = n - a;

    each(factor, 1, inf) {
      int b = rem * factor, c = factor;

      int ndigit = digit_count(a) + digit_count(b) + digit_count(c);
      if (ndigit > 9) {
        break;
      }

      if (ndigit != 9) {
        continue;
      }

      bool ok = true;

      seq(has_seen, 10);

      int t;

      t = a;
      while (t > 0) {
        if (t % 10 == 0) {
          ok = false;
          break;
        }

        if (has_seen[t % 10]) {
          ok = false;
          break;
        }
        has_seen[t % 10] = true;
        t /= 10;
      }

      t = b;
      while (t > 0) {
        if (t % 10 == 0) {
          ok = false;
          break;
        }

        if (has_seen[t % 10]) {
          ok = false;
          break;
        }
        has_seen[t % 10] = true;
        t /= 10;
      }

      t = c;
      while (t > 0) {
        if (t % 10 == 0) {
          ok = false;
          break;
        }

        if (has_seen[t % 10]) {
          ok = false;
          break;
        }
        has_seen[t % 10] = true;
        t /= 10;
      }

      if (ok) {
        count += 1;
      }
    }
  }

  prn(count);
}

// for each i in 1, n - 1, rem = n - i.
// if i already invalid break,
// for factor in 1, inf, if digit count exceeds break.
// otherwise check whether digit cound valid (exact 9 in total),
// and check the presense of each digit
