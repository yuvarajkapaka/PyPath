import type { ConceptContent } from "../../content-types.ts";

const content: ConceptContent = {
  id: "s01-theory-with-examples",
  kind: "concept",
  story: { title: "finding a name in a phone book", text: ["Method A: read every name from page 1 until you find 'Patel'. Method B: open the book in the middle, see you're at 'M', jump to the middle of the second half, and so on.", "For a 1,000-page book, A might take 1,000 page-turns and B about 10. Double the book, and A takes 2,000 while B takes 11. Time complexity is the language for that difference."] },
  idea: [
    "**Big-O** describes how the number of steps grows as the input size `n` grows, ignoring constant factors. O(n) means 'about proportional to n'; O(1) means 'the same however big n is'.",
    "Common classes from fastest to slowest: O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ). A loop over the input is O(n); a loop inside a loop is O(n²); halving each step is O(log n).",
    "A useful rule of thumb: about **10⁷ simple Python steps take roughly a second**. So with n = 10⁵, O(n log n) (about 2 × 10⁶ steps) is fine, but O(n²) (10¹⁰ steps) is hopeless. The constraints tell you which complexity you need.",
    "**Space complexity** counts extra memory the same way: a new list of size n is O(n) space; a few variables are O(1).",
  ],
  visual: {
    kind: "frames",
    title: "Steps needed for n = 16",
    frames: [
      { cells: ["O(1)", 1], highlight: [1], caption: "O(1): one step, whatever n is. E.g. reading nums[0]." },
      { cells: ["O(log n)", 4], highlight: [1], caption: "O(log n): 16 → 8 → 4 → 2 → 1 is 4 halvings. E.g. binary search." },
      { cells: ["O(n)", 16], highlight: [1], caption: "O(n): one step per item. E.g. summing a list." },
      { cells: ["O(n²)", 256], highlight: [1], caption: "O(n²): every pair. E.g. a loop inside a loop. At n = 10⁵ that's 10¹⁰ steps." },
    ],
  },
  keyPoints: [
    "Big-O counts how steps **grow** with n and drops constants: 3n + 5 is O(n).",
    "One loop: O(n). A loop inside a loop: O(n²). Halving: O(log n). Sorting: O(n log n).",
    "Roughly 10⁷ Python steps a second. Use the constraints to pick a target: n ≤ 10⁵ means O(n log n) or better.",
    "Space complexity measures extra memory in the same way.",
  ],
  mistakes: [
    { title: "Hidden loops", text: "`x in some_list`, `nums.count(x)`, `s[1:]` and `list.insert(0, x)` are each O(n). Inside a loop they make O(n²)." },
    { title: "Counting constants", text: "Two separate loops over n is O(2n) = O(n), not O(n²). Only *nested* loops multiply." },
  ],
  template: {
    title: "spot the complexity",
    code: `def examples(nums):
    first = nums[0]                    # O(1)
    total = sum(nums)                  # O(n)
    nums.sort()                        # O(n log n)
    pairs = 0
    for a in nums:                     # O(n²): nested loops
        for b in nums:
            pairs += 1
    lo, hi = 0, len(nums) - 1          # O(log n): halving
    while lo < hi:
        lo = (lo + hi) // 2 + 1
`,
  },
  quiz: [
    {
      question: "A function loops over a list of n items, and for each item loops over the whole list again. What is its time complexity?",
      options: ["O(n)", "O(n²)", "O(log n)", "O(2n)"],
      answer: 1,
      explanation: "n iterations, each doing n steps: n × n = n².",
    },
    {
      question: "n can be up to 10⁵. Which complexity is too slow?",
      options: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"],
      answer: 2,
      explanation: "10⁵ squared is 10¹⁰ steps, far beyond what fits in a second or two.",
    },
    {
      question: "What does this print?",
      code: `n, steps = 64, 0
while n > 1:
    n //= 2
    steps += 1
print(steps)
`,
      options: ["6", "32", "64", "8"],
      answer: 0,
      explanation: "64 → 32 → 16 → 8 → 4 → 2 → 1 is 6 halvings: log₂ 64 = 6. That's O(log n).",
    },
  ],
};

export default content;
