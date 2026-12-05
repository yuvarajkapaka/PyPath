import type { ConceptContent } from "../../content-types.ts";

const content: ConceptContent = {
  id: "s11-theory",
  kind: "concept",
  story: { title: "a window on a train", text: ["Looking out of a train window, you see a stretch of the landscape. As the train moves, one thing slides into view on the right and one slides out on the left; you never have to look at the whole country again.", "A sliding window does the same with a list or string: it keeps a summary of a stretch `[left, right]` and updates it as the ends move, instead of recomputing every subarray from scratch."] },
  idea: [
    "Many problems ask about **contiguous** pieces (subarrays or substrings): the longest one with some property, the shortest one, or how many there are. Checking every piece is O(n²) or worse.",
    "**Fixed-size window:** move both ends together. Add the new item on the right, remove the old item on the left: O(1) per step.",
    "**Variable-size window:** grow `right` one step at a time; while the window breaks the rule, shrink from `left`. Each index enters and leaves at most once, so the whole scan is O(n).",
    "It works when the rule is **monotonic**: if a window is valid, every smaller window inside it is valid too (like 'at most k zeros' or 'no repeated letters'). Negative numbers often break this for sums.",
    "**Counting 'exactly K'** is usually `at_most(K) − at_most(K − 1)`, where `at_most` adds `right − left + 1` (the number of valid windows ending at `right`) at each step.",
  ],
  visual: {
    kind: "frames",
    title: "longest stretch with at most one 0",
    frames: [
      { cells: [1, 0, 1, 1, 0, 1], highlight: [0, 1, 2, 3], caption: "Grow right: [1, 0, 1, 1] has one 0, length 4." },
      { cells: [1, 0, 1, 1, 0, 1], highlight: [0, 1, 2, 3, 4], caption: "Adding index 4 makes two 0s: the window is broken." },
      { cells: [1, 0, 1, 1, 0, 1], highlight: [2, 3, 4], caption: "Shrink left past the first 0: [1, 1, 0] is valid again." },
      { cells: [1, 0, 1, 1, 0, 1], highlight: [2, 3, 4, 5], caption: "Grow again: [1, 1, 0, 1], length 4. The best stays 4." },
    ],
  },
  keyPoints: [
    "Use it for contiguous subarrays and substrings.",
    "Fixed window: add the new item, drop the old one.",
    "Variable window: expand right; `while` invalid, shrink left; then record the answer.",
    "O(n) because each index moves into and out of the window once.",
    "Exactly K = at most K − at most (K − 1).",
  ],
  mistakes: [
    { title: "Using `if` instead of `while` to shrink", text: "One step left may not be enough to fix the window. Shrink until it's valid again." },
    { title: "Windows with negative numbers", text: "With negatives, shrinking can make a sum bigger, so the window logic breaks. Use prefix sums with a hash map instead (Step 4)." },
    { title: "Off-by-one window length", text: "The window `[left, right]` holds `right - left + 1` items." },
  ],
  template: {
    title: "variable-size window",
    code: `def longest_valid(items):
    left = 0
    best = 0
    state = {}                    # whatever describes the window
    for right, x in enumerate(items):
        add x to state
        while window is invalid:
            remove items[left] from state
            left += 1
        best = max(best, right - left + 1)
    return best
`,
    note: "For 'shortest valid window', record the answer *inside* the while loop instead, while the window is still valid.",
  },
  quiz: [
    {
      question: "What does this print?",
      code: `nums = [1, 3, 2, 5, 4]
k = 2
best = cur = sum(nums[:k])
for i in range(k, len(nums)):
    cur += nums[i] - nums[i - k]
    best = max(best, cur)
print(best)
`,
      options: ["9", "7", "5", "15"],
      answer: 0,
      explanation: "The window sums are 4, 5, 7 and 9; the largest is 9.",
    },
    {
      question: "Why is a variable-size sliding window O(n) even though it has a loop inside a loop?",
      options: ["`left` only ever moves forward, so it moves at most n times in total", "The inner loop runs at most once", "Python optimises nested loops", "It isn't; it's O(n²)"],
      answer: 0,
      explanation: "Both pointers only move right, so together they make at most 2n moves.",
    },
    {
      question: "How do you count subarrays with exactly K odd numbers using a window?",
      options: ["at_most(K) − at_most(K − 1)", "at_most(K) + at_most(K − 1)", "at_most(K) // 2", "You can't"],
      answer: 0,
      explanation: "Windows with at most K odds, minus those with at most K − 1, leaves exactly K.",
    },
  ],
};

export default content;
