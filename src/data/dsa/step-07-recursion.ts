import type { DsaStepData } from "./types";

// Step 7 of Striver's A2Z DSA Sheet. Titles and order: scripts/a2z-appendix.md (checked by npm run check:roadmap).
// Links, difficulty and tier: github.com/geckguy/striver-a2z-sheet (MIT), from takeuforward's sheet data.
const step: DsaStepData = {
  n: 7,
  slug: "recursion",
  title: "Recursion",
  blurb: "Solve a problem by solving a smaller copy of it: subsets, combinations and backtracking.",
  topics: [
    {
      title: "Implementation Problems",
      items: [
        { id: "s07-pow-x-n", title: "Pow(x,n)", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/powx-n/","tuf":"https://takeuforward.org/practice/dsa/pow(x,n)"}, status: "ready" },
        { id: "s07-generate-parentheses", title: "Generate Parentheses", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/generate-parentheses/","tuf":"https://takeuforward.org/practice/dsa/generate-parentheses?category=implementation-problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s07-power-set", title: "Power Set", kind: "problem", difficulty: "Medium", tier: "Core", links: {"tuf":"https://takeuforward.org/practice/dsa/power-set?category=implementation-problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s07-count-good-numbers", title: "Count Good Numbers", kind: "problem", difficulty: "Medium", tier: null, links: {"leetcode":"https://leetcode.com/problems/count-good-numbers/","tuf":"https://takeuforward.org/practice/dsa/count-good-numbers?category=implementation-problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s07-reverse-a-stack", title: "Reverse a Stack", kind: "problem", difficulty: "Medium", tier: null, links: {"tuf":"https://takeuforward.org/practice/dsa/reverse-a-stack?category=implementation-problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
    {
      title: "Subsequence Pattern Problems",
      items: [
        { id: "s07-learn-all-patterns-of-subsequences-theory", title: "Learn All Patterns of Subsequences (Theory)", kind: "concept", difficulty: null, tier: null, links: {}, status: "ready" },
        { id: "s07-check-if-there-exists-a-subsequence-with-sum-k", title: "Check if there exists a subsequence with sum K", kind: "problem", difficulty: "Medium", tier: "Core", links: {"tuf":"https://takeuforward.org/practice/dsa/check-if-there-exists-a-subsequence-with-sum-k?category=subsequence-pattern-problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s07-count-all-subsequences-with-sum-k", title: "Count all subsequences with sum K", kind: "problem", difficulty: "Medium", tier: "Core", links: {"tuf":"https://takeuforward.org/practice/dsa/count-all-subsequences-with-sum-k?category=subsequence-pattern-problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s07-generate-binary-strings-without-consecutive-1s", title: "Generate Binary Strings Without Consecutive 1s", kind: "problem", difficulty: "Medium", tier: null, links: {"tuf":"https://takeuforward.org/practice/dsa/generate-binary-strings-without-consecutive-1s?category=subsequence-pattern-problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
    {
      title: "FAQs (Medium)",
      items: [
        { id: "s07-combination-sum", title: "Combination Sum", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/combination-sum/","tuf":"https://takeuforward.org/practice/dsa/combination-sum?category=faqs-medium&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s07-combination-sum-ii", title: "Combination Sum II", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/combination-sum-ii/","tuf":"https://takeuforward.org/practice/dsa/combination-sum-ii?category=faqs-medium&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s07-subsets-i", title: "Subsets I", kind: "problem", difficulty: "Medium", tier: "Core", links: {"gfg":"https://www.geeksforgeeks.org/problems/subset-sums2234/1","tuf":"https://takeuforward.org/practice/dsa/subsets-i?category=faqs-medium&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s07-subsets-ii", title: "Subsets II", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/subsets-ii/","tuf":"https://takeuforward.org/practice/dsa/subsets-ii?category=faqs-medium&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s07-combination-sum-iii", title: "Combination Sum III", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/combination-sum-iii/","tuf":"https://takeuforward.org/practice/dsa/combination-sum-iii?category=faqs-medium&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
    {
      title: "Hard",
      items: [
        { id: "s07-letter-combinations-of-a-phone-number", title: "Letter Combinations of a Phone Number", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/letter-combinations-of-a-phone-number/","tuf":"https://takeuforward.org/practice/dsa/letter-combinations-of-a-phone-number?category=hard&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
    {
      title: "FAQs (Hard)",
      items: [
        { id: "s07-palindrome-partitioning", title: "Palindrome partitioning", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/palindrome-partitioning/","tuf":"https://takeuforward.org/practice/dsa/palindrome-partitioning?category=faqs-hard&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s07-word-search", title: "Word Search", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/word-search/","tuf":"https://takeuforward.org/practice/dsa/word-search?category=faqs-hard&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s07-n-queen", title: "N Queen", kind: "problem", difficulty: "Hard", tier: "Pro", links: {"leetcode":"https://leetcode.com/problems/n-queens/","tuf":"https://takeuforward.org/practice/dsa/n-queen?category=faqs-hard&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s07-rat-in-a-maze", title: "Rat in a Maze", kind: "problem", difficulty: "Medium", tier: "Pro", links: {"gfg":"https://www.geeksforgeeks.org/problems/rat-in-a-maze-problem/1","tuf":"https://takeuforward.org/practice/dsa/rat-in-a-maze?category=faqs-hard&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s07-m-coloring-problem", title: "M Coloring Problem", kind: "problem", difficulty: "Medium", tier: "Pro", links: {"gfg":"https://www.geeksforgeeks.org/problems/m-coloring-problem-1587115620/1","tuf":"https://takeuforward.org/practice/dsa/m-coloring-problem?category=faqs-hard&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s07-sudoku-solver", title: "Sudoku Solver", kind: "problem", difficulty: "Hard", tier: "Pro", links: {"leetcode":"https://leetcode.com/problems/sudoku-solver/","tuf":"https://takeuforward.org/practice/dsa/sudoko-solver?category=faqs-hard&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s07-expression-add-operators", title: "Expression Add Operators", kind: "problem", difficulty: "Hard", tier: null, links: {"leetcode":"https://leetcode.com/problems/expression-add-operators/","tuf":"https://takeuforward.org/practice/dsa/expression-add-operators?category=faqs-hard&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
  ],
};

export default step;
