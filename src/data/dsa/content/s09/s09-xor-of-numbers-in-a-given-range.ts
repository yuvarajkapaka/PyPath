import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s09-xor-of-numbers-in-a-given-range",
  story: "A checksum over a huge run of ticket numbers, from L to R, computed without reading them all.",
  task: [
    "Return `L ^ (L + 1) ^ … ^ R`, the XOR of all integers from `L` to `R` inclusive.",
  ],
  examples: [
    { input: "L = 3, R = 5", output: "2", why: "3 ^ 4 ^ 5 = 2." },
    { input: "L = 1, R = 4", output: "4", why: "1 ^ 2 ^ 3 ^ 4 = 4." },
    { input: "L = R = 7", output: "7", why: "7." },
  ],
  constraints: ["1 ≤ L ≤ R ≤ 10⁹"],
  starter: `def xor_range(L: int, R: int) -> int:
    # Return the XOR of every integer from L to R.
    pass
`,
  judge: {
    mode: "exact",
    fn: "xor_range",
    complexity: "O(1)",
    reference: `def xor_range(L: int, R: int) -> int:
    def xor_to(n: int) -> int:  # 0 ^ 1 ^ ... ^ n
        return [n, 1, n + 1, 0][n % 4]

    return xor_to(R) ^ xor_to(L - 1)
`,
    tests: [
      { args: "3, 5", visible: true, note: "example 1" },
      { args: "1, 4", visible: true, note: "example 2" },
      { args: "7, 7", visible: true, note: "example 3" },
      { args: "1, 1", note: "just 1" },
      { args: "1, 2", note: "1 ^ 2" },
      { args: "4, 8", note: "short range" },
      { args: "10, 20", note: "medium range" },
      { args: "1, 10**9", large: true, note: "a billion numbers" },
      { args: "123456789, 987654321", large: true, note: "a big range" },
    ],
  },
  hints: [
    "XOR-ing a billion numbers one by one is too slow. Write out `0 ^ 1 ^ … ^ n` for n = 0 to 8. Spot a pattern?",
    "`xor_to(n)` cycles with period 4: n, 1, n + 1, 0 for n % 4 = 0, 1, 2, 3. And XOR undoes itself, so `xor(L..R) = xor_to(R) ^ xor_to(L - 1)`.",
    "def xor_to(n): return [n, 1, n + 1, 0][n % 4]\nreturn xor_to(R) ^ xor_to(L - 1)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["XOR every number from L to R."],
      code: `def xor_range(L: int, R: int) -> int:
    x = 0
    for v in range(L, R + 1):
        x ^= v
    return x
`,
      time: "O(R − L)",
      space: "O(1)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Prefix XOR with a period-4 pattern.** `0 ^ … ^ n` depends only on `n % 4`. Like prefix sums, the range value is the XOR of two prefixes, since the shared part cancels."],
      code: `def xor_range(L: int, R: int) -> int:
    def xor_to(n: int) -> int:  # 0 ^ 1 ^ ... ^ n
        return [n, 1, n + 1, 0][n % 4]

    return xor_to(R) ^ xor_to(L - 1)
`,
      time: "O(1)",
      space: "O(1)",
      why: "Constant time for any range.",
    },
  ],
  vizInput: "3, 5",
};

export default content;
