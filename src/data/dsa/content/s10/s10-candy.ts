import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s10-candy",
  story: "A teacher hands out sweets in a row of children: anyone with a higher score than a neighbour must get more than that neighbour.",
  task: [
    "Each child gets at least one candy, and a child with a **higher rating** than an adjacent child gets **more** candies than that neighbour. Return the minimum total number of candies.",
  ],
  examples: [
    { input: "ratings = [1, 0, 2]", output: "5", why: "2, 1, 2: total 5." },
    { input: "ratings = [1, 2, 2]", output: "4", why: "1, 2, 1: equal neighbours have no rule. Total 4." },
    { input: "ratings = [5]", output: "1", why: "1." },
  ],
  constraints: ["1 ≤ n ≤ 10⁵", "0 ≤ ratings[i] ≤ 2 × 10⁴"],
  starter: `def candy(ratings: list[int]) -> int:
    # Return the fewest candies that satisfy both rules.
    pass
`,
  judge: {
    mode: "exact",
    fn: "candy",
    complexity: "O(n)",
    reference: `def candy(ratings: list[int]) -> int:
    n = len(ratings)
    give = [1] * n
    for i in range(1, n):
        if ratings[i] > ratings[i - 1]:
            give[i] = give[i - 1] + 1
    for i in range(n - 2, -1, -1):
        if ratings[i] > ratings[i + 1]:
            give[i] = max(give[i], give[i + 1] + 1)
    return sum(give)
`,
    tests: [
      { args: "[1, 0, 2]", visible: true, note: "example 1" },
      { args: "[1, 2, 2]", visible: true, note: "example 2 – equal neighbours" },
      { args: "[5]", visible: true, note: "example 3" },
      { args: "[1, 2, 3, 4]", note: "rising" },
      { args: "[4, 3, 2, 1]", note: "falling" },
      { args: "[1, 3, 2, 2, 1]", note: "peak then plateau" },
      { args: "[1, 2, 87, 87, 87, 2, 1]", note: "mountain with a flat top" },
      { args: "[2, 2, 2]", note: "all equal" },
      { gen: "args = ([random.randint(0, 20000) for _ in range(10**5)],)", large: true, note: "100,000 children" },
      { gen: "args = (list(range(10**5, 0, -1)),)", large: true, note: "100,000 falling ratings" },
    ],
  },
  hints: [
    "Look at each side's rule separately: left neighbours, then right neighbours.",
    "Pass left to right: if a child beats the left neighbour, give one more than them. Pass right to left: if a child beats the right neighbour, make sure they have more than them (take the max). Sum.",
    "give = [1] * n\nleft to right: if r[i] > r[i-1]: give[i] = give[i-1] + 1\nright to left: if r[i] > r[i+1]: give[i] = max(give[i], give[i+1] + 1)\nreturn sum(give)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Start everyone at 1 and keep fixing any violated neighbour pair until nothing changes."],
      code: `def candy(ratings: list[int]) -> int:
    n = len(ratings)
    give = [1] * n
    changed = True
    while changed:
        changed = False
        for i in range(n):
            if i > 0 and ratings[i] > ratings[i - 1] and give[i] <= give[i - 1]:
                give[i] = give[i - 1] + 1
                changed = True
            if i < n - 1 and ratings[i] > ratings[i + 1] and give[i] <= give[i + 1]:
                give[i] = give[i + 1] + 1
                changed = True
    return sum(give)
`,
      time: "O(n²)",
      space: "O(n)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Two passes.** The left pass satisfies every 'beats the left neighbour' rule with the fewest candies, the right pass does the same for right neighbours, and taking the max keeps both."],
      code: `def candy(ratings: list[int]) -> int:
    n = len(ratings)
    give = [1] * n
    for i in range(1, n):
        if ratings[i] > ratings[i - 1]:
            give[i] = give[i - 1] + 1
    for i in range(n - 2, -1, -1):
        if ratings[i] > ratings[i + 1]:
            give[i] = max(give[i], give[i + 1] + 1)
    return sum(give)
`,
      time: "O(n)",
      space: "O(n)",
      why: "A neat greedy that needs exactly two sweeps. (A one-pass 'slope' version gets O(1) memory.)",
    },
  ],
  vizInput: "[1, 0, 2]",
};

export default content;
