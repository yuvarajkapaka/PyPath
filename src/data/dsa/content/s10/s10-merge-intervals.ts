import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s10-merge-intervals",
  story: "Combining everyone's busy slots into the blocks of time when at least someone is busy.",
  task: [
    "Merge all overlapping intervals (touching ones like [1, 4] and [4, 5] merge too) and return the result sorted by start.",
  ],
  examples: [
    { input: "intervals = [[1, 3], [2, 6], [8, 10], [15, 18]]", output: "[[1, 6], [8, 10], [15, 18]]", why: "[1, 3] and [2, 6] merge: [[1, 6], [8, 10], [15, 18]]." },
    { input: "intervals = [[1, 4], [4, 5]]", output: "[[1, 5]]", why: "Touching: [[1, 5]]." },
    { input: "intervals = [[4, 7], [1, 4]]", output: "[[1, 7]]", why: "Unsorted: [[1, 7]]." },
  ],
  constraints: ["1 ≤ n ≤ 10⁵"],
  starter: `def merge_intervals(intervals: list[list[int]]) -> list[list[int]]:
    # Merge overlapping intervals; return them sorted.
    pass
`,
  judge: {
    mode: "exact",
    fn: "merge_intervals",
    complexity: "O(n log n)",
    reference: `def merge_intervals(intervals: list[list[int]]) -> list[list[int]]:
    out = []
    for s, e in sorted(intervals):
        if out and s <= out[-1][1]:
            out[-1][1] = max(out[-1][1], e)
        else:
            out.append([s, e])
    return out
`,
    tests: [
      { args: "[[1, 3], [2, 6], [8, 10], [15, 18]]", visible: true, note: "example 1" },
      { args: "[[1, 4], [4, 5]]", visible: true, note: "example 2 – touching" },
      { args: "[[4, 7], [1, 4]]", visible: true, note: "example 3 – unsorted" },
      { args: "[[1, 2]]", note: "one interval" },
      { args: "[[1, 10], [2, 3], [4, 5]]", note: "one swallows the rest" },
      { args: "[[1, 2], [3, 4]]", note: "separate" },
      { args: "[[5, 5], [5, 5]]", note: "points" },
      { gen: "args = ([[s, s + random.randint(0, 100)] for s in (random.randint(0, 10**6) for _ in range(10**5))],)", large: true, note: "100,000 intervals" },
    ],
  },
  hints: [
    "If the intervals were sorted by start, overlapping ones would sit next to each other.",
    "Sort by start. Keep a result list; if the next interval starts at or before the last result's end, extend that end; otherwise start a new block.",
    "out = []\nfor s, e in sorted(intervals):\n    if out and s <= out[-1][1]: out[-1][1] = max(out[-1][1], e)\n    else: out.append([s, e])\nreturn out",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["For each interval, keep absorbing any other interval that overlaps the current block until nothing changes."],
      code: `def merge_intervals(intervals: list[list[int]]) -> list[list[int]]:
    blocks = [list(iv) for iv in intervals]
    merged = True
    while merged:
        merged = False
        for i in range(len(blocks)):
            for j in range(i + 1, len(blocks)):
                a, b = blocks[i], blocks[j]
                if a[0] <= b[1] and b[0] <= a[1]:
                    blocks[i] = [min(a[0], b[0]), max(a[1], b[1])]
                    blocks.pop(j)
                    merged = True
                    break
            if merged:
                break
    return sorted(blocks)
`,
      time: "O(n³) worst case",
      space: "O(n)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Sort by start, then sweep.** After sorting, an interval can only overlap the block just before it, so one pass merges everything."],
      code: `def merge_intervals(intervals: list[list[int]]) -> list[list[int]]:
    out = []
    for s, e in sorted(intervals):
        if out and s <= out[-1][1]:
            out[-1][1] = max(out[-1][1], e)
        else:
            out.append([s, e])
    return out
`,
      time: "O(n log n)",
      space: "O(n)",
      why: "Sorting does the hard work; a top interview favourite.",
    },
  ],
  vizInput: "[[1, 3], [2, 6], [8, 10], [15, 18]]",
};

export default content;
