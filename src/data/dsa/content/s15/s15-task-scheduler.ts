import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s15-task-scheduler",
  story: "A printer must cool down for n ticks before printing the same kind of job again. How long does the whole queue take?",
  task: [
    "`tasks` lists jobs by letter. Each job takes one unit of time, and the **same** letter must be at least `n` units apart. The CPU can stay idle.",
    "Return the least number of units needed to finish every job.",
  ],
  examples: [
    { input: "tasks = [\"A\", \"A\", \"A\", \"B\", \"B\", \"B\"], n = 2", output: "8", why: "A B idle A B idle A B: 8 units." },
    { input: "tasks = [\"A\", \"C\", \"A\", \"B\", \"D\", \"B\"], n = 1", output: "6", why: "A B A B C D: no idling needed, 6 units." },
    { input: "tasks = [\"A\", \"A\", \"A\", \"B\", \"B\", \"B\"], n = 3", output: "10", why: "A B idle idle A B idle idle A B: 10 units." },
  ],
  constraints: ["1 ≤ len(tasks) ≤ 10⁵", "tasks are capital letters", "0 ≤ n ≤ 100"],
  starter: `def least_interval(tasks: list[str], n: int) -> int:
    # Return the least time to run all tasks with cooldown n.
    pass
`,
  judge: {
    mode: "exact",
    fn: "least_interval",
    complexity: "O(len(tasks))",
    reference: `def least_interval(tasks: list[str], n: int) -> int:
    counts = Counter(tasks).values()
    top = max(counts)
    tied = sum(1 for c in counts if c == top)  # letters that share the highest count
    # (top - 1) full rounds of n + 1 slots, then one last round with the tied letters
    return max(len(tasks), (top - 1) * (n + 1) + tied)
`,
    tests: [
      { args: "[\"A\", \"A\", \"A\", \"B\", \"B\", \"B\"], 2", visible: true, note: "example 1" },
      { args: "[\"A\", \"C\", \"A\", \"B\", \"D\", \"B\"], 1", visible: true, note: "example 2" },
      { args: "[\"A\", \"A\", \"A\", \"B\", \"B\", \"B\"], 3", visible: true, note: "example 3" },
      { args: "[\"A\"], 5", note: "one task" },
      { args: "[\"A\", \"A\", \"A\"], 0", note: "no cooldown" },
      { args: "[\"A\", \"A\", \"A\", \"A\", \"B\", \"C\", \"D\"], 2", note: "one dominant letter" },
      { args: "list(\"ABCDEFG\"), 3", note: "all different" },
      { args: "[\"A\"] * 6 + list(\"BCDEFG\"), 2", note: "idle slots filled by others" },
      { gen: "args = ([random.choice(\"ABCDEFGHIJKLMNOPQRSTUVWXYZ\") for _ in range(10**5)], 50)", large: true, note: "100,000 random tasks" },
      { gen: "args = ([\"A\"] * (10**5 - 3) + [\"B\", \"C\", \"D\"], 100)", large: true, note: "100,000 tasks, almost all A" },
    ],
  },
  hints: [
    "The most frequent letter decides the shape of the schedule. Why?",
    "Run it greedily with a max-heap: in each round of n + 1 slots, run the most frequent remaining letters. Or count directly: with the top letter appearing `top` times, there are `top − 1` full blocks of n + 1 slots plus a last block with every letter tied for the top. If there are more tasks than that, no idling is needed.",
    "top = highest count; tied = letters with that count\nreturn max(len(tasks), (top - 1) * (n + 1) + tied)",
  ],
  approaches: [
    {
      name: "Better",
      idea: ["**Simulate with a max-heap.** Each round, run up to n + 1 different letters with the most jobs left, then push back the ones still unfinished."],
      code: `def least_interval(tasks: list[str], n: int) -> int:
    heap = [-c for c in Counter(tasks).values()]
    heapq.heapify(heap)
    time = 0
    while heap:
        done_this_round = []
        for _ in range(n + 1):
            if heap:
                done_this_round.append(heapq.heappop(heap) + 1)
        for c in done_this_round:
            if c < 0:
                heapq.heappush(heap, c)
        time += n + 1 if heap else len(done_this_round)
    return time
`,
      time: "O(len(tasks) · log 26)",
      space: "O(26)",
      why: "Shows the greedy choice step by step.",
    },
    {
      name: "Optimal",
      idea: ["**Count the frame.** `(top − 1) · (n + 1) + tied` slots, or just the number of tasks if the frame overflows."],
      code: `def least_interval(tasks: list[str], n: int) -> int:
    counts = Counter(tasks).values()
    top = max(counts)
    tied = sum(1 for c in counts if c == top)  # letters that share the highest count
    # (top - 1) full rounds of n + 1 slots, then one last round with the tied letters
    return max(len(tasks), (top - 1) * (n + 1) + tied)
`,
      time: "O(len(tasks))",
      space: "O(26)",
      why: "The heap simulation proves why the formula works.",
    },
  ],
  vizInput: "[\"A\", \"A\", \"A\", \"B\", \"B\", \"B\"], 2",
};

export default content;
