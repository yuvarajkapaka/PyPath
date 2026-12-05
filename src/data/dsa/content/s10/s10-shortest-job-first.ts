import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s10-shortest-job-first",
  story: "A print shop with several jobs waiting at opening time. Run the quickest first to keep the average wait low.",
  task: [
    "All jobs arrive at time 0 with the given `burst` times, and run one at a time without interruption. Using **shortest job first**, return the **average waiting time**, rounded down to an integer.",
    "A job's waiting time is the total time of the jobs that ran before it.",
  ],
  examples: [
    { input: "burst = [4, 3, 7, 1, 2]", output: "4", why: "Order 1, 2, 3, 4, 7: waits 0, 1, 3, 6, 10. Average 4." },
    { input: "burst = [1, 2, 3, 4]", output: "2", why: "Waits 0, 1, 3, 6: average 2.5, rounded down to 2." },
    { input: "burst = [5]", output: "0", why: "One job never waits." },
  ],
  constraints: ["1 ≤ n ≤ 10⁵", "1 ≤ burst[i] ≤ 10⁵"],
  starter: `def sjf_average_wait(burst: list[int]) -> int:
    # Return floor(average waiting time) when running shortest jobs first.
    pass
`,
  judge: {
    mode: "exact",
    fn: "sjf_average_wait",
    complexity: "O(n log n)",
    reference: `def sjf_average_wait(burst: list[int]) -> int:
    time = total_wait = 0
    for b in sorted(burst):
        total_wait += time
        time += b
    return total_wait // len(burst)
`,
    tests: [
      { args: "[4, 3, 7, 1, 2]", visible: true, note: "example 1" },
      { args: "[1, 2, 3, 4]", visible: true, note: "example 2 – rounds down" },
      { args: "[5]", visible: true, note: "example 3" },
      { args: "[3, 3, 3]", note: "equal jobs" },
      { args: "[10, 1]", note: "big job first in input" },
      { args: "[2, 9, 4, 6]", note: "four jobs" },
      { args: "[100000, 1, 100000]", note: "extremes" },
      { gen: "args = ([random.randint(1, 10**5) for _ in range(10**5)],)", large: true, note: "100,000 jobs" },
    ],
  },
  hints: [
    "Every job waits for all jobs before it. Which order makes those sums small?",
    "Run the shortest first: a short job early delays everyone behind it by only a little. Sort, then add up running start times.",
    "time = total = 0\nfor b in sorted(burst):\n    total += time\n    time += b\nreturn total // n",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["**Sort by burst time.** Swapping any longer job ahead of a shorter one increases the total wait (an exchange argument), so ascending order is optimal."],
      code: `def sjf_average_wait(burst: list[int]) -> int:
    time = total_wait = 0
    for b in sorted(burst):
        total_wait += time
        time += b
    return total_wait // len(burst)
`,
      time: "O(n log n)",
      space: "O(1) besides sorting",
      why: "One sort and one pass.",
    },
  ],
  vizInput: "[4, 3, 7, 1, 2]",
};

export default content;
