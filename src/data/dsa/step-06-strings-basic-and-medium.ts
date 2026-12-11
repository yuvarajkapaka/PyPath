import type { DsaStepData } from "./types";

// Step 6 of Striver's A2Z DSA Sheet. Titles and order: scripts/a2z-appendix.md (checked by npm run check:roadmap).
// Links, difficulty and tier: github.com/geckguy/striver-a2z-sheet (MIT), from takeuforward's sheet data.
const step: DsaStepData = {
  n: 6,
  slug: "strings-basic-and-medium",
  title: "Strings (Basic and Medium)",
  blurb: "Everyday string problems: brackets, turning text into numbers, and substrings.",
  topics: [
    {
      title: "Parentheses",
      items: [
        { id: "s06-remove-outermost-parentheses", title: "Remove Outermost Parentheses", kind: "problem", difficulty: "Easy", tier: null, links: {"leetcode":"https://leetcode.com/problems/remove-outermost-parentheses/","tuf":"https://takeuforward.org/practice/dsa/remove-outermost-parentheses?category=parentheses&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s06-maximum-nesting-depth-of-the-parentheses", title: "Maximum Nesting Depth of the Parentheses", kind: "problem", difficulty: "Easy", tier: null, links: {"leetcode":"https://leetcode.com/problems/maximum-nesting-depth-of-the-parentheses/","tuf":"https://takeuforward.org/practice/dsa/maximum-nesting-depth-of-the-parentheses?category=parentheses&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
    {
      title: "String Conversions",
      items: [
        { id: "s06-roman-to-integer", title: "Roman to Integer", kind: "problem", difficulty: "Easy", tier: null, links: {"leetcode":"https://leetcode.com/problems/roman-to-integer/","tuf":"https://takeuforward.org/practice/dsa/roman-to-integer?category=string-conversions&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s06-string-to-integer-atoi", title: "String to Integer (atoi)", kind: "problem", difficulty: "Medium", tier: null, links: {"leetcode":"https://leetcode.com/problems/string-to-integer-atoi/","tuf":"https://takeuforward.org/practice/dsa/string-to-integer-atoi?category=string-conversions&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
    {
      title: "Substring Problems",
      items: [
        { id: "s06-count-number-of-substrings", title: "Count Number of Substrings", kind: "problem", difficulty: "Medium", tier: null, links: {"tuf":"https://takeuforward.org/practice/dsa/count-number-of-substring?category=substring-problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s06-longest-palindromic-substring", title: "Longest Palindromic Substring", kind: "problem", difficulty: "Medium", tier: null, links: {"leetcode":"https://leetcode.com/problems/longest-palindromic-substring/","tuf":"https://takeuforward.org/practice/dsa/longest-palindromic-substring?category=substring-problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s06-sum-of-beauty-of-all-substrings", title: "Sum of Beauty of All Substrings", kind: "problem", difficulty: "Medium", tier: null, links: {"leetcode":"https://leetcode.com/problems/sum-of-beauty-of-all-substrings/","tuf":"https://takeuforward.org/practice/dsa/sum-of-beauty-of-all-substrings?category=substring-problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
  ],
};

export default step;
