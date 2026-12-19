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
  rseq(a, 1, n);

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

F(int, max_) {
  int _ = -inf;
  U(_ = (v > _) ? v : _);
  return _;
}
#define max max_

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



*/

void solve() {
  
}

// Debug

void force_tle() {
  while (true) {
  }
}

void force_re() {
  assert(false);
}

void force_mle() {
  vector<vector<int>> leak;
  while (true) {
    leak.push_back(vector<int>(1000000, 42));
  }
}

void force_wa() {
  cout << "wrong answer";
  exit(0);
}

// Data Structure Methods

auto pop(auto&& container) {
  auto value = container.top();

  container.pop();

  return value;
}

// Math

auto ln = [](auto a) { return log(a); };

auto logab = [](auto a, auto b) { return ln(a) / ln(b); };

int pow_(int base, int exp, int mod = modulo) {
  int res = 1;
  base %= mod;

  while (exp > 0) {
    if (exp & 1) {  // exp % 2 == 1
      res = res * base % mod;
    }
    base = base * base % mod;
    exp >>= 1;  // exp /= 2;
  }
  return res;
}
#define pow pow_

// must be coprime
int mod_inverse(int n, int mod = modulo) {
  return pow_(n, mod - 2, mod);
}

// Numeric / Number Theory

int gcd(int a, int b) {
  return b == 0 ? a : gcd(b, a % b);
}

int lcm(int a, int b){
  return a * b / gcd(a, b);
}

bool is_prime(int n) {
  if (n <= 2) {
    return n == 2;
  }

  int upperbound = ceil(sqrt(n)) + 1;

  each(i, 2, upperbound) {
    if (n % i == 0 && i != 1 && i != n) {
      return false;
    }
  }

  return true;
}

const int max_n = 1e8;
const int max_prime_n = 6e6;
bool is_prime_sieve[max_n + 5];
int primes[max_prime_n + 5];

// i in [2, n] -> is_prime
auto prime_sieve(int n) {
  each(i, 2, n) {
    is_prime_sieve[i] = true;
  }

  int base = 2;

  while (base <= n) {
    if (!is_prime_sieve[base]) {
      base += 1;
      continue;
    }

    int i = 2;
    while (base * i <= n) {
      is_prime_sieve[base * i] = false;

      i += 1;
    }

    base += 1;
  }
}

auto digit_sum(int n) {
  int sum = 0;
  while (n > 0) {
    sum += n % 10;
    n /= 10;
  }
  return sum;
}

int digit_count(int n){
  return ceil(logab(n + 1, 10));
}

bool is_square(int n){
  int l = floor(sqrt(n)), r = ceil(sqrt(n));
  return l * l == n || r * r == n;
}

// digits rtl -> n, a
auto convert_base(int n, int base){
  seq(a, 1000);
  int ndigit = 0;
  
  while(n > 0){
    ndigit += 1;
    a[ndigit] = n % base;
    n /= base;
  }

  return make_pair(ndigit, a);
}

// Combinatorics

int comb(int n, int r, int mod = modulo) {
  if (r < 0 || r > n) return 0;
  if (r == 0 || r == n) return 1;

  if (r > n - r) {
    r = n - r;
  }

  int result = 1;
  each(i, 1, r) {
    result = (result * (n - r + i) * mod_inverse(i, mod)) % mod;
  }
  return result;
}

int perm(int n, int r, int mod = modulo) {
  if (r < 0 || r > n) return 0;

  int result = 1;
  each(i, n, n - r + 1) {
    result = (result * i) % mod;
  }
  return result;
}

// Iterables

auto top(int k, auto&&... v) {
  maxq a;
  (a.push(v), ...);

  seq(result, k);

  each(i, 1, k) {
    result[i] = pop(a);
  }
  return result;
}

auto sum_seq(auto&& a, int l, int r) {
  int sum = 0;
  each(i, l, r) {
    sum += a[i];
  }

  return sum;
}

auto prod_seq(auto&& a, int l, int r) {
  int prod = 1;
  each(i, l, r) {
    prod *= a[i];
  }

  return prod;
}

