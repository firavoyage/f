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

//#define sort_(a, l, r) sort(a, a + l, a + r + 1); 

void solve(){
	readint(n);
	readint(m);

	readseq(a, 1, n);
	readseq(b, 1, m);
	
	sort(a, 1, n);
	sort(b, 1, m);

//	int a[n + 5];
//	each(i, 1, n){
//		read(a[i]);
//	}
//	int b[m + 5];
//	each(i, 1, m){
//		read(b[i]);
//	}
//	
//	sort(a + 1, a + n + 1);

	int bi = m;
	
	int count = 0;
	
	reveach(i, n, 1){
		int value = a[i];
		int match = b[bi];
		
		if(match >= value){
			count += 1;
			bi -= 1;
		}
		
		if(bi < 1){
			break;
		}
	} 
	
	write(count);
}














