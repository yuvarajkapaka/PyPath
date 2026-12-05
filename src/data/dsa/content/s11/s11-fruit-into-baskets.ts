import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s11-fruit-into-baskets",
  story: "Walking along a row of fruit trees with two baskets, each holding only one kind of fruit. You pick one fruit from every tree until you meet a third kind.",
  task: [
    "`fruits[i]` is the type of fruit on tree i. Starting at any tree, you move right picking one fruit per tree; you have two baskets, each for one type. Return the most fruit you can pick, i.e. the longest stretch with **at most two types**.",
  ],
  examples: [
    { input: "fruits = [1, 2, 1]", output: "3", why: "All three." },
    { input: "fruits = [0, 1, 2, 2]", output: "3", why: "[1, 2, 2]: 3." },
    { input: "fruits = [1, 2, 3, 2, 2]", output: "4", why: "[2, 3, 2, 2]: 4." },
  ],
  constraints: ["1 ≤ len(fruits) ≤ 10⁵", "0 ≤ fruits[i] < len(fruits)"],
  starter: `def total_fruit(fruits: list[int]) -> int:
    # Return the longest stretch containing at most two different values.
    pass
`,
  judge: {
    mode: "exact",
    fn: "total_fruit",
    complexity: "O(n)",
    reference: `def total_fruit(fruits: list[int]) -> int:
    count = {}
    left = best = 0
    for right, f in enumerate(fruits):
        count[f] = count.get(f, 0) + 1
        while len(count) > 2:
            g = fruits[left]
            count[g] -= 1
            if count[g] == 0:
                del count[g]
            left += 1
        best = max(best, right - left + 1)
    return best
`,
    tests: [
      { args: "[1, 2, 1]", visible: true, note: "example 1" },
      { args: "[0, 1, 2, 2]", visible: true, note: "example 2" },
      { args: "[1, 2, 3, 2, 2]", visible: true, note: "example 3" },
      { args: "[0]", note: "one tree" },
      { args: "[3, 3, 3, 1, 2, 1, 1, 2, 3, 3, 4]", note: "longer row" },
      { args: "[1, 2, 3, 4, 5]", note: "all different" },
      { args: "[4, 4, 4]", note: "one type" },
      { gen: "args = ([random.choice([7, 9]) for _ in range(10**5)],)", large: true, note: "100,000 trees, two types" },
      { gen: "args = ([random.randint(0, 5) for _ in range(10**5)],)", large: true, note: "100,000 trees, six types" },
    ],
  },
  hints: [
    "It's the longest window with at most 2 distinct values.",
    "Keep a dict of counts for the window. When it holds a third type, shrink from the left until one type's count drops to 0 (delete that key).",
    "count = {}; left = best = 0\nfor right, f in enumerate(fruits):\n    count[f] += 1\n    while len(count) > 2: remove fruits[left]; left += 1\n    best = max(best, right - left + 1)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["From each start, extend until a third type appears."],
      code: `def total_fruit(fruits: list[int]) -> int:
    best = 0
    for i in range(len(fruits)):
        types = set()
        for j in range(i, len(fruits)):
            types.add(fruits[j])
            if len(types) > 2:
                break
            best = max(best, j - i + 1)
    return best
`,
      time: "O(n²)",
      space: "O(1)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Window with a count map.** `len(count)` is the number of types in the window; deleting zero-count keys keeps it accurate."],
      code: `def total_fruit(fruits: list[int]) -> int:
    count = {}
    left = best = 0
    for right, f in enumerate(fruits):
        count[f] = count.get(f, 0) + 1
        while len(count) > 2:
            g = fruits[left]
            count[g] -= 1
            if count[g] == 0:
                del count[g]
            left += 1
        best = max(best, right - left + 1)
    return best
`,
      time: "O(n)",
      space: "O(1) (at most 3 keys)",
      why: "The 'at most k distinct' window with k = 2.",
    },
  ],
  vizInput: "[1, 2, 3, 2, 2]",
};

export default content;
