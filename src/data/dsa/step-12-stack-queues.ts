import type { DsaStepData } from "./types";

// Step 12 of Striver's A2Z DSA Sheet. Titles and order: scripts/a2z-appendix.md (checked by npm run check:roadmap).
// Links, difficulty and tier: github.com/geckguy/striver-a2z-sheet (MIT), from takeuforward's sheet data.
const step: DsaStepData = {
  n: 12,
  slug: "stack-queues",
  title: "Stack / Queues",
  blurb: "Last in, first out and first in, first out, plus the monotonic stack trick.",
  topics: [
    {
      title: "Implementation",
      items: [
        { id: "s12-implementation-using-different-ds", title: "Implementation using different DS", kind: "concept", difficulty: null, tier: null, links: {}, status: "ready" },
        { id: "s12-implement-stack-using-arrays", title: "Implement Stack using Arrays", kind: "problem", difficulty: "Easy", tier: "Core", links: {"gfg":"https://www.geeksforgeeks.org/problems/implement-stack-using-array/1","tuf":"https://takeuforward.org/practice/dsa/implement-stack-using-arrays?category=implementation&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s12-implement-queue-using-arrays", title: "Implement Queue using Arrays", kind: "problem", difficulty: null, tier: "Core", links: {"gfg":"https://www.geeksforgeeks.org/problems/implement-queue-using-array/1","tuf":"https://takeuforward.org/practice/dsa/implement-queue-using-arrays?category=implementation&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s12-implement-stack-using-queue", title: "Implement Stack using Queue", kind: "problem", difficulty: "Easy", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/implement-stack-using-queues/","tuf":"https://takeuforward.org/practice/dsa/implement-stack-using-queue?category=implementation&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s12-implement-queue-using-stack", title: "Implement Queue using Stack", kind: "problem", difficulty: "Easy", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/implement-queue-using-stacks/","tuf":"https://takeuforward.org/practice/dsa/implement-queue-using-stack?category=implementation&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s12-implement-stack-using-linkedlist", title: "Implement stack using Linkedlist", kind: "problem", difficulty: "Easy", tier: "Core", links: {"tuf":"https://takeuforward.org/practice/dsa/implement-stack-using-linkedlist?category=implementation&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s12-implement-queue-using-linkedlist", title: "Implement queue using Linkedlist", kind: "problem", difficulty: null, tier: "Core", links: {"tuf":"https://takeuforward.org/practice/dsa/implement-queue-using-linkedlist?category=implementation&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s12-balanced-paranthesis", title: "Balanced Paranthesis", kind: "problem", difficulty: "Easy", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/valid-parentheses/","tuf":"https://takeuforward.org/practice/dsa/balanced-paranthesis?category=implementation&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
    {
      title: "Prefix, Infix and Postfix Conversions",
      items: [
        { id: "s12-infix-to-postfix-conversion", title: "Infix to Postfix Conversion", kind: "problem", difficulty: "Medium", tier: null, links: {"tuf":"https://takeuforward.org/practice/dsa/infix-to-postfix-conversion?category=expression-conversions&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s12-infix-to-prefix-conversion", title: "Infix to Prefix Conversion", kind: "problem", difficulty: "Medium", tier: null, links: {"tuf":"https://takeuforward.org/practice/dsa/infix-to-prefix-conversion?category=expression-conversions&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s12-prefix-to-infix-conversion", title: "Prefix to Infix Conversion", kind: "problem", difficulty: "Medium", tier: null, links: {"tuf":"https://takeuforward.org/practice/dsa/prefix-to-infix-conversion?category=expression-conversions&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s12-prefix-to-postfix-conversion", title: "Prefix to Postfix Conversion", kind: "problem", difficulty: "Medium", tier: null, links: {"tuf":"https://takeuforward.org/practice/dsa/prefix-to-postfix-conversion?category=expression-conversions&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s12-postfix-to-infix-conversion", title: "Postfix to Infix Conversion", kind: "problem", difficulty: "Medium", tier: null, links: {"tuf":"https://takeuforward.org/practice/dsa/postfix-to-infix-conversion?category=expression-conversions&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s12-postfix-to-prefix-conversion", title: "Postfix to Prefix Conversion", kind: "problem", difficulty: "Medium", tier: null, links: {"tuf":"https://takeuforward.org/practice/dsa/postfix-to-prefix-conversion?category=expression-conversions&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
    {
      title: "Monotonic Stack",
      items: [
        { id: "s12-next-greater-element", title: "Next Greater Element", kind: "problem", difficulty: "Easy", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/next-greater-element-i/","tuf":"https://takeuforward.org/practice/dsa/next-greater-element?category=monotonic-stack&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s12-next-greater-element-2", title: "Next Greater Element - 2", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/next-greater-element-ii/","tuf":"https://takeuforward.org/practice/dsa/next-greater-element---2?category=monotonic-stack&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s12-asteroid-collision", title: "Asteroid Collision", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/asteroid-collision/","tuf":"https://takeuforward.org/practice/dsa/asteroid-collision?category=monotonic-stack&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s12-sum-of-subarray-minimums", title: "Sum of Subarray Minimums", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/sum-of-subarray-minimums/","tuf":"https://takeuforward.org/practice/dsa/sum-of-subarray-minimums?category=monotonic-stack&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s12-sum-of-subarray-ranges", title: "Sum of Subarray Ranges", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/sum-of-subarray-ranges/","tuf":"https://takeuforward.org/practice/dsa/sum-of-subarray-ranges?category=monotonic-stack&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s12-remove-k-digits", title: "Remove K Digits", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/remove-k-digits/","tuf":"https://takeuforward.org/practice/dsa/remove-k-digits?category=monotonic-stack&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s12-next-smaller-element", title: "Next Smaller Element", kind: "problem", difficulty: "Easy", tier: null, links: {"tuf":"https://takeuforward.org/practice/dsa/next-smaller-element?category=monotonic-stack&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
    {
      title: "FAQs",
      items: [
        { id: "s12-implement-min-stack", title: "Implement Min Stack", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/min-stack/","tuf":"https://takeuforward.org/practice/dsa/implement-min-stack?category=faqs&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s12-sliding-window-maximum", title: "Sliding Window Maximum", kind: "problem", difficulty: "Hard", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/sliding-window-maximum/","tuf":"https://takeuforward.org/practice/dsa/sliding-window-maximum?category=faqs&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s12-trapping-rainwater", title: "Trapping Rainwater", kind: "problem", difficulty: "Hard", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/trapping-rain-water/","tuf":"https://takeuforward.org/practice/dsa/trapping-rainwater?category=faqs&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s12-largest-rectangle-in-a-histogram", title: "Largest rectangle in a histogram", kind: "problem", difficulty: "Hard", tier: "Pro", links: {"leetcode":"https://leetcode.com/problems/largest-rectangle-in-histogram/","tuf":"https://takeuforward.org/practice/dsa/largest-rectangle-in-a-histogram?category=faqs&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s12-maximum-rectangles", title: "Maximum Rectangles", kind: "problem", difficulty: "Hard", tier: "Pro", links: {"leetcode":"https://leetcode.com/problems/maximal-rectangle/","tuf":"https://takeuforward.org/practice/dsa/maximum-rectangles?category=faqs&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s12-stock-span-problem", title: "Stock span problem", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/online-stock-span/","tuf":"https://takeuforward.org/practice/dsa/stock-span-problem?category=faqs&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s12-celebrity-problem", title: "Celebrity Problem", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/find-the-celebrity/","tuf":"https://takeuforward.org/practice/dsa/celebrity-problem?category=faqs&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s12-lru-cache", title: "LRU Cache", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/lru-cache/","tuf":"https://takeuforward.org/practice/dsa/lru-cache?category=faqs&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s12-lfu-cache", title: "LFU Cache", kind: "problem", difficulty: "Hard", tier: "Pro", links: {"leetcode":"https://leetcode.com/problems/lfu-cache/","tuf":"https://takeuforward.org/practice/dsa/lfu-cache?category=faqs&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s12-number-of-greater-elements-to-the-right", title: "Number of Greater Elements to the Right", kind: "problem", difficulty: "Medium", tier: null, links: {"tuf":"https://takeuforward.org/practice/dsa/number-of-greater-elements-to-the-right?category=faqs&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
  ],
};

export default step;
