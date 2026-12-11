import type { DsaStepData } from "./types";

// Step 17 of Striver's A2Z DSA Sheet. Titles and order: scripts/a2z-appendix.md (checked by npm run check:roadmap).
// Links, difficulty and tier: github.com/geckguy/striver-a2z-sheet (MIT), from takeuforward's sheet data.
const step: DsaStepData = {
  n: 17,
  slug: "dynamic-programming",
  title: "Dynamic Programming",
  blurb: "Remember answers to small problems so big ones become easy: 1D, grids, subsequences, strings.",
  topics: [
    {
      title: "Introduction",
      items: [
        { id: "s17-introduction-to-dp", title: "Introduction to DP", kind: "concept", difficulty: null, tier: null, links: {}, status: "ready" },
      ],
    },
    {
      title: "1D DP",
      items: [
        { id: "s17-climbing-stairs", title: "Climbing stairs", kind: "problem", difficulty: "Easy", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/climbing-stairs/","tuf":"https://takeuforward.org/practice/dsa/climbing-stairs?category=1d-dp&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s17-frog-jump", title: "Frog Jump", kind: "problem", difficulty: "Medium", tier: "Core", links: {"gfg":"https://www.geeksforgeeks.org/problems/geek-jump/1","tuf":"https://takeuforward.org/practice/dsa/frog-jump?category=1d-dp&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s17-frog-jump-with-k-distances", title: "Frog jump with K distances", kind: "problem", difficulty: "Medium", tier: "Core", links: {"tuf":"https://takeuforward.org/practice/dsa/frog-jump-with-k-distances?category=1d-dp&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s17-maximum-sum-of-non-adjacent-elements", title: "Maximum sum of non adjacent elements", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/house-robber/","tuf":"https://takeuforward.org/practice/dsa/maximum-sum-of-non-adjacent-elements?category=1d-dp&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s17-house-robber", title: "House robber", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/house-robber-ii/","tuf":"https://takeuforward.org/practice/dsa/house-robber?category=1d-dp&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
    {
      title: "2D DP",
      items: [
        { id: "s17-ninjas-training", title: "Ninja's training", kind: "problem", difficulty: "Medium", tier: "Core", links: {"gfg":"https://www.geeksforgeeks.org/problems/geeks-training/1","tuf":"https://takeuforward.org/practice/dsa/ninja's-training?category=2d-dp&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
    {
      title: "DP on grids",
      items: [
        { id: "s17-grid-unique-paths", title: "Grid unique paths", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/unique-paths/","tuf":"https://takeuforward.org/practice/dsa/grid-unique-paths?category=dp-on-grids&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s17-unique-paths-ii", title: "Unique paths II", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/unique-paths-ii/","tuf":"https://takeuforward.org/practice/dsa/unique-paths-ii?category=dp-on-grids&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s17-minimum-falling-path-sum", title: "Minimum Falling Path Sum", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/minimum-path-sum/","tuf":"https://takeuforward.org/practice/dsa/minimum-falling-path-sum?category=dp-on-grids&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s17-triangle", title: "Triangle", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/triangle/","tuf":"https://takeuforward.org/practice/dsa/triangle?category=dp-on-grids&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s17-cherry-pickup-ii", title: "Cherry pickup II", kind: "problem", difficulty: "Hard", tier: "Pro", links: {"gfg":"https://www.geeksforgeeks.org/problems/chocolate-pickup-ii/1","tuf":"https://takeuforward.org/practice/dsa/cherry-pickup-ii?category=dp-on-grids&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s17-count-square-submatrices-with-all-ones", title: "Count Square Submatrices with All Ones", kind: "problem", difficulty: "Medium", tier: null, links: {"leetcode":"https://leetcode.com/problems/count-square-submatrices-with-all-ones/","tuf":"https://takeuforward.org/practice/dsa/count-square-submatrices-with-all-one?category=dp-on-grids&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
    {
      title: "DP on stocks",
      items: [
        { id: "s17-best-time-to-buy-and-sell-stock", title: "Best time to buy and sell stock", kind: "problem", difficulty: "Easy", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/best-time-to-buy-and-sell-stock/","tuf":"https://takeuforward.org/practice/dsa/best-time-to-buy-and-sell-stock?category=dp-on-stocks&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s17-best-time-to-buy-and-sell-stock-ii", title: "Best time to buy and sell stock II", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/","tuf":"https://takeuforward.org/practice/dsa/best-time-to-buy-and-sell-stock-ii?category=dp-on-stocks&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s17-best-time-to-buy-and-sell-stock-iii", title: "Best time to buy and sell stock III", kind: "problem", difficulty: "Hard", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iii/","tuf":"https://takeuforward.org/practice/dsa/best-time-to-buy-and-sell-stock-iii?category=dp-on-stocks&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s17-best-time-to-buy-and-sell-stock-iv", title: "Best time to buy and sell stock IV", kind: "problem", difficulty: "Hard", tier: "Pro", links: {"leetcode":"https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iv/","tuf":"https://takeuforward.org/practice/dsa/best-time-to-buy-and-sell-stock-iv?category=dp-on-stocks&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s17-best-time-to-buy-and-sell-stock-with-transaction-fees", title: "Best time to buy and sell stock with transaction fees", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-transaction-fee/","tuf":"https://takeuforward.org/practice/dsa/best-time-to-buy-and-sell-stock-with-cooldown-and-transaction-fees?category=dp-on-stocks&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s17-best-time-to-buy-and-sell-stock-with-cooldown", title: "Best Time to Buy and Sell Stock with Cooldown", kind: "problem", difficulty: "Medium", tier: null, links: {"leetcode":"https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/","tuf":"https://takeuforward.org/practice/dsa/best-time-to-buy-and-sell-stock-with-cooldown?category=dp-on-stocks&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
    {
      title: "DP on subsequences",
      items: [
        { id: "s17-subset-sum-equals-to-target", title: "Subset sum equals to target", kind: "problem", difficulty: "Medium", tier: "Core", links: {"gfg":"https://www.geeksforgeeks.org/problems/subset-sum-problem-1611555638/1","tuf":"https://takeuforward.org/practice/dsa/subset-sum-equals-to-target?category=dp-on-subsequences&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s17-partition-equal-subset-sum", title: "Partition equal subset sum", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/partition-equal-subset-sum/","tuf":"https://takeuforward.org/practice/dsa/partition-equal-subset-sum?category=dp-on-subsequences&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s17-partition-a-set-into-two-subsets-with-minimum-absolute-sum-difference", title: "Partition a set into two subsets with minimum absolute sum difference", kind: "problem", difficulty: "Hard", tier: "Pro", links: {"leetcode":"https://leetcode.com/problems/partition-array-into-two-arrays-to-minimize-sum-difference/","tuf":"https://takeuforward.org/practice/dsa/partition-a-set-into-two-subsets-with-minimum-absolute-sum-difference?category=dp-on-subsequences&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s17-count-subsets-with-sum-k", title: "Count subsets with sum K", kind: "problem", difficulty: "Medium", tier: "Core", links: {"gfg":"https://www.geeksforgeeks.org/problems/perfect-sum-problem5633/1","tuf":"https://takeuforward.org/practice/dsa/count-subsets-with-sum-k?category=dp-on-subsequences&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s17-count-partitions-with-given-difference", title: "Count partitions with given difference", kind: "problem", difficulty: "Medium", tier: "Core", links: {"gfg":"https://www.geeksforgeeks.org/problems/partitions-with-given-difference/1","tuf":"https://takeuforward.org/practice/dsa/count-partitions-with-given-difference?category=dp-on-subsequences&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s17-0-and-1-knapsack", title: "0 and 1 Knapsack", kind: "problem", difficulty: "Medium", tier: "Core", links: {"gfg":"https://www.geeksforgeeks.org/problems/0-1-knapsack-problem0945/1","tuf":"https://takeuforward.org/practice/dsa/0-and-1-knapsack?category=dp-on-subsequences&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s17-minimum-coins", title: "Minimum coins", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/coin-change/","tuf":"https://takeuforward.org/practice/dsa/minimum-coins?category=dp-on-subsequences&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s17-target-sum", title: "Target sum", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/target-sum/","tuf":"https://takeuforward.org/practice/dsa/target-sum?category=dp-on-subsequences&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s17-coin-change-ii", title: "Coin change II", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/coin-change-ii/","tuf":"https://takeuforward.org/practice/dsa/coin-change-ii?category=dp-on-subsequences&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s17-unbounded-knapsack", title: "Unbounded knapsack", kind: "problem", difficulty: "Medium", tier: "Core", links: {"tuf":"https://takeuforward.org/practice/dsa/unbounded-knapsack?category=dp-on-subsequences&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s17-rod-cutting-problem", title: "Rod cutting problem", kind: "problem", difficulty: "Medium", tier: "Core", links: {"gfg":"https://www.geeksforgeeks.org/problems/rod-cutting0840/1","tuf":"https://takeuforward.org/practice/dsa/rod-cutting-problem?category=dp-on-subsequences&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
    {
      title: "LIS",
      items: [
        { id: "s17-longest-increasing-subsequence", title: "Longest Increasing Subsequence", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/longest-increasing-subsequence/","tuf":"https://takeuforward.org/practice/dsa/longest-increasing-subsequence?category=lis-dp&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s17-print-longest-increasing-subsequence", title: "Print Longest Increasing Subsequence", kind: "problem", difficulty: null, tier: "Core", links: {"tuf":"https://takeuforward.org/practice/dsa/print-longest-increasing-subsequence?category=lis-dp&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s17-largest-divisible-subset", title: "Largest Divisible Subset", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/largest-divisible-subset/","tuf":"https://takeuforward.org/practice/dsa/largest-divisible-subset?category=lis-dp&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s17-longest-string-chain", title: "Longest String Chain", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/longest-string-chain/","tuf":"https://takeuforward.org/practice/dsa/longest-string-chain?category=lis-dp&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s17-longest-bitonic-subsequence", title: "Longest Bitonic Subsequence", kind: "problem", difficulty: "Medium", tier: "Core", links: {"gfg":"https://www.geeksforgeeks.org/problems/longest-bitonic-subsequence0824/1","tuf":"https://takeuforward.org/practice/dsa/longest-bitonic-subsequence?category=lis-dp&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s17-number-of-longest-increasing-subsequences", title: "Number of Longest Increasing Subsequences", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/number-of-longest-increasing-subsequence/","tuf":"https://takeuforward.org/practice/dsa/number-of-longest-increasing-subsequences?category=lis-dp&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
    {
      title: "DP on strings",
      items: [
        { id: "s17-longest-common-subsequence", title: "Longest common subsequence", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/longest-common-subsequence/","tuf":"https://takeuforward.org/practice/dsa/longest-common-subsequence?category=dp-on-strings&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s17-longest-common-substring", title: "Longest common substring", kind: "problem", difficulty: "Medium", tier: "Core", links: {"gfg":"https://www.geeksforgeeks.org/problems/longest-common-substring1452/1","tuf":"https://takeuforward.org/practice/dsa/longest-common-substring?category=dp-on-strings&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s17-longest-palindromic-subsequence", title: "Longest palindromic subsequence", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/longest-palindromic-subsequence/","tuf":"https://takeuforward.org/practice/dsa/longest-palindromic-subsequence?category=dp-on-strings&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s17-minimum-insertions-to-make-string-palindrome", title: "Minimum insertions to make string palindrome", kind: "problem", difficulty: "Hard", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/minimum-insertion-steps-to-make-a-string-palindrome/","tuf":"https://takeuforward.org/practice/dsa/minimum-insertions-to-make-string-palindrome?category=dp-on-strings&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s17-minimum-insertions-or-deletions-to-convert-string-a-to-b", title: "Minimum insertions or deletions to convert string A to B", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/delete-operation-for-two-strings/","tuf":"https://takeuforward.org/practice/dsa/minimum-insertions-or-deletions-to-convert-string-a-to-b?category=dp-on-strings&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s17-shortest-common-supersequence", title: "Shortest common supersequence", kind: "problem", difficulty: "Hard", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/shortest-common-supersequence/","tuf":"https://takeuforward.org/practice/dsa/shortest-common-supersequence?category=dp-on-strings&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s17-distinct-subsequences", title: "Distinct subsequences", kind: "problem", difficulty: "Hard", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/distinct-subsequences/","tuf":"https://takeuforward.org/practice/dsa/distinct-subsequences?category=dp-on-strings&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s17-edit-distance", title: "Edit distance", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/edit-distance/","tuf":"https://takeuforward.org/practice/dsa/edit-distance?category=dp-on-strings&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s17-wildcard-matching", title: "Wildcard matching", kind: "problem", difficulty: "Hard", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/wildcard-matching/","tuf":"https://takeuforward.org/practice/dsa/wildcard-matching?category=dp-on-strings&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s17-word-break", title: "Word Break", kind: "problem", difficulty: "Medium", tier: null, links: {"leetcode":"https://leetcode.com/problems/word-break/","tuf":"https://takeuforward.org/practice/dsa/word-break?category=dp-on-strings&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s17-count-palindromic-subsequences", title: "Count Palindromic Subsequences", kind: "problem", difficulty: "Hard", tier: null, links: {"tuf":"https://takeuforward.org/practice/dsa/count-palindromic-subsequences?category=dp-on-strings&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
    {
      title: "MCM DP",
      items: [
        { id: "s17-matrix-chain-multiplication", title: "Matrix chain multiplication", kind: "problem", difficulty: "Hard", tier: "Pro", links: {"gfg":"https://www.geeksforgeeks.org/problems/matrix-chain-multiplication0303/1","tuf":"https://takeuforward.org/practice/dsa/matrix-chain-multiplication?category=mcm-dp&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s17-burst-balloons", title: "Burst balloons", kind: "problem", difficulty: "Hard", tier: "Pro", links: {"leetcode":"https://leetcode.com/problems/burst-balloons/","tuf":"https://takeuforward.org/practice/dsa/burst-balloons?category=mcm-dp&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s17-palindrome-partitioning-ii", title: "Palindrome partitioning II", kind: "problem", difficulty: "Hard", tier: "Pro", links: {"leetcode":"https://leetcode.com/problems/palindrome-partitioning-ii/","tuf":"https://takeuforward.org/practice/dsa/palindrome-partitioning-ii-?category=mcm-dp&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s17-partition-array-for-maximum-sum", title: "Partition Array for Maximum Sum", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/partition-array-for-maximum-sum/","tuf":"https://takeuforward.org/practice/dsa/partition-array-for-maximum-sum?category=mcm-dp&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s17-minimum-cost-to-cut-the-stick", title: "Minimum cost to cut the stick", kind: "problem", difficulty: "Hard", tier: null, links: {"leetcode":"https://leetcode.com/problems/minimum-cost-to-cut-a-stick/","tuf":"https://takeuforward.org/practice/dsa/minimum-cost-to-cut-the-stick?category=mcm-dp&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s17-different-ways-to-evaluate-a-boolean-expression", title: "Different Ways to Evaluate a Boolean Expression", kind: "problem", difficulty: "Hard", tier: "Pro", links: {"leetcode":"https://leetcode.com/problems/parsing-a-boolean-expression/","tuf":"https://takeuforward.org/practice/dsa/different-ways-to-evaluate-a-boolean-expression?category=mcm-dp&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
  ],
};

export default step;
