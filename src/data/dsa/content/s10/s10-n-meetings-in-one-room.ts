import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s10-n-meetings-in-one-room",
  story: "One meeting room and a day full of requests. Fit in as many meetings as possible.",
  task: [
    "Meeting i runs from `start[i]` to `end[i]`. A meeting can start only **strictly after** the previous one ends. Return the maximum number of meetings that fit in one room.",
  ],
  examples: [
    { input: "start = [1, 3, 0, 5, 8, 5], end = [2, 4, 6, 7, 9, 9]", output: "4", why: "Meetings (1,2), (3,4), (5,7), (8,9): 4." },
    { input: "start = [10, 12, 20], end = [20, 25, 30]", output: "1", why: "Every pair clashes ((20, 30) starts the minute (10, 20) ends, which isn't allowed): 1." },
    { input: "start = [1], end = [5]", output: "1", why: "One meeting: 1." },
  ],
  constraints: ["1 ≤ n ≤ 10⁵", "0 ≤ start[i] < end[i] ≤ 10⁹"],
  starter: `def max_meetings(start: list[int], end: list[int]) -> int:
    # Return the most non-overlapping meetings.
    pass
`,
  judge: {
    mode: "exact",
    fn: "max_meetings",
    complexity: "O(n log n)",
    reference: `def max_meetings(start: list[int], end: list[int]) -> int:
    count = 0
    last_end = -1
    for e, s in sorted(zip(end, start)):
        if s > last_end:
            count += 1
            last_end = e
    return count
`,
    tests: [
      { args: "[1, 3, 0, 5, 8, 5], [2, 4, 6, 7, 9, 9]", visible: true, note: "example 1" },
      { args: "[10, 12, 20], [20, 25, 30]", visible: true, note: "example 2 – touching isn't allowed" },
      { args: "[1], [5]", visible: true, note: "example 3" },
      { args: "[1, 2, 3], [10, 3, 4]", note: "a long meeting blocks others" },
      { args: "[1, 1, 1], [2, 2, 2]", note: "identical meetings" },
      { args: "[0, 5, 10], [4, 9, 14]", note: "back to back with gaps" },
      { args: "[1, 3], [2, 4]", note: "two fit" },
      { gen: "n = 10**5\ns = [random.randint(0, 10**9 - 1) for _ in range(n)]\nargs = (s, [x + random.randint(1, 10**5) for x in s])", large: true, note: "100,000 meetings" },
    ],
  },
  hints: [
    "Which meeting should go first to leave the most room for others?",
    "The one that **ends earliest**. Sort by end time; take a meeting whenever it starts after the last chosen one ended.",
    "count = 0; last_end = -1\nfor (end, start) sorted by end:\n    if start > last_end: count += 1; last_end = end\nreturn count",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Repeatedly pick, among the meetings that start after the last chosen end, the one that ends first (scanning all of them each time)."],
      code: `def max_meetings(start: list[int], end: list[int]) -> int:
    count, last_end = 0, -1
    while True:
        best = None
        for s, e in zip(start, end):
            if s > last_end and (best is None or e < best):
                best = e
        if best is None:
            return count
        count += 1
        last_end = best
`,
      time: "O(n²)",
      space: "O(1)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Earliest finish first.** Swapping any chosen meeting for one that ends earlier never reduces what fits afterwards, so taking the earliest-ending compatible meeting is always safe."],
      code: `def max_meetings(start: list[int], end: list[int]) -> int:
    count = 0
    last_end = -1
    for e, s in sorted(zip(end, start)):
        if s > last_end:
            count += 1
            last_end = e
    return count
`,
      time: "O(n log n)",
      space: "O(n)",
      why: "The classic activity-selection greedy.",
    },
  ],
  vizInput: "[1, 3, 0, 5, 8, 5], [2, 4, 6, 7, 9, 9]",
};

export default content;
