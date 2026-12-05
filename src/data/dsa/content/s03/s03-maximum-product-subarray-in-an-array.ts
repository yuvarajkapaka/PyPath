import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s03-maximum-product-subarray-in-an-array",
  story: "A stock's daily growth factors: which run of consecutive days multiplied your money the most? (Two bad days in a row can cancel out.)",
  task: [
    "Given a list of integers `nums`, return the largest **product** of any contiguous, non-empty subarray.",
    "The answer fits in a 32-bit integer.",
  ],
  examples: [
    { input: "nums = [2, 3, -2, 4]", output: "6", why: "[2, 3] gives 6." },
    { input: "nums = [-2, 0, -1]", output: "0", why: "Every slice containing both negatives also has the 0, so 0 is best." },
    { input: "nums = [-2, 3, -4]", output: "24", why: "Two negatives cancel: -2 × 3 × -4 = 24." },
  ],
  constraints: ["1 ≤ len(nums) ≤ 2 × 10⁵", "-10 ≤ nums[i] ≤ 10", "the answer fits in 32 bits"],
  starter: `def max_product(nums: list[int]) -> int:
    # Return the biggest product of a contiguous, non-empty slice.
    pass
`,
  judge: {
    mode: "exact",
    fn: "max_product",
    complexity: "O(n)",
    reference: `def max_product(nums: list[int]) -> int:
    best = hi = lo = nums[0]
    for x in nums[1:]:
        if x < 0:
            hi, lo = lo, hi
        hi = max(x, hi * x)
        lo = min(x, lo * x)
        best = max(best, hi)
    return best
`,
    tests: [
      { args: "[2, 3, -2, 4]", visible: true, note: "example 1" },
      { args: "[-2, 0, -1]", visible: true, note: "example 2 – a zero in the way" },
      { args: "[-2, 3, -4]", visible: true, note: "example 3 – negatives cancel" },
      { args: "[-3]", note: "one negative" },
      { args: "[0, 0]", note: "zeros" },
      { args: "[-1, -2, -3]", note: "three negatives" },
      { args: "[2, -5, -2, -4, 3]", note: "an odd number of negatives" },
      { args: "[0, 2]", note: "starts with zero" },
      { gen: "v = []\nwhile len(v) < 2 * 10**5:\n    v += [random.choice((-3, -2, -1, 1, 2, 3)) for _ in range(random.randint(1, 18))] + [0]\nargs = (v[: 2 * 10**5],)", large: true, note: "200,000 numbers in short runs between zeros" },
    ],
  },
  hints: [
    "Unlike sums, a very negative product can become the best one after another negative.",
    "Track both the **largest** and **smallest** product ending at each position. A negative `x` swaps their roles.",
    "best = hi = lo = nums[0]\nfor x in nums[1:]:\n    if x < 0: hi, lo = lo, hi\n    hi = max(x, hi * x); lo = min(x, lo * x)\n    best = max(best, hi)\nreturn best",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Try every start and extend the end, keeping a running product."],
      code: `def max_product(nums: list[int]) -> int:
    best = nums[0]
    for i in range(len(nums)):
        p = 1
        for j in range(i, len(nums)):
            p *= nums[j]
            best = max(best, p)
    return best
`,
      time: "O(n²)",
      space: "O(1)",
      mustTLE: true,
    },
    {
      name: "Better",
      idea: ["Prefix and suffix products: the best subarray starts at the beginning or ends at the end of a zero-free stretch, so scan from both sides, restarting at zeros."],
      code: `def max_product(nums: list[int]) -> int:
    best = nums[0]
    pre = suf = 1
    n = len(nums)
    for i in range(n):
        pre = (pre or 1) * nums[i]
        suf = (suf or 1) * nums[n - 1 - i]
        best = max(best, pre, suf)
    return best
`,
      time: "O(n)",
      space: "O(1)",
      why: "A neat observation that avoids tracking minimums.",
    },
    {
      name: "Optimal",
      idea: ["**Kadane for products.** Keep the max and min product ending here. When `x` is negative, the old min times `x` may become the new max, so swap them first.", "Restarting from `x` itself (the `max(x, …)`) handles zeros."],
      code: `def max_product(nums: list[int]) -> int:
    best = hi = lo = nums[0]
    for x in nums[1:]:
        if x < 0:
            hi, lo = lo, hi
        hi = max(x, hi * x)
        lo = min(x, lo * x)
        best = max(best, hi)
    return best
`,
      time: "O(n)",
      space: "O(1)",
      why: "One pass, and the standard dynamic-programming view of the problem.",
    },
  ],
  vizInput: "[2, 3, -2, 4]",
};

export default content;
