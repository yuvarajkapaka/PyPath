import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s05-minimize-max-distance-to-gas-station",
  story: "A highway has petrol stations at fixed kilometre marks. You may build k more. Make the longest stretch without fuel as short as possible.",
  task: [
    "`stations` holds sorted positions on a line. Add `k` new stations anywhere (not necessarily at whole numbers).",
    "Return the smallest possible value of the **largest gap** between neighbouring stations. Answers within 10⁻⁶ are accepted.",
  ],
  examples: [
    { input: "stations = [1, …, 10], k = 9", output: "0.5", why: "Put one in the middle of every gap: 0.5." },
    { input: "stations = [3, 6, 12, 19, 33], k = 3", output: "6.0", why: "Split the 14-gap into 3 pieces and the 7-gap into 2: the longest left is the 6-gap." },
    { input: "stations = [1, 7], k = 2", output: "2.0", why: "Three gaps of 2." },
  ],
  constraints: ["2 ≤ len(stations) ≤ 2000", "0 ≤ stations[i] ≤ 10⁸", "1 ≤ k ≤ 10⁶"],
  starter: `def min_max_gas_dist(stations: list[int], k: int) -> float:
    # Return the smallest achievable largest gap after adding k stations.
    pass
`,
  judge: {
    mode: "float",
    fn: "min_max_gas_dist",
    complexity: "O(n log(range / ε))",
    reference: `import math


def min_max_gas_dist(stations: list[int], k: int) -> float:
    gaps = [b - a for a, b in zip(stations, stations[1:])]

    def needed(limit: float) -> int:
        return sum(math.ceil(g / limit) - 1 for g in gaps)

    lo, hi = 0.0, float(max(gaps))
    for _ in range(100):
        mid = (lo + hi) / 2
        if mid == 0 or needed(mid) > k:
            lo = mid
        else:
            hi = mid
    return hi
`,
    tests: [
      { args: "[1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 9", visible: true, note: "example 1" },
      { args: "[3, 6, 12, 19, 33], 3", visible: true, note: "example 2" },
      { args: "[1, 7], 2", visible: true, note: "example 3" },
      { args: "[0, 10], 1", note: "one new station" },
      { args: "[0, 1, 100], 1", note: "one big gap" },
      { args: "[0, 5, 10], 4", note: "equal gaps" },
      { args: "[0, 100000000], 999999", note: "a long road" },
      { gen: "args = (sorted(random.sample(range(10**8), 2000)), 10**5)", large: true, note: "2000 stations, 100,000 new" },
    ],
  },
  hints: [
    "Guess the largest gap d. How many new stations does each gap need to bring it down to d?",
    "A gap g needs `ceil(g / d) - 1` new stations. The total only goes down as d grows, so binary search d on real numbers (about 100 halvings) for the smallest d needing ≤ k stations.",
    "lo, hi = 0, max(gaps)\nrepeat 100 times:\n    mid = (lo + hi) / 2\n    if sum(ceil(g / mid) - 1) > k: lo = mid\n    else: hi = mid\nreturn hi",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Add stations one at a time, always to the gap whose current piece is longest (scanning every gap each time)."],
      code: `def min_max_gas_dist(stations: list[int], k: int) -> float:
    gaps = [b - a for a, b in zip(stations, stations[1:])]
    parts = [1] * len(gaps)
    for _ in range(k):
        best = max(range(len(gaps)), key=lambda i: gaps[i] / parts[i])
        parts[best] += 1
    return max(g / p for g, p in zip(gaps, parts))
`,
      time: "O(k · n)",
      space: "O(n)",
      mustTLE: true,
    },
    {
      name: "Better",
      idea: ["Same greedy, with a heap of (−piece length, gap) so each step is O(log n)."],
      code: `import heapq


def min_max_gas_dist(stations: list[int], k: int) -> float:
    gaps = [b - a for a, b in zip(stations, stations[1:])]
    parts = [1] * len(gaps)
    heap = [(-g, i) for i, g in enumerate(gaps)]
    heapq.heapify(heap)
    for _ in range(k):
        _, i = heapq.heappop(heap)
        parts[i] += 1
        heapq.heappush(heap, (-gaps[i] / parts[i], i))
    return -heap[0][0]
`,
      time: "O(k log n)",
      space: "O(n)",
      why: "Fine for moderate k, slow when k is a million.",
    },
    {
      name: "Optimal",
      idea: ["**Binary search on a real-valued answer.** Instead of `lo < hi`, run a fixed number of halvings: 100 shrink any range far below 10⁻⁶.", "The station count for a limit is independent of where the stations go: split each gap evenly."],
      code: `import math


def min_max_gas_dist(stations: list[int], k: int) -> float:
    gaps = [b - a for a, b in zip(stations, stations[1:])]

    def needed(limit: float) -> int:
        return sum(math.ceil(g / limit) - 1 for g in gaps)

    lo, hi = 0.0, float(max(gaps))
    for _ in range(100):
        mid = (lo + hi) / 2
        if mid == 0 or needed(mid) > k:
            lo = mid
        else:
            hi = mid
    return hi
`,
      time: "O(n · 100)",
      space: "O(n)",
      why: "Independent of k.",
    },
  ],
  vizInput: "[1, 7], 2",
};

export default content;
