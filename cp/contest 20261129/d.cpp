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

int max_n = 1000;

void solve(){
//	string s;
	char s[max_n + 500];
	
	each(i, 0, max_n + 50){
		s[i] = '_';
	}
	
	cin.getline(s, max_n + 50, '\n');
	
	int count = 0;
	
	int i = 0;
	
	while(i <= max_n + 5){
		char c = s[i];
		char next = s[i + 1];
		
//		pr(i);
//		pr(c);
		
		if(c == 'm' && next == 't'){
			count += 1;
			i += 2;
		} else {
			if(c == 'm' || c == 't'){
				count += 1;
			}
			
			i += 1;
		}
		
		if(c == '_'){
			break;
		} 
	}
	
	write(count);
}
//void solve(){
////	string s;
//	char s[max_n + 5];
//	
//	each(i, 0, max_n){
//		s[i] = '_';
//	}
//	
//	cin.getline(s, max_n, '\n');
//	
//	int count = 0;
//	
//	int i = 0;
//	
//	while(i < max_n){
//		char c = s[i];
//		char next = s[i + 1];
//		
////		pr(i);
////		pr(c);
//		
//		if(c == 'm' && next == 't'){
//			count += 1;
//			i += 2;
//		} else {
//			if(c == 'm' || c == 't'){
//				count += 1;
//			}
//			
//			i += 1;
//		}
//		
//	}
//	
//	write(count);
//}














