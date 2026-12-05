import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s01-reverse-a-number",
  story: "A car's odometer is mirrored in the rear-view mirror. What number does the driver see?",
  task: [
    "Given a 32-bit signed integer `x`, return its digits in reverse order, keeping the sign.",
    "If the reversed number is outside the 32-bit signed range `[-2³¹, 2³¹ - 1]`, return `0`.",
    "Leading zeros disappear: reversing `120` gives `21`.",
  ],
  examples: [
    { input: "x = 123", output: "321", why: "Read backwards: 321." },
    { input: "x = -120", output: "-21", why: "Reverse 120 to get 21, keep the minus sign." },
    { input: "x = 1534236469", output: "0", why: "9646324351 is bigger than 2³¹ - 1, so the answer is 0." },
  ],
  constraints: ["-2³¹ ≤ x ≤ 2³¹ - 1"],
  starter: `def reverse_number(x: int) -> int:
    # Reverse the digits of x. Return 0 if the result leaves the 32-bit range.
    pass
`,
  judge: {
    mode: "exact",
    fn: "reverse_number",
    complexity: "O(log x)",
    reference: `def reverse_number(x: int) -> int:
    sign = -1 if x < 0 else 1
    x = abs(x)
    result = 0
    while x > 0:
        result = result * 10 + x % 10
        x //= 10
    result *= sign
    if result < -2**31 or result > 2**31 - 1:
        return 0
    return result
`,
    tests: [
      { args: "123", visible: true, note: "example 1" },
      { args: "-120", visible: true, note: "example 2 – negative with a trailing zero" },
      { args: "1534236469", visible: true, note: "example 3 – overflow" },
      { args: "0", note: "zero" },
      { args: "5", note: "one digit" },
      { args: "-8", note: "negative, one digit" },
      { args: "1000000", note: "many trailing zeros" },
      { args: "2**31 - 1", note: "the largest 32-bit number (overflows)" },
      { args: "-2**31", note: "the smallest 32-bit number (overflows)" },
      { args: "1463847412", note: "reverses to 2147483641: just inside the range" },
      { args: "-1563847412", note: "reverses to -2147483651: just outside the range" },
    ],
  },
  hints: [
    "Build the answer one digit at a time: take the last digit of `x` and add it to the end of the answer.",
    "`result = result * 10 + x % 10` appends a digit; `x //= 10` removes it. Handle the sign separately, and check the range at the end.",
    "sign = -1 if x < 0 else 1; x = abs(x)\nresult = 0\nwhile x > 0:\n    result = result * 10 + x % 10\n    x //= 10\nresult *= sign\nreturn 0 if result is outside [-2**31, 2**31-1] else result",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Turn `abs(x)` into a string, reverse it with `[::-1]`, turn it back into an int, restore the sign and check the range."],
      code: `def reverse_number(x: int) -> int:
    sign = -1 if x < 0 else 1
    result = sign * int(str(abs(x))[::-1])
    return result if -2**31 <= result <= 2**31 - 1 else 0
`,
      time: "O(log x): one step per digit",
      space: "O(log x) for the string",
    },
    {
      name: "Optimal",
      idea: ["Peel the last digit off `x` and push it onto the end of `result`, like moving plates from one stack to another.", "Python ints never overflow, so a single range check at the end is enough. (In C++ or Java you'd check before each multiply.)"],
      code: `def reverse_number(x: int) -> int:
    sign = -1 if x < 0 else 1
    x = abs(x)
    result = 0
    while x > 0:
        result = result * 10 + x % 10
        x //= 10
    result *= sign
    if result < -2**31 or result > 2**31 - 1:
        return 0
    return result
`,
      time: "O(log x): about 10 steps for a 32-bit number",
      space: "O(1)",
      why: "No string building; this is the version interviewers expect, and it carries over to languages with fixed-size ints.",
    },
  ],
  vizInput: "-120",
};

export default content;
