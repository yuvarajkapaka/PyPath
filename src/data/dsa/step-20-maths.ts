import type { DsaStepData } from "./types";

// Step 20 of Striver's A2Z DSA Sheet. Titles and order: scripts/a2z-appendix.md (checked by npm run check:roadmap).
// Links, difficulty and tier: github.com/geckguy/striver-a2z-sheet (MIT), from takeuforward's sheet data.
const step: DsaStepData = {
  n: 20,
  slug: "maths",
  title: "Maths",
  blurb: "Primes and factors at scale with the Sieve of Eratosthenes.",
  topics: [
    {
      title: "Sieve of Eratosthenes",
      items: [
        { id: "s20-print-all-primes-till-n", title: "Print all primes till N", kind: "problem", difficulty: null, tier: "Core", links: {"tuf":"https://takeuforward.org/practice/dsa/print-all-primes-till-n?category=sieve-of-eratosthenes&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s20-prime-factorisation-of-a-number", title: "Prime factorisation of a Number", kind: "problem", difficulty: null, tier: "Core", links: {"tuf":"https://takeuforward.org/practice/dsa/prime-factorisation-of-a-number?category=sieve-of-eratosthenes&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s20-count-primes-in-range-l-to-r", title: "Count primes in range L to R", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/count-primes/","tuf":"https://takeuforward.org/practice/dsa/count-primes-in-range-l-to-r?category=sieve-of-eratosthenes&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
  ],
};

export default step;
