import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s17-partition-equal-subset-sum",
  story: "Two friends split a pile of gift cards. Can they share them so both get exactly the same total?",
  task: [
    "Return `True` if `nums` can be split into two groups with **equal sums**.",
  ],
  examples: [
    { input: "nums = [1, 5, 11, 5]", output: "True", why: "{11} and {1, 5, 5}: True." },
    { input: "nums = [1, 2, 3, 5]", output: "False", why: "An odd total can't split: False." },
    { input: "nums = [2, 2]", output: "True", why: "Total 4: True." },
  ],
  constraints: ["1 ≤ n ≤ 200", "1 ≤ nums[i] ≤ 100"],
  starter: `def can_partition(nums: list[int]) -> bool:
    # Return True if nums splits into two equal-sum groups.
    pass
`,
  judge: {
    mode: "exact",
    fn: "can_partition",
    complexity: "O(n · sum)",
    reference: `def can_partition(nums: list[int]) -> bool:
    total = sum(nums)
    if total % 2:
        return False
    half = total // 2
    can = [False] * (half + 1)
    can[0] = True
    for x in nums:
        for s in range(half, x - 1, -1):
            if can[s - x]:
                can[s] = True
    return can[half]
`,
    tests: [
      { args: "[1, 5, 11, 5]", visible: true, note: "example 1" },
      { args: "[1, 2, 3, 5]", visible: true, note: "example 2" },
      { args: "[2, 2]", visible: true, note: "example 3" },
      { args: "[1]", note: "one item" },
      { args: "[3, 3, 3, 4, 5]", note: "total 18" },
      { args: "[1, 2, 5]", note: "even total, still impossible" },
      { args: "[100, 100, 100, 100, 99, 101]", note: "large items" },
      { gen: "args = ([random.randint(1, 100) for _ in range(200)],)", large: true, note: "200 random numbers" },
      { gen: "args = ([2] * 199 + [4],)", large: true, note: "200 even numbers whose half-total is odd" },
    ],
  },
  hints: [
    "If the two groups are equal, each must be half the total.",
    "Odd total: impossible. Otherwise it's Subset Sum with target = total / 2.",
    "if total is odd: return False\nreturn subset_sum(nums, total // 2)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Try every way to split the numbers."],
      code: `def can_partition(nums: list[int]) -> bool:
    total = sum(nums)
    if total % 2:
        return False
    stack = [(0, 0)]
    while stack:
        i, s = stack.pop()
        if s * 2 == total:
            return True
        if i == len(nums) or s * 2 > total:
            continue
        stack.append((i + 1, s))
        stack.append((i + 1, s + nums[i]))
    return False
`,
      time: "O(2ⁿ)",
      space: "O(n)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Subset Sum to total / 2.**"],
      code: `def can_partition(nums: list[int]) -> bool:
    total = sum(nums)
    if total % 2:
        return False
    half = total // 2
    can = [False] * (half + 1)
    can[0] = True
    for x in nums:
        for s in range(half, x - 1, -1):
            if can[s - x]:
                can[s] = True
    return can[half]
`,
      time: "O(n · sum)",
      space: "O(sum)",
      why: "Recognise a known problem in disguise.",
    },
  ],
  vizInput: "[1, 5, 11, 5]",
};

export default content;
