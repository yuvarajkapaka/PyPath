import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s09-minimum-bit-flips-to-convert-number",
  story: "Two rows of switches: how many do you have to flip to make the first row match the second?",
  task: [
    "Return the minimum number of bit flips needed to turn `start` into `goal`.",
  ],
  examples: [
    { input: "start = 10 (1010), goal = 7 (0111)", output: "3", why: "Three bits differ." },
    { input: "start = 3 (011), goal = 4 (100)", output: "3", why: "All three bits differ." },
    { input: "start = goal = 5", output: "0", why: "Nothing to flip." },
  ],
  constraints: ["0 ≤ start, goal ≤ 10⁹"],
  starter: `def min_bit_flips(start: int, goal: int) -> int:
    # Count the bit positions where start and goal differ.
    pass
`,
  judge: {
    mode: "exact",
    fn: "min_bit_flips",
    complexity: "O(log n)",
    reference: `def min_bit_flips(start: int, goal: int) -> int:
    diff = start ^ goal
    count = 0
    while diff:
        diff &= diff - 1
        count += 1
    return count
`,
    tests: [
      { args: "10, 7", visible: true, note: "example 1" },
      { args: "3, 4", visible: true, note: "example 2" },
      { args: "5, 5", visible: true, note: "example 3 – equal" },
      { args: "0, 0", note: "zeros" },
      { args: "0, 1", note: "one bit" },
      { args: "0, 1023", note: "ten bits" },
      { args: "10**9, 0", note: "a big number" },
      { args: "2**29, 2**28", note: "two high bits" },
      { args: "123456789, 987654321", note: "large values" },
    ],
  },
  hints: [
    "Which positions need a flip? Exactly the ones where the two numbers have different bits.",
    "XOR marks those positions with 1s. Count the 1s in `start ^ goal`.",
    "diff = start ^ goal\ncount = 0\nwhile diff:\n    diff &= diff - 1   # drop the lowest 1\n    count += 1\nreturn count",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Compare the two numbers bit by bit, shifting both right."],
      code: `def min_bit_flips(start: int, goal: int) -> int:
    count = 0
    while start or goal:
        if (start & 1) != (goal & 1):
            count += 1
        start >>= 1
        goal >>= 1
    return count
`,
      time: "O(log max)",
      space: "O(1)",
      why: "Simple bit-by-bit loop.",
    },
    {
      name: "Optimal",
      idea: ["**XOR, then count 1s.** `n &= n - 1` removes one 1-bit per step (Kernighan's trick), so the loop runs once per differing bit. (`(start ^ goal).bit_count()` does it in one call.)"],
      code: `def min_bit_flips(start: int, goal: int) -> int:
    diff = start ^ goal
    count = 0
    while diff:
        diff &= diff - 1
        count += 1
    return count
`,
      time: "O(number of differing bits)",
      space: "O(1)",
      why: "Touches only the bits that matter.",
    },
  ],
  vizInput: "10, 7",
};

export default content;
