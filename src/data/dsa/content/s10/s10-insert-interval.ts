import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s10-insert-interval",
  story: "Adding a new booking to a sorted, clash-free calendar, merging it with anything it overlaps.",
  task: [
    "`intervals` is sorted by start and has no overlaps. Insert `new` and merge any overlapping (or touching) intervals. Return the resulting sorted list.",
  ],
  examples: [
    { input: "intervals = [[1, 3], [6, 9]], new = [2, 5]", output: "[[1, 5], [6, 9]]", why: "[2, 5] merges with [1, 3]: [[1, 5], [6, 9]]." },
    { input: "five intervals, new = [4, 8]", output: "[[1, 2], [3, 10], [12, 16]]", why: "[[1, 2], [3, 10], [12, 16]]." },
    { input: "intervals = [], new = [5, 7]", output: "[[5, 7]]", why: "No intervals: [[5, 7]]." },
  ],
  constraints: ["0 ≤ n ≤ 10⁵"],
  starter: `def insert_interval(intervals: list[list[int]], new: list[int]) -> list[list[int]]:
    # Insert new into the sorted intervals, merging overlaps.
    pass
`,
  judge: {
    mode: "exact",
    fn: "insert_interval",
    complexity: "O(n)",
    reference: `def insert_interval(intervals: list[list[int]], new: list[int]) -> list[list[int]]:
    out = []
    i, n = 0, len(intervals)
    s, e = new
    while i < n and intervals[i][1] < s:
        out.append(intervals[i])
        i += 1
    while i < n and intervals[i][0] <= e:
        s = min(s, intervals[i][0])
        e = max(e, intervals[i][1])
        i += 1
    out.append([s, e])
    out.extend(intervals[i:])
    return out
`,
    tests: [
      { args: "[[1, 3], [6, 9]], [2, 5]", visible: true, note: "example 1" },
      { args: "[[1, 2], [3, 5], [6, 7], [8, 10], [12, 16]], [4, 8]", visible: true, note: "example 2" },
      { args: "[], [5, 7]", visible: true, note: "example 3 – empty" },
      { args: "[[1, 5]], [6, 8]", note: "after everything" },
      { args: "[[3, 5]], [0, 1]", note: "before everything" },
      { args: "[[1, 5]], [2, 3]", note: "inside one" },
      { args: "[[1, 2], [4, 5]], [2, 4]", note: "touching both" },
      { args: "[[1, 2], [3, 4]], [0, 10]", note: "swallows everything" },
      { gen: "args = ([[4 * i, 4 * i + 2] for i in range(10**5)], [200001, 200003])", large: true, note: "100,000 intervals" },
    ],
  },
  hints: [
    "The intervals split into three groups: entirely before `new`, overlapping it, and entirely after.",
    "Copy intervals that end before `new` starts. Then merge every interval that starts on or before `new`'s end into `new` (min of starts, max of ends). Copy the rest.",
    "copy while intervals[i].end < s\nwhile intervals[i].start <= e: s = min(s, start); e = max(e, end)\nappend [s, e]; copy the rest",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Add `new` to the list, sort, then merge everything like Merge Intervals."],
      code: `def insert_interval(intervals: list[list[int]], new: list[int]) -> list[list[int]]:
    out = []
    for s, e in sorted(intervals + [new]):
        if out and s <= out[-1][1]:
            out[-1][1] = max(out[-1][1], e)
        else:
            out.append([s, e])
    return out
`,
      time: "O(n log n)",
      space: "O(n)",
      why: "Reuses Merge Intervals; ignores that the input is already sorted.",
    },
    {
      name: "Optimal",
      idea: ["**One pass in three phases:** before, overlapping, after. Only the overlapping run needs merging."],
      code: `def insert_interval(intervals: list[list[int]], new: list[int]) -> list[list[int]]:
    out = []
    i, n = 0, len(intervals)
    s, e = new
    while i < n and intervals[i][1] < s:
        out.append(intervals[i])
        i += 1
    while i < n and intervals[i][0] <= e:
        s = min(s, intervals[i][0])
        e = max(e, intervals[i][1])
        i += 1
    out.append([s, e])
    out.extend(intervals[i:])
    return out
`,
      time: "O(n)",
      space: "O(n) for the answer",
      why: "Linear, using the sorted order.",
    },
  ],
  vizInput: "[[1, 3], [6, 9]], [2, 5]",
};

export default content;
