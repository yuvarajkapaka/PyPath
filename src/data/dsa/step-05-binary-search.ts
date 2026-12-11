import type { DsaStepData } from "./types";

// Step 5 of Striver's A2Z DSA Sheet. Titles and order: scripts/a2z-appendix.md (checked by npm run check:roadmap).
// Links, difficulty and tier: github.com/geckguy/striver-a2z-sheet (MIT), from takeuforward's sheet data.
const step: DsaStepData = {
  n: 5,
  slug: "binary-search",
  title: "Binary Search",
  blurb: "Throw away half the search space every step, on arrays, answers and 2D grids.",
  topics: [
    {
      title: "Fundamentals",
      items: [
        { id: "s05-search-x-in-sorted-array", title: "Search X in sorted array", kind: "problem", difficulty: "Easy", tier: "Basic", links: {"leetcode":"https://leetcode.com/problems/binary-search/","tuf":"https://takeuforward.org/practice/dsa/search-x-in-sorted-array?category=fundamentals&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s05-lower-bound", title: "Lower Bound", kind: "problem", difficulty: "Easy", tier: "Basic", links: {"gfg":"https://www.geeksforgeeks.org/problems/implement-lower-bound/1","tuf":"https://takeuforward.org/practice/dsa/lower-bound-?category=fundamentals&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s05-upper-bound", title: "Upper Bound", kind: "problem", difficulty: "Easy", tier: "Basic", links: {"gfg":"https://www.geeksforgeeks.org/problems/implement-upper-bound/1","tuf":"https://takeuforward.org/practice/dsa/upper-bound?category=fundamentals&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
    {
      title: "Logic Building",
      items: [
        { id: "s05-search-insert-position", title: "Search insert position", kind: "problem", difficulty: "Easy", tier: "Basic", links: {"leetcode":"https://leetcode.com/problems/search-insert-position/","tuf":"https://takeuforward.org/practice/dsa/search-insert-position?category=logic-building&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s05-floor-and-ceil-in-sorted-array", title: "Floor and Ceil in Sorted Array", kind: "problem", difficulty: "Medium", tier: "Basic", links: {"tuf":"https://takeuforward.org/practice/dsa/floor-and-ceil-in-sorted-array?category=logic-building&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s05-first-and-last-occurrence", title: "First and last occurrence", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/","tuf":"https://takeuforward.org/practice/dsa/first-and-last-occurrence?category=logic-building&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s05-search-in-rotated-sorted-array-i", title: "Search in rotated sorted array-I", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/search-in-rotated-sorted-array/","tuf":"https://takeuforward.org/practice/dsa/search-in-rotated-sorted-array-i?category=logic-building&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s05-search-in-rotated-sorted-array-ii", title: "Search in rotated sorted array-II", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/search-in-rotated-sorted-array-ii/","tuf":"https://takeuforward.org/practice/dsa/search-in-rotated-sorted-array-2?category=logic-building&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s05-find-minimum-in-rotated-sorted-array", title: "Find minimum in Rotated Sorted Array", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/","tuf":"https://takeuforward.org/practice/dsa/find-minimum-in-rotated-sorted-array?category=logic-building&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s05-find-out-how-many-times-the-array-is-rotated", title: "Find out how many times the array is rotated", kind: "problem", difficulty: null, tier: "Basic", links: {"tuf":"https://takeuforward.org/practice/dsa/find-out-how-many-times-the-array-is-rotated?category=logic-building&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s05-single-element-in-sorted-array", title: "Single element in sorted array", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/single-element-in-a-sorted-array/","tuf":"https://takeuforward.org/practice/dsa/single-element-in-sorted-array?category=logic-building&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s05-count-occurrences-in-a-sorted-array", title: "Count Occurrences in a Sorted Array", kind: "problem", difficulty: "Easy", tier: null, links: {"tuf":"https://takeuforward.org/practice/dsa/count-occurrences-in-a-sorted-array?category=logic-building&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
    {
      title: "On answers",
      items: [
        { id: "s05-find-square-root-of-a-number", title: "Find square root of a number", kind: "problem", difficulty: "Easy", tier: "Core", links: {"gfg":"https://www.geeksforgeeks.org/problems/square-root/1","tuf":"https://takeuforward.org/practice/dsa/find-square-root-of-a-number?category=on-answers&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s05-find-nth-root-of-a-number", title: "Find Nth root of a number", kind: "problem", difficulty: "Medium", tier: "Core", links: {"gfg":"https://www.geeksforgeeks.org/problems/find-nth-root-of-m5843/1","tuf":"https://takeuforward.org/practice/dsa/find-nth-root-of-a-number?category=on-answers&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s05-find-the-smallest-divisor", title: "Find the smallest divisor", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/find-the-smallest-divisor-given-a-threshold/","tuf":"https://takeuforward.org/practice/dsa/find-the-smallest-divisor?category=on-answers&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s05-koko-eating-bananas", title: "Koko eating bananas", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/koko-eating-bananas/","tuf":"https://takeuforward.org/practice/dsa/koko-eating-bananas?category=on-answers&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s05-minimum-days-to-make-m-bouquets", title: "Minimum days to make M bouquets", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/minimum-number-of-days-to-make-m-bouquets/","tuf":"https://takeuforward.org/practice/dsa/minimum-days-to-make-m-bouquets?category=on-answers&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s05-capacity-to-ship-packages-within-d-days", title: "Capacity to Ship Packages Within D Days", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/","tuf":"https://takeuforward.org/practice/dsa/capacity-to-ship-packages-within-d-days?category=on-answers&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s05-kth-missing-positive-number", title: "Kth Missing Positive Number", kind: "problem", difficulty: "Easy", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/kth-missing-positive-number/","tuf":"https://takeuforward.org/practice/dsa/kth-missing-positive-number?category=on-answers&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s05-painters-partition", title: "Painter's Partition", kind: "problem", difficulty: "Hard", tier: "Core", links: {"gfg":"https://www.geeksforgeeks.org/problems/the-painters-partition-problem1535/1","tuf":"https://takeuforward.org/practice/dsa/painters-partition?category=on-answers&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
    {
      title: "FAQs",
      items: [
        { id: "s05-aggressive-cows", title: "Aggressive Cows", kind: "problem", difficulty: "Medium", tier: "Core", links: {"gfg":"https://www.geeksforgeeks.org/problems/aggressive-cows/1","tuf":"https://takeuforward.org/practice/dsa/aggressive-cows?category=faqs&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s05-book-allocation-problem", title: "Book Allocation Problem", kind: "problem", difficulty: "Medium", tier: "Core", links: {"tuf":"https://takeuforward.org/practice/dsa/book-allocation-problem?category=faqs&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s05-find-peak-element", title: "Find peak element", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/find-peak-element/","tuf":"https://takeuforward.org/practice/dsa/find-peak-element?category=faqs&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s05-median-of-2-sorted-arrays", title: "Median of 2 sorted arrays", kind: "problem", difficulty: "Hard", tier: "Pro", links: {"leetcode":"https://leetcode.com/problems/median-of-two-sorted-arrays/","tuf":"https://takeuforward.org/practice/dsa/median-of-2-sorted-arrays?category=faqs&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s05-kth-element-of-2-sorted-arrays", title: "Kth element of 2 sorted arrays", kind: "problem", difficulty: "Medium", tier: "Core", links: {"tuf":"https://takeuforward.org/practice/dsa/kth-element-of-2-sorted-arrays?category=faqs&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s05-minimize-max-distance-to-gas-station", title: "Minimize Max Distance to Gas Station", kind: "problem", difficulty: "Hard", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/minimize-max-distance-to-gas-station/","tuf":"https://takeuforward.org/practice/dsa/minimise-max-distance-to-gas-stations?category=faqs&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s05-split-array-largest-sum", title: "Split array - largest sum", kind: "problem", difficulty: "Hard", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/split-array-largest-sum/","tuf":"https://takeuforward.org/practice/dsa/split-array---largest-sum?category=faqs&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
    {
      title: "2D Arrays",
      items: [
        { id: "s05-find-row-with-maximum-1s", title: "Find row with maximum 1's", kind: "problem", difficulty: null, tier: "Basic", links: {"tuf":"https://takeuforward.org/practice/dsa/find-row-with-maximum-1's?category=2d-arrays&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s05-search-in-a-2d-matrix", title: "Search in a 2D Matrix", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/search-a-2d-matrix/","tuf":"https://takeuforward.org/practice/dsa/search-in-a-2d-matrix?category=2d-arrays&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s05-search-in-2d-matrix-ii", title: "Search in 2D matrix - II", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/search-a-2d-matrix-ii/","tuf":"https://takeuforward.org/practice/dsa/search-in-2d-matrix-ii?category=2d-arrays&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s05-find-peak-element-ii", title: "Find Peak Element - II", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/find-a-peak-element-ii/","tuf":"https://takeuforward.org/practice/dsa/find-peak-element-ii?category=2d-arrays&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s05-matrix-median", title: "Matrix Median", kind: "problem", difficulty: "Medium", tier: "Core", links: {"gfg":"https://www.geeksforgeeks.org/problems/median-in-a-row-wise-sorted-matrix1527/1","tuf":"https://takeuforward.org/practice/dsa/matrix-median?category=2d-arrays&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
  ],
};

export default step;
