import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s17-number-of-longest-increasing-subsequences",
  story: "Not just the longest winning streak, but how many different streaks reach that record length.",
  task: [
    "Return how many strictly increasing subsequences of `nums` have the **maximum** length. Subsequences at different positions count separately, even if their values are equal.",
  ],
  examples: [
    { input: "nums = [1, 3, 5, 4, 7]", output: "2", why: "1, 3, 4, 7 and 1, 3, 5, 7: 2." },
    { input: "nums = [2, 2, 2, 2, 2]", output: "5", why: "Five subsequences of length 1: 5." },
    { input: "nums = [1, 2, 4, 3, 5, 4, 7, 2]", output: "3", why: "8 numbers: 3." },
  ],
  constraints: ["1 ≤ n ≤ 2000"],
  starter: `def find_number_of_lis(nums: list[int]) -> int:
    # Count the longest increasing subsequences.
    pass
`,
  judge: {
    mode: "exact",
    fn: "find_number_of_lis",
    complexity: "O(n²)",
    reference: `def find_number_of_lis(nums: list[int]) -> int:
    n = len(nums)
    length, count = [1] * n, [1] * n  # best length ending at i, and how many reach it
    for i in range(n):
        for j in range(i):
            if nums[j] < nums[i]:
                if length[j] + 1 > length[i]:
                    length[i], count[i] = length[j] + 1, count[j]
                elif length[j] + 1 == length[i]:
                    count[i] += count[j]
    best = max(length)
    return sum(c for l, c in zip(length, count) if l == best)
`,
    tests: [
      { args: "[1, 3, 5, 4, 7]", visible: true, note: "example 1" },
      { args: "[2, 2, 2, 2, 2]", visible: true, note: "example 2" },
      { args: "[1, 2, 4, 3, 5, 4, 7, 2]", visible: true, note: "example 3" },
      { args: "[9]", note: "one number" },
      { args: "[1, 2, 3]", note: "one way" },
      { args: "[3, 2, 1]", note: "three singles" },
      { args: "[1, 1, 2, 2]", note: "four ways" },
      { gen: "args = ([random.randint(0, 1000000) for _ in range(2000)],)", large: true, note: "2,000 random numbers" },
      { gen: "args = ([i // 2 for i in range(2000)],)", large: true, note: "pairs of equal values (a huge count)" },
    ],
  },
  hints: [
    "Extend the O(n²) LIS DP: besides the best length ending at i, keep how many subsequences achieve it.",
    "For j < i with nums[j] < nums[i]: if length[j] + 1 beats length[i], take length and count from j; if it ties, add count[j]. Finally add the counts of every i with the overall best length.",
    "length, count = [1]*n, [1]*n\nbetter: length[i] = length[j]+1; count[i] = count[j]\ntie: count[i] += count[j]\nsum counts at the max length",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["**LIS DP carrying counts.** Each pair (j, i) is examined once."],
      code: `def find_number_of_lis(nums: list[int]) -> int:
    n = len(nums)
    length, count = [1] * n, [1] * n  # best length ending at i, and how many reach it
    for i in range(n):
        for j in range(i):
            if nums[j] < nums[i]:
                if length[j] + 1 > length[i]:
                    length[i], count[i] = length[j] + 1, count[j]
                elif length[j] + 1 == length[i]:
                    count[i] += count[j]
    best = max(length)
    return sum(c for l, c in zip(length, count) if l == best)
`,
      time: "O(n²)",
      space: "O(n)",
      why: "A DP can carry 'how many ways' alongside 'how good'.",
    },
  ],
  vizInput: "[1, 3, 5, 4, 7]",
};

export default content;