auto map_seq(auto&& a, int l, int r, auto fn) {
  seq(results, r);

  each(i, l, r) {
    results[i] = fn(a[i]);
  }

  return results;
}

auto prefix_sum(auto&& a, int l, int r) {
  seq(sum_a, r);

  each(i, l, r) {
    if (i == l) {
      sum_a[i] = a[i];
    } else {
      sum_a[i] = sum_a[i - 1] + a[i];
    }
  }

  return sum_a;
}

auto suffix_sum(auto&& a, int l, int r) {
  seq(sum_a, r);

  reveach(i, r, l) {
    if (i == r) {
      sum_a[i] = a[i];
    } else {
      sum_a[i] = a[i] + sum_a[i + 1];
    }
  }

  return sum_a;
}

// max index satisfying value <= target in an ascending sequence
// l - 1 if such index doesnt exist
int bisearch(auto&& a, int l, int r, int target) {
  if (!(a[l] <= target)) {
    return l - 1;
  }

  int mid, mid_value;

  while (l < r) {
    // ceil(avg(l, r))
    mid = (l + r + 1) / 2;
    assert(mid != l);

    mid_value = a[mid];

    if (mid_value <= target) {
      l = mid;
    }
    if (mid_value > target) {
      r = mid - 1;
    }
  }
  assert(l == r);

  return l;
}

// max index satisfying value < target in an ascending sequence
// l - 1 if such index doesnt exist
int bisearch_strict(auto&& a, int l, int r, int target) {
  if (!(a[l] < target)) {
    return l - 1;
  }

  int mid, mid_value;

  while (l < r) {
    // ceil(avg(l, r))
    mid = (l + r + 1) / 2;
    assert(mid != l);

    mid_value = a[mid];

    if (mid_value < target) {
      l = mid;
    }
    if (mid_value >= target) {
      r = mid - 1;
    }
  }
  assert(l == r);

  return l;
}

// Graph

// weight, destination
using path = pair<int, int>;

// graph (i.e. neighbors, or adjacency list): start -> {weight, end}[]
// distance = sum of weight from source to destination on current optimal path
// weight = weight on an edge, between neighbors (start -> end)
auto dijkstra(auto&& graph, int point_count, int source) {
  vector<int> distance(point_count + 5, inf);
  priority_queue<path, vector<path>, greater<path>> shortest_path;

  distance[source] = 0;
  shortest_path.push({0, source});

  while (!shortest_path.empty()) {
    auto [current_distance, start] = pop(shortest_path);

    if (current_distance != distance[start]) {
      continue;
    }

    for (auto [weight, end] : graph[start]) {
      int new_distance = current_distance + weight;

      if (new_distance < distance[end]) {
        distance[end] = new_distance;

        shortest_path.push({new_distance, end});
      }
    }
  }

  return distance;
}

// Set

auto set_(auto&& a, int l, int r) {
  seq(result, r);
  int count = 0;

  dict has_seen;

  each(i, l, r) {
    auto value = a[i];

    if (has_seen[value]) {
      continue;
    }
    has_seen[value] = true;

    count += 1;
    result[count] = value;
  }

  return make_pair(count, result);
}
#define set set_

struct dsu {
  vector<int> parent;
  vector<int> size;

  dsu(int n) : parent(n + 5), size(n + 5) {
    each(i, 1, n) {
      parent[i] = i;
      size[i] = 1;
    }
  }

  // find root of i, compact path alongside if needed
  auto find(int i) {
    if (parent[i] == i) {
      return i;
    }

    parent[i] = find(parent[i]);
    return parent[i];
  }

  // move elements of set of b to set of a
  auto unite(int a, int b) {
    int parent_a = find(a);
    int parent_b = find(b);

    if (size[parent_a] < size[parent_b]) {
      swap(parent_a, parent_b);
    }

    parent[parent_b] = parent_a;

    size[parent_a] += size[parent_b];
    size[parent_b] = 0;
  }

  auto is_united(int a, int b) { return find(a) == find(b); }
};
