import type { DsaStepData } from "./types";

// Step 18 of Striver's A2Z DSA Sheet. Titles and order: scripts/a2z-appendix.md (checked by npm run check:roadmap).
// Links, difficulty and tier: github.com/geckguy/striver-a2z-sheet (MIT), from takeuforward's sheet data.
const step: DsaStepData = {
  n: 18,
  slug: "tries",
  title: "Tries",
  blurb: "A prefix tree for words and bits: autocomplete-style lookups and max XOR.",
  topics: [
    {
      title: "Theory",
      items: [
        { id: "s18-bit-prerequisites-for-trie-problems", title: "Bit PreRequisites for TRIE Problems", kind: "concept", difficulty: null, tier: null, links: {}, status: "ready" },
        { id: "s18-trie-implementation-and-operations", title: "Trie Implementation and Operations", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/implement-trie-prefix-tree/","tuf":"https://takeuforward.org/practice/dsa/trie-implementation-and-operations?category=triessubc&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s18-trie-implementation-and-advanced-operations", title: "Trie Implementation and Advanced Operations", kind: "problem", difficulty: null, tier: "Core", links: {"tuf":"https://takeuforward.org/practice/dsa/trie-implementation-and-advanced-operations?category=triessubc&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
    {
      title: "Problems",
      items: [
        { id: "s18-longest-word-with-all-prefixes", title: "Longest Word with All Prefixes", kind: "problem", difficulty: "Medium", tier: "Core", links: {"gfg":"https://www.geeksforgeeks.org/problems/longest-valid-word-with-all-prefixes/1","tuf":"https://takeuforward.org/practice/dsa/longest-word-with-all-prefixes?category=problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s18-number-of-distinct-substrings-in-a-string", title: "Number of distinct substrings in a string", kind: "problem", difficulty: "Medium", tier: "Core", links: {"gfg":"https://www.geeksforgeeks.org/problems/count-of-distinct-substrings/1","tuf":"https://takeuforward.org/practice/dsa/number-of-distinct-substrings-in-a-string?category=problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s18-maximum-xor-of-two-numbers-in-an-array", title: "Maximum XOR of two numbers in an array", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/","tuf":"https://takeuforward.org/practice/dsa/maximum-xor-of-two-numbers-in-an-array?category=problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s18-maximum-xor-with-an-element-from-an-array", title: "Maximum Xor with an element from an array", kind: "problem", difficulty: "Hard", tier: "Pro", links: {"leetcode":"https://leetcode.com/problems/maximum-xor-with-an-element-from-array/","tuf":"https://takeuforward.org/practice/dsa/maximum-xor-with-an-element-from-an-array?category=problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
  ],
};

export default step;
