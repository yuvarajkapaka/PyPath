import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s15-minimum-cost-to-connect-sticks",
  story: "Welding metal rods into one long rod. Each weld costs the total length of the two rods joined. Weld in the cheapest order.",
  task: [
    "Joining two sticks of lengths x and y costs x + y and gives one stick of length x + y. Return the least total cost to join all the sticks in `sticks` into one.",
  ],
  examples: [
    { input: "sticks = [2, 4, 3]", output: "14", why: "2 + 3 = 5 (cost 5), then 5 + 4 = 9 (cost 9). Total 14." },
    { input: "sticks = [1, 8, 3, 5]", output: "30", why: "1 + 3 = 4, 4 + 5 = 9, 9 + 8 = 17: total 30." },
    { input: "sticks = [5]", output: "0", why: "Nothing to join." },
  ],
  constraints: ["1 ≤ n ≤ 10⁵", "1 ≤ sticks[i] ≤ 10⁴"],
  starter: `def connect_sticks(sticks: list[int]) -> int:
    # Return the least total cost to join all sticks.
    pass
`,
  judge: {
    mode: "exact",
    fn: "connect_sticks",
    complexity: "O(n log n)",
    reference: `def connect_sticks(sticks: list[int]) -> int:
    heap = list(sticks)
    heapq.heapify(heap)
    cost = 0
    while len(heap) > 1:
        a = heapq.heappop(heap)  # always join the two shortest
        b = heapq.heappop(heap)
        cost += a + b
        heapq.heappush(heap, a + b)
    return cost
`,
    tests: [
      { args: "[2, 4, 3]", visible: true, note: "example 1" },
      { args: "[1, 8, 3, 5]", visible: true, note: "example 2" },
      { args: "[5]", visible: true, note: "example 3 – one stick" },
      { args: "[1, 1]", note: "two sticks" },
      { args: "[3, 3, 3, 3]", note: "all equal" },
      { args: "[10, 1, 1, 1]", note: "one long stick" },
      { args: "[1, 2, 3, 4, 5]", note: "five sticks" },
      { args: "[10000, 10000, 1]", note: "big lengths" },
      { gen: "args = ([random.randint(1, 10**4) for _ in range(10**5)],)", large: true, note: "100,000 sticks" },
      { gen: "args = ([1] * 10**5,)", large: true, note: "100,000 sticks of length 1" },
    ],
  },
  hints: [
    "Every stick's length is paid once for each weld it's part of. Which sticks should be part of the most welds?",
    "Short sticks should be welded early (and so paid many times); long sticks late. Greedy: always join the two shortest sticks, then put the result back. A min-heap does this in O(log n) per step.",
    "heapify(sticks)\nwhile more than one:\n    a, b = pop two smallest\n    cost += a + b\n    push a + b\nreturn cost",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Sort the list again after every weld and join the two shortest."],
      code: `def connect_sticks(sticks: list[int]) -> int:
    sticks = list(sticks)
    cost = 0
    while len(sticks) > 1:
        sticks.sort()
        a = sticks.pop(0)
        b = sticks.pop(0)
        cost += a + b
        sticks.append(a + b)
    return cost
`,
      time: "O(n² log n)",
      space: "O(n)",
      why: "Right greedy choice, slow way of finding the two shortest.",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Min-heap greedy (Huffman coding).** The two shortest sticks are always joined first."],
      code: `def connect_sticks(sticks: list[int]) -> int:
    heap = list(sticks)
    heapq.heapify(heap)
    cost = 0
    while len(heap) > 1:
        a = heapq.heappop(heap)  # always join the two shortest
        b = heapq.heappop(heap)
        cost += a + b
        heapq.heappush(heap, a + b)
    return cost
`,
      time: "O(n log n)",
      space: "O(n)",
      why: "The same algorithm builds Huffman codes for compression.",
    },
  ],
  vizInput: "[1, 8, 3, 5]",
};

export default content;
