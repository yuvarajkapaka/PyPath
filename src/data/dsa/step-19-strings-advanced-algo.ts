import type { DsaStepData } from "./types";

// Step 19 of Striver's A2Z DSA Sheet. Titles and order: scripts/a2z-appendix.md (checked by npm run check:roadmap).
// Links, difficulty and tier: github.com/geckguy/striver-a2z-sheet (MIT), from takeuforward's sheet data.
const step: DsaStepData = {
  n: 19,
  slug: "strings-advanced-algo",
  title: "Strings (Advanced Algo)",
  blurb: "String matching done fast: Z function, KMP and Rabin-Karp.",
  topics: [
    {
      title: "Medium Problems",
      items: [
        { id: "s19-reverse-every-word-in-a-string", title: "Reverse every word in a string", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/reverse-words-in-a-string/","tuf":"https://takeuforward.org/practice/dsa/reverse-every-word-in-a-string?category=medium-problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s19-minimum-number-of-bracket-reversals-to-make-an-expression-balanced", title: "Minimum number of bracket reversals to make an expression balanced", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/minimum-add-to-make-parentheses-valid/","tuf":"https://takeuforward.org/practice/dsa/minimum-number-of-bracket-reversals-to-make-an-expression-balanced?category=medium-problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s19-count-and-say", title: "Count and say", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/count-and-say/","tuf":"https://takeuforward.org/practice/dsa/count-and-say?category=medium-problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
    {
      title: "Advanced Problems (Less asked)",
      items: [
        { id: "s19-hashing-in-strings-theory", title: "Hashing In Strings | Theory", kind: "concept", difficulty: null, tier: null, links: {}, status: "ready" },
        { id: "s19-rabin-karp-algorithm", title: "Rabin Karp Algorithm", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/repeated-string-match/","tuf":"https://takeuforward.org/practice/dsa/rabin-karp-algorithm?category=advanced-problems-%28less-asked%29&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s19-z-function", title: "Z function", kind: "problem", difficulty: "Easy", tier: "Core", links: {"tuf":"https://takeuforward.org/practice/dsa/z-function?category=advanced-problems-%28less-asked%29&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s19-kmp-algorithm-or-lps-array", title: "KMP Algorithm or LPS array", kind: "problem", difficulty: "Easy", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/","tuf":"https://takeuforward.org/practice/dsa/kmp-algorithm-or-lps-array?category=advanced-problems-%28less-asked%29&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s19-shortest-palindrome", title: "Shortest Palindrome", kind: "problem", difficulty: "Hard", tier: "Pro", links: {"leetcode":"https://leetcode.com/problems/shortest-palindrome/","tuf":"https://takeuforward.org/practice/dsa/shortest-palindrome?category=advanced-problems-%28less-asked%29&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s19-longest-happy-prefix", title: "Longest happy prefix", kind: "problem", difficulty: "Hard", tier: "Pro", links: {"leetcode":"https://leetcode.com/problems/longest-happy-prefix/","tuf":"https://takeuforward.org/practice/dsa/longest-happy-prefix?category=advanced-problems-%28less-asked%29&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
  ],
};

export default step;
