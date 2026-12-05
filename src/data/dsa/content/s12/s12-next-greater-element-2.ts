import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s12-next-greater-element-2",
  story: "Buildings arranged in a circle: looking clockwise from each roof, which taller building do you see first?",
  task: [
    "`nums` is **circular**: after the last item comes the first. For each index, return the first strictly greater value found going forward (wrapping around), or `-1`.",
  ],
  examples: [
    { input: "nums = [1, 2, 1]", output: "[2, -1, 2]", why: "The last 1 wraps round to 2: [2, -1, 2]." },
    { input: "nums = [1, 2, 3, 4, 3]", output: "[2, 3, 4, -1, 4]", why: "[2, 3, 4, -1, 4]." },
    { input: "nums = [5, 5, 5]", output: "[-1, -1, -1]", why: "All equal: [-1, -1, -1]." },
  ],
  constraints: ["1 ≤ n ≤ 10⁵", "-10⁹ ≤ nums[i] ≤ 10⁹"],
  starter: `def next_greater_circular(nums: list[int]) -> list[int]:
    # Next greater value going forward with wrap-around (-1 if none).
    pass
`,
  judge: {
    mode: "exact",
    fn: "next_greater_circular",
    complexity: "O(n)",
    reference: `def next_greater_circular(nums: list[int]) -> list[int]:
    n = len(nums)
    ans = [-1] * n
    stack = []
    for i in range(2 * n - 1, -1, -1):
        v = nums[i % n]
        while stack and stack[-1] <= v:
            stack.pop()
        if i < n and stack:
            ans[i] = stack[-1]
        stack.append(v)
    return ans
`,
    tests: [
      { args: "[1, 2, 1]", visible: true, note: "example 1" },
      { args: "[1, 2, 3, 4, 3]", visible: true, note: "example 2" },
      { args: "[5, 5, 5]", visible: true, note: "example 3 – all equal" },
      { args: "[7]", note: "one item" },
      { args: "[3, 1, 2]", note: "wrap to the start" },
      { args: "[5, 4, 3, 2, 1]", note: "falling" },
      { args: "[-2, -3, -1]", note: "negatives" },
      { args: "[1, 5, 3, 6, 8]", note: "a single maximum" },
      { gen: "args = ([7] * 10**5,)", large: true, note: "100,000 equal values" },
      { gen: "args = ([random.randint(-10**9, 10**9) for _ in range(10**5)],)", large: true, note: "100,000 random values" },
    ],
  },
  hints: [
    "Pretend the list is written out twice in a row; the answer for i is found within the next n − 1 positions.",
    "Run the same right-to-left monotonic stack over indexes `2n − 1 … 0`, using `nums[i % n]`. Only record answers for `i < n`; the first pass just fills the stack with what lies 'after the wrap'.",
    "for i from 2n - 1 down to 0:\n    v = nums[i % n]\n    pop while stack[-1] <= v\n    if i < n: ans[i] = stack[-1] if stack else -1\n    push v",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["For each index, walk forward up to n − 1 steps with wrap-around."],
      code: `def next_greater_circular(nums: list[int]) -> list[int]:
    n = len(nums)
    ans = [-1] * n
    for i in range(n):
        for step in range(1, n):
            w = nums[(i + step) % n]
            if w > nums[i]:
                ans[i] = w
                break
    return ans
`,
      time: "O(n²)",
      space: "O(1) besides the answer",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Monotonic stack over a doubled list**, without actually building it: `i % n` does the wrap."],
      code: `def next_greater_circular(nums: list[int]) -> list[int]:
    n = len(nums)
    ans = [-1] * n
    stack = []
    for i in range(2 * n - 1, -1, -1):
        v = nums[i % n]
        while stack and stack[-1] <= v:
            stack.pop()
        if i < n and stack:
            ans[i] = stack[-1]
        stack.append(v)
    return ans
`,
      time: "O(n)",
      space: "O(n)",
      why: "Two passes' worth of indexes, each pushed and popped once.",
    },
  ],
  vizInput: "[1, 2, 3, 4, 3]",
};

export default content;
