import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s17-ninjas-training",
  story: "An athlete's n-day training plan: each day they do one of three activities, each with a different score that day, but never the same activity two days in a row.",
  task: [
    "`points[d] = [a, b, c]` are the scores for the three activities on day d. Return the maximum total score if no activity is repeated on two consecutive days.",
  ],
  examples: [
    { input: "points = [[1, 2, 5], [3, 1, 1], [3, 3, 3]]", output: "11", why: "5 + 3 + 3 = 11." },
    { input: "points = [[10, 40, 70], [20, 50, 80], [30, 60, 90]]", output: "210", why: "70 + 50 + 90 = 210." },
    { input: "points = [[4, 9, 2]]", output: "9", why: "One day: 9." },
  ],
  constraints: ["1 ≤ n ≤ 10⁵", "0 ≤ points ≤ 100"],
  starter: `def ninja_training(points: list[list[int]]) -> int:
    # Return the best total score.
    pass
`,
  judge: {
    mode: "exact",
    fn: "ninja_training",
    complexity: "O(n)",
    reference: `def ninja_training(points: list[list[int]]) -> int:
    best = [0, 0, 0]  # best total so far ending with activity 0, 1, 2
    for day in points:
        best = [day[a] + max(best[b] for b in range(3) if b != a) for a in range(3)]
    return max(best)
`,
    tests: [
      { args: "[[1, 2, 5], [3, 1, 1], [3, 3, 3]]", visible: true, note: "example 1" },
      { args: "[[10, 40, 70], [20, 50, 80], [30, 60, 90]]", visible: true, note: "example 2" },
      { args: "[[4, 9, 2]]", visible: true, note: "example 3" },
      { args: "[[5, 5, 5], [5, 5, 5]]", note: "ties" },
      { args: "[[1, 100, 1], [1, 100, 1], [1, 100, 1]]", note: "can't repeat the best" },
      { args: "[[0, 0, 0], [0, 0, 0]]", note: "all zero" },
      { args: "[[2, 1, 3], [3, 4, 6], [10, 1, 6], [8, 3, 7]]", note: "four days" },
      { gen: "args = ([[random.randint(0, 100) for _ in range(3)] for _ in range(10**5)],)", large: true, note: "100,000 days" },
      { gen: "args = ([[random.randint(0, 100) for _ in range(3)] for _ in range(20)],)", large: true, note: "20 days (too many plans)" },
    ],
  },
  hints: [
    "To decide today, you need to know which activity you did yesterday.",
    "State: (day, last activity). For each day keep the best total ending with each of the three activities; today's best for activity a adds today's score to the best of the other two from yesterday.",
    "best = [0, 0, 0]\nfor day: best = [day[a] + max(best[b] for b != a) for a in 0..2]\nreturn max(best)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Try every valid plan."],
      code: `def ninja_training(points: list[list[int]]) -> int:
    best = 0
    stack = [(0, -1, 0)]  # day, last activity, total
    while stack:
        d, last, total = stack.pop()
        if d == len(points):
            best = max(best, total)
            continue
        for a in range(3):
            if a != last:
                stack.append((d + 1, a, total + points[d][a]))
    return best
`,
      time: "O(3 · 2ⁿ)",
      space: "O(n)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**DP over (day, last activity).** Only yesterday's three values are needed."],
      code: `def ninja_training(points: list[list[int]]) -> int:
    best = [0, 0, 0]  # best total so far ending with activity 0, 1, 2
    for day in points:
        best = [day[a] + max(best[b] for b in range(3) if b != a) for a in range(3)]
    return max(best)
`,
      time: "O(n)",
      space: "O(1)",
      why: "Adding 'what did I do last' to the state removes the conflict.",
    },
  ],
  vizInput: "[[1, 2, 5], [3, 1, 1], [3, 3, 3]]",
};

export default content;
