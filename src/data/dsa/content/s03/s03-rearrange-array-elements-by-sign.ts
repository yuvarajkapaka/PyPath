import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s03-rearrange-array-elements-by-sign",
  story: "Seating guests boy–girl–boy–girl, keeping each group in the order they arrived.",
  task: [
    "Given a list `nums` with an equal number of positive and negative integers (no zeros), return a new list that alternates **positive, negative, positive, …**, starting with a positive.",
    "Keep the original order within the positives and within the negatives.",
  ],
  examples: [
    { input: "nums = [3, 1, -2, -5, 2, -4]", output: "[3, -2, 1, -5, 2, -4]", why: "Positives 3, 1, 2 and negatives -2, -5, -4, interleaved." },
    { input: "nums = [-1, 1]", output: "[1, -1]", why: "The positive goes first." },
    { input: "nums = [2, 4, -1, -3]", output: "[2, -1, 4, -3]", why: "2, -1, 4, -3." },
  ],
  constraints: ["2 ≤ len(nums) ≤ 10⁶, even", "half positive, half negative"],
  starter: `def rearrange_by_sign(nums: list[int]) -> list[int]:
    # Alternate positives and negatives, starting positive, keeping each group's order.
    pass
`,
  judge: {
    mode: "exact",
    fn: "rearrange_by_sign",
    complexity: "O(n)",
    reference: `def rearrange_by_sign(nums: list[int]) -> list[int]:
    out = [0] * len(nums)
    pos, neg = 0, 1
    for x in nums:
        if x > 0:
            out[pos] = x
            pos += 2
        else:
            out[neg] = x
            neg += 2
    return out
`,
    tests: [
      { args: "[3, 1, -2, -5, 2, -4]", visible: true, note: "example 1" },
      { args: "[-1, 1]", visible: true, note: "example 2" },
      { args: "[2, 4, -1, -3]", visible: true, note: "example 3" },
      { args: "[5, -5]", note: "already alternating" },
      { args: "[-1, -2, -3, 1, 2, 3]", note: "negatives first" },
      { args: "[1, -1, 1, -1]", note: "repeats" },
      { args: "[10**9, -10**9]", note: "extremes" },
      { gen: "n = 5 * 10**5\nv = [random.randint(1, 10**9) for _ in range(n)] + [-random.randint(1, 10**9) for _ in range(n)]\nrandom.shuffle(v)\nargs = (v,)", large: true, note: "a million numbers" },
    ],
  },
  hints: [
    "Where does the k-th positive number end up? And the k-th negative?",
    "Positives go to indexes 0, 2, 4…; negatives to 1, 3, 5…. Keep one write index for each and step it by 2.",
    "out = [0] * n; pos, neg = 0, 1\nfor x in nums:\n    if x > 0: out[pos] = x; pos += 2\n    else: out[neg] = x; neg += 2\nreturn out",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Split into a positives list and a negatives list, then interleave them."],
      code: `def rearrange_by_sign(nums: list[int]) -> list[int]:
    pos = [x for x in nums if x > 0]
    neg = [x for x in nums if x < 0]
    out = []
    for p, q in zip(pos, neg):
        out += [p, q]
    return out
`,
      time: "O(n), two passes",
      space: "O(n) for the two lists plus the answer",
    },
    {
      name: "Optimal",
      idea: ["Write each number straight to its final slot: positives at even indexes, negatives at odd ones, each with its own pointer."],
      code: `def rearrange_by_sign(nums: list[int]) -> list[int]:
    out = [0] * len(nums)
    pos, neg = 0, 1
    for x in nums:
        if x > 0:
            out[pos] = x
            pos += 2
        else:
            out[neg] = x
            neg += 2
    return out
`,
      time: "O(n), one pass",
      space: "O(n) for the answer",
      why: "One pass and no temporary lists.",
    },
  ],
  vizInput: "[3, 1, -2, -5, 2, -4]",
};

export default content;
