import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s17-longest-increasing-subsequence",
  story: "Picking the longest run of ever-higher scores from a season's results, keeping them in date order but skipping any games you like.",
  task: [
    "Return the length of the longest **strictly increasing subsequence** of `nums` (elements in their original order, not necessarily adjacent).",
  ],
  examples: [
    { input: "nums = [10, 9, 2, 5, 3, 7, 101, 18]", output: "4", why: "2, 3, 7, 101: 4." },
    { input: "nums = [0, 1, 0, 3, 2, 3]", output: "4", why: "0, 1, 2, 3: 4." },
    { input: "nums = [7, 7, 7, 7]", output: "1", why: "Strictly increasing: 1." },
  ],
  constraints: ["1 ≤ n ≤ 10⁵", "-10⁹ ≤ nums[i] ≤ 10⁹"],
  starter: `def length_of_lis(nums: list[int]) -> int:
    # Return the length of the longest strictly increasing subsequence.
    pass
`,
  judge: {
    mode: "exact",
    fn: "length_of_lis",
    complexity: "O(n log n)",
    reference: `def length_of_lis(nums: list[int]) -> int:
    from bisect import bisect_left

    tails = []  # tails[k]: smallest possible last value of an increasing subsequence of length k + 1
    for x in nums:
        i = bisect_left(tails, x)
        if i == len(tails):
            tails.append(x)
        else:
            tails[i] = x
    return len(tails)
`,
    tests: [
      { args: "[10, 9, 2, 5, 3, 7, 101, 18]", visible: true, note: "example 1" },
      { args: "[0, 1, 0, 3, 2, 3]", visible: true, note: "example 2" },
      { args: "[7, 7, 7, 7]", visible: true, note: "example 3" },
      { args: "[5]", note: "one number" },
      { args: "[1, 2, 3, 4, 5]", note: "already increasing" },
      { args: "[5, 4, 3, 2, 1]", note: "decreasing" },
      { args: "[3, 10, 2, 1, 20, 4, 6, 7]", note: "the later run wins" },
      { gen: "args = ([random.randint(-1000000000, 1000000000) for _ in range(100000)],)", large: true, note: "100,000 random numbers" },
      { gen: "args = (list(range(10**5)),)", large: true, note: "100,000 increasing numbers" },
      { gen: "args = ([random.randint(0, 1000000) for _ in range(5000)],)", large: true, note: "5,000 random numbers" },
    ],
  },
  hints: [
    "The O(n²) DP: `lis[i]` = longest increasing subsequence ending at i = 1 + max(lis[j]) over j < i with nums[j] < nums[i]. Can you do better?",
    "Keep `tails[k]` = the smallest possible tail of an increasing subsequence of length k + 1. It stays sorted, so for each x binary-search the first tail ≥ x and replace it (or append x).",
    "tails = []\nfor x: i = bisect_left(tails, x); append x if i == len(tails) else tails[i] = x\nreturn len(tails)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Try every subsequence (take or skip each element)."],
      code: `def length_of_lis(nums: list[int]) -> int:
    best = 0
    stack = [(0, float("-inf"), 0)]  # index, last value taken, length
    while stack:
        i, last, length = stack.pop()
        if i == len(nums):
            best = max(best, length)
            continue
        stack.append((i + 1, last, length))
        if nums[i] > last:
            stack.append((i + 1, nums[i], length + 1))
    return best
`,
      time: "O(2ⁿ)",
      space: "O(n)",
      mustTLE: true,
    },
    {
      name: "Better",
      idea: ["DP: the longest subsequence ending at each index."],
      code: `def length_of_lis(nums: list[int]) -> int:
    n = len(nums)
    lis = [1] * n
    for i in range(n):
        for j in range(i):
            if nums[j] < nums[i] and lis[j] + 1 > lis[i]:
                lis[i] = lis[j] + 1
    return max(lis)
`,
      time: "O(n²)",
      space: "O(n)",
      why: "The DP everyone should know first, and the base for the LIS variants below.",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Patience sorting with binary search.** Keeping the smallest tail for each length leaves the most room to extend.", "`tails` is not itself an LIS, only its length is meaningful."],
      code: `def length_of_lis(nums: list[int]) -> int:
    from bisect import bisect_left

    tails = []  # tails[k]: smallest possible last value of an increasing subsequence of length k + 1
    for x in nums:
        i = bisect_left(tails, x)
        if i == len(tails):
            tails.append(x)
        else:
            tails[i] = x
    return len(tails)
`,
      time: "O(n log n)",
      space: "O(n)",
      why: "Binary search turns the inner loop into O(log n).",
    },
  ],
  vizInput: "[10, 9, 2, 5, 3, 7, 101, 18]",
};

export default content;
