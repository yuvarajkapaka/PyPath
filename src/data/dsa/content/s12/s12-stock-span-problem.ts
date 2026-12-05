import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s12-stock-span-problem",
  story: "A trader's app shows, for each day, how many days in a row (ending today) the price has been at or below today's.",
  task: [
    "For each day i, the **span** is the number of consecutive days ending at day i (including it) whose price is ≤ `prices[i]`. Return the list of spans.",
  ],
  examples: [
    { input: "prices = [100, 80, 60, 70, 60, 75, 85]", output: "[1, 1, 1, 2, 1, 4, 6]", why: "Seven days: [1, 1, 1, 2, 1, 4, 6]." },
    { input: "prices = [10, 20, 30]", output: "[1, 2, 3]", why: "Rising: [1, 2, 3]." },
    { input: "prices = [5, 5, 5]", output: "[1, 2, 3]", why: "Equal counts too: [1, 2, 3]." },
  ],
  constraints: ["1 ≤ n ≤ 10⁵", "1 ≤ prices[i] ≤ 10⁵"],
  starter: `def stock_span(prices: list[int]) -> list[int]:
    # Return each day's span.
    pass
`,
  judge: {
    mode: "exact",
    fn: "stock_span",
    complexity: "O(n)",
    reference: `def stock_span(prices: list[int]) -> list[int]:
    stack = []  # indexes of earlier days with higher prices
    spans = []
    for i, p in enumerate(prices):
        while stack and prices[stack[-1]] <= p:
            stack.pop()
        spans.append(i - (stack[-1] if stack else -1))
        stack.append(i)
    return spans
`,
    tests: [
      { args: "[100, 80, 60, 70, 60, 75, 85]", visible: true, note: "example 1" },
      { args: "[10, 20, 30]", visible: true, note: "example 2 – rising" },
      { args: "[5, 5, 5]", visible: true, note: "example 3 – equal" },
      { args: "[7]", note: "one day" },
      { args: "[30, 20, 10]", note: "falling" },
      { args: "[10, 4, 5, 90, 120, 80]", note: "mixed" },
      { args: "[1, 3, 2, 4]", note: "zigzag" },
      { gen: "args = (list(range(1, 10**5 + 1)),)", large: true, note: "100,000 rising prices" },
      { gen: "args = ([random.randint(1, 10**5) for _ in range(10**5)],)", large: true, note: "100,000 random prices" },
    ],
  },
  hints: [
    "The span reaches back to the previous day with a **higher** price.",
    "That's a 'previous greater element' search: keep a stack of indexes with decreasing prices; pop while the top's price ≤ today's; the new top is the blocking day.",
    "for i, p in enumerate(prices):\n    while stack and prices[stack[-1]] <= p: stack.pop()\n    span = i - (stack[-1] if stack else -1)\n    stack.append(i)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["For each day, walk backwards while prices are ≤ today's."],
      code: `def stock_span(prices: list[int]) -> list[int]:
    spans = []
    for i, p in enumerate(prices):
        j = i
        while j >= 0 and prices[j] <= p:
            j -= 1
        spans.append(i - j)
    return spans
`,
      time: "O(n²)",
      space: "O(1) besides the answer",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Previous greater element with a monotonic stack.** Popped days are covered by today's span forever, so they're never needed again."],
      code: `def stock_span(prices: list[int]) -> list[int]:
    stack = []  # indexes of earlier days with higher prices
    spans = []
    for i, p in enumerate(prices):
        while stack and prices[stack[-1]] <= p:
            stack.pop()
        spans.append(i - (stack[-1] if stack else -1))
        stack.append(i)
    return spans
`,
      time: "O(n)",
      space: "O(n)",
      why: "Each day is pushed and popped once.",
    },
  ],
  vizInput: "[100, 80, 60, 70, 60, 75, 85]",
};

export default content;
