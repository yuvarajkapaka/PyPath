import type { DsaStepData } from "./types";

// Step 11 of Striver's A2Z DSA Sheet. Titles and order: scripts/a2z-appendix.md (checked by npm run check:roadmap).
// Links, difficulty and tier: github.com/geckguy/striver-a2z-sheet (MIT), from takeuforward's sheet data.
const step: DsaStepData = {
  n: 11,
  slug: "sliding-window-2-pointer",
  title: "Sliding Window / 2 Pointer",
  blurb: "Move a window across an array or string instead of restarting each time.",
  topics: [
    {
      title: "Pattern and Template",
      items: [
        { id: "s11-theory", title: "Theory", kind: "concept", difficulty: null, tier: null, links: {}, status: "ready" },
      ],
    },
    {
      title: "Constant Window",
      items: [
        { id: "s11-maximum-points-you-can-obtain-from-cards", title: "Maximum Points You Can Obtain from Cards", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/maximum-points-you-can-obtain-from-cards/","tuf":"https://takeuforward.org/practice/dsa/maximum-points-you-can-obtain-from-cards-?category=constant-window&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
    {
      title: "Longest and Smallest Window Problems",
      items: [
        { id: "s11-longest-substring-without-repeating-characters", title: "Longest Substring Without Repeating Characters", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/longest-substring-without-repeating-characters/","tuf":"https://takeuforward.org/practice/dsa/longest-substring-without-repeating-characters?category=longest-and-smallest-window-problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s11-max-consecutive-ones-iii", title: "Max Consecutive Ones III", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/max-consecutive-ones-iii/","tuf":"https://takeuforward.org/practice/dsa/max-consecutive-ones-iii?category=longest-and-smallest-window-problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s11-fruit-into-baskets", title: "Fruit Into Baskets", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/fruit-into-baskets/","tuf":"https://takeuforward.org/practice/dsa/fruit-into-baskets?category=longest-and-smallest-window-problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s11-longest-substring-with-at-most-k-distinct-characters", title: "Longest Substring With At Most K Distinct Characters", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/longest-substring-with-at-most-k-distinct-characters/","tuf":"https://takeuforward.org/practice/dsa/longest-substring-with-at-most-k-distinct-characters?category=longest-and-smallest-window-problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s11-longest-repeating-character-replacement", title: "Longest Repeating Character Replacement", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/longest-repeating-character-replacement/","tuf":"https://takeuforward.org/practice/dsa/longest-repeating-character-replacement?category=longest-and-smallest-window-problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s11-minimum-window-substring", title: "Minimum Window Substring", kind: "problem", difficulty: "Hard", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/minimum-window-substring/","tuf":"https://takeuforward.org/practice/dsa/minimum-window-substring-?category=longest-and-smallest-window-problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s11-minimum-window-subsequence", title: "Minimum Window Subsequence", kind: "problem", difficulty: "Hard", tier: null, links: {"leetcode":"https://leetcode.com/problems/minimum-window-subsequence/","tuf":"https://takeuforward.org/practice/dsa/minimum-window-subsequence?category=longest-and-smallest-window-problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
    {
      title: "Counting Subarrays / Substrings Problems",
      items: [
        { id: "s11-number-of-substrings-containing-all-three-characters", title: "Number of Substrings Containing All Three Characters", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/number-of-substrings-containing-all-three-characters/","tuf":"https://takeuforward.org/practice/dsa/number-of-substrings-containing-all-three-characters?category=counting-subarrays-and-substrings-problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s11-binary-subarrays-with-sum", title: "Binary Subarrays With Sum", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/binary-subarrays-with-sum/","tuf":"https://takeuforward.org/practice/dsa/binary-subarrays-with-sum?category=counting-subarrays-and-substrings-problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s11-count-number-of-nice-subarrays", title: "Count number of Nice subarrays", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/count-number-of-nice-subarrays/","tuf":"https://takeuforward.org/practice/dsa/count-number-of-nice-subarrays?category=counting-subarrays-and-substrings-problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s11-subarrays-with-k-different-integers", title: "Subarrays with K Different Integers", kind: "problem", difficulty: "Hard", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/subarrays-with-k-different-integers/","tuf":"https://takeuforward.org/practice/dsa/subarrays-with-k-different-integers?category=counting-subarrays-and-substrings-problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
  ],
};

export default step;
