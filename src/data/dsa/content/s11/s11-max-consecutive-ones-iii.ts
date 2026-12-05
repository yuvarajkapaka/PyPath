import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s11-max-consecutive-ones-iii",
  story: "A strip of lights, some broken (0). You can fix at most k of them. What's the longest unbroken stretch of lit lights you can make?",
  task: [
    "Given a list of 0s and 1s and an integer `k`, return the length of the longest stretch of consecutive 1s possible if you may flip at most `k` zeros to 1.",
  ],
  examples: [
    { input: "k = 2", output: "6", why: "Flip two of the zeros next to the four 1s: length 6." },
    { input: "k = 3", output: "10", why: "10." },
    { input: "k = 0", output: "0", why: "No 1s: 0." },
  ],
  constraints: ["1 ≤ len(nums) ≤ 10⁵", "0 ≤ k ≤ len(nums)"],
  starter: `def longest_ones(nums: list[int], k: int) -> int:
    # Return the longest run of 1s after flipping at most k zeros.
    pass
`,
  judge: {
    mode: "exact",
    fn: "longest_ones",
    complexity: "O(n)",
    reference: `def longest_ones(nums: list[int], k: int) -> int:
    left = zeros = best = 0
    for right, v in enumerate(nums):
        if v == 0:
            zeros += 1
        while zeros > k:
            if nums[left] == 0:
                zeros -= 1
            left += 1
        best = max(best, right - left + 1)
    return best
`,
    tests: [
      { args: "[1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0], 2", visible: true, note: "example 1" },
      { args: "[0, 0, 1, 1, 0, 0, 1, 1, 1, 0, 1, 1, 0, 0, 0, 1, 1, 1, 1], 3", visible: true, note: "example 2" },
      { args: "[0, 0], 0", visible: true, note: "example 3" },
      { args: "[1, 1, 1], 0", note: "all ones" },
      { args: "[0, 0, 0], 3", note: "flip everything" },
      { args: "[1, 0, 1], 1", note: "flip the middle" },
      { args: "[0], 0", note: "a single zero" },
      { gen: "args = ([random.randint(0, 1) for _ in range(10**5)], 10**4)", large: true, note: "100,000 bits, k = 10,000" },
      { gen: "args = ([random.randint(0, 1) for _ in range(10**5)], 10)", large: true, note: "100,000 bits, k = 10" },
    ],
  },
  hints: [
    "Rephrase: the longest window containing **at most k zeros**.",
    "Grow the window to the right counting zeros. While there are more than k, move `left` forward (uncounting a zero when one leaves).",
    "left = zeros = best = 0\nfor right, v in enumerate(nums):\n    if v == 0: zeros += 1\n    while zeros > k: drop nums[left]; left += 1\n    best = max(best, right - left + 1)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["From every start, extend while the zero count stays ≤ k."],
      code: `def longest_ones(nums: list[int], k: int) -> int:
    best = 0
    for i in range(len(nums)):
        zeros = 0
        for j in range(i, len(nums)):
            zeros += nums[j] == 0
            if zeros > k:
                break
            best = max(best, j - i + 1)
    return best
`,
      time: "O(n²)",
      space: "O(1)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Variable window with a zero count.** A window with at most k zeros can be turned into all 1s, and the rule is monotonic, so the standard grow/shrink window applies."],
      code: `def longest_ones(nums: list[int], k: int) -> int:
    left = zeros = best = 0
    for right, v in enumerate(nums):
        if v == 0:
            zeros += 1
        while zeros > k:
            if nums[left] == 0:
                zeros -= 1
            left += 1
        best = max(best, right - left + 1)
    return best
`,
      time: "O(n)",
      space: "O(1)",
      why: "Each index enters and leaves the window once.",
    },
  ],
  vizInput: "[1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0], 2",
};

export default content;
