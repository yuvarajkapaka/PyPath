import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s09-swap-two-numbers",
  story: "Two friends swap seats without a third chair to stand on.",
  task: [
    "Swap `a` and `b` **without a temporary variable** (and without Python's `a, b = b, a`), using XOR. Return `[a, b]` after the swap.",
  ],
  examples: [
    { input: "a = 13, b = 9", output: "[9, 13]", why: "After the swap a = 9 and b = 13." },
    { input: "a = 0, b = 5", output: "[5, 0]", why: "[5, 0]." },
    { input: "a = −4, b = 4", output: "[4, -4]", why: "Works for negatives too." },
  ],
  constraints: ["−10⁹ ≤ a, b ≤ 10⁹"],
  starter: `def swap_numbers(a: int, b: int) -> list[int]:
    # Swap a and b with XOR and return [a, b].
    pass
`,
  judge: {
    mode: "exact",
    fn: "swap_numbers",
    complexity: "O(1)",
    reference: `def swap_numbers(a: int, b: int) -> list[int]:
    a ^= b  # a holds a ^ b
    b ^= a  # b ^ (a ^ b) = a
    a ^= b  # (a ^ b) ^ a = b
    return [a, b]
`,
    tests: [
      { args: "13, 9", visible: true, note: "example 1" },
      { args: "0, 5", visible: true, note: "example 2" },
      { args: "-4, 4", visible: true, note: "example 3" },
      { args: "7, 7", note: "equal numbers" },
      { args: "0, 0", note: "both zero" },
      { args: "1, 2", note: "small" },
      { args: "10**9, -10**9", note: "the extremes" },
      { args: "123456, 654321", note: "bigger numbers" },
    ],
  },
  hints: [
    "What is x ^ x? And x ^ 0?",
    "XOR undoes itself: (a ^ b) ^ b = a. Store a ^ b in a, then XOR it into b to get the old a, then XOR again to get the old b.",
    "a ^= b\nb ^= a\na ^= b\nreturn [a, b]",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Use a temporary variable."],
      code: `def swap_numbers(a: int, b: int) -> list[int]:
    temp = a
    a = b
    b = temp
    return [a, b]
`,
      time: "O(1)",
      space: "O(1)",
      why: "The everyday way, but it needs the extra variable the exercise rules out.",
    },
    {
      name: "Optimal",
      idea: ["**Three XORs.** XOR is its own inverse, so the two values can be mixed and unmixed in place."],
      code: `def swap_numbers(a: int, b: int) -> list[int]:
    a ^= b  # a holds a ^ b
    b ^= a  # b ^ (a ^ b) = a
    a ^= b  # (a ^ b) ^ a = b
    return [a, b]
`,
      time: "O(1)",
      space: "O(1)",
      why: "A classic puzzle. In real code, `a, b = b, a` is clearer.",
    },
  ],
  vizInput: "13, 9",
};

export default content;
