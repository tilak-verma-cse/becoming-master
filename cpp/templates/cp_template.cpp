#include <bits/stdc++.h>
using namespace std;

using ll = long long;
using ull = unsigned long long;
using ld = long double;
using pii = pair<int, int>;
using pll = pair<ll, ll>;
using vi = vector<int>;
using vll = vector<ll>;

#define all(x) (x).begin(), (x).end()
#define sz(x) static_cast<int>((x).size())

#ifdef LOCAL
template <typename T>
void dbg_print(const char* name, const T& val) {
    cerr << "[DBG] " << name << " = " << val << '\n';
}
template <typename T>
void dbg_print(const char* name, const vector<T>& vec) {
    cerr << "[DBG] " << name << " = [";
    for (int i = 0; i < sz(vec); ++i) {
        cerr << (i ? ", " : "") << vec[i];
    }
    cerr << "]\n";
}
#define dbg(x) dbg_print(#x, (x))
#else
#define dbg(x) ((void)0)
#endif

void solve() {
    // Write your solution here
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int t = 1;
    // cin >> t; // Uncomment for multi-testcase problems
    while (t--) {
        solve();
    }
    return 0;
}
