import type { DsaStepData } from "./types";

// Step 3 of Striver's A2Z DSA Sheet. Titles and order: scripts/a2z-appendix.md (checked by npm run check:roadmap).
// Links, difficulty and tier: github.com/geckguy/striver-a2z-sheet (MIT), from takeuforward's sheet data.
const step: DsaStepData = {
  n: 3,
  slug: "arrays",
  title: "Arrays",
  blurb: "The workhorse of DSA: scanning, rotating, two pointers, prefix sums and matrix tricks.",
  topics: [
    {
      title: "Fundamentals",
      items: [
        { id: "s03-linear-search", title: "Linear Search", kind: "problem", difficulty: null, tier: "Basic", links: {"gfg":"https://www.geeksforgeeks.org/problems/who-will-win-1587115621/1","tuf":"https://takeuforward.org/practice/dsa/linear-search?category=fundamentals&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s03-largest-element", title: "Largest Element", kind: "problem", difficulty: null, tier: "Basic", links: {"tuf":"https://takeuforward.org/practice/dsa/largest-element?category=fundamentals&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s03-second-largest-element", title: "Second Largest Element", kind: "problem", difficulty: "Easy", tier: "Basic", links: {"gfg":"https://www.geeksforgeeks.org/problems/second-largest3735/1","tuf":"https://takeuforward.org/practice/dsa/second-largest-element?category=fundamentals&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s03-maximum-consecutive-ones", title: "Maximum Consecutive Ones", kind: "problem", difficulty: "Easy", tier: "Basic", links: {"leetcode":"https://leetcode.com/problems/max-consecutive-ones/","tuf":"https://takeuforward.org/practice/dsa/maximum-consecutive-ones?category=fundamentals&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s03-left-rotate-array-by-one", title: "Left Rotate Array by One", kind: "problem", difficulty: "Medium", tier: "Basic", links: {"leetcode":"https://leetcode.com/problems/rotate-array/","tuf":"https://takeuforward.org/practice/dsa/left-rotate-array-by-one?category=fundamentals&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s03-left-rotate-array-by-k-places", title: "Left Rotate Array by K Places", kind: "problem", difficulty: "Medium", tier: "Basic", links: {"leetcode":"https://leetcode.com/problems/rotate-array/","tuf":"https://takeuforward.org/practice/dsa/left-rotate-array?category=fundamentals&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
    {
      title: "Logic Building",
      items: [
        { id: "s03-move-zeros-to-end", title: "Move Zeros to End", kind: "problem", difficulty: "Easy", tier: "Basic", links: {"leetcode":"https://leetcode.com/problems/move-zeroes/","tuf":"https://takeuforward.org/practice/dsa/move-zeros-to-end?category=logic-building&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s03-remove-duplicates-from-sorted-array", title: "Remove duplicates from sorted array", kind: "problem", difficulty: "Easy", tier: "Basic", links: {"leetcode":"https://leetcode.com/problems/remove-duplicates-from-sorted-array/","tuf":"https://takeuforward.org/practice/dsa/remove-duplicates-from-sorted-array?category=logic-building&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s03-find-missing-number", title: "Find missing number", kind: "problem", difficulty: null, tier: "Basic", links: {"tuf":"https://takeuforward.org/practice/dsa/find-missing-number?category=logic-building&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s03-union-of-two-sorted-arrays", title: "Union of two sorted arrays", kind: "problem", difficulty: "Medium", tier: "Core", links: {"gfg":"https://www.geeksforgeeks.org/problems/union-of-two-sorted-arrays-1587115621/1","tuf":"https://takeuforward.org/practice/dsa/union-of-two-sorted-arrays?category=logic-building&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s03-intersection-of-two-sorted-arrays", title: "Intersection of two sorted arrays", kind: "problem", difficulty: "Easy", tier: "Core", links: {"gfg":"https://www.geeksforgeeks.org/problems/intersection-of-two-sorted-array-1587115620/1","tuf":"https://takeuforward.org/practice/dsa/intersection-of-two-sorted-arrays?category=logic-building&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
    {
      title: "FAQs(Medium)",
      items: [
        { id: "s03-majority-element-i", title: "Majority Element-I", kind: "problem", difficulty: "Easy", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/majority-element/","tuf":"https://takeuforward.org/practice/dsa/majority-element-i?category=faqs-medium&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s03-leaders-in-an-array", title: "Leaders in an Array", kind: "problem", difficulty: "Easy", tier: "Basic", links: {"gfg":"https://www.geeksforgeeks.org/problems/leaders-in-an-array-1587115620/1","tuf":"https://takeuforward.org/practice/dsa/leaders-in-an-array?category=faqs-medium&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s03-rearrange-array-elements-by-sign", title: "Rearrange array elements by sign", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/rearrange-array-elements-by-sign/","tuf":"https://takeuforward.org/practice/dsa/rearrange-array-elements-by-sign?category=faqs-medium&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s03-print-the-matrix-in-spiral-manner", title: "Print the matrix in spiral manner", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/spiral-matrix/","tuf":"https://takeuforward.org/practice/dsa/print-the-matrix-in-spiral-manner?category=faqs-medium&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s03-pascals-triangle-i", title: "Pascal's Triangle I", kind: "problem", difficulty: "Easy", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/pascals-triangle/","tuf":"https://takeuforward.org/practice/dsa/pascals-triangle-i?category=faqs-medium&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s03-pascals-triangle-ii", title: "Pascal's Triangle II", kind: "problem", difficulty: "Medium", tier: "Core", links: {"gfg":"https://www.geeksforgeeks.org/problems/pascal-triangle0652/1","tuf":"https://takeuforward.org/practice/dsa/pascals-triangle-ii?category=faqs-medium&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s03-pascals-triangle-iii", title: "Pascal's Triangle III", kind: "problem", difficulty: null, tier: "Core", links: {"tuf":"https://takeuforward.org/practice/dsa/pascals-triangle-iii?category=faqs-medium&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s03-rotate-matrix-by-90-degrees", title: "Rotate matrix by 90 degrees", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/rotate-image/","tuf":"https://takeuforward.org/practice/dsa/rotate-matrix-by-90-degrees?category=faqs-medium&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s03-set-matrix-zeroes", title: "Set Matrix Zeroes", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/set-matrix-zeroes/","tuf":"https://takeuforward.org/practice/dsa/set-matrix-zeroes?category=faqs-medium&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s03-two-sum", title: "Two Sum", kind: "problem", difficulty: "Easy", tier: "Basic", links: {"leetcode":"https://leetcode.com/problems/two-sum/","tuf":"https://takeuforward.org/practice/dsa/two-sum?category=faqs-medium&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s03-3-sum", title: "3 Sum", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/3sum/","tuf":"https://takeuforward.org/practice/dsa/3-sum?category=faqs-medium&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s03-4-sum", title: "4 Sum", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/4sum/","tuf":"https://takeuforward.org/practice/dsa/4-sum?category=faqs-medium&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s03-sort-an-array-of-0s-1s-and-2s", title: "Sort an array of 0's 1's and 2's", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/sort-colors/","tuf":"https://takeuforward.org/practice/dsa/sort-an-array-of-0's-1's-and-2's?category=faqs-medium&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s03-kadanes-algorithm", title: "Kadane's Algorithm", kind: "problem", difficulty: "Medium", tier: "Core", links: {"gfg":"https://www.geeksforgeeks.org/problems/kadanes-algorithm-1587115620/1","tuf":"https://takeuforward.org/practice/dsa/kadane's-algorithm?category=faqs-medium&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s03-next-permutation", title: "Next Permutation", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/next-permutation/","tuf":"https://takeuforward.org/practice/dsa/next-permutation?category=faqs-medium&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
    {
      title: "FAQs(Hard)",
      items: [
        { id: "s03-majority-element-ii", title: "Majority Element-II", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/majority-element-ii/","tuf":"https://takeuforward.org/practice/dsa/majority-element-ii?category=faqs-hard&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s03-find-the-repeating-and-missing-number", title: "Find the repeating and missing number", kind: "problem", difficulty: "Easy", tier: "Core", links: {"gfg":"https://www.geeksforgeeks.org/problems/find-missing-and-repeating2512/1","tuf":"https://takeuforward.org/practice/dsa/find-the-repeating-and-missing-number?category=faqs-hard&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s03-count-inversions", title: "Count Inversions", kind: "problem", difficulty: "Medium", tier: "Core", links: {"gfg":"https://www.geeksforgeeks.org/problems/inversion-of-array-1587115620/1","tuf":"https://takeuforward.org/practice/dsa/count-inversions?category=faqs-hard&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s03-reverse-pairs", title: "Reverse Pairs", kind: "problem", difficulty: "Hard", tier: "Pro", links: {"leetcode":"https://leetcode.com/problems/reverse-pairs/","tuf":"https://takeuforward.org/practice/dsa/reverse-pairs?category=faqs-hard&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s03-maximum-product-subarray-in-an-array", title: "Maximum Product Subarray in an Array", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/maximum-product-subarray/","tuf":"https://takeuforward.org/practice/dsa/maximum-product-subarray-in-an-array?category=faqs-hard&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s03-merge-two-sorted-arrays-without-extra-space", title: "Merge two sorted arrays without extra space", kind: "problem", difficulty: "Easy", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/merge-sorted-array/","tuf":"https://takeuforward.org/practice/dsa/merge-two-sorted-arrays-without-extra-space?category=faqs-hard&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
  ],
};

export default step;
