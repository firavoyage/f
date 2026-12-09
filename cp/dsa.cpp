#include <bits/stdc++.h>

using namespace std;

#define repeat(n) for (int _ = 0; _ < n; _ += 1)

// closed interval
#define each(i, a, b) for (int i = a; i <= b; i += 1)
#define reveach(i, b, a) for (int i = b; i >= a; i -= 1)

#define int long long
#define float double
#define seq(a, n) vector<int> a(n + 5)

using dict = unordered_map<int, int>;
using max_queue = priority_queue<int>;
using min_queue = priority_queue<int, vector<int>, greater<int>>;

#define D(key_type, type, a) unordered_map<key_type, type> a;
#define V(type, a, n) vector<type> a(n + 5);

#define readint(...) \
  int __VA_ARGS__;   \
  read(__VA_ARGS__);
#define readfloat(...) \
  float __VA_ARGS__;   \
  read(__VA_ARGS__);
#define readstr(...)  \
  string __VA_ARGS__; \
  read(__VA_ARGS__);
#define readchar(...) \
  char __VA_ARGS__;   \
  read(__VA_ARGS__);

#define readseq(a, l, r) \
  seq(a, r);             \
  read_vec(a, l, r);
#define readcharseq(a, l, r) \
  char a[r + 5];             \
  each(i, l, r) {            \
    read(a[i]);              \
  }

// #define last(a) ((a).size() - 1)
// #define append push_back

int modulo = 1e9 + 7;
int nil = -1;
int inf = LLONG_MAX;

int has_implemented = true;
#define todo assert(has_implemented == false);

// utils

auto read(auto&&... variables) {
  ((cin >> variables), ...);
}

auto read_vec(auto&& a, int l, int r) {
  each(i, l, r) {
    read(a[i]);
  }
}

auto readline(auto&&... s) {
  cin >> ws;  // ignore any trailing whitespace
  ((getline(cin, s)), ...);
}

auto write(auto&&... items) {
  ((cout << items), ...);
}

auto pr(auto&&... items) {
  (write(items, ' '), ...);
}

auto prn() {
  write('\n');
}

auto prn(auto&&... items) {
  (pr(items), ...);

  write('\n');
}

auto prn_vec(auto&& a, int l, int r) {
  each(i, l, r) {
    pr(a[i]);
  }
  write('\n');
}

#define print prn

// debug

#define info(...)             \
  if (should_debug) {         \
    prn("info", __VA_ARGS__); \
  }

auto force_tle() {
  while (true) {
  }
}

auto force_re() {
  assert(false);
}

auto force_mle() {
  vector<vector<int>> leak;
  while (true) {
    leak.push_back(vector<int>(1000000, 42));
  }
}

auto force_wa() {
  cout << "wrong answer";
  exit(0);
}

// std

#define parse_int stoi
#define parse_float stod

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

// string

auto format_float(auto number, auto precision) {
  char buf[64];
  snprintf(buf, sizeof(buf), "%.*f", (precision), (double)(number));
  return string(buf);
}

// math

auto truediv = [](auto a, auto b) { return double(a) / b; };

auto floordiv = [](auto a, auto b) { return floor(double(a) / b); };

auto divmod = [](auto numerator, auto denominator) {
  auto quotient = numerator / denominator, remainder = numerator % denominator;
  return pair{quotient, remainder};
};

auto pow_(int base, int exp, int mod = modulo) {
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

auto mod_inverse(int n, int mod = modulo) {
  return pow_(n, mod - 2, mod);
}

auto min_seq(auto&& a, auto l, auto r) {
  auto minimum = a[l];
  each(i, l, r) {
    if (a[i] < minimum) {
      minimum = a[i];
    }
  }
  return minimum;
}

auto min_(auto... numbers) {
  auto minimum = inf;

  ((minimum = (numbers < minimum) ? numbers : minimum), ...);

  return minimum;
}

auto max_seq(auto&& a, auto l, auto r) {
  auto maximum = a[l];
  each(i, l, r) {
    if (a[i] > maximum) {
      maximum = a[i];
    }
  }
  return maximum;
}

auto max_(auto... numbers) {
  auto maximum = -inf;

  ((maximum = (numbers > maximum) ? numbers : maximum), ...);

  return maximum;
}

auto floor_ = [](auto x) {
  int result = floor(x);
  return result;
};
auto ceil_ = [](auto x) {
  int result = ceil(x);
  return result;
};

// fix

#define pow pow_
#define floor floor_
#define ceil ceil_
#define min min_
#define max max_

void solve();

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

// Numeric / Number Theory

auto top(int k, auto&&... v) {
  max_queue a;
  (a.push(v), ...);

  seq(result, k);

  each(i, 1, k){
    result[i] = pop(a);
  }
  return result;
}

auto digit_sum(int n) {
  int sum = 0;
  while (n > 0) {
    sum += n % 10;
    n /= 10;
  }
  return sum;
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

// Combinatorics

int comb(int n, int r, int mod = modulo) {
  if (r < 0 || r > n) return 0;
  if (r == 0 || r == n) return 1;

  if (r > n - r) {
    r = n - r;
  }

  int result = 1;
  each(i, 1, r) {
    result =
        (result * (n - r + i) * mod_inverse(i, mod)) %
        mod;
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

auto map_seq(auto&& a, int l, int r, auto fn){
  seq(results, r);

  each(i, l, r){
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

// max index satisfying value <= target in an ascending sequence
// l - 1 if such index doesnt exist
auto binary_search(auto&& a, int l, int r, int target){
  if(!(a[l] <= target)){
    return l - 1;
  }

  int mid, mid_value;

  while(l < r){
    // ceil(avg(l, r))
    mid = (l + r + 1) / 2;
    assert(mid != l);

    mid_value = a[mid];

    if(mid_value <= target){
      l = mid;
    }
    if(mid_value > target){
      r = mid - 1;
    }
  }
  assert(l == r);

  return l;
}

// max index satisfying value < target in an ascending sequence
// l - 1 if such index doesnt exist
auto binary_search_strict(auto&& a, int l, int r, int target){
  if(!(a[l] < target)){
    return l - 1;
  }

  int mid, mid_value;

  while(l < r){
    // ceil(avg(l, r))
    mid = (l + r + 1) / 2;
    assert(mid != l);

    mid_value = a[mid];

    if(mid_value < target){
      l = mid;
    }
    if(mid_value >= target){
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

auto set_(auto&& a, int l, int r){
  seq(result, r);
  int count = 0;

  dict has_seen;

  each(i, l, r){
    auto value = a[i];

    if(has_seen[value]){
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
