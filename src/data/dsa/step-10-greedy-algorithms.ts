import type { DsaStepData } from "./types";

// Step 10 of Striver's A2Z DSA Sheet. Titles and order: scripts/a2z-appendix.md (checked by npm run check:roadmap).
// Links, difficulty and tier: github.com/geckguy/striver-a2z-sheet (MIT), from takeuforward's sheet data.
const step: DsaStepData = {
  n: 10,
  slug: "greedy-algorithms",
  title: "Greedy Algorithms",
  blurb: "Pick the best-looking choice at each step, and learn when that is safe.",
  topics: [
    {
      title: "Easy",
      items: [
        { id: "s10-assign-cookies", title: "Assign Cookies", kind: "problem", difficulty: "Easy", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/assign-cookies/","tuf":"https://takeuforward.org/practice/dsa/assign-cookies?category=easy&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s10-lemonade-change", title: "Lemonade Change", kind: "problem", difficulty: "Easy", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/lemonade-change/","tuf":"https://takeuforward.org/practice/dsa/lemonade-change?category=easy&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s10-fractional-knapsack", title: "Fractional Knapsack", kind: "problem", difficulty: "Easy", tier: "Core", links: {"gfg":"https://www.geeksforgeeks.org/problems/fractional-knapsack-1587115620/1","tuf":"https://takeuforward.org/practice/dsa/fractional-knapsack?category=easy&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s10-jump-game-i", title: "Jump Game - I", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/jump-game/","tuf":"https://takeuforward.org/practice/dsa/jump-game---i?category=easy&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
    {
      title: "Scheduling and Interval Problems",
      items: [
        { id: "s10-shortest-job-first", title: "Shortest Job First", kind: "problem", difficulty: "Medium", tier: "Core", links: {"gfg":"https://www.geeksforgeeks.org/problems/shortest-job-first/1","tuf":"https://takeuforward.org/practice/dsa/shortest-job-first?category=scheduling-and-interval-problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s10-job-sequencing-problem", title: "Job sequencing Problem", kind: "problem", difficulty: "Medium", tier: "Core", links: {"gfg":"https://www.geeksforgeeks.org/problems/job-sequencing-problem-1587115620/1","tuf":"https://takeuforward.org/practice/dsa/job-sequencing-problem?category=scheduling-and-interval-problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s10-n-meetings-in-one-room", title: "N meetings in one room", kind: "problem", difficulty: "Medium", tier: "Core", links: {"gfg":"https://www.geeksforgeeks.org/problems/maximum-meetings-in-one-room/1","tuf":"https://takeuforward.org/practice/dsa/n-meetings-in-one-room?category=scheduling-and-interval-problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s10-non-overlapping-intervals", title: "Non-overlapping Intervals", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/non-overlapping-intervals/","tuf":"https://takeuforward.org/practice/dsa/non-overlapping-intervals?category=scheduling-and-interval-problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s10-insert-interval", title: "Insert Interval", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/insert-interval/","tuf":"https://takeuforward.org/practice/dsa/insert-interval?category=scheduling-and-interval-problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s10-merge-intervals", title: "Merge Intervals", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/merge-intervals/","tuf":"https://takeuforward.org/practice/dsa/merge-intervals?category=scheduling-and-interval-problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s10-minimum-number-of-platforms-required-for-a-railway", title: "Minimum number of platforms required for a railway", kind: "problem", difficulty: "Medium", tier: "Core", links: {"tuf":"https://takeuforward.org/practice/dsa/minimum-number-of-platforms-required-for-a-railway?category=scheduling-and-interval-problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
    {
      title: "Hard",
      items: [
        { id: "s10-valid-paranthesis-checker", title: "Valid Paranthesis Checker", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/valid-parenthesis-string/","tuf":"https://takeuforward.org/practice/dsa/valid-paranthesis-checker?category=hard&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s10-candy", title: "Candy", kind: "problem", difficulty: "Hard", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/candy/","tuf":"https://takeuforward.org/practice/dsa/candy?category=hard&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s10-jump-game-ii", title: "Jump Game II", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/jump-game-ii/","tuf":"https://takeuforward.org/practice/dsa/jump-game-ii?category=hard&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
  ],
};

export default step;
