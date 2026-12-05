import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s01-count-all-digits-of-a-number",
  story: "A cheque printer needs to know how many boxes to leave for an amount before it prints it.",
  task: [
    "Given a non-negative integer `n`, return how many digits it has.",
    "Zero is written with one digit, so `count_digits(0)` is 1.",
  ],
  examples: [
    { input: "n = 12345", output: "5", why: "1, 2, 3, 4 and 5: five digits." },
    { input: "n = 7", output: "1", why: "A single-digit number." },
    { input: "n = 1000", output: "4", why: "The zeros count too: 1, 0, 0, 0." },
  ],
  constraints: ["0 ≤ n ≤ 10¹⁸"],
  starter: `def count_digits(n: int) -> int:
    # Return how many digits n has.
    pass
`,
  judge: {
    mode: "exact",
    fn: "count_digits",
    complexity: "O(log n)",
    reference: `def count_digits(n: int) -> int:
    if n == 0:
        return 1
    count = 0
    while n > 0:
        n //= 10
        count += 1
    return count
`,
    tests: [
      { args: "12345", expected: "5", visible: true, note: "example 1" },
      { args: "7", expected: "1", visible: true, note: "example 2 – one digit" },
      { args: "1000", expected: "4", visible: true, note: "example 3 – zeros count" },
      { args: "0", expected: "1", note: "edge case – zero" },
      { args: "9", note: "largest one-digit number" },
      { args: "10", note: "smallest two-digit number" },
      { args: "99", note: "just below a power of ten" },
      { args: "100", note: "exactly a power of ten" },
      { args: "123456789", note: "nine digits" },
      { args: "10 ** 18", note: "the largest input" },
      { args: "10 ** 18 - 1", note: "eighteen nines (floating-point maths gets this wrong)" },
    ],
  },
  hints: [
    "What does `n // 10` do to a number? Try it: `4096 // 10` is `409`. One digit disappears.",
    "Keep chopping off the last digit with `n //= 10` and count how many times you can do it before `n` reaches 0. Zero itself is a special case: it has one digit.",
    "if n == 0: return 1\ncount = 0\nwhile n > 0:\n    n = n // 10\n    count += 1\nreturn count",
  ],
  approaches: [
    {
      name: "Brute",
      idea: [
        "Peel digits off the end one at a time with `n // 10`, counting as you go, until nothing is left.",
        "Every step removes one digit, so the loop runs once per digit.",
      ],
      code: `def count_digits(n: int) -> int:
    if n == 0:
        return 1
    count = 0
    while n > 0:
        n //= 10
        count += 1
    return count
`,
      time: "O(log n): one step per digit (about 19 for the largest input)",
      space: "O(1)",
    },
    {
      name: "Optimal",
      idea: [
        "Let Python write the number as text and count the characters: `len(str(n))`.",
        "You may see `int(math.log10(n)) + 1` elsewhere. Avoid it in Python: floats round `10¹⁸ − 1` up to `10¹⁸`, giving 19 instead of 18.",
      ],
      code: `def count_digits(n: int) -> int:
    return len(str(n))
`,
      time: "O(log n), done in fast built-in code",
      space: "O(log n) for the temporary string",
      why: "Same growth, but one short line that can't get the edge cases wrong. `str(0)` is \"0\", so zero needs no special case.",
    },
  ],
  vizInput: "4096",
};

export default content;
