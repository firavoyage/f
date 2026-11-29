#include <bits/stdc++.h>
using namespace std;

#define int long long
#define float double

#define seq vector<int>
#define dict unordered_map<int, int>

#define each(i, a, b) for(int i = a; i <= b; i += 1)
#define reveach(i, b, a) for(int i = b; i >= a; i -= 1)
#define repeat(n) for(int i = 0; i < n; i ++)

#define readint(n) int n; read(n);
#define readseq(a, l, r) seq a(r+5); each(i, l, r){read(a[i]);}

int nil = -1;
int inf;
int modulo;

void read(auto&& v){
	cin >> v; 
}

void write(auto&& v){
	cout << v;
}

void pr(auto&& v){
	cout << v << ' ';
}

void prn(auto&& v){
	cout << v << '\n';
}

void sort_(auto&& a, int l, int r){
	sort(a.begin() + l, a.begin() + r + 1);
}

#define sort sort_

void solve();

bool is_single_task = true;

signed main(){
	ios_base::sync_with_stdio(false);
	cin.tie(nullptr);
	
	int t = 1;
	if(!is_single_task){
		read(t);
	}
	
	repeat(t){
		solve();
	}
}

void solve(){
	readint(n);
	
	readseq(a, 1, n);
	
	int count = a[1];
	
	each(i, 2, n){
		int prev = a[i - 1];
		int current = a[i];
		
		if(prev < current){
			count += current - prev;
		}
	}
	
	write(count);
}














