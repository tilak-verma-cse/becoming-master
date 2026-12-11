# 6-Month Beginner-to-Master Roadmap

Built for someone starting **C++ from zero**, leveraging a **30-day Holiday Sprint (12–13h/day)** followed by an **8h/day Regular Grind** across Months 2–6.

---

## Month 1 — 30-Day Holiday Sprint (12–13h/day)

Goal: Build complete fluency in C++20 + STL, master core DSA patterns, enter Codeforces contests without fear, earn your first Google Cloud Skill Badges, and ship Project #1.

### Week 1 (Days 1–7): C++ Fundamentals, Complexity & STL
- **C++ from Zero**:
  - Setup (`g++`, fast I/O), variables, data types (`int`, `long long`, `double`, `char`, `bool`), overflow rules (`1e9` vs `1e18`).
  - Conditionals, loops, functions (pass-by-value vs pass-by-reference `&`), pointers vs references, arrays, `std::string`, `struct` & basic `class`.
- **Complexity Analysis**:
  - Big-O time & space complexity, estimating `10^8` operations/sec rule, recognizing constraints (`N <= 20`, `N <= 10^3`, `N <= 10^5`, `N <= 10^9`).
- **C++ STL Mastery**:
  - Containers: `vector`, `string`, `pair`, `tuple`, `set`, `unordered_set`, `multiset`, `map`, `unordered_map`, `stack`, `queue`, `deque`, `priority_queue`.
  - Algorithms: `sort` (custom comparators/lambdas), `reverse`, `min_element`/`max_element`, `lower_bound`, `upper_bound`, `accumulate`, `next_permutation`.
- **Weekly Targets**:
  - Solve **40–50 easy problems**: Codeforces 800-rated problems + LeetCode Easy (Arrays/Strings/Hashing).
  - Earn **1–2 foundational Google Cloud Skill Badges** & set up public Google Developer Profile.

### Week 2 (Days 8–14): Core Patterns, Binary Search & Recursion
- **Patterns**:
  - Two Pointers (opposite ends, slow/fast), Sliding Window (fixed & variable size).
  - Prefix Sums (1D & 2D), Difference Arrays, Hashing / Frequency maps.
  - Sorting + Greedy intuition.
- **Binary Search**:
  - Standard binary search, `lower_bound`/`upper_bound`, **Binary Search on Answer** (monotonic predicates).
- **Recursion & Backtracking**:
  - Recursion trees, base cases, subsets, permutations, combination sum, N-Queens / grid paths.
- **Weekly Targets**:
  - Solve **60+ problems** across Codeforces (800–1000 rated), LeetCode Easy/Medium, and InterviewBit Arrays/Binary Search/Two Pointers.
  - Compete in your **first 2 Codeforces Div. 4 / Div. 3 contests** (live or virtual) and **upsolve at least +2 problems** you couldn't solve in contest.

### Week 3 (Days 15–21): Linear Structures, Trees, Heaps & Greedy
- **Linked Lists, Stacks & Queues**:
  - Singly/doubly linked lists, fast/slow cycle detection, reversal.
  - Monotonic Stack (Next Greater Element, Largest Rectangle in Histogram), Monotonic Queue (Sliding Window Maximum).
- **Trees & BSTs**:
  - Binary Tree traversals (DFS preorder/inorder/postorder, BFS level-order), height, diameter, balanced tree check, LCA basics.
  - Binary Search Trees (insert, search, validate, kth smallest).
- **Heaps & Greedy**:
  - `priority_queue` (min-heap & max-heap), Top-K pattern, merge K sorted lists, interval scheduling & greedy proofs.
- **Weekly Targets**:
  - Start **InterviewBit** topic buckets systematically alongside **LeetCode Mediums**.
  - Maintain daily upsolving and log every missed pattern in [TRACKER.md](TRACKER.md).

