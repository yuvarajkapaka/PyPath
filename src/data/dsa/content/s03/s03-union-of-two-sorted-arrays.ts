import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s03-union-of-two-sorted-arrays",
  story: "Two friends merge their sorted playlists into one, without repeating any song.",
  task: [
    "Given two sorted lists `a` and `b`, return their **union**: every distinct value that appears in either, in increasing order.",
  ],
  examples: [
    { input: "a = [1, 2, 3, 4, 5], b = [1, 2, 7]", output: "[1, 2, 3, 4, 5, 7]", why: "1 and 2 appear in both but are listed once." },
    { input: "a = [1, 1, 2], b = [2, 2, 3]", output: "[1, 2, 3]", why: "Duplicates inside a list are dropped too." },
    { input: "a = [], b = [4]", output: "[4]", why: "One list is empty." },
  ],
  constraints: ["0 ≤ len(a), len(b) ≤ 10⁶", "both sorted"],
  starter: `def sorted_union(a: list[int], b: list[int]) -> list[int]:
    # Return the sorted distinct values from both lists.
    pass
`,
  judge: {
    mode: "exact",
    fn: "sorted_union",
    complexity: "O(m + n)",
    reference: `def sorted_union(a: list[int], b: list[int]) -> list[int]:
    out = []
    i = j = 0
    while i < len(a) or j < len(b):
        if j == len(b) or (i < len(a) and a[i] <= b[j]):
            x = a[i]
            i += 1
        else:
            x = b[j]
            j += 1
        if not out or out[-1] != x:
            out.append(x)
    return out
`,
    tests: [
      { args: "[1, 2, 3, 4, 5], [1, 2, 7]", visible: true, note: "example 1" },
      { args: "[1, 1, 2], [2, 2, 3]", visible: true, note: "example 2 – duplicates" },
      { args: "[], [4]", visible: true, note: "example 3 – one empty" },
      { args: "[], []", note: "both empty" },
      { args: "[1, 2], [3, 4]", note: "no overlap" },
      { args: "[5, 5], [5]", note: "all the same value" },
      { args: "[-3, 0], [-3, 2]", note: "negatives" },
      { gen: "a = sorted(random.randint(0, 2 * 10**6) for _ in range(10**6))\nb = sorted(random.randint(0, 2 * 10**6) for _ in range(10**6))\nargs = (a, b)", large: true, note: "two lists of a million" },
    ],
  },
  hints: [
    "Both lists are sorted, like two queues of people ordered by height.",
    "Merge with two pointers: always take the smaller front item. Skip it if it equals the last item you added.",
    "i = j = 0; out = []\nwhile either list has items:\n    take the smaller front item x (from a on ties)\n    if out is empty or out[-1] != x: out.append(x)\nreturn out",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Put everything in a set and sort it."],
      code: `def sorted_union(a: list[int], b: list[int]) -> list[int]:
    return sorted(set(a) | set(b))
`,
      time: "O((m + n) log(m + n))",
      space: "O(m + n)",
    },
    {
      name: "Optimal",
      idea: ["**Merge with two pointers**, like merge sort's merge step. Since the output comes out in order, a duplicate is always equal to the last value added."],
      code: `def sorted_union(a: list[int], b: list[int]) -> list[int]:
    out = []
    i = j = 0
    while i < len(a) or j < len(b):
        if j == len(b) or (i < len(a) and a[i] <= b[j]):
            x = a[i]
            i += 1
        else:
            x = b[j]
            j += 1
        if not out or out[-1] != x:
            out.append(x)
    return out
`,
      time: "O(m + n)",
      space: "O(1) besides the answer",
      why: "It uses the sortedness instead of re-sorting. (In Python, the set-and-sort version is often just as quick, because it runs in C.)",
    },
  ],
  vizInput: "[1, 2, 3], [2, 4]",
};

export default content;
