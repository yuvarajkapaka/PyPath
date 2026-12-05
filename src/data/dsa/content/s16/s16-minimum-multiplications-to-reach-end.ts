import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s16-minimum-multiplications-to-reach-end",
  story: "A lock whose display shows a number; each button multiplies it by a fixed value (keeping only the last five digits). Reach the unlock code in as few presses as possible.",
  task: [
    "Start with `start`. One step multiplies the current number by any value in `arr` and takes the result **mod 100000**. Return the fewest steps to reach `end`, or `-1` if impossible.",
  ],
  examples: [
    { input: "arr = [2, 5, 7], start = 3, end = 30", output: "2", why: "3 × 2 = 6, 6 × 5 = 30: 2 steps." },
    { input: "arr = [3, 4, 65], start = 7, end = 66175", output: "4", why: "7 → 21 → 84 → 5460 → … 4 steps." },
    { input: "arr = [2], start = 5, end = 5", output: "0", why: "Already there: 0." },
  ],
  constraints: ["1 ≤ len(arr) ≤ 10", "1 ≤ arr[i] ≤ 10⁵", "0 ≤ start, end < 10⁵"],
  starter: `def minimum_multiplications(arr: list[int], start: int, end: int) -> int:
    # Return the fewest steps from start to end, or -1.
    pass
`,
  judge: {
    mode: "exact",
    fn: "minimum_multiplications",
    complexity: "O(10⁵ · len(arr))",
    reference: `def minimum_multiplications(arr: list[int], start: int, end: int) -> int:
    from collections import deque

    MOD = 100000
    dist = [-1] * MOD
    dist[start] = 0
    queue = deque([start])
    while queue:
        x = queue.popleft()
        if x == end:
            return dist[x]
        for a in arr:
            y = x * a % MOD
            if dist[y] == -1:
                dist[y] = dist[x] + 1
                queue.append(y)
    return -1
`,
    tests: [
      { args: "[2, 5, 7], 3, 30", visible: true, note: "example 1" },
      { args: "[3, 4, 65], 7, 66175", visible: true, note: "example 2" },
      { args: "[2], 5, 5", visible: true, note: "example 3" },
      { args: "[2], 1, 3", note: "unreachable" },
      { args: "[10], 1, 0", note: "wrap to zero" },
      { args: "[1], 4, 5", note: "multiplying by 1 is stuck" },
      { args: "[99999], 1, 99999", note: "one press" },
      { gen: "args = ([random.randint(2, 10**5) for _ in range(10)], 1, random.randint(0, 99999))", large: true, note: "ten random buttons" },
      { gen: "args = ([3], 1, 2)", large: true, note: "a long cycle with one button" },
    ],
  },
  hints: [
    "There are only 100,000 possible display values. Think of each value as a node.",
    "Each button press is an edge of cost 1, so BFS from `start` finds the fewest presses. Remember visited values.",
    "dist = [-1] * 100000; dist[start] = 0\nBFS: for a in arr: y = x * a % 100000; if unseen: dist[y] = dist[x] + 1",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["**BFS over the 100,000 states.** The sheet frames it as Dijkstra; with all steps costing 1, BFS is the same thing without a heap."],
      code: `def minimum_multiplications(arr: list[int], start: int, end: int) -> int:
    from collections import deque

    MOD = 100000
    dist = [-1] * MOD
    dist[start] = 0
    queue = deque([start])
    while queue:
        x = queue.popleft()
        if x == end:
            return dist[x]
        for a in arr:
            y = x * a % MOD
            if dist[y] == -1:
                dist[y] = dist[x] + 1
                queue.append(y)
    return -1
`,
      time: "O(10⁵ · len(arr))",
      space: "O(10⁵)",
      why: "Model 'states' as graph nodes.",
    },
  ],
  vizInput: "[2, 5, 7], 3, 30",
};

export default content;
