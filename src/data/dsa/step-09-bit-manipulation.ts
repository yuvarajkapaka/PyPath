import type { DsaStepData } from "./types";

// Step 9 of Striver's A2Z DSA Sheet. Titles and order: scripts/a2z-appendix.md (checked by npm run check:roadmap).
// Links, difficulty and tier: github.com/geckguy/striver-a2z-sheet (MIT), from takeuforward's sheet data.
const step: DsaStepData = {
  n: 9,
  slug: "bit-manipulation",
  title: "Bit Manipulation",
  blurb: "Think in 0s and 1s: XOR tricks, masks and counting set bits.",
  topics: [
    {
      title: "Theory",
      items: [
        { id: "s09-introduction-to-bits-and-tricks", title: "Introduction to Bits and Tricks", kind: "concept", difficulty: null, tier: null, links: {}, status: "ready" },
      ],
    },
    {
      title: "Problems",
      items: [
        { id: "s09-minimum-bit-flips-to-convert-number", title: "Minimum Bit Flips to Convert Number", kind: "problem", difficulty: "Easy", tier: "Basic", links: {"leetcode":"https://leetcode.com/problems/minimum-bit-flips-to-convert-number/","tuf":"https://takeuforward.org/practice/dsa/minimum-bit-flips-to-convert-number?category=problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s09-single-number-i", title: "Single Number - I", kind: "problem", difficulty: "Easy", tier: "Basic", links: {"leetcode":"https://leetcode.com/problems/single-number/","tuf":"https://takeuforward.org/practice/dsa/single-number---i?category=problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s09-single-number-ii", title: "Single Number - II", kind: "problem", difficulty: null, tier: "Core", links: {"tuf":"https://takeuforward.org/practice/dsa/single-number---ii?category=problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s09-single-number-iii", title: "Single Number - III", kind: "problem", difficulty: null, tier: "Core", links: {"tuf":"https://takeuforward.org/practice/dsa/single-number---iii?category=problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s09-divide-two-numbers-without-multiplication-and-division", title: "Divide two numbers without multiplication and division", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/divide-two-integers/","tuf":"https://takeuforward.org/practice/dsa/divide-two-numbers-without-multiplication-and-division?category=problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s09-power-set-bit-manipulation", title: "Power Set Bit Manipulation", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/subsets/","tuf":"https://takeuforward.org/practice/dsa/power-set-bit-manipulation?category=problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s09-xor-of-numbers-in-a-given-range", title: "XOR of numbers in a given range", kind: "problem", difficulty: "Easy", tier: "Core", links: {"gfg":"https://www.geeksforgeeks.org/problems/find-xor-of-numbers-from-l-to-r/1","tuf":"https://takeuforward.org/practice/dsa/xor-of-numbers-in-a-given-range?category=problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
  ],
};

export default step;
