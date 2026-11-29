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

seq a(100);
int rem_1 = 19;
int rem_2 = 20;
int rem_3 = 20;
int count_ = 0;

#define count count_

void search(int i){
	if(i == 61){
		count += 1;
		return;
	}
	
	int prev = a[i - 1];
	
	if(prev == 1){
		if(rem_2 >= 1){
			rem_2 -= 1;	
			a[i] = 2;
			search(i + 1);
			rem_2 += 1;
		}
		if(rem_3 >= 1){
			rem_3 -= 1;	
			a[i] = 3;
			search(i + 1);
			rem_3 += 1;
		}
	}
	
	if(prev == 2){
		if(rem_1 >= 1 && i != 60){
			rem_1 -= 1;	
			a[i] = 1;
			search(i + 1);
			rem_1 += 1;
		}
		if(rem_3 >= 1){
			rem_3 -= 1;	
			a[i] = 3;
			search(i + 1);
			rem_3 += 1;
		}
	}
	
	if(prev == 3){
		if(rem_1 >= 1 && i != 60){
			rem_1 -= 1;	
			a[i] = 1;
			search(i + 1);
			rem_1 += 1;
		}
		if(rem_2 >= 1){
			rem_2 -= 1;	
			a[i] = 2;
			search(i + 1);
			rem_2 += 1;
		}
	}
}


void solve(){
	a[1] = 1;
	
	search(2);
	
	write(count * 3);
}

