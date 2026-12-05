import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s01-divisors-of-a-number",
  story: "A teacher with n students wants every way to split them into equal groups.",
  task: [
    "Given a positive integer `n`, return a list of all its divisors in increasing order.",
  ],
  examples: [
    { input: "n = 36", output: "[1, 2, 3, 4, 6, 9, 12, 18, 36]", why: "Pairs: 1×36, 2×18, 3×12, 4×9, 6×6." },
    { input: "n = 1", output: "[1]", why: "Only 1." },
    { input: "n = 13", output: "[1, 13]", why: "A prime: just 1 and itself." },
  ],
  constraints: ["1 ≤ n ≤ 10¹²"],
  starter: `def divisors(n: int) -> list[int]:
    # Return every divisor of n, smallest first.
    pass
`,
  judge: {
    mode: "exact",
    fn: "divisors",
    complexity: "O(√n)",
    reference: `def divisors(n: int) -> list[int]:
    small, large = [], []
    i = 1
    while i * i <= n:
        if n % i == 0:
            small.append(i)
            if i != n // i:
                large.append(n // i)
        i += 1
    return small + large[::-1]
`,
    tests: [
      { args: "36", visible: true, note: "example 1 – a perfect square" },
      { args: "1", visible: true, note: "example 2" },
      { args: "13", visible: true, note: "example 3 – a prime" },
      { args: "2", note: "n = 2" },
      { args: "12", note: "n = 12" },
      { args: "100", note: "n = 100" },
      { args: "720720", note: "a number with many divisors" },
      { args: "2 ** 20", note: "a power of two" },
      { args: "999999999989", large: true, note: "a big prime" },
      { args: "963761198400", large: true, note: "a number with 6720 divisors" },
    ],
  },
  hints: [
    "Every divisor `i` up to √n comes with a partner `n // i` at or above √n.",
    "Loop `i` while `i * i <= n`. Put `i` in a 'small' list and `n // i` in a 'large' list (skip the duplicate when they're equal). The large ones come out in decreasing order.",
    "small, large = [], []\nfor i from 1 while i*i <= n:\n    if n % i == 0:\n        small.append(i)\n        if i != n // i: large.append(n // i)\nreturn small + reversed(large)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Try every number from 1 to n."],
      code: `def divisors(n: int) -> list[int]:
    return [i for i in range(1, n + 1) if n % i == 0]
`,
      time: "O(n): far too slow for 10¹²",
      space: "O(d) for the answer (d = number of divisors)",
      mustTLE: true,
    },
    {
      name: "Better",
      idea: ["Find the pairs up to √n, then sort the collected divisors."],
      code: `def divisors(n: int) -> list[int]:
    found = []
    i = 1
    while i * i <= n:
        if n % i == 0:
            found.append(i)
            if i != n // i:
                found.append(n // i)
        i += 1
    return sorted(found)
`,
      time: "O(√n + d log d)",
      space: "O(d)",
      why: "√n instead of n.",
    },
    {
      name: "Optimal",
      idea: ["Keep two lists: small divisors come out in increasing order, their partners in decreasing order. Reverse the second and join. No sort needed."],
      code: `def divisors(n: int) -> list[int]:
    small, large = [], []
    i = 1
    while i * i <= n:
        if n % i == 0:
            small.append(i)
            if i != n // i:
                large.append(n // i)
        i += 1
    return small + large[::-1]
`,
      time: "O(√n + d)",
      space: "O(d)",
      why: "Same √n loop, minus the sort.",
    },
  ],
  vizInput: "36",
};

export default content;
