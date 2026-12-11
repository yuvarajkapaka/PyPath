import type { DsaStepData } from "./types";

// Step 2 of Striver's A2Z DSA Sheet. Titles and order: scripts/a2z-appendix.md (checked by npm run check:roadmap).
// Links, difficulty and tier: github.com/geckguy/striver-a2z-sheet (MIT), from takeuforward's sheet data.
const step: DsaStepData = {
  n: 2,
  slug: "sorting",
  title: "Sorting",
  blurb: "Five classic ways to put things in order, from simple swaps to divide and conquer.",
  topics: [
    {
      title: "Algorithms",
      items: [
        { id: "s02-selection-sort", title: "Selection Sort", kind: "problem", difficulty: "Easy", tier: "Basic", links: {"gfg":"https://www.geeksforgeeks.org/problems/selection-sort/1","tuf":"https://takeuforward.org/practice/dsa/selection-sort?category=algorithms&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s02-bubble-sort", title: "Bubble Sort", kind: "problem", difficulty: "Easy", tier: "Basic", links: {"gfg":"https://www.geeksforgeeks.org/problems/bubble-sort/1","tuf":"https://takeuforward.org/practice/dsa/bubble-sort?category=algorithms&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s02-insertion-sorting", title: "Insertion Sorting", kind: "problem", difficulty: "Easy", tier: "Basic", links: {"gfg":"https://www.geeksforgeeks.org/problems/insertion-sort/1","tuf":"https://takeuforward.org/practice/dsa/insertion-sorting?category=algorithms&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s02-merge-sorting", title: "Merge Sorting", kind: "problem", difficulty: "Medium", tier: "Core", links: {"gfg":"https://www.geeksforgeeks.org/problems/merge-sort/1","tuf":"https://takeuforward.org/practice/dsa/merge-sorting?category=algorithms&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s02-quick-sorting", title: "Quick Sorting", kind: "problem", difficulty: "Medium", tier: "Core", links: {"gfg":"https://www.geeksforgeeks.org/problems/quick-sort/1","tuf":"https://takeuforward.org/practice/dsa/quick-sorting?category=algorithms&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s02-recursive-bubble-sort", title: "Recursive Bubble Sort", kind: "problem", difficulty: "Easy", tier: null, links: {"tuf":"https://takeuforward.org/practice/dsa/recursive-bubble-sort?category=algorithms&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s02-recursive-insertion-sort", title: "Recursive Insertion Sort", kind: "problem", difficulty: "Easy", tier: null, links: {"tuf":"https://takeuforward.org/practice/dsa/recursive-insertion-sort?category=algorithms&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
  ],
};

export default step;
