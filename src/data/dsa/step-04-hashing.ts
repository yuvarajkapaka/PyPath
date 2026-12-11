import type { DsaStepData } from "./types";

// Step 4 of Striver's A2Z DSA Sheet. Titles and order: scripts/a2z-appendix.md (checked by npm run check:roadmap).
// Links, difficulty and tier: github.com/geckguy/striver-a2z-sheet (MIT), from takeuforward's sheet data.
const step: DsaStepData = {
  n: 4,
  slug: "hashing",
  title: "Hashing",
  blurb: "Use a dictionary to remember what you've seen and turn slow searches into instant lookups.",
  topics: [
    {
      title: "Theory",
      items: [
        { id: "s04-basic-hashing", title: "Basic Hashing", kind: "concept", difficulty: null, tier: null, links: {}, status: "ready" },
      ],
    },
    {
      title: "FAQs",
      items: [
        { id: "s04-longest-consecutive-sequence-in-an-array", title: "Longest Consecutive Sequence in an Array", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/longest-consecutive-sequence/","tuf":"https://takeuforward.org/practice/dsa/longest-consecutive-sequence-in-an-array?category=faqs&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s04-longest-subarray-with-sum-k", title: "Longest subarray with sum K", kind: "problem", difficulty: "Medium", tier: "Core", links: {"gfg":"https://www.geeksforgeeks.org/problems/longest-sub-array-with-sum-k0809/1","tuf":"https://takeuforward.org/practice/dsa/longest-subarray-with-sum-k?category=faqs&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s04-largest-subarray-with-sum-0", title: "Largest Subarray with Sum 0", kind: "problem", difficulty: "Medium", tier: "Core", links: {"gfg":"https://www.geeksforgeeks.org/problems/largest-subarray-with-0-sum/1","tuf":"https://takeuforward.org/practice/dsa/largest-subarray-with-sum-0?category=faqs&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s04-count-subarrays-with-given-sum", title: "Count subarrays with given sum", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/subarray-sum-equals-k/","tuf":"https://takeuforward.org/practice/dsa/count-subarrays-with-given-sum?category=faqs&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s04-count-subarrays-with-given-xor-k", title: "Count subarrays with given xor K", kind: "problem", difficulty: "Medium", tier: "Core", links: {"gfg":"https://www.geeksforgeeks.org/problems/count-subarray-with-given-xor/1","tuf":"https://takeuforward.org/practice/dsa/count-subarrays-with-given-xor-k?category=faqs&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
  ],
};

export default step;
