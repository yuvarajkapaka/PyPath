import type { DsaStepData } from "./types";

// Step 15 of Striver's A2Z DSA Sheet. Titles and order: scripts/a2z-appendix.md (checked by npm run check:roadmap).
// Links, difficulty and tier: github.com/geckguy/striver-a2z-sheet (MIT), from takeuforward's sheet data.
const step: DsaStepData = {
  n: 15,
  slug: "heaps",
  title: "Heaps",
  blurb: "Always know the smallest (or largest) item, fast: heapify, heap sort and k-th largest.",
  topics: [
    {
      title: "Theory and Implementation",
      items: [
        { id: "s15-heaps-theory-video", title: "Heaps (Theory Video)", kind: "concept", difficulty: null, tier: null, links: {}, status: "ready" },
        { id: "s15-heapify-algorithm", title: "Heapify Algorithm", kind: "problem", difficulty: null, tier: "Core", links: {"tuf":"https://takeuforward.org/practice/dsa/heapify-algorithm?category=theory-and-implementation&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s15-build-heap-from-a-given-array", title: "Build heap from a given Array", kind: "problem", difficulty: "Easy", tier: "Core", links: {"gfg":"https://www.geeksforgeeks.org/problems/heapify-the-vector--102013/1","tuf":"https://takeuforward.org/practice/dsa/build-heap-from-a-given-array?category=theory-and-implementation&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s15-implement-min-heap", title: "Implement Min Heap", kind: "problem", difficulty: "Easy", tier: "Core", links: {"gfg":"https://www.geeksforgeeks.org/problems/min-heap-implementation/1","tuf":"https://takeuforward.org/practice/dsa/implement-min-heap?category=theory-and-implementation&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s15-implement-max-heap", title: "Implement Max Heap", kind: "problem", difficulty: "Easy", tier: "Core", links: {"gfg":"https://www.geeksforgeeks.org/problems/max-heap-implementation/1","tuf":"https://takeuforward.org/practice/dsa/implement-max-heap?category=theory-and-implementation&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s15-check-if-an-array-represents-a-min-heap", title: "Check if an array represents a min heap", kind: "problem", difficulty: null, tier: "Core", links: {"tuf":"https://takeuforward.org/practice/dsa/check-if-an-array-represents-a-min-heap-?category=theory-and-implementation&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s15-convert-min-heap-to-max-heap", title: "Convert Min Heap to Max Heap", kind: "problem", difficulty: "Medium", tier: "Core", links: {"tuf":"https://takeuforward.org/practice/dsa/convert-min-heap-to-max-heap?category=theory-and-implementation&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s15-heap-sort", title: "Heap Sort", kind: "problem", difficulty: "Medium", tier: "Core", links: {"gfg":"https://www.geeksforgeeks.org/problems/heap-sort/1","tuf":"https://takeuforward.org/practice/dsa/heap-sort?category=theory-and-implementation&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s15-k-th-largest-element-in-an-array", title: "K-th Largest element in an array", kind: "problem", difficulty: null, tier: "Core", links: {"tuf":"https://takeuforward.org/practice/dsa/k-th-largest-element-in-an-array?category=theory-and-implementation&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
    {
      title: "FAQs",
      items: [
        { id: "s15-kth-largest-element-in-a-stream-of-running-integers", title: "Kth largest element in a stream of running integers", kind: "problem", difficulty: "Easy", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/kth-largest-element-in-a-stream/","tuf":"https://takeuforward.org/practice/dsa/kth-largest-element-in-a-stream-of-running-integers?category=faqs&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
  ],
};

export default step;
