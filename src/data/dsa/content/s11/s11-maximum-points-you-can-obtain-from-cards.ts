import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s11-maximum-points-you-can-obtain-from-cards",
  story: "A row of cards face up. You may take exactly k of them, but only from either end of the row.",
  task: [
    "Take exactly `k` cards, each from the **left or right end** of the row. Return the maximum total points you can collect.",
  ],
  examples: [
    { input: "cards = [1, 2, 3, 4, 5, 6, 1], k = 3", output: "12", why: "Take 1, 6, 5 from the right: 12." },
    { input: "cards = [2, 2, 2], k = 2", output: "4", why: "Any two: 4." },
    { input: "k = all cards", output: "55", why: "Everything: 55." },
  ],
  constraints: ["1 ≤ k ≤ len(cards) ≤ 10⁵", "1 ≤ cards[i] ≤ 10⁴"],
  starter: `def max_score(cards: list[int], k: int) -> int:
    # Return the best sum of k cards taken from the two ends.
    pass
`,
  judge: {
    mode: "exact",
    fn: "max_score",
    complexity: "O(k)",
    reference: `def max_score(cards: list[int], k: int) -> int:
    total = sum(cards[:k])
    best = total
    for i in range(1, k + 1):
        total += cards[-i] - cards[k - i]
        best = max(best, total)
    return best
`,
    tests: [
      { args: "[1, 2, 3, 4, 5, 6, 1], 3", visible: true, note: "example 1" },
      { args: "[2, 2, 2], 2", visible: true, note: "example 2" },
      { args: "[9, 7, 7, 9, 7, 7, 9], 7", visible: true, note: "example 3 – take all" },
      { args: "[1, 1000, 1], 1", note: "only one card" },
      { args: "[1, 79, 80, 1, 1, 1, 200, 1], 3", note: "mix of both ends" },
      { args: "[100, 40, 17, 9, 73, 75], 3", note: "mostly right" },
      { args: "[5], 1", note: "one card" },
      { gen: "args = ([random.randint(1, 10**4) for _ in range(10**5)], 10**5 // 2)", large: true, note: "100,000 cards, k = 50,000" },
      { gen: "args = ([random.randint(1, 10**4) for _ in range(10**5)], 10**5)", large: true, note: "take all 100,000" },
    ],
  },
  hints: [
    "You take some number `i` from the left and `k − i` from the right. Try every `i`.",
    "Start with all k from the left. Then, one at a time, give back the innermost left card and take the next card from the right: the total changes by one subtraction and one addition.",
    "total = sum(cards[:k]); best = total\nfor i in 1..k:\n    total += cards[-i] - cards[k - i]\n    best = max(best, total)\nreturn best",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["For every split `i`, add up the first `i` cards and the last `k − i` cards from scratch."],
      code: `def max_score(cards: list[int], k: int) -> int:
    n = len(cards)
    best = 0
    for i in range(k + 1):
        best = max(best, sum(cards[:i]) + sum(cards[n - (k - i):]))
    return best
`,
      time: "O(k · n)",
      space: "O(1)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Slide the split.** Moving one card from the left part to the right part changes the total by `cards[-i] − cards[k − i]`. (Equivalently: the cards you *don't* take form a window of n − k in the middle; minimise its sum.)"],
      code: `def max_score(cards: list[int], k: int) -> int:
    total = sum(cards[:k])
    best = total
    for i in range(1, k + 1):
        total += cards[-i] - cards[k - i]
        best = max(best, total)
    return best
`,
      time: "O(k)",
      space: "O(1)",
      why: "Each split is computed from the previous one in O(1).",
    },
  ],
  vizInput: "[1, 2, 3, 4, 5, 6, 1], 3",
};

export default content;