### Week 4 (Days 22–30): Graphs, Intro DP & First Launch
- **Graphs**:
  - Representations (adjacency list vs matrix), BFS (shortest path in unweighted graph), DFS (connected components, flood fill, bipartite check).
  - Cycle detection (undirected & directed), Topological Sort (Kahn's BFS & DFS), Dijkstra's algorithm, Disjoint Set Union (DSU with path compression & union by rank).
- **Intro Dynamic Programming (DP)**:
  - Memoization vs Tabulation, state definition & transitions.
  - Classic 1D DP (Climbing Stairs, House Robber, Coin Change, LIS), 2D/Grid DP (Unique Paths, Min Path Sum), 0/1 Knapsack, Longest Common Subsequence (LCS).
- **Weekly & Month-1 Targets**:
  - **Ship Project #1** (C++ CLI tool — see [PROJECTS-AND-LINKEDIN.md](PROJECTS-AND-LINKEDIN.md)) with clean GitHub README.
  - Earn **4–6 Google Cloud Skill Badges** total in Month 1.
  - Publish **2–3 LinkedIn updates** showing real code, badges, and your Project #1 demo.

---

## Months 2–3 — Intermediate Mastery (8h/day)

Goal: Break out of beginner tier into solid intermediate engineering & competitive problem solving.

- **Codeforces Progression**:
  - Rating path: **Newbie -> Pupil (1200+) -> Specialist (1400+)**.
  - Compete in every Div. 3 / Div. 2 contest (or virtual contest if timing clashes).
  - **Upsolving rule**: After every contest, solve the next 2 problems rated **+100 to +200** above your current rating.
  - Topics: Bit manipulation, constructive algorithms, math/GCD/primes/modular arithmetic, interactive problems, tree DP & graph extensions.
- **LeetCode & InterviewBit**:
  - Complete a structured core sheet (**NeetCode 150** or **Striver A2Z** core topics).
  - Reach **250–300 total problems solved** with strong comfort on Medium problems under 25–30 minutes.
  - Use **InterviewBit** timed drills to build speed and accuracy without hints.
- **Google Cloud & Developer Ecosystem**:
  - Join the active **Google Cloud Arcade** season; complete Arcade Games, Trivia, and Skill Badges consistently toward your target goodies tier.
  - Follow the **Cloud Digital Leader** / **Associate Cloud Engineer** learning path on Cloud Skills Boost.
- **Projects & Portfolio**:
  - Ship **Project #2** (Month 2: Algorithm Visualizer or Competitive Programming Dashboard) and **Project #3** (Month 3: Full-Stack app deployed on Google Cloud Run).

---

## Months 4–6 — Master Mode (8h/day)

Goal: Push competitive rating toward Expert/Candidate Master, achieve interview-ready DSA fluency, earn high-signal cloud credentials, and launch a flagship capstone.

- **Codeforces Advanced Topics**:
  - Rating push: **Specialist (1400) -> Expert (1600+) -> Candidate Master (1900+)**.
  - Data Structures: **Fenwick Tree (BIT)**, **Segment Tree** (point update, lazy propagation), Sparse Table.
  - Dynamic Programming: **DP on Trees**, **Bitmask DP**, Digit DP, DP optimizations basics.
  - Graphs & Math: Bellman-Ford, Floyd-Warshall, MST (Kruskal/Prim), Bridges & Articulation Points, SCC (Kosaraju/Tarjan), Combinatorics (`nCr mod p`), Sieve & Prime Factorization.
- **Interview Mastery & CS Fundamentals**:
  - **LeetCode Medium/Hard** timed mocks (2 mediums in 45 min, or 1 medium + 1 hard in 60 min).
  - Finish core **InterviewBit** tracks cleanly.
  - Solidify CS fundamentals: **OOPs in C++**, **OS** (processes/threads, deadlocks, memory), **DBMS** (SQL, indexing, ACID, normalization), **Computer Networks** (TCP/UDP, HTTP/DNS).
- **Google Cloud & Credentials**:
  - Hit your **Google Cloud Arcade** swag tier milestone.
  - Complete **Associate Cloud Engineer (ACE)** preparation (and sit the exam if targeting certification).
- **Capstone, GitHub & LinkedIn**:
  - Ship **Project #4** (Flagship AI/Cloud Capstone on Google Cloud with architecture diagram, benchmarks, and live demo).
  - Maintain a polished GitHub profile, verified Google Cloud & Developer badges on LinkedIn, and weekly technical posts.
