#include <bits/stdc++.h>
using namespace std;

class Solution {
public:
    // Paste or write your LeetCode / InterviewBit method here
    vector<int> twoSum(vector<int>& nums, int target) {
        unordered_map<int, int> seen;
        for (int i = 0; i < static_cast<int>(nums.size()); ++i) {
            int need = target - nums[i];
            if (seen.count(need)) {
                return {seen[need], i};
            }
            seen[nums[i]] = i;
        }
        return {};
    }
};

int main() {
    Solution sol;

    vector<int> nums = {2, 7, 11, 15};
    int target = 9;
    vector<int> ans = sol.twoSum(nums, target);

    cout << "Output: [";
    for (size_t i = 0; i < ans.size(); ++i) {
        cout << (i ? ", " : "") << ans[i];
    }
    cout << "]\n";

    return 0;
}
