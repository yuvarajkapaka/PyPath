import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s10-job-sequencing-problem",
  story: "A freelancer with one-day jobs, each with a deadline and a fee. Pick and schedule jobs to earn the most.",
  task: [
    "Each job takes one unit of time and must finish by its `deadline` (the day it's done must be ≤ the deadline). Only one job runs per day, starting from day 1.",
    "Return `[number of jobs done, total profit]` for a schedule that maximises the profit.",
  ],
  examples: [
    { input: "deadlines = [4, 1, 1, 1], profits = [20, 10, 40, 30]", output: "[2, 60]", why: "Do the 40 on day 1 and the 20 by day 4: [2, 60]." },
    { input: "deadlines = [2, 1, 2, 1, 1], profits = [100, 19, 27, 25, 15]", output: "[2, 127]", why: "100 and 27 on days 1–2: [2, 127]." },
    { input: "deadlines = [1], profits = [5]", output: "[1, 5]", why: "One job: [1, 5]." },
  ],
  constraints: ["1 ≤ n ≤ 10⁵", "1 ≤ deadline ≤ n", "1 ≤ profit ≤ 500"],
  starter: `def job_sequencing(deadlines: list[int], profits: list[int]) -> list[int]:
    # Return [jobs done, max profit].
    pass
`,
  judge: {
    mode: "exact",
    fn: "job_sequencing",
    complexity: "O(n log n)",
    reference: `def job_sequencing(deadlines: list[int], profits: list[int]) -> list[int]:
    jobs = sorted(zip(profits, deadlines), reverse=True)
    parent = list(range(max(deadlines) + 1))  # parent[d]: latest free day <= d (0 = none)

    def find(d: int) -> int:
        root = d
        while parent[root] != root:
            root = parent[root]
        while parent[d] != root:
            parent[d], d = root, parent[d]
        return root

    count = total = 0
    for p, d in jobs:
        day = find(d)
        if day > 0:
            parent[day] = day - 1
            count += 1
            total += p
    return [count, total]
`,
    tests: [
      { args: "[4, 1, 1, 1], [20, 10, 40, 30]", visible: true, note: "example 1" },
      { args: "[2, 1, 2, 1, 1], [100, 19, 27, 25, 15]", visible: true, note: "example 2" },
      { args: "[1], [5]", visible: true, note: "example 3" },
      { args: "[1, 1, 1], [5, 9, 7]", note: "same deadline" },
      { args: "[3, 3, 3], [1, 2, 3]", note: "all fit" },
      { args: "[2, 2, 1, 3], [10, 20, 30, 40]", note: "mixed" },
      { args: "[5, 5, 5, 5, 5, 5], [1, 2, 3, 4, 5, 6]", note: "one job too many" },
      { gen: "n = 10**5\nargs = ([random.randint(1, n) for _ in range(n)], [random.randint(1, 500) for _ in range(n)])", large: true, note: "100,000 jobs" },
      { gen: "n = 10**5\nargs = ([n] * n, [random.randint(1, 500) for _ in range(n)])", large: true, note: "100,000 jobs, all due at the end" },
    ],
  },
  hints: [
    "Which job should you consider first? The most profitable one.",
    "Sort by profit, highest first. Put each job on the **latest** free day on or before its deadline, leaving earlier days for jobs with tighter deadlines. Skip it if no day is free.",
    "sort jobs by profit descending\nfor each job: find the latest free day <= deadline\n    if found: take it, count += 1, total += profit\n(a disjoint-set 'next free day' makes the search fast)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Greedy by profit, scanning backwards from the deadline for a free day."],
      code: `def job_sequencing(deadlines: list[int], profits: list[int]) -> list[int]:
    jobs = sorted(zip(profits, deadlines), reverse=True)
    taken = [False] * (max(deadlines) + 1)
    count = total = 0
    for p, d in jobs:
        for day in range(d, 0, -1):
            if not taken[day]:
                taken[day] = True
                count += 1
                total += p
                break
    return [count, total]
`,
      time: "O(n · max deadline)",
      space: "O(max deadline)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Same greedy, with a disjoint-set 'latest free day' lookup.** `parent[d]` jumps straight to the latest free day ≤ d; once a day is used it links to the day before, and path compression keeps the jumps short."],
      code: `def job_sequencing(deadlines: list[int], profits: list[int]) -> list[int]:
    jobs = sorted(zip(profits, deadlines), reverse=True)
    parent = list(range(max(deadlines) + 1))  # parent[d]: latest free day <= d (0 = none)

    def find(d: int) -> int:
        root = d
        while parent[root] != root:
            root = parent[root]
        while parent[d] != root:
            parent[d], d = root, parent[d]
        return root

    count = total = 0
    for p, d in jobs:
        day = find(d)
        if day > 0:
            parent[day] = day - 1
            count += 1
            total += p
    return [count, total]
`,
      time: "O(n log n)",
      space: "O(n)",
      why: "The scan for a free day becomes almost O(1).",
    },
  ],
  vizInput: "[4, 1, 1, 1], [20, 10, 40, 30]",
};

export default content;
