import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s12-sum-of-subarray-minimums",
  story: "For a run of daily temperatures, add up the coldest day of every possible stretch of days.",
  task: [
    "Return the sum of `min(sub)` over **every** contiguous subarray `sub` of `arr`, modulo 10⁹ + 7.",
  ],
  examples: [
    { input: "arr = [3, 1, 2, 4]", output: "17", why: "The minimums of the 10 subarrays add up to 17." },
    { input: "arr = [11, 81, 94, 43, 3]", output: "444", why: "444." },
    { input: "arr = [2, 2]", output: "6", why: "2 + 2 + 2 = 6." },
  ],
  constraints: ["1 ≤ n ≤ 3 × 10⁴", "1 ≤ arr[i] ≤ 3 × 10⁴"],
  starter: `def sum_subarray_mins(arr: list[int]) -> int:
    # Sum of the minimum of every subarray, mod 1e9 + 7.
    pass
`,
  judge: {
    mode: "exact",
    fn: "sum_subarray_mins",
    complexity: "O(n)",
    reference: `def sum_subarray_mins(arr: list[int]) -> int:
    n = len(arr)
    left = [0] * n   # how many starts make arr[i] the minimum
    right = [0] * n  # how many ends
    stack = []
    for i in range(n):
        while stack and arr[stack[-1]] > arr[i]:
            stack.pop()
        left[i] = i - (stack[-1] if stack else -1)
        stack.append(i)
    stack = []
    for i in range(n - 1, -1, -1):
        while stack and arr[stack[-1]] >= arr[i]:
            stack.pop()
        right[i] = (stack[-1] if stack else n) - i
        stack.append(i)
    return sum(arr[i] * left[i] * right[i] for i in range(n)) % (10**9 + 7)
`,
    tests: [
      { args: "[3, 1, 2, 4]", visible: true, note: "example 1" },
      { args: "[11, 81, 94, 43, 3]", visible: true, note: "example 2" },
      { args: "[2, 2]", visible: true, note: "example 3 – a tie" },
      { args: "[5]", note: "one item" },
      { args: "[1, 2, 3]", note: "rising" },
      { args: "[3, 2, 1]", note: "falling" },
      { args: "[2, 1, 2, 1, 2]", note: "repeated minimums" },
      { gen: "args = ([random.randint(1, 30000) for _ in range(30000)],)", large: true, note: "30,000 random values" },
      { gen: "args = ([30000] * 30000,)", large: true, note: "30,000 equal values: a big answer, reduced" },
    ],
  },
  hints: [
    "Turn the question around: for each element, in how many subarrays is it the minimum?",
    "`arr[i]` is the minimum of a subarray when the subarray stays between the previous smaller element and the next smaller one. With `left` choices of start and `right` choices of end, it contributes `arr[i] · left · right`. Find both boundaries with monotonic stacks.",
    "left[i] = i - index of previous element < arr[i]    (stack popping > arr[i])\nright[i] = index of next element <= arr[i] - i    (stack popping >= arr[i])\nanswer = sum(arr[i] * left[i] * right[i]) % MOD\n(one side strict, one not, so ties are counted once)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Every start, extend the end keeping a running minimum, and add it up."],
      code: `def sum_subarray_mins(arr: list[int]) -> int:
    total = 0
    for i in range(len(arr)):
        low = arr[i]
        for j in range(i, len(arr)):
            low = min(low, arr[j])
            total += low
    return total % (10**9 + 7)
`,
      time: "O(n²)",
      space: "O(1)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Contribution technique with two monotonic stacks.** Count how many subarrays each element is the minimum of, using its previous-smaller and next-smaller boundaries.", "Use `>` on one side and `>=` on the other so that equal values don't both claim the same subarray."],
      code: `def sum_subarray_mins(arr: list[int]) -> int:
    n = len(arr)
    left = [0] * n   # how many starts make arr[i] the minimum
    right = [0] * n  # how many ends
    stack = []
    for i in range(n):
        while stack and arr[stack[-1]] > arr[i]:
            stack.pop()
        left[i] = i - (stack[-1] if stack else -1)
        stack.append(i)
    stack = []
    for i in range(n - 1, -1, -1):
        while stack and arr[stack[-1]] >= arr[i]:
            stack.pop()
        right[i] = (stack[-1] if stack else n) - i
        stack.append(i)
    return sum(arr[i] * left[i] * right[i] for i in range(n)) % (10**9 + 7)
`,
      time: "O(n)",
      space: "O(n)",
      why: "From n² subarrays to n contributions.",
    },
  ],
  vizInput: "[3, 1, 2, 4]",
};

export default content;
