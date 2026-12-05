import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s09-single-number-ii",
  story: "Everyone bought three tickets, except one person who bought just one. Which ticket number is the lone one?",
  task: [
    "In a list, every value appears exactly **three times** except one, which appears once. Return that value using O(1) extra memory. Values may be negative.",
  ],
  examples: [
    { input: "nums = [2, 2, 3, 2]", output: "3", why: "3." },
    { input: "nums = [0, 1, 0, 1, 0, 1, 99]", output: "99", why: "99." },
    { input: "nums = [-2, -2, 1, -2]", output: "1", why: "1." },
  ],
  constraints: ["1 ≤ len(nums) ≤ 3 × 10⁵ + 1", "-2³¹ ≤ nums[i] < 2³¹"],
  starter: `def single_number_ii(nums: list[int]) -> int:
    # Return the value that appears once (all others appear three times).
    pass
`,
  judge: {
    mode: "exact",
    fn: "single_number_ii",
    complexity: "O(n)",
    reference: `def single_number_ii(nums: list[int]) -> int:
    ones = twos = 0
    for v in nums:
        ones = (ones ^ v) & ~twos
        twos = (twos ^ v) & ~ones
    return ones
`,
    tests: [
      { args: "[2, 2, 3, 2]", visible: true, note: "example 1" },
      { args: "[0, 1, 0, 1, 0, 1, 99]", visible: true, note: "example 2" },
      { args: "[-2, -2, 1, -2]", visible: true, note: "example 3 – negatives" },
      { args: "[7]", note: "one item" },
      { args: "[-5, 4, 4, 4]", note: "negative answer" },
      { args: "[2147483647, 2147483647, 2147483647, -2147483648]", note: "32-bit extremes" },
      { args: "[0, 0, 0, 3]", note: "zeros" },
      { gen: "v = [random.randint(-2**31, 2**31 - 1) for _ in range(10**5)]\nv = v * 3 + [42]\nrandom.shuffle(v)\nargs = (v,)", large: true, note: "300,001 numbers" },
    ],
  },
  hints: [
    "XOR alone doesn't work: three copies XOR to the value itself.",
    "Count, for every bit position, how many numbers have that bit set. Counts of tripled values are multiples of 3; the remainder (mod 3) is the single value's bit.",
    "ones = twos = 0\nfor v in nums:\n    ones = (ones ^ v) & ~twos\n    twos = (twos ^ v) & ~ones\nreturn ones",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["**Bit counting.** For each of the 32 bit positions, count how many numbers have it set; `count % 3` is the single number's bit. Rebuild the number, converting back from 32-bit two's complement for negatives."],
      code: `def single_number_ii(nums: list[int]) -> int:
    result = 0
    for bit in range(32):
        count = sum((v >> bit) & 1 for v in nums)
        if count % 3:
            result |= 1 << bit
    return result - (1 << 32) if result >= 1 << 31 else result
`,
      time: "O(32 · n)",
      space: "O(1)",
      why: "Easy to reason about; works for any 'appears k times' variant.",
    },
    {
      name: "Better",
      idea: ["A dict of counts."],
      code: `def single_number_ii(nums: list[int]) -> int:
    counts = {}
    for v in nums:
        counts[v] = counts.get(v, 0) + 1
    return next(v for v, c in counts.items() if c == 1)
`,
      time: "O(n)",
      space: "O(n)",
      why: "Straightforward, with linear memory.",
    },
    {
      name: "Optimal",
      idea: ["**Two bitmasks as a counter mod 3.** `ones` holds bits seen once (mod 3), `twos` bits seen twice. A bit seen a third time is cleared from both. What's left in `ones` is the answer.", "Python's bit operations on negative numbers act like infinite two's complement, so this works for negatives without any 32-bit fix-up."],
      code: `def single_number_ii(nums: list[int]) -> int:
    ones = twos = 0
    for v in nums:
        ones = (ones ^ v) & ~twos
        twos = (twos ^ v) & ~ones
    return ones
`,
      time: "O(n)",
      space: "O(1)",
      why: "One pass, two variables.",
    },
  ],
  vizInput: "[2, 2, 3, 2]",
};

export default content;
