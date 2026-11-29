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

void solve();

bool is_single_task = true;

signed main(){
	int t = 1;
	if(!is_single_task){
		read(t);
	}
	
	repeat(t){
		solve();
	}
}

void solve(){
	readint(l);
	readint(r);
	
	if(l % 2 == 1){
		l += 1; 
	}
	
	if(r % 2 == 1){
		r -= 1;
	}
	
	if(l > r){
		write(0);
		return;
	}
	
	write((r-l)/2 + 1);
}
















