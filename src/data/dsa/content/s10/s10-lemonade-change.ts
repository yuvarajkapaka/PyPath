import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s10-lemonade-change",
  story: "A lemonade stand sells cups at £5. Customers pay with £5, £10 or £20 notes, and you start with no change.",
  task: [
    "Each lemonade costs 5. Customers pay in order with a 5, 10 or 20 note. Return `True` if you can give every customer correct change, else `False`.",
  ],
  examples: [
    { input: "bills = [5, 5, 5, 10, 20]", output: "True", why: "Change is always possible." },
    { input: "bills = [5, 5, 10, 10, 20]", output: "False", why: "The last customer needs 15 but you only hold two 10s." },
    { input: "bills = [10]", output: "False", why: "No change for the first customer." },
  ],
  constraints: ["1 ≤ len(bills) ≤ 10⁵", "bills[i] in {5, 10, 20}"],
  starter: `def lemonade_change(bills: list[int]) -> bool:
    # Return True if every customer can get correct change.
    pass
`,
  judge: {
    mode: "exact",
    fn: "lemonade_change",
    complexity: "O(n)",
    reference: `def lemonade_change(bills: list[int]) -> bool:
    fives = tens = 0
    for b in bills:
        if b == 5:
            fives += 1
        elif b == 10:
            if fives == 0:
                return False
            fives -= 1
            tens += 1
        else:
            if tens and fives:
                tens -= 1
                fives -= 1
            elif fives >= 3:
                fives -= 3
            else:
                return False
    return True
`,
    tests: [
      { args: "[5, 5, 5, 10, 20]", visible: true, note: "example 1" },
      { args: "[5, 5, 10, 10, 20]", visible: true, note: "example 2" },
      { args: "[10]", visible: true, note: "example 3" },
      { args: "[5]", note: "one five" },
      { args: "[5, 20]", note: "not enough change" },
      { args: "[5, 5, 5, 20]", note: "three fives for a twenty" },
      { args: "[5, 10, 5, 20]", note: "a ten and a five" },
      { args: "[5, 5, 10, 20, 5, 5, 5, 5, 5, 5, 5, 5, 5, 10, 5, 5, 20, 5, 20, 5]", note: "a long day" },
      { gen: "args = ([5] * 50000 + [random.choice([5, 10, 20]) for _ in range(50000)],)", large: true, note: "100,000 customers" },
    ],
  },
  hints: [
    "Only 5s and 10s are useful as change. Keep counts of each.",
    "For a 20, which change should you give: 10 + 5, or 5 + 5 + 5? Prefer 10 + 5, because 5s are more flexible (they're needed for 10s too).",
    "fives = tens = 0\n5: fives += 1\n10: need a five\n20: prefer ten + five, else three fives, else False",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["**Greedy counting.** Keep the number of 5s and 10s. For a 20, spend a 10 first if you can: 5s can pay change for everything, 10s only for 20s."],
      code: `def lemonade_change(bills: list[int]) -> bool:
    fives = tens = 0
    for b in bills:
        if b == 5:
            fives += 1
        elif b == 10:
            if fives == 0:
                return False
            fives -= 1
            tens += 1
        else:
            if tens and fives:
                tens -= 1
                fives -= 1
            elif fives >= 3:
                fives -= 3
            else:
                return False
    return True
`,
      time: "O(n)",
      space: "O(1)",
      why: "The greedy choice keeps the most flexible notes.",
    },
  ],
  vizInput: "[5, 5, 5, 10, 20]",
};

export default content;
