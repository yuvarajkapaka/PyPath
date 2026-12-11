import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s15-hand-of-straights",
  story: "A card game where your whole hand must be laid down as runs of the same length, like 3-4-5 and 7-8-9.",
  task: [
    "Can the cards in `hand` be split into groups of exactly `group_size` **consecutive** values each? Every card must be used once. Return True or False.",
  ],
  examples: [
    { input: "hand = [1, 2, 3, 6, 2, 3, 4, 7, 8], group_size = 3", output: "True", why: "1-2-3, 2-3-4, 6-7-8." },
    { input: "hand = [1, 2, 3, 4, 5], group_size = 4", output: "False", why: "5 cards don't split into groups of 4." },
    { input: "hand = [1, 2, 4, 5], group_size = 2", output: "True", why: "1-2 and 4-5." },
  ],
  constraints: ["1 ≤ len(hand) ≤ 10⁵", "0 ≤ hand[i] ≤ 10⁹", "1 ≤ group_size ≤ len(hand)"],
  starter: `def is_n_straight_hand(hand: list[int], group_size: int) -> bool:
    # Return True if hand splits into runs of group_size consecutive cards.
    pass
`,
  judge: {
    mode: "exact",
    fn: "is_n_straight_hand",
    complexity: "O(n log n)",
    reference: `def is_n_straight_hand(hand: list[int], group_size: int) -> bool:
    if len(hand) % group_size:
        return False
    count = Counter(hand)
    heap = list(count)  # distinct values
    heapq.heapify(heap)
    while heap:
        start = heap[0]  # the smallest card left must start a run
        for v in range(start, start + group_size):
            if count[v] == 0:
                return False
            count[v] -= 1
            if count[v] == 0:
                if v != heap[0]:  # a value emptied before smaller ones: a gap is left behind
                    return False
                heapq.heappop(heap)
    return True
`,
    tests: [
      { args: "[1, 2, 3, 6, 2, 3, 4, 7, 8], 3", visible: true, note: "example 1" },
      { args: "[1, 2, 3, 4, 5], 4", visible: true, note: "example 2 – wrong size" },
      { args: "[1, 2, 4, 5], 2", visible: true, note: "example 3" },
      { args: "[5], 1", note: "groups of one" },
      { args: "[1, 1, 2, 2, 3, 3], 3", note: "two identical runs" },
      { args: "[1, 2, 3, 3, 4, 5], 3", note: "a run starting in the middle" },
      { args: "[1, 1, 2, 3], 2", note: "a gap" },
      { args: "[8, 10, 12], 3", note: "not consecutive" },
      { args: "[2, 1], 2", note: "unsorted" },
      { gen: "vals = [s + d for s in range(0, 3 * 10**4, 3) for d in range(3)] * 3\nrandom.shuffle(vals)\nargs = (vals, 3)", large: true, note: "90,000 cards that do split" },
      { gen: "vals = list(range(10**5 - 1)) + [10**9]\nrandom.shuffle(vals)\nargs = (vals, 4)", large: true, note: "100,000 cards that don't" },
    ],
  },
  hints: [
    "Look at the smallest card. Which run must it belong to?",
    "The smallest card left must start a run, so that run is fixed: smallest, smallest + 1, …. Take those cards (counts in a dictionary) and repeat. A min-heap of the distinct values gives the smallest one quickly.",
    "count = Counter(hand)\nwhile cards remain:\n    start = smallest value left\n    for v in start .. start + size - 1:\n        if count[v] == 0: return False\n        count[v] -= 1\nreturn True",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Repeatedly find the smallest card left with `min`, then remove its run from the list."],
      code: `def is_n_straight_hand(hand: list[int], group_size: int) -> bool:
    cards = list(hand)
    while cards:
        start = min(cards)
        for v in range(start, start + group_size):
            if v not in cards:
                return False
            cards.remove(v)
    return True
`,
      time: "O(n²)",
      space: "O(n)",
      why: "`min`, `in` and `remove` each scan the list, once per card.",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Counts plus a min-heap of distinct values.** The smallest card always starts the next run."],
      code: `def is_n_straight_hand(hand: list[int], group_size: int) -> bool:
    if len(hand) % group_size:
        return False
    count = Counter(hand)
    heap = list(count)  # distinct values
    heapq.heapify(heap)
    while heap:
        start = heap[0]  # the smallest card left must start a run
        for v in range(start, start + group_size):
            if count[v] == 0:
                return False
            count[v] -= 1
            if count[v] == 0:
                if v != heap[0]:  # a value emptied before smaller ones: a gap is left behind
                    return False
                heapq.heappop(heap)
    return True
`,
      time: "O(n log n)",
      space: "O(n)",
      why: "Sorting the distinct values once (instead of a heap) works just as well.",
    },
  ],
  vizInput: "[1, 2, 3, 6, 2, 3, 4, 7, 8], 3",
};

export default content;
