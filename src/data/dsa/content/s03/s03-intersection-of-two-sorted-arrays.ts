import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s03-intersection-of-two-sorted-arrays",
  story: "Two sorted shopping receipts: which items (and how many of each) did both people buy?",
  task: [
    "Given two sorted lists `a` and `b`, return the items they have in common, in sorted order.",
    "Count repeats: if 2 appears twice in `a` and three times in `b`, it appears twice in the answer.",
  ],
  examples: [
    { input: "a = [1, 2, 2, 3, 4], b = [2, 2, 4, 6]", output: "[2, 2, 4]", why: "2 twice and 4 once are in both." },
    { input: "a = [1, 2, 2], b = [2, 2, 2]", output: "[2, 2]", why: "a only has two 2s, so two 2s." },
    { input: "a = [1, 3], b = [2, 4]", output: "[]", why: "Nothing in common." },
  ],
  constraints: ["0 ≤ len(a), len(b) ≤ 10⁵", "both sorted"],
  starter: `def sorted_intersection(a: list[int], b: list[int]) -> list[int]:
    # Return the common items (with repeats), sorted.
    pass
`,
  judge: {
    mode: "exact",
    fn: "sorted_intersection",
    complexity: "O(m + n)",
    reference: `def sorted_intersection(a: list[int], b: list[int]) -> list[int]:
    out = []
    i = j = 0
    while i < len(a) and j < len(b):
        if a[i] < b[j]:
            i += 1
        elif a[i] > b[j]:
            j += 1
        else:
            out.append(a[i])
            i += 1
            j += 1
    return out
`,
    tests: [
      { args: "[1, 2, 2, 3, 4], [2, 2, 4, 6]", visible: true, note: "example 1" },
      { args: "[1, 2, 2], [2, 2, 2]", visible: true, note: "example 2 – limited by the shorter count" },
      { args: "[1, 3], [2, 4]", visible: true, note: "example 3 – nothing shared" },
      { args: "[], [1]", note: "one empty" },
      { args: "[5], [5]", note: "one shared item" },
      { args: "[1, 2, 3], [1, 2, 3]", note: "identical" },
      { args: "[-2, -2, 0], [-2, 0, 0]", note: "negatives" },
      { gen: "a = sorted(random.randint(0, 10**5) for _ in range(10**5))\nb = sorted(random.randint(0, 10**5) for _ in range(10**5))\nargs = (a, b)", large: true, note: "two lists of 100,000" },
    ],
  },
  hints: [
    "Again two sorted queues. Which front item can you safely throw away?",
    "If `a[i] < b[j]`, then `a[i]` can't match anything left in `b`: move `i`. Same the other way. If they're equal, record it and move both.",
    "i = j = 0\nwhile i < len(a) and j < len(b):\n    if a[i] < b[j]: i += 1\n    elif a[i] > b[j]: j += 1\n    else: out.append(a[i]); i += 1; j += 1\nreturn out",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["For each item in `a`, search `b` for an unused equal item and mark it used."],
      code: `def sorted_intersection(a: list[int], b: list[int]) -> list[int]:
    used = [False] * len(b)
    out = []
    for x in a:
        for j in range(len(b)):
            if not used[j] and b[j] == x:
                used[j] = True
                out.append(x)
                break
            if b[j] > x:
                break
    return out
`,
      time: "O(m · n)",
      space: "O(n) for the marks",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Two pointers.** Move past whichever front item is smaller; on a match, record it and move both."],
      code: `def sorted_intersection(a: list[int], b: list[int]) -> list[int]:
    out = []
    i = j = 0
    while i < len(a) and j < len(b):
        if a[i] < b[j]:
            i += 1
        elif a[i] > b[j]:
            j += 1
        else:
            out.append(a[i])
            i += 1
            j += 1
    return out
`,
      time: "O(m + n)",
      space: "O(1) besides the answer",
      why: "Each item is looked at once, thanks to the sorted order.",
    },
  ],
  vizInput: "[1, 2, 2, 3], [2, 2, 4]",
};

export default content;
