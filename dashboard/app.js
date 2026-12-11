(function () {
  "use strict";

  var STORAGE_KEY = "becoming_master_v1";

  var PLATFORM_CARDS = [
    { key: "codeforces", label: "Codeforces Solved", handle: "mythicaltilak", url: "https://codeforces.com/profile/mythicaltilak", target: "M1: 70 | M3: 200 | M6: 450", step: 1 },
    { key: "cfRating", label: "Codeforces Rating", handle: "Unrated -> 1600+", url: "https://codeforces.com/contests", target: "M1: 1000 | M3: 1400 | M6: 1600+", step: 10 },
    { key: "leetcode", label: "LeetCode Solved", handle: "qdHGd9SLKl", url: "https://leetcode.com/u/qdHGd9SLKl/", target: "M1: 50 | M3: 200 | M6: 400", step: 1 },
    { key: "interviewbit", label: "InterviewBit Solved", handle: "tilak-verma_230", url: "https://www.interviewbit.com/profile/tilak-verma_230/", target: "M1: 25 | M3: 120 | M6: 250", step: 1 },
    { key: "cloudBadges", label: "Cloud Skill Badges", handle: "Skills Boost", url: "https://www.skills.google/public_profiles/44908126-9699-4087-bb4d-8995ba315742", target: "M1: 5 | M3: 15 | M6: 25+", step: 1 },
    { key: "arcadePoints", label: "Arcade Points", handle: "Swag Tiers", url: "https://go.cloudskillsboost.google/arcade", target: "15 -> 85+ pts", step: 1 },
    { key: "projects", label: "Projects Shipped", handle: "tilak-verma-cse", url: "https://github.com/tilak-verma-cse", target: "M1: 1 | M3: 3 | M6: 4", step: 1 },
    { key: "streak", label: "Daily Streak", handle: "Days", url: "", target: "M1: 30 | M3: 90 | M6: 180", step: 1 }
  ];

  var DEFAULT_SPRINT_TOPICS = [
    "Compiler setup, C++ syntax, I/O, variables, conditionals",
    "Loops, functions, pass-by-reference, time complexity",
    "Arrays, strings, basic math, first 10 CF 800 problems",
    "Pointers, structs/classes, vector & pair",
    "STL: set, unordered_set, map, unordered_map",
    "STL: stack, queue, deque, priority_queue",
    "STL algorithms (sort, lower_bound) + Week 1 Review",
    "Two Pointers pattern (CF + LeetCode)",
    "Sliding Window (fixed & variable size)",
    "Prefix Sums (1D/2D) & Hashing patterns",
    "Binary Search fundamentals & STL bounds",
    "Binary Search on Answer + CF Contest #1 & Upsolve",
    "Recursion fundamentals & recursion trees",
    "Backtracking (subsets, permutations, grids) + Week 2 Review",
    "Linked Lists (pointers, reversal, cycle detection)",
    "Monotonic Stack & Monotonic Queue",
    "Binary Trees (DFS/BFS traversals, height, diameter)",
    "Binary Tree LCA + Binary Search Trees (BST)",
    "Heaps (priority_queue) & Top-K problems",
    "Greedy algorithms & interval problems + InterviewBit",
    "CF Contest #2 + Upsolve + Week 3 Review",
    "Graphs: representations, BFS & DFS, connected components",
    "Graphs: cycle detection & Topological Sort",
    "Graphs: Dijkstra's shortest path",
    "Graphs: Disjoint Set Union (DSU)",
    "Intro DP: memoization vs tabulation, 1D DP",
    "Classic DP: 0/1 Knapsack & Coin Change",
    "Grid DP & Longest Common Subsequence (LCS)",
    "Project #1 polish, README, live demo / tests",
    "Month-1 Mock Contest, full review & capstone prep"
  ];

  var DEFAULT_EARNED_BADGES = [
    { id: "eb-1", title: "Introduction to Generative AI", source: "Google Cloud Skills Boost", date: "Oct 18, 2025", kind: "Skill Badge" },
    { id: "eb-2", title: "Gemini Agent Ready", source: "Google Developer Program", date: "Aug 1, 2026", kind: "Developer Badge" },
    { id: "eb-3", title: "Learning", source: "Google Developer Program", date: "Feb 13, 2026", kind: "Developer Badge" },
    { id: "eb-4", title: "Google Developer Program Premium Tier", source: "Google Developer Program", date: "Jan 30, 2026", kind: "Developer Badge" },
    { id: "eb-5", title: "Android SDK Platform Tools", source: "Google Developer Program", date: "Dec 25, 2025", kind: "Developer Badge" },
    { id: "eb-6", title: "Google Skills", source: "Google Developer Program", date: "Oct 19, 2025", kind: "Developer Badge" },
    { id: "eb-7", title: "Google Cloud Innovator", source: "Google Developer Program", date: "Oct 17, 2025", kind: "Developer Badge" }
  ];

  var DEFAULT_SKILL_MATRIX = [
    {
      category: "C++20 & STL",
      skills: [
        { id: "sk-cpp-syntax", name: "C++ Syntax, I/O & Functions", status: "learning" },
        { id: "sk-cpp-ptr", name: "Pointers & References", status: "locked" },
        { id: "sk-cpp-vec", name: "vector, pair & string", status: "locked" },
        { id: "sk-cpp-map", name: "set & map / unordered_map", status: "locked" },
        { id: "sk-cpp-pq", name: "stack, queue & priority_queue", status: "locked" },
        { id: "sk-cpp-algo", name: "sort, bounds & lambdas", status: "locked" }
      ]
    },
    {
      category: "Core DSA & Patterns",
      skills: [
        { id: "sk-bigo", name: "Big-O Complexity", status: "locked" },
        { id: "sk-2ptr", name: "Two Pointers & Sliding Window", status: "locked" },
        { id: "sk-bsearch", name: "Binary Search on Answer", status: "locked" },
        { id: "sk-rec", name: "Recursion & Backtracking", status: "locked" },
        { id: "sk-ll", name: "Linked Lists & Monotonic Stack", status: "locked" },
        { id: "sk-trees", name: "Binary Trees & BSTs", status: "locked" }
      ]
    },
    {
      category: "Graphs, DP & Competitive Programming",
      skills: [
        { id: "sk-bfsdfs", name: "Graph BFS / DFS & Topo Sort", status: "locked" },
        { id: "sk-dijkstra", name: "Dijkstra & DSU", status: "locked" },
        { id: "sk-dp1", name: "1D / 2D & Knapsack DP", status: "locked" },
        { id: "sk-segtree", name: "Segment Tree / Fenwick Tree", status: "locked" },
        { id: "sk-nt", name: "Number Theory & Combinatorics", status: "locked" },
        { id: "sk-advdp", name: "Tree DP & Bitmask DP", status: "locked" }
      ]
    },
    {
      category: "Google Cloud & DevOps",
      skills: [
        { id: "sk-gcp-found", name: "GCP Core Infrastructure & IAM", status: "learning" },
        { id: "sk-gcp-run", name: "Cloud Run & Containers", status: "locked" },
        { id: "sk-gcp-tf", name: "Terraform on GCP", status: "locked" },
        { id: "sk-gcp-gke", name: "Kubernetes Engine (GKE)", status: "locked" },
        { id: "sk-gcp-bq", name: "BigQuery Analytics", status: "locked" },
        { id: "sk-gcp-vertex", name: "Vertex AI & Gemini Apps", status: "practiced" }
      ]
    },
    {
      category: "Engineering, Portfolio & Career",
      skills: [
        { id: "sk-git", name: "Git & GitHub Workflows", status: "practiced" },
        { id: "sk-supabase", name: "Postgres, Supabase & RLS", status: "practiced" },
        { id: "sk-vercel", name: "Vercel Production Deployments", status: "practiced" },
        { id: "sk-cs", name: "OS, DBMS, CN & OOPs", status: "locked" }
      ]
    }
  ];

  var DEFAULT_PROJECTS = [
    {
      id: "proj-1",
      title: "High-Performance C++ Log Analyzer / Mini KV Store",
      phase: "Week 4 (Month 1)",
      stack: "C++20, STL, File I/O, Benchmarks",
      status: "Planned",
      githubUrl: "",
      liveUrl: ""
    },
    {
      id: "proj-2",
      title: "Algorithm Visualizer / Codeforces Upsolve Dashboard",
      phase: "Month 2",
      stack: "JavaScript, Codeforces API, Interactive Canvas",
      status: "Planned",
      githubUrl: "",
      liveUrl: ""
    },
    {
      id: "proj-3",
      title: "Full-Stack Cloud Utility App on Google Cloud Run",
      phase: "Month 3",
      stack: "Docker, Google Cloud Run, Cloud SQL / Firestore, CI/CD",
      status: "Planned",
      githubUrl: "",
      liveUrl: ""
    },
    {
      id: "proj-4",
      title: "AI + Cloud Flagship Capstone (Gemini / Vertex AI)",
      phase: "Months 5–6",
      stack: "Vertex AI / Gemini, Cloud Run, Caching, Architecture Docs",
      status: "Planned",
      githubUrl: "",
      liveUrl: ""
    }
  ];

  var DEFAULT_RESUME_CHECKLIST = [
    { id: "rc-1", text: "Make Google Developer Profile public (currently Private)", done: false },
    { id: "rc-2", text: "Pin top 4–6 clean repositories on GitHub (tilak-verma-cse)", done: false },
    { id: "rc-3", text: "Add verifiable Google Cloud Skill Badge URLs to LinkedIn & Resume", done: false },
    { id: "rc-4", text: "Include quantified benchmarks (latency, throughput, problems solved) on every project", done: false },
    { id: "rc-5", text: "1-page clean ATS format (no multi-column graphics or unreadable tables)", done: false }
  ];

  var DEFAULT_RESUME_BULLETS = [
    { id: "rb-1", text: "Built and deployed a multi-device personal engineering tracker on Vercel backed by Supabase Postgres with Row-Level Security (RLS)." },
    { id: "rb-2", text: "Solved X+ algorithmic problems across Codeforces, LeetCode, and InterviewBit in C++20, focusing on Graphs, DP, and STL optimization." },
    { id: "rb-3", text: "Earned X+ hands-on Google Cloud Skill Badges covering IAM, Cloud Run, Terraform, BigQuery, and Vertex AI." }
  ];

  var DEFAULT_ROADMAP = [
    {
      id: "m1",
      title: "Month 1 — Foundation Sprint",
      subtitle: "C++20 from zero, STL, core DSA patterns, first contests, Cloud foundations & Project #1",
      items: [
        { id: "m1-1", text: "Week 1: C++ basics, Big-O complexity & STL containers/algorithms + 40–50 easy problems", done: false },
        { id: "m1-2", text: "Week 2: Two Pointers, Sliding Window, Prefix Sums, Binary Search, Recursion + first 2 CF contests", done: false },
        { id: "m1-3", text: "Week 3: Linked Lists, Monotonic Stack/Queue, Binary Trees, BSTs, Heaps, Greedy + InterviewBit", done: false },
        { id: "m1-4", text: "Week 4: Graphs (BFS/DFS, Topo Sort, Dijkstra, DSU) + Intro 1D/2D DP & Knapsack/LCS", done: false },
        { id: "m1-5", text: "Earn first 4–6 Google Cloud Skill Badges & make Google Developer Profile public", done: false },
        { id: "m1-6", text: "Ship Project #1 (High-Performance C++ CLI Tool) with clean GitHub README", done: false }
      ]
    },
    {
      id: "m23",
      title: "Months 2–3 — Intermediate Mastery",
      subtitle: "Codeforces Pupil -> Specialist, 250–300 problems, Google Cloud Arcade & Cloud Run app",
      items: [
        { id: "m23-1", text: "Codeforces: Reach Pupil (1200+) then Specialist (1400+) with +100/+200 upsolving rule", done: false },
        { id: "m23-2", text: "LeetCode & InterviewBit: Complete core sheet (NeetCode 150 / Striver A2Z) -> 250–300 problems", done: false },
        { id: "m23-3", text: "Master Bit Manipulation, Constructive Algorithms, Math/Primes/Modular Arithmetic", done: false },
        { id: "m23-4", text: "Google Cloud Arcade: Complete games/trivia/badges toward target seasonal swag tier", done: false },
        { id: "m23-5", text: "Ship Project #2 (Algorithm Visualizer or CP Dashboard) with live demo & clean README", done: false },
        { id: "m23-6", text: "Ship Project #3 (Full-Stack App deployed on Google Cloud Run + Firestore/Cloud SQL)", done: false }
      ]
    },
    {
      id: "m46",
      title: "Months 4–6 — Master Mode",
      subtitle: "Expert/CM push, LeetCode Medium/Hard mocks, CS fundamentals & Capstone",
      items: [
        { id: "m46-1", text: "Data Structures: Fenwick Tree (BIT), Segment Tree (with lazy propagation), Sparse Table", done: false },
        { id: "m46-2", text: "Advanced DP & Graphs: Tree DP, Bitmask DP, MST, Bridges/Articulation Points, SCC", done: false },
        { id: "m46-3", text: "Codeforces push toward Expert (1600+) / Candidate Master (1900+)", done: false },
        { id: "m46-4", text: "Interview Mocks (LeetCode Medium/Hard) + CS Fundamentals (OOPs, OS, DBMS, CN)", done: false },
        { id: "m46-5", text: "Complete Associate Cloud Engineer (ACE) prep & reach Arcade Legend/target swag tier", done: false },
        { id: "m46-6", text: "Ship Project #4 (AI + Cloud Flagship Capstone on Google Cloud) & polish GitHub/Resume", done: false }
      ]
    }
  ];

  var DEFAULT_CLOUD_BADGES = [
    { id: "cb-1", text: "1. Google Cloud Computing Foundations (Fundamentals & Infrastructure)", done: false },
    { id: "cb-2", text: "2. Prompt Design in Vertex AI (GenAI Foundations)", done: false },
    { id: "cb-3", text: "3. Build a Website on Google Cloud / Storage & IAM Basics", done: false },
    { id: "cb-4", text: "4. Build Infrastructure with Terraform on Google Cloud", done: false },
    { id: "cb-5", text: "5. Develop Serverless Applications on Cloud Run", done: false },
    { id: "cb-6", text: "6. Set Up an App Dev Environment on Google Cloud", done: false },
    { id: "cb-7", text: "7. Implement Load Balancing & Secure Google Cloud Network", done: false },
    { id: "cb-8", text: "8. Manage Kubernetes in Google Cloud (GKE)", done: false },
    { id: "cb-9", text: "9. Insights from Data with BigQuery", done: false },
    { id: "cb-10", text: "10. Build Real World AI Apps with Gemini & Streamlit", done: false }
  ];

  var ARCADE_TIERS = [
    { name: "Novice", pts: 15 },
    { name: "Trooper", pts: 30 },
    { name: "Ranger", pts: 45 },
    { name: "Champion", pts: 65 },
    { name: "Legend", pts: 85 }
  ];

  var PROJECT_STATUSES = ["Planned", "Building", "Deployed", "Showcased"];
  var SKILL_STATES = ["locked", "learning", "practiced", "mastered"];

  function todayKey() {
    var d = new Date();
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return d.getFullYear() + "-" + m + "-" + day;
  }

  function getDailyTargets(dayNum, dayTopic) {
    return [
      {
        id: "tgt-1",
        step: "Target 1",
        tag: "C++ / DSA",
        title: "Study & implement Day " + dayNum + " concept",
        desc: "Focus: " + dayTopic + ". Learn the core syntax or pattern and write working examples yourself.",
        links: [
          { label: "C++ Reference", url: "https://en.cppreference.com/w/cpp/container" },
          { label: "NeetCode Roadmap", url: "https://neetcode.io/roadmap" },
          { label: "Striver A2Z", url: "https://takeuforward.org/strivers-a2z-dsa-course/strivers-a2z-dsa-course-sheet-2/" }
        ]
      },
      {
        id: "tgt-2",
        step: "Target 2",
        tag: "Practice",
        title: "Solve 4–6 problems on today's topic",
        desc: "Practice directly on LeetCode Easy & InterviewBit Programming Track until the pattern feels natural.",
        links: [
          { label: "LeetCode Easy", url: "https://leetcode.com/problemset/?difficulty=EASY" },
          { label: "InterviewBit Track", url: "https://www.interviewbit.com/courses/programming/" }
        ]
      },
      {
        id: "tgt-3",
        step: "Target 3",
        tag: "Codeforces",
        title: "Solve 3–5 rated Codeforces problems + Upsolve",
        desc: "Work through 800 -> 1200+ problems (or a contest) and log any tough problem or edge case in Upsolve Log.",
        links: [
          { label: "Codeforces 800-900", url: "https://codeforces.com/problemset?tags=800-900" },
          { label: "CF Contests", url: "https://codeforces.com/contests" },
          { label: "My CF Profile", url: "https://codeforces.com/profile/mythicaltilak" }
        ]
      },
      {
        id: "tgt-4",
        step: "Target 4",
        tag: "Google Cloud",
        title: "Complete 1–2 hands-on labs / Challenge Lab",
        desc: "Advance your next Skill Badge or Google Cloud Arcade points, and add earned badges in Skills Collector.",
        links: [
          { label: "Skills Boost", url: "https://www.skills.google/public_profiles/44908126-9699-4087-bb4d-8995ba315742" },
          { label: "Google Cloud Arcade", url: "https://go.cloudskillsboost.google/arcade" },
          { label: "Google Dev Profile", url: "https://me.developers.google.com/u/105044325233016378111" }
        ]
      },
      {
        id: "tgt-5",
        step: "Target 5",
        tag: "Project & GitHub",
        title: "Ship progress on your active project & push a commit",
        desc: "Build a feature, write tests, or improve documentation for your active pipeline project.",
        links: [
          { label: "My GitHub", url: "https://github.com/tilak-verma-cse" }
        ]
      }
    ];
  }

  function createDefaultState() {
    return {
      version: 3,
      selectedDay: 1,
      kpis: {
        codeforces: 5,
        leetcode: 0,
        interviewbit: 0,
        cfRating: 0,
        cloudBadges: 1,
        arcadePoints: 0,
        projects: 0,
        streak: 0
      },
      dailyBlocksByDate: {},
      sprintDays: DEFAULT_SPRINT_TOPICS.map(function (topic, idx) {
        return {
          day: idx + 1,
          topic: topic,
          dsa: false,
          cloud: false,
          project: false,
          linkedin: false
        };
      }),
      roadmap: JSON.parse(JSON.stringify(DEFAULT_ROADMAP)),
      cloudBadges: JSON.parse(JSON.stringify(DEFAULT_CLOUD_BADGES)),
      earnedBadges: JSON.parse(JSON.stringify(DEFAULT_EARNED_BADGES)),
      skillMatrix: JSON.parse(JSON.stringify(DEFAULT_SKILL_MATRIX)),
      projectsList: JSON.parse(JSON.stringify(DEFAULT_PROJECTS)),
      resumeChecklist: JSON.parse(JSON.stringify(DEFAULT_RESUME_CHECKLIST)),
      resumeBullets: JSON.parse(JSON.stringify(DEFAULT_RESUME_BULLETS)),
      upsolveLog: [
        {
          id: "ex-1",
          date: "Example",
          platform: "Codeforces",
          problem: "Watermelon (4A)",
          topic: "Math / Modulo",
          difficulty: "800",
          trick: "Missed edge case w == 2 (2 = 1 + 1, not two even parts)",
          revisit: false
        }
      ]
    };
  }

  function mergeWithDefaults(parsed) {
    var def = createDefaultState();
    if (!parsed || typeof parsed !== "object") return def;

    if (parsed.selectedDay >= 1 && parsed.selectedDay <= 30) {
      def.selectedDay = Number(parsed.selectedDay);
    }
    if (parsed.kpis && typeof parsed.kpis === "object") {
      Object.keys(def.kpis).forEach(function (k) {
        var val = Number(parsed.kpis[k]);
        if (!Number.isNaN(val) && val >= 0) def.kpis[k] = val;
      });
    }
    if (parsed.dailyBlocksByDate && typeof parsed.dailyBlocksByDate === "object") {
      def.dailyBlocksByDate = parsed.dailyBlocksByDate;
    }
    if (Array.isArray(parsed.sprintDays) && parsed.sprintDays.length === 30) {
      def.sprintDays = parsed.sprintDays.map(function (d, i) {
        return {
          day: i + 1,
          topic: typeof d.topic === "string" ? d.topic : DEFAULT_SPRINT_TOPICS[i],
          dsa: Boolean(d.dsa),
          cloud: Boolean(d.cloud),
          project: Boolean(d.project),
          linkedin: Boolean(d.linkedin)
        };
      });
    }
    if (Array.isArray(parsed.roadmap) && parsed.roadmap.length > 0) def.roadmap = parsed.roadmap;
    if (Array.isArray(parsed.cloudBadges) && parsed.cloudBadges.length > 0) def.cloudBadges = parsed.cloudBadges;
    if (Array.isArray(parsed.earnedBadges) && parsed.earnedBadges.length > 0) def.earnedBadges = parsed.earnedBadges;
    if (Array.isArray(parsed.skillMatrix) && parsed.skillMatrix.length > 0) def.skillMatrix = parsed.skillMatrix;
    if (Array.isArray(parsed.projectsList) && parsed.projectsList.length > 0) def.projectsList = parsed.projectsList;
    if (Array.isArray(parsed.resumeChecklist) && parsed.resumeChecklist.length > 0) def.resumeChecklist = parsed.resumeChecklist;
    if (Array.isArray(parsed.resumeBullets) && parsed.resumeBullets.length > 0) def.resumeBullets = parsed.resumeBullets;
    if (Array.isArray(parsed.upsolveLog)) def.upsolveLog = parsed.upsolveLog;

    return def;
  }

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      return mergeWithDefaults(JSON.parse(raw));
    } catch (e) {
      return createDefaultState();
    }
  }

  var state = loadState();
  var activeSprintFilter = "all";

  // --- Supabase Cloud Sync ---
  var supabaseClient = null;
  var currentUser = null;
  var authMode = "signin";
  var syncTimeoutId = null;

  if (
    window.supabase &&
    typeof window.supabase.createClient === "function" &&
    window.BM_CONFIG &&
    window.BM_CONFIG.supabaseUrl &&
    window.BM_CONFIG.supabasePublishableKey
  ) {
    supabaseClient = window.supabase.createClient(
      window.BM_CONFIG.supabaseUrl,
      window.BM_CONFIG.supabasePublishableKey
    );
  }

  function setSyncStatus(status, label) {
    var pill = document.getElementById("sync-status-pill");
    if (!pill) return;
    pill.className = "sync-pill" + (status ? " " + status : "");
    pill.textContent = label;
  }

  function updateAuthUI() {
    var btn = document.getElementById("auth-action-btn");
    if (!btn) return;
    if (!supabaseClient) {
      btn.style.display = "none";
      setSyncStatus("", "Local Only");
      return;
    }
    btn.style.display = "inline-flex";
    if (currentUser) {
      btn.textContent = "Sign Out";
      btn.classList.remove("btn-primary");
    } else {
      btn.textContent = "Sign In / Sync";
      btn.classList.add("btn-primary");
      setSyncStatus("", "Local Only");
    }
  }

  function showAuthModal(mode) {
    authMode = mode === "signup" ? "signup" : "signin";
    updateAuthModalMode();
    setAuthMessage("", "");
    document.getElementById("auth-modal").classList.add("open");
    document.getElementById("auth-email").focus();
  }

  function closeAuthModal() {
    document.getElementById("auth-modal").classList.remove("open");
  }

  function updateAuthModalMode() {
    var signInTab = document.getElementById("auth-tab-signin");
    var signUpTab = document.getElementById("auth-tab-signup");
    var submitBtn = document.getElementById("auth-submit-btn");
    signInTab.classList.toggle("active", authMode === "signin");
    signUpTab.classList.toggle("active", authMode === "signup");
    submitBtn.textContent = authMode === "signin" ? "Sign In" : "Create Account";
  }

  function setAuthMessage(type, text) {
    var box = document.getElementById("auth-message");
    if (!box) return;
    if (!text) {
      box.className = "auth-message";
      box.textContent = "";
      return;
    }
    box.className = "auth-message " + type;
    box.textContent = text;
  }

  function pushStateToCloud() {
    if (!supabaseClient || !currentUser) return;
    setSyncStatus("saving", "Saving...");
    supabaseClient
      .from("dashboard_states")
      .upsert({ user_id: currentUser.id, state: state }, { onConflict: "user_id" })
      .then(function (res) {
        if (res.error) {
          setSyncStatus("error", "Sync Error");
          return;
        }
        setSyncStatus("synced", "Synced");
      })
      .catch(function () {
        setSyncStatus("error", "Sync Error");
      });
  }

  function scheduleCloudSync() {
    if (!supabaseClient || !currentUser) return;
    setSyncStatus("saving", "Saving...");
    if (syncTimeoutId) clearTimeout(syncTimeoutId);
    syncTimeoutId = setTimeout(pushStateToCloud, 600);
  }

  function loadCloudStateForUser(user) {
    if (!supabaseClient || !user) return;
    setSyncStatus("saving", "Loading...");
    supabaseClient
      .from("dashboard_states")
      .select("state")
      .eq("user_id", user.id)
      .maybeSingle()
      .then(function (res) {
        if (res.error) {
          setSyncStatus("error", "Sync Error");
          return;
        }
        if (res.data && res.data.state) {
          state = mergeWithDefaults(res.data.state);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
          renderAll();
          setSyncStatus("synced", "Synced");
          showToast("Synced latest progress from cloud.");
        } else {
          pushStateToCloud();
        }
      })
      .catch(function () {
        setSyncStatus("error", "Sync Error");
      });
  }

  function initSupabaseAuth() {
    updateAuthUI();
    if (!supabaseClient) return;

    supabaseClient.auth.getSession().then(function (res) {
      var session = res && res.data ? res.data.session : null;
      currentUser = session ? session.user : null;
      updateAuthUI();
      if (currentUser) loadCloudStateForUser(currentUser);
    });

    supabaseClient.auth.onAuthStateChange(function (event, session) {
      var nextUser = session ? session.user : null;
      var prevId = currentUser ? currentUser.id : null;
      var nextId = nextUser ? nextUser.id : null;
      currentUser = nextUser;
      updateAuthUI();
      if (nextUser && nextId !== prevId) loadCloudStateForUser(nextUser);
    });
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    scheduleCloudSync();
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(message) {
    var container = document.getElementById("toast-container");
    var el = document.createElement("div");
    el.className = "toast";
    el.textContent = message;
    container.appendChild(el);
    setTimeout(function () {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 2600);
  }

  function getTodayBlockMap() {
    var key = todayKey();
    if (!state.dailyBlocksByDate[key]) state.dailyBlocksByDate[key] = {};
    return state.dailyBlocksByDate[key];
  }

  function calcSkillXP() {
    var totalSkills = 0;
    var maxXp = 0;
    var xp = 0;
    state.skillMatrix.forEach(function (group) {
      group.skills.forEach(function (s) {
        totalSkills += 1;
        maxXp += 30;
        if (s.status === "learning") xp += 10;
        else if (s.status === "practiced") xp += 20;
        else if (s.status === "mastered") xp += 30;
      });
    });
    var level = Math.floor(xp / 100) + 1;
    return { xp: xp, maxXp: maxXp, level: level, totalSkills: totalSkills };
  }

  // --- Render Sidebar & Today's Targets ---
  function renderTodayAndSidebar() {
    var dayNum = state.selectedDay || 1;
    var dayObj = state.sprintDays[dayNum - 1] || state.sprintDays[0];
    document.getElementById("sidebar-day-label").textContent = "Day " + dayObj.day + " / 30";

    var daySel = document.getElementById("day-selector");
    if (daySel.options.length !== 30) {
      daySel.innerHTML = state.sprintDays.map(function (d) {
        return '<option value="' + d.day + '">Day ' + d.day + '</option>';
      }).join("");
    }
    daySel.value = String(dayObj.day);

    document.getElementById("hero-directive").textContent =
      "Day " + dayObj.day + ": " + dayObj.topic;

    // Daily Targets & Progress Ring
    var targets = getDailyTargets(dayObj.day, dayObj.topic);
    var doneMap = getTodayBlockMap();
    var doneCount = 0;
    var nextTarget = null;
    targets.forEach(function (t) {
      if (doneMap[t.id]) doneCount += 1;
      else if (!nextTarget) nextTarget = t;
    });

    var pctDone = targets.length ? Math.round((doneCount / targets.length) * 100) : 0;
    document.getElementById("focus-ring-pct").textContent = pctDone + "%";

    var circumference = 289.03;
    var offset = circumference - (pctDone / 100) * circumference;
    document.getElementById("focus-ring-circle").setAttribute("stroke-dashoffset", offset.toFixed(2));

    document.getElementById("hero-next-block-text").textContent = nextTarget
      ? "Next up (" + nextTarget.step + "): " + nextTarget.title
      : "All " + targets.length + " daily targets completed! Great work today.";

    document.getElementById("schedule-progress-sub").textContent =
      doneCount + " of " + targets.length + " targets completed today";
    document.getElementById("nav-badge-today").textContent = doneCount + "/" + targets.length;

    document.getElementById("daily-timeline").innerHTML = targets.map(function (t) {
      var isDone = Boolean(doneMap[t.id]);
      var linksHtml = t.links.map(function (lnk) {
        return '<a class="resource-chip" href="' + escapeHtml(lnk.url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(lnk.label) + ' ↗</a>';
      }).join("");

      return (
        '<div class="timeline-block ' + (isDone ? "done" : "") + '">' +
          '<div>' +
            '<div class="block-time">' + escapeHtml(t.step) + '</div>' +
            '<span class="block-tag">' + escapeHtml(t.tag) + '</span>' +
          '</div>' +
          '<div>' +
            '<div class="block-title">' + escapeHtml(t.title) + '</div>' +
            '<div class="block-desc">' + escapeHtml(t.desc) + '</div>' +
            '<div class="resource-chips">' + linksHtml + '</div>' +
          '</div>' +
          '<div class="block-actions">' +
            '<label style="display:inline-flex;align-items:center;gap:6px;font-size:0.8rem;cursor:pointer;">' +
              '<input type="checkbox" class="check-box" data-block-toggle="' + escapeHtml(t.id) + '" ' + (isDone ? "checked" : "") + ' /> Done' +
            '</label>' +
          '</div>' +
        '</div>'
      );
    }).join("");

    // Platform Scorecards
    var totalSolved = (state.kpis.codeforces || 0) + (state.kpis.leetcode || 0) + (state.kpis.interviewbit || 0);
    document.getElementById("total-solved-pill").textContent = totalSolved + " Total Solved";
    document.getElementById("nav-badge-dsa").textContent = String(totalSolved);

    document.getElementById("platform-scorecards").innerHTML = PLATFORM_CARDS.map(function (cfg) {
      var val = state.kpis[cfg.key] || 0;
      var handleHtml = cfg.url
        ? '<a class="platform-handle" href="' + escapeHtml(cfg.url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(cfg.handle) + ' ↗</a>'
        : '<span class="platform-handle">' + escapeHtml(cfg.handle) + '</span>';

      return (
        '<div class="platform-card">' +
          '<div class="platform-head">' +
            '<span class="platform-name">' + escapeHtml(cfg.label) + '</span>' +
            handleHtml +
          '</div>' +
          '<div class="kpi-value-row">' +
            '<input type="number" class="kpi-input" min="0" data-kpi="' + cfg.key + '" value="' + val + '" aria-label="' + escapeHtml(cfg.label) + '" />' +
            '<div class="kpi-steppers">' +
              '<button type="button" class="kpi-step-btn" data-kpi-step="' + cfg.key + '" data-delta="-' + cfg.step + '">-</button>' +
              '<button type="button" class="kpi-step-btn" data-kpi-step="' + cfg.key + '" data-delta="' + cfg.step + '">+</button>' +
            '</div>' +
          '</div>' +
          '<div class="platform-target">' + escapeHtml(cfg.target) + '</div>' +
        '</div>'
      );
    }).join("");
  }

  // --- Render Skills Collector ---
  function renderSkillsCollector() {
    var xpInfo = calcSkillXP();
    var pct = xpInfo.maxXp ? Math.min(100, Math.round((xpInfo.xp / xpInfo.maxXp) * 100)) : 0;

    document.getElementById("mastery-level-pill").textContent = "Level " + xpInfo.level + " • " + xpInfo.xp + " XP";
    document.getElementById("nav-badge-skills").textContent = xpInfo.xp + " XP";
    document.getElementById("xp-bar-title").textContent = "Overall Skill Matrix Mastery (" + pct + "%)";
    document.getElementById("xp-bar-numbers").textContent = xpInfo.xp + " / " + xpInfo.maxXp + " XP";
    document.getElementById("xp-bar-fill").style.width = pct + "%";

    document.getElementById("trophy-count-sub").textContent =
      state.earnedBadges.length + " verified badges & credentials collected";

    document.getElementById("trophy-grid").innerHTML = state.earnedBadges.map(function (b) {
      var pillCls = b.source.indexOf("Skills Boost") >= 0 ? "pill-emerald" : "pill-cyan";
      return (
        '<div class="badge-card">' +
          '<div class="badge-card-top">' +
            '<span class="pill ' + pillCls + '">' + escapeHtml(b.kind || "Badge") + '</span>' +
            '<button type="button" class="btn btn-xs btn-ghost" data-remove-badge="' + escapeHtml(b.id) + '" title="Remove">×</button>' +
          '</div>' +
          '<div class="badge-title">' + escapeHtml(b.title) + '</div>' +
          '<div class="badge-meta">' + escapeHtml(b.source) + (b.date ? " • " + escapeHtml(b.date) : "") + '</div>' +
        '</div>'
      );
    }).join("");

    var pts = state.kpis.arcadePoints || 0;
    document.getElementById("arcade-points-input").value = pts;
    var currentTier = "Starting";
    ARCADE_TIERS.forEach(function (t) {
      if (pts >= t.pts) currentTier = t.name;
    });
    document.getElementById("arcade-tier-pill").textContent = currentTier + " (" + pts + " pts)";
    document.getElementById("arcade-tiers-grid").innerHTML = ARCADE_TIERS.map(function (t) {
      var unlocked = pts >= t.pts;
      return (
        '<div class="tier-chip ' + (unlocked ? "unlocked" : "") + '">' +
          '<div class="tier-name">' + escapeHtml(t.name) + '</div>' +
          '<div class="tier-pts">' + t.pts + '+ pts</div>' +
        '</div>'
      );
    }).join("");

    var completedBadges = state.cloudBadges.filter(function (b) { return b.done; }).length;
    var badgePct = Math.round((completedBadges / state.cloudBadges.length) * 100);
    document.getElementById("cloud-badges-summary").textContent =
      completedBadges + " / " + state.cloudBadges.length + " recommended completed (" + badgePct + "%)";
    document.getElementById("cloud-badges-bar").style.width = badgePct + "%";

    document.getElementById("cloud-badges-list").innerHTML = state.cloudBadges.map(function (b) {
      return (
        '<li class="roadmap-item ' + (b.done ? "done" : "") + '">' +
          '<input type="checkbox" class="check-box" data-cloud-badge="' + escapeHtml(b.id) + '" ' + (b.done ? "checked" : "") + ' />' +
          '<span>' + escapeHtml(b.text) + '</span>' +
        '</li>'
      );
    }).join("");

    document.getElementById("skill-matrix-container").innerHTML = state.skillMatrix.map(function (group) {
      var chipsHtml = group.skills.map(function (sk) {
        return (
          '<button type="button" class="skill-chip status-' + escapeHtml(sk.status) + '" data-skill-id="' + escapeHtml(sk.id) + '">' +
            '<span class="dot"></span>' +
            '<span>' + escapeHtml(sk.name) + '</span>' +
            '<span class="state-tag">' + escapeHtml(sk.status) + '</span>' +
          '</button>'
        );
      }).join("");
      return (
        '<div class="skill-group">' +
          '<div class="skill-group-title">' + escapeHtml(group.category) + '</div>' +
          '<div class="skill-chips">' + chipsHtml + '</div>' +
        '</div>'
      );
    }).join("");
  }

  // --- Render DSA & CP Arena ---
  function renderDsaArena() {
    var totalSolved = (state.kpis.codeforces || 0) + (state.kpis.leetcode || 0) + (state.kpis.interviewbit || 0);
    var milestones = [
      { label: "Month 1 Goal (145 problems)", target: 145, cls: "emerald" },
      { label: "Month 3 Goal (520 problems)", target: 520, cls: "" },
      { label: "Month 6 Goal (1100 problems)", target: 1100, cls: "amber" }
    ];
    document.getElementById("milestone-progress-stack").innerHTML = milestones.map(function (m) {
      var pct = Math.min(100, Math.round((totalSolved / m.target) * 100));
      return (
        '<div>' +
          '<div class="progress-item-head">' +
            '<span>' + escapeHtml(m.label) + '</span>' +
            '<span>' + totalSolved + ' / ' + m.target + ' (' + pct + '%)</span>' +
          '</div>' +
          '<div class="progress-track">' +
            '<div class="progress-fill ' + m.cls + '" style="width:' + pct + '%"></div>' +
          '</div>' +
        '</div>'
      );
    }).join("");

    var platformFilter = document.getElementById("upsolve-platform-filter").value;
    var revisitOnly = document.getElementById("upsolve-revisit-filter").checked;

    var filtered = state.upsolveLog.filter(function (entry) {
      if (platformFilter !== "ALL" && entry.platform !== platformFilter) return false;
      if (revisitOnly && !entry.revisit) return false;
      return true;
    });

    document.getElementById("upsolve-count-text").textContent =
      filtered.length + " shown (" + state.upsolveLog.length + " total logged)";

    var tbody = document.getElementById("upsolve-table-body");
    if (filtered.length === 0) {
      tbody.innerHTML = '<tr><td colspan="8" class="text-center" style="color:var(--text-muted)">No entries match the current filters.</td></tr>';
      return;
    }

    tbody.innerHTML = filtered.map(function (entry) {
      var pillCls = entry.platform === "Codeforces" ? "pill-cyan" : (entry.platform === "LeetCode" ? "pill-amber" : "pill-violet");
      return (
        '<tr>' +
          '<td>' + escapeHtml(entry.date) + '</td>' +
          '<td><span class="pill ' + pillCls + '">' + escapeHtml(entry.platform) + '</span></td>' +
          '<td><strong>' + escapeHtml(entry.problem) + '</strong></td>' +
          '<td>' + escapeHtml(entry.topic) + '</td>' +
          '<td>' + escapeHtml(entry.difficulty) + '</td>' +
          '<td>' + escapeHtml(entry.trick) + '</td>' +
          '<td class="text-center"><input type="checkbox" class="check-box" data-upsolve-revisit="' + escapeHtml(entry.id) + '" ' + (entry.revisit ? "checked" : "") + ' /></td>' +
          '<td class="text-center"><button type="button" class="btn btn-xs btn-danger" data-upsolve-delete="' + escapeHtml(entry.id) + '">Delete</button></td>' +
        '</tr>'
      );
    }).join("");
  }

  // --- Render Projects & Resume ---
  function renderProjectsAndResume() {
    var shippedCount = state.projectsList.filter(function (p) {
      return p.status === "Deployed" || p.status === "Showcased";
    }).length;
    document.getElementById("nav-badge-projects").textContent = shippedCount + "/" + state.projectsList.length;

    document.getElementById("projects-grid").innerHTML = state.projectsList.map(function (p) {
      var statusCls = p.status === "Showcased" || p.status === "Deployed"
        ? "pill-emerald"
        : (p.status === "Building" ? "pill-cyan" : "pill-amber");

      return (
        '<div class="project-card">' +
          '<div class="card-header" style="margin-bottom:0;">' +
            '<div>' +
              '<div class="card-title" style="font-size:0.94rem;">' + escapeHtml(p.title) + '</div>' +
              '<div class="card-subtitle">' + escapeHtml(p.phase) + ' • ' + escapeHtml(p.stack) + '</div>' +
            '</div>' +
            '<button type="button" class="pill ' + statusCls + '" style="border:none;cursor:pointer;" data-cycle-project="' + escapeHtml(p.id) + '" title="Click to advance status">' + escapeHtml(p.status) + '</button>' +
          '</div>' +
          '<div class="project-urls">' +
            '<div class="field">' +
              '<label>GitHub Repo URL</label>' +
              '<input type="url" data-proj-url="' + escapeHtml(p.id) + '" data-url-field="githubUrl" value="' + escapeHtml(p.githubUrl || "") + '" placeholder="https://github.com/..." />' +
            '</div>' +
            '<div class="field">' +
              '<label>Live Demo URL</label>' +
              '<input type="url" data-proj-url="' + escapeHtml(p.id) + '" data-url-field="liveUrl" value="' + escapeHtml(p.liveUrl || "") + '" placeholder="https://..." />' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }).join("");

    document.getElementById("resume-checklist-container").innerHTML = state.resumeChecklist.map(function (rc) {
      return (
        '<li class="roadmap-item ' + (rc.done ? "done" : "") + '">' +
          '<input type="checkbox" class="check-box" data-resume-check="' + escapeHtml(rc.id) + '" ' + (rc.done ? "checked" : "") + ' />' +
          '<span>' + escapeHtml(rc.text) + '</span>' +
        '</li>'
      );
    }).join("");

    document.getElementById("resume-bullets-list").innerHTML = state.resumeBullets.map(function (b) {
      return (
        '<div class="roadmap-item" style="justify-content:space-between;cursor:default;">' +
          '<span style="font-size:0.82rem;">' + escapeHtml(b.text) + '</span>' +
          '<div style="display:flex;gap:5px;flex-shrink:0;">' +
            '<button type="button" class="btn btn-xs btn-ghost" data-copy-bullet="' + escapeHtml(b.id) + '">Copy</button>' +
            '<button type="button" class="btn btn-xs btn-danger" data-del-bullet="' + escapeHtml(b.id) + '">×</button>' +
          '</div>' +
        '</div>'
      );
    }).join("");
  }

  // --- Render 30-Day & 6-Month Plan ---
  function isDayComplete(d) {
    return d.dsa && d.cloud && d.project;
  }

  function renderPlan() {
    var completedDays = state.sprintDays.filter(isDayComplete).length;
    var pct = Math.round((completedDays / 30) * 100);
    document.getElementById("sprint-summary-text").textContent = completedDays + " of 30 days completed (" + pct + "%)";
    document.getElementById("sprint-progress-bar").style.width = pct + "%";
    document.getElementById("nav-badge-plan").textContent = completedDays + "/30";

    var filtered = state.sprintDays.filter(function (d) {
      if (activeSprintFilter === "completed") return isDayComplete(d);
      if (activeSprintFilter === "incomplete") return !isDayComplete(d);
      return true;
    });

    var tbody = document.getElementById("sprint-table-body");
    if (filtered.length === 0) {
      tbody.innerHTML = '<tr><td colspan="6" class="text-center" style="color:var(--text-muted)">No sprint days match this filter.</td></tr>';
    } else {
      tbody.innerHTML = filtered.map(function (d) {
        var done = isDayComplete(d);
        var count = [d.dsa, d.cloud, d.project].filter(Boolean).length;
        var statusPill = done
          ? '<span class="pill pill-emerald">Done</span>'
          : '<span class="pill pill-violet">' + count + '/3</span>';
        return (
          '<tr class="' + (done ? "row-done" : "") + '">' +
            '<td><strong>Day ' + d.day + '</strong></td>' +
            '<td>' + escapeHtml(d.topic) + '</td>' +
            '<td class="text-center"><input type="checkbox" class="check-box" data-day="' + d.day + '" data-field="dsa" ' + (d.dsa ? "checked" : "") + ' /></td>' +
            '<td class="text-center"><input type="checkbox" class="check-box" data-day="' + d.day + '" data-field="cloud" ' + (d.cloud ? "checked" : "") + ' /></td>' +
            '<td class="text-center"><input type="checkbox" class="check-box" data-day="' + d.day + '" data-field="project" ' + (d.project ? "checked" : "") + ' /></td>' +
            '<td class="text-center">' + statusPill + '</td>' +
          '</tr>'
        );
      }).join("");
    }

    document.getElementById("roadmap-container").innerHTML = state.roadmap.map(function (phase) {
      var doneCount = phase.items.filter(function (it) { return it.done; }).length;
      var phasePct = phase.items.length ? Math.round((doneCount / phase.items.length) * 100) : 0;
      var itemsHtml = phase.items.map(function (it) {
        return (
          '<li class="roadmap-item ' + (it.done ? "done" : "") + '">' +
            '<input type="checkbox" class="check-box" data-phase="' + escapeHtml(phase.id) + '" data-item="' + escapeHtml(it.id) + '" ' + (it.done ? "checked" : "") + ' />' +
            '<span>' + escapeHtml(it.text) + '</span>' +
          '</li>'
        );
      }).join("");

      return (
        '<div class="card">' +
          '<div class="card-header">' +
            '<div>' +
              '<h2 class="card-title">' + escapeHtml(phase.title) + '</h2>' +
              '<p class="card-subtitle">' + escapeHtml(phase.subtitle) + '</p>' +
            '</div>' +
            '<span class="pill pill-cyan">' + doneCount + ' / ' + phase.items.length + ' (' + phasePct + '%)</span>' +
          '</div>' +
          '<div class="progress-track">' +
            '<div class="progress-fill" style="width:' + phasePct + '%"></div>' +
          '</div>' +
          '<ul class="roadmap-list">' + itemsHtml + '</ul>' +
        '</div>'
      );
    }).join("");
  }

  function renderAll() {
    renderTodayAndSidebar();
    renderSkillsCollector();
    renderDsaArena();
    renderProjectsAndResume();
    renderPlan();
  }

  // --- Clipboard & Backup ---
  function copyText(text, toastMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast(toastMsg || "Copied to clipboard!");
      }).catch(function () {
        fallbackCopy(text, toastMsg);
      });
    } else {
      fallbackCopy(text, toastMsg);
    }
  }

  function fallbackCopy(text, toastMsg) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(toastMsg || "Copied to clipboard!");
    } catch (e) {
      showToast("Copy failed — select and copy manually.");
    }
    document.body.removeChild(ta);
  }

  function exportJson() {
    var blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "becoming-master-backup-" + todayKey() + ".json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast("Exported backup JSON!");
  }

  function importJsonFile(file) {
    var reader = new FileReader();
    reader.onload = function (e) {
      try {
        var parsed = JSON.parse(e.target.result);
        if (!parsed || typeof parsed !== "object" || !parsed.kpis || !Array.isArray(parsed.sprintDays)) {
          showToast("Invalid backup file structure.");
          return;
        }
        state = mergeWithDefaults(parsed);
        saveState();
        renderAll();
        showToast("Backup imported successfully!");
      } catch (err) {
        showToast("Could not parse JSON file.");
      }
    };
    reader.readAsText(file);
  }

  // --- Event Binding ---
  function bindEvents() {
    // Sidebar view switching
    document.querySelectorAll(".nav-item[data-view]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var target = btn.dataset.view;
        document.querySelectorAll(".nav-item[data-view]").forEach(function (b) {
          b.classList.toggle("active", b === btn);
        });
        document.querySelectorAll(".view-panel").forEach(function (panel) {
          panel.classList.toggle("active", panel.id === "view-" + target);
        });
      });
    });

    // Day selector
    document.getElementById("day-selector").addEventListener("change", function (e) {
      state.selectedDay = Number(e.target.value) || 1;
      saveState();
      renderTodayAndSidebar();
    });

    // Daily targets check & reset
    document.getElementById("daily-timeline").addEventListener("change", function (e) {
      var id = e.target.dataset.blockToggle;
      if (!id) return;
      var map = getTodayBlockMap();
      map[id] = e.target.checked;
      saveState();
      renderTodayAndSidebar();
    });

    document.getElementById("reset-today-blocks-btn").addEventListener("click", function () {
      state.dailyBlocksByDate[todayKey()] = {};
      saveState();
      renderTodayAndSidebar();
      showToast("Reset today's targets.");
    });

    // Platform KPI scorecards
    document.getElementById("platform-scorecards").addEventListener("change", function (e) {
      var key = e.target.dataset.kpi;
      if (!key) return;
      state.kpis[key] = Math.max(0, Number(e.target.value) || 0);
      saveState();
      renderTodayAndSidebar();
      renderSkillsCollector();
      renderDsaArena();
    });

    document.getElementById("platform-scorecards").addEventListener("click", function (e) {
      var btn = e.target.closest("[data-kpi-step]");
      if (!btn) return;
      var key = btn.dataset.kpiStep;
      var delta = Number(btn.dataset.delta);
      state.kpis[key] = Math.max(0, (state.kpis[key] || 0) + delta);
      saveState();
      renderTodayAndSidebar();
      renderSkillsCollector();
      renderDsaArena();
    });

    // Skills Collector: Badges, Arcade, Cloud Checklist, Skill Matrix
    document.getElementById("add-badge-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var title = document.getElementById("badge-name-input").value.trim();
      var source = document.getElementById("badge-source-input").value;
      var date = document.getElementById("badge-date-input").value.trim() || todayKey();
      if (!title) return;
      state.earnedBadges.unshift({
        id: "eb-" + Date.now(),
        title: title,
        source: source,
        date: date,
        kind: source.indexOf("Skills Boost") >= 0 ? "Skill Badge" : "Badge"
      });
      if (source.indexOf("Skills Boost") >= 0) {
        state.kpis.cloudBadges = (state.kpis.cloudBadges || 0) + 1;
      }
      saveState();
      renderSkillsCollector();
      renderTodayAndSidebar();
      e.target.reset();
      showToast("Badge added to Trophy Case!");
    });

    document.getElementById("trophy-grid").addEventListener("click", function (e) {
      var btn = e.target.closest("[data-remove-badge]");
      if (!btn) return;
      var id = btn.dataset.removeBadge;
      state.earnedBadges = state.earnedBadges.filter(function (b) { return b.id !== id; });
      saveState();
      renderSkillsCollector();
      showToast("Removed badge from Trophy Case.");
    });

    document.getElementById("arcade-points-input").addEventListener("input", function (e) {
      state.kpis.arcadePoints = Math.max(0, Number(e.target.value) || 0);
      saveState();
      renderSkillsCollector();
      renderTodayAndSidebar();
    });

    document.getElementById("cloud-badges-list").addEventListener("click", function (e) {
      var row = e.target.closest(".roadmap-item");
      if (!row) return;
      var cb = row.querySelector('input[type="checkbox"]');
      if (!cb) return;
      if (e.target !== cb) cb.checked = !cb.checked;
      var id = cb.dataset.cloudBadge;
      var badge = state.cloudBadges.find(function (b) { return b.id === id; });
      if (badge) {
        badge.done = cb.checked;
        saveState();
        renderSkillsCollector();
      }
    });

    document.getElementById("skill-matrix-container").addEventListener("click", function (e) {
      var chip = e.target.closest("[data-skill-id]");
      if (!chip) return;
      var id = chip.dataset.skillId;
      state.skillMatrix.forEach(function (group) {
        group.skills.forEach(function (sk) {
          if (sk.id === id) {
            var nextIdx = (SKILL_STATES.indexOf(sk.status) + 1) % SKILL_STATES.length;
            sk.status = SKILL_STATES[nextIdx];
          }
        });
      });
      saveState();
      renderSkillsCollector();
    });

    // DSA & CP Upsolve Log
    document.getElementById("upsolve-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var entry = {
        id: "up-" + Date.now(),
        date: todayKey(),
        platform: document.getElementById("up-platform").value,
        problem: document.getElementById("up-problem").value.trim(),
        topic: document.getElementById("up-topic").value.trim(),
        difficulty: document.getElementById("up-difficulty").value.trim(),
        trick: document.getElementById("up-trick").value.trim(),
        revisit: document.getElementById("up-revisit").checked
      };
      if (!entry.problem || !entry.topic || !entry.trick) return;
      state.upsolveLog.unshift(entry);
      saveState();
      renderDsaArena();
      e.target.reset();
      document.getElementById("up-revisit").checked = true;
      showToast("Added problem to Upsolve Log!");
    });

    document.getElementById("upsolve-platform-filter").addEventListener("change", renderDsaArena);
    document.getElementById("upsolve-revisit-filter").addEventListener("change", renderDsaArena);

    document.getElementById("upsolve-table-body").addEventListener("change", function (e) {
      var id = e.target.dataset.upsolveRevisit;
      if (!id) return;
      var entry = state.upsolveLog.find(function (item) { return item.id === id; });
      if (entry) {
        entry.revisit = e.target.checked;
        saveState();
        renderDsaArena();
      }
    });

    document.getElementById("upsolve-table-body").addEventListener("click", function (e) {
      var id = e.target.dataset.upsolveDelete;
      if (!id) return;
      state.upsolveLog = state.upsolveLog.filter(function (item) { return item.id !== id; });
      saveState();
      renderDsaArena();
      showToast("Removed entry from Upsolve Log.");
    });

    // Projects & Resume
    document.getElementById("projects-grid").addEventListener("click", function (e) {
      var btn = e.target.closest("[data-cycle-project]");
      if (!btn) return;
      var id = btn.dataset.cycleProject;
      var proj = state.projectsList.find(function (p) { return p.id === id; });
      if (proj) {
        var idx = (PROJECT_STATUSES.indexOf(proj.status) + 1) % PROJECT_STATUSES.length;
        proj.status = PROJECT_STATUSES[idx];
        state.kpis.projects = state.projectsList.filter(function (p) {
          return p.status === "Deployed" || p.status === "Showcased";
        }).length;
        saveState();
        renderProjectsAndResume();
        renderTodayAndSidebar();
      }
    });

    document.getElementById("projects-grid").addEventListener("change", function (e) {
      var id = e.target.dataset.projUrl;
      var field = e.target.dataset.urlField;
      if (!id || !field) return;
      var proj = state.projectsList.find(function (p) { return p.id === id; });
      if (proj) {
        proj[field] = e.target.value.trim();
        saveState();
      }
    });

    document.getElementById("add-project-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var title = document.getElementById("proj-title-input").value.trim();
      var phase = document.getElementById("proj-phase-input").value.trim();
      var stack = document.getElementById("proj-stack-input").value.trim();
      if (!title) return;
      state.projectsList.push({
        id: "proj-" + Date.now(),
        title: title,
        phase: phase,
        stack: stack,
        status: "Planned",
        githubUrl: "",
        liveUrl: ""
      });
      saveState();
      renderProjectsAndResume();
      e.target.reset();
      showToast("Added project to pipeline!");
    });

    document.getElementById("resume-checklist-container").addEventListener("click", function (e) {
      var row = e.target.closest(".roadmap-item");
      if (!row) return;
      var cb = row.querySelector('input[type="checkbox"]');
      if (!cb) return;
      if (e.target !== cb) cb.checked = !cb.checked;
      var id = cb.dataset.resumeCheck;
      var item = state.resumeChecklist.find(function (r) { return r.id === id; });
      if (item) {
        item.done = cb.checked;
        saveState();
        renderProjectsAndResume();
      }
    });

    document.getElementById("add-bullet-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var txt = document.getElementById("bullet-input").value.trim();
      if (!txt) return;
      state.resumeBullets.unshift({ id: "rb-" + Date.now(), text: txt });
      saveState();
      renderProjectsAndResume();
      e.target.reset();
      showToast("Added resume bullet!");
    });

    document.getElementById("resume-bullets-list").addEventListener("click", function (e) {
      var copyBtn = e.target.closest("[data-copy-bullet]");
      if (copyBtn) {
        var b = state.resumeBullets.find(function (it) { return it.id === copyBtn.dataset.copyBullet; });
        if (b) copyText(b.text, "Copied resume bullet!");
        return;
      }
      var delBtn = e.target.closest("[data-del-bullet]");
      if (delBtn) {
        state.resumeBullets = state.resumeBullets.filter(function (it) { return it.id !== delBtn.dataset.delBullet; });
        saveState();
        renderProjectsAndResume();
      }
    });

    document.getElementById("copy-resume-skills-btn").addEventListener("click", function () {
      var collected = [];
      state.skillMatrix.forEach(function (g) {
        g.skills.forEach(function (s) {
          if (s.status === "practiced" || s.status === "mastered") collected.push(s.name);
        });
      });
      var text = collected.length
        ? "Skills: " + collected.join(" | ")
        : "Skills: C++20, DSA, Google Cloud (Vertex AI, IAM), Git, Vercel, Supabase";
      copyText(text, "Copied skills line for your resume!");
    });

    // 30-Day & 6-Month Plan
    document.querySelectorAll(".sprint-filter-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeSprintFilter = btn.dataset.filter;
        document.querySelectorAll(".sprint-filter-btn").forEach(function (b) {
          b.classList.toggle("active", b === btn);
        });
        renderPlan();
      });
    });

    document.getElementById("sprint-table-body").addEventListener("change", function (e) {
      var dayNum = Number(e.target.dataset.day);
      var field = e.target.dataset.field;
      if (!dayNum || !field) return;
      var dayObj = state.sprintDays[dayNum - 1];
      if (dayObj) {
        dayObj[field] = e.target.checked;
        saveState();
        renderPlan();
      }
    });

    document.getElementById("roadmap-container").addEventListener("click", function (e) {
      var row = e.target.closest(".roadmap-item");
      if (!row) return;
      var cb = row.querySelector('input[type="checkbox"]');
      if (!cb) return;
      if (e.target !== cb) cb.checked = !cb.checked;
      var phaseId = cb.dataset.phase;
      var itemId = cb.dataset.item;
      var phase = state.roadmap.find(function (p) { return p.id === phaseId; });
      if (phase) {
        var item = phase.items.find(function (it) { return it.id === itemId; });
        if (item) {
          item.done = cb.checked;
          saveState();
          renderPlan();
        }
      }
    });

    // Export / Import JSON
    document.getElementById("export-btn").addEventListener("click", exportJson);
    document.getElementById("import-btn").addEventListener("click", function () {
      document.getElementById("import-file-input").click();
    });
    document.getElementById("import-file-input").addEventListener("change", function (e) {
      if (e.target.files && e.target.files[0]) {
        importJsonFile(e.target.files[0]);
        e.target.value = "";
      }
    });

    // Cloud Sync & Auth Modal
    document.getElementById("auth-action-btn").addEventListener("click", function () {
      if (!supabaseClient) return;
      if (currentUser) {
        supabaseClient.auth.signOut().then(function () {
          currentUser = null;
          updateAuthUI();
          showToast("Signed out of Cloud Sync.");
        });
      } else {
        showAuthModal("signin");
      }
    });

    document.getElementById("auth-close-btn").addEventListener("click", closeAuthModal);
    document.getElementById("auth-modal").addEventListener("click", function (e) {
      if (e.target.id === "auth-modal") closeAuthModal();
    });

    document.querySelectorAll("[data-auth-mode]").forEach(function (tab) {
      tab.addEventListener("click", function () {
        authMode = tab.dataset.authMode === "signup" ? "signup" : "signin";
        updateAuthModalMode();
        setAuthMessage("", "");
      });
    });

    document.getElementById("auth-form").addEventListener("submit", function (e) {
      e.preventDefault();
      if (!supabaseClient) return;
      var email = document.getElementById("auth-email").value.trim();
      var password = document.getElementById("auth-password").value;
      var submitBtn = document.getElementById("auth-submit-btn");
      submitBtn.disabled = true;
      setAuthMessage("", "");

      var promise = authMode === "signup"
        ? supabaseClient.auth.signUp({ email: email, password: password })
        : supabaseClient.auth.signInWithPassword({ email: email, password: password });

      promise.then(function (res) {
        submitBtn.disabled = false;
        if (res.error) {
          setAuthMessage("error", res.error.message);
          return;
        }
        if (authMode === "signup" && (!res.data || !res.data.session)) {
          setAuthMessage("info", "Account created! Check your email inbox to confirm your address, then sign in.");
          return;
        }
        closeAuthModal();
        showToast(authMode === "signup" ? "Account created & Cloud Sync enabled!" : "Signed in & Cloud Sync enabled!");
      }).catch(function () {
        submitBtn.disabled = false;
        setAuthMessage("error", "Network error. Please try again.");
      });
    });
  }

  // Initialize
  bindEvents();
  renderAll();
  initSupabaseAuth();
})();
