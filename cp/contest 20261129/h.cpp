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
int inf = LLONG_MAX / 10;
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

void prn(){
	cout << '\n';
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
	// numbers, required pairs (valid)
	readint(n);
	readint(k);
	
	readseq(a, 1, n);
	
	sort(a, 1, n);
	
	// min cost when you pick the last pair or not, prev...
	seq cl(n + 5, inf);
	seq cnl(n + 5, inf);
	seq pcl(n + 5, inf);
	seq pcnl(n + 5, inf);
	
	cl[0] = 0;
	cnl[0] = 0;
	
	each(i, 1, n-1){
		// pair i and i + 1
		int c = abs(a[i] - a[i+1]);
		
		each(pc, 0, (i + 1)/2){			
			pcl[pc] = cl[pc];
			pcnl[pc] = cnl[pc];
		}
				
		// pair count
		each(pc, 1, (i + 1)/2){			
			cnl[pc] = min(pcl[pc], pcnl[pc]);
		}

		each(pc, 1, (i + 1)/2){			
//			cl[pc] = min(cl[pc], cnl[pc - 1] + c);
			cl[pc] = pcnl[pc - 1] + c;
		}
	
//		each(j, 1, (i + 1)/2){
//			pr(i);
//			pr(j);
//			pr(cl[j]);
//			pr(cnl[j]);
//			prn();
//		}
//		prn();
//		// pair count
//		each(pc, 1, inf){
//			// it will coexist simultaneously
//			if(cl[pc - 1] == inf){
//				break;
//			}		
//			
//			cnl[pc] = min(cl[pc], cnl[pc]);	
//			cl[pc] = cnl[pc - 1] + c;
//		}
	}
	
//	each(i, 1, n / 2){
//		pr(cl[i]); 
//	}
//	write('\n');
//	each(i, 1, n / 2){
//		pr(cnl[i]); 
//	}
	
	write(min(cl[k], cnl[k]));
}
//void solve(){
//	// numbers, required pairs (valid)
//	readint(n);
//	readint(k);
//	
//	readseq(a, 1, n);
//	
//	sort(a, 1, n);
//	
//	// min cost when you pick the last pair or not
//	seq cl(n + 5, inf);
//	seq cnl(n + 5, inf);
//	
//	cl[0] = 0;
//	cnl[0] = 0;
//	
//	each(i, 1, n-1){
//		// pair i and i + 1
//		int c = abs(a[i] - a[i+1]);
//		
//		// pair count
//		each(pc, 1, (i + 1)/2){			
//			cnl[pc] = min(cl[pc], cnl[pc]);	
//			cl[pc] = cnl[pc - 1] + c;
//		}
////		// pair count
////		each(pc, 1, inf){
////			// it will coexist simultaneously
////			if(cl[pc - 1] == inf){
////				break;
////			}		
////			
////			cnl[pc] = min(cl[pc], cnl[pc]);	
////			cl[pc] = cnl[pc - 1] + c;
////		}
//	}
//	
//	write(min(cl[k], cnl[k]));
//}














