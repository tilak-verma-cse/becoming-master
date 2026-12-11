#include <iostream>
#include <string>
#include <vector>

using namespace std;

// Functions keep logic modular and reusable.
// Notice `const vector<int>&` passes by const-reference (avoids copying the vector).
int sumArray(const vector<int>& nums) {
    int total = 0;
    for (int x : nums) {
        total += x;
    }
    return total;
}

int main() {
    // 1. Output & variables
    string goal = "Becoming Master";
    int sprintDays = 30;
    cout << "Welcome to " << goal << " (" << sprintDays << "-Day Sprint)!\n";

    // 2. Conditionals & loops
    cout << "Counting first 5 milestones: ";
    for (int day = 1; day <= 5; ++day) {
        if (day == 5) {
            cout << day << " (Week 1 STL!)";
        } else {
            cout << day << ", ";
        }
    }
    cout << "\n";

    // 3. Dynamic array: std::vector
    vector<int> problemsSolved = {3, 5, 4, 6, 7};
    cout << "Total problems in sample week: " << sumArray(problemsSolved) << "\n";

    // 4. Interactive input example (optional: uncomment to test cin)
    /*
    string name;
    cout << "Enter your handle: ";
    cin >> name;
    cout << "Let's grind, " << name << "!\n";
    */

    return 0;
}

/*
 * Day 1 Mini-Exercises (try editing this file or creating new files in cpp/01-basics/):
 * 1. Write a function `int maxInVector(const vector<int>& nums)` that returns the largest element.
 * 2. Read an integer N from `cin` and print whether it is Even or Odd, and Prime or Not Prime.
 * 3. Given a vector of N integers, reverse it in-place using two pointers (left & right index).
 */
