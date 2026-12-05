import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s03-majority-element-ii",
  story: "A three-way election where you need everyone who won more than a third of the votes.",
  task: [
    "Given a list `nums` of length `n`, return every value that appears **more than n/3 times**, in any order.",
    "There can be at most two such values.",
  ],
  examples: [
    { input: "nums = [3, 2, 3]", output: "[3]", why: "3 appears 2 times; n/3 = 1." },
    { input: "nums = [1, 2]", output: "[1, 2]", why: "Each appears once, which is more than 2/3." },
    { input: "nums = [1, 2, 3, 1, 2, 3]", output: "[]", why: "Each appears exactly n/3 = 2 times: not more." },
  ],
  constraints: ["1 ≤ n ≤ 10⁶"],
  starter: `def majority_elements(nums: list[int]) -> list[int]:
    # Return the values that appear more than len(nums) // 3 times.
    pass
`,
  judge: {
    mode: "unordered",
    fn: "majority_elements",
    complexity: "O(n)",
    reference: `def majority_elements(nums: list[int]) -> list[int]:
    c1, c2, v1, v2 = None, None, 0, 0
    for x in nums:
        if x == c1:
            v1 += 1
        elif x == c2:
            v2 += 1
        elif v1 == 0:
            c1, v1 = x, 1
        elif v2 == 0:
            c2, v2 = x, 1
        else:
            v1 -= 1
            v2 -= 1
    return [c for c in (c1, c2) if c is not None and nums.count(c) > len(nums) // 3]
`,
    tests: [
      { args: "[3, 2, 3]", visible: true, note: "example 1" },
      { args: "[1, 2]", visible: true, note: "example 2" },
      { args: "[1, 2, 3, 1, 2, 3]", visible: true, note: "example 3 – exactly n/3 isn't enough" },
      { args: "[5]", note: "one item" },
      { args: "[2, 2]", note: "a single value twice" },
      { args: "[1, 1, 1, 3, 3, 2, 2, 2]", note: "two winners" },
      { args: "[4, 4, 5, 6, 7, 8]", note: "nobody over a third" },
      { gen: "n = 10**5\nv = [7] * (n // 3 + 1) + [9] * (n // 3 + 1)\nv += [random.randint(10, 10**9) for _ in range(n - len(v))]\nrandom.shuffle(v)\nargs = (v,)", large: true, note: "100,000 numbers with two winners" },
      { gen: "n = 10**5\nargs = (list(range(n - n // 3 - 1)) + [-1] * (n // 3 + 1),)", large: true, note: "100,000 numbers, one winner at the end" },
      { gen: "args = ([random.randint(1, 10**6) for _ in range(10**6)],)", large: true, note: "a million numbers, no winner" },
    ],
  },
  hints: [
    "How many values can each have more than n/3 copies?",
    "At most two. Extended Boyer–Moore: keep **two** candidates with counters. A third value cancels one vote from each. Afterwards, check both candidates with a real count.",
    "c1, c2, v1, v2 = None, None, 0, 0\nfor x in nums:\n    x == c1: v1 += 1;  x == c2: v2 += 1\n    v1 == 0: c1, v1 = x, 1;  v2 == 0: c2, v2 = x, 1\n    else: v1 -= 1; v2 -= 1\nreturn [c for c in (c1, c2) if count(c) > n // 3]",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Count every value with `nums.count` and keep the ones over n/3."],
      code: `def majority_elements(nums: list[int]) -> list[int]:
    out = []
    for x in nums:
        if x not in out and nums.count(x) > len(nums) // 3:
            out.append(x)
    return out
`,
      time: "O(n²)",
      space: "O(1)",
      mustTLE: true,
    },
    {
      name: "Better",
      idea: ["Count with a dict."],
      code: `def majority_elements(nums: list[int]) -> list[int]:
    counts = {}
    for x in nums:
        counts[x] = counts.get(x, 0) + 1
    return [x for x, c in counts.items() if c > len(nums) // 3]
`,
      time: "O(n)",
      space: "O(n)",
      why: "Linear, but memory grows with the number of distinct values.",
    },
    {
      name: "Optimal",
      idea: ["**Extended Boyer–Moore.** Each 'cancel' removes three different values at once. A value with more than n/3 copies can't be completely cancelled, so it survives as a candidate.", "Candidates aren't guaranteed winners, so verify them with a second counting pass."],
      code: `def majority_elements(nums: list[int]) -> list[int]:
    c1, c2, v1, v2 = None, None, 0, 0
    for x in nums:
        if x == c1:
            v1 += 1
        elif x == c2:
            v2 += 1
        elif v1 == 0:
            c1, v1 = x, 1
        elif v2 == 0:
            c2, v2 = x, 1
        else:
            v1 -= 1
            v2 -= 1
    return [c for c in (c1, c2) if c is not None and nums.count(c) > len(nums) // 3]
`,
      time: "O(n)",
      space: "O(1)",
      why: "Two candidates, two counters, and one check pass.",
    },
  ],
  vizInput: "[1, 1, 1, 3, 3, 2, 2, 2]",
};

export default content;
