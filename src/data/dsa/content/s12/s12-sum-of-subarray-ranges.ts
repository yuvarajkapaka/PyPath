import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s12-sum-of-subarray-ranges",
  story: "For every possible stretch of a stock price history, take the gap between its highest and lowest price, and add all those gaps up.",
  task: [
    "The **range** of a subarray is its maximum minus its minimum. Return the sum of the ranges of all contiguous subarrays.",
  ],
  examples: [
    { input: "nums = [1, 2, 3]", output: "4", why: "Ranges 0, 0, 0, 1, 1, 2: total 4." },
    { input: "nums = [1, 3, 3]", output: "4", why: "4." },
    { input: "nums = [4, -2, -3, 4, 1]", output: "59", why: "59." },
  ],
  constraints: ["1 ≤ n ≤ 3 × 10⁴", "-10⁹ ≤ nums[i] ≤ 10⁹"],
  starter: `def sub_array_ranges(nums: list[int]) -> int:
    # Sum of (max - min) over every subarray.
    pass
`,
  judge: {
    mode: "exact",
    fn: "sub_array_ranges",
    complexity: "O(n)",
    reference: `def sub_array_ranges(nums: list[int]) -> int:
    n = len(nums)

    def total(better) -> int:
        # sum over subarrays of the element that wins \`better\` (max or min)
        left, right = [0] * n, [0] * n
        stack = []
        for i in range(n):
            while stack and better(nums[i], nums[stack[-1]]):
                stack.pop()
            left[i] = i - (stack[-1] if stack else -1)
            stack.append(i)
        stack = []
        for i in range(n - 1, -1, -1):
            while stack and (better(nums[i], nums[stack[-1]]) or nums[i] == nums[stack[-1]]):
                stack.pop()
            right[i] = (stack[-1] if stack else n) - i
            stack.append(i)
        return sum(nums[i] * left[i] * right[i] for i in range(n))

    return total(lambda a, b: a > b) - total(lambda a, b: a < b)
`,
    tests: [
      { args: "[1, 2, 3]", visible: true, note: "example 1" },
      { args: "[1, 3, 3]", visible: true, note: "example 2 – a tie" },
      { args: "[4, -2, -3, 4, 1]", visible: true, note: "example 3 – negatives" },
      { args: "[7]", note: "one item" },
      { args: "[5, 5, 5]", note: "all equal" },
      { args: "[3, 1]", note: "two items" },
      { args: "[1, 4, 2, 5, 3]", note: "zigzag" },
      { gen: "args = ([random.randint(-10**9, 10**9) for _ in range(30000)],)", large: true, note: "30,000 random values" },
      { gen: "args = ([random.randint(0, 3) for _ in range(30000)],)", large: true, note: "30,000 values with many ties" },
    ],
  },
  hints: [
    "Sum of (max − min) = (sum of every subarray's max) − (sum of every subarray's min).",
    "Each sum is the previous problem's contribution trick: once with 'previous/next smaller' boundaries, once with 'previous/next greater'.",
    "answer = sum_of_maxes - sum_of_mins\neach: for every i, count subarrays where nums[i] is the max (or min) using two monotonic stacks",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Every start, extend the end keeping a running max and min."],
      code: `def sub_array_ranges(nums: list[int]) -> int:
    total = 0
    for i in range(len(nums)):
        hi = lo = nums[i]
        for j in range(i, len(nums)):
            hi = max(hi, nums[j])
            lo = min(lo, nums[j])
            total += hi - lo
    return total
`,
      time: "O(n²)",
      space: "O(1)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Two contribution sums.** Count how often each element is a subarray's maximum and how often its minimum, each with monotonic stacks."],
      code: `def sub_array_ranges(nums: list[int]) -> int:
    n = len(nums)

    def total(better) -> int:
        # sum over subarrays of the element that wins \`better\` (max or min)
        left, right = [0] * n, [0] * n
        stack = []
        for i in range(n):
            while stack and better(nums[i], nums[stack[-1]]):
                stack.pop()
            left[i] = i - (stack[-1] if stack else -1)
            stack.append(i)
        stack = []
        for i in range(n - 1, -1, -1):
            while stack and (better(nums[i], nums[stack[-1]]) or nums[i] == nums[stack[-1]]):
                stack.pop()
            right[i] = (stack[-1] if stack else n) - i
            stack.append(i)
        return sum(nums[i] * left[i] * right[i] for i in range(n))

    return total(lambda a, b: a > b) - total(lambda a, b: a < b)
`,
      time: "O(n)",
      space: "O(n)",
      why: "Reuses the previous problem twice.",
    },
  ],
  vizInput: "[1, 2, 3]",
};

export default content;
