import type { Lesson } from "../types.ts";
import VISUALS from "./visuals.ts";
import TALKS from "./talks.ts";

const lesson: Lesson = {
  id: "dsa-inf-ints",
  level: 4,
  title: "Infinity and integers that never overflow",
  summary: "Start with float('inf'), keep integer maths exact, and know when to use //.",
  glyph: "∞",
  topic: "Numbers",
  minutes: 12,

  visual: VISUALS["dsa-inf-ints"],
  talk: TALKS["dsa-inf-ints"],

  idea: {
    text: [
      "When you track the coldest temperature of the year, what do you write down before the first reading? Any real number might be too low. Instead you start with \"infinitely hot\", so the first reading always beats it. In Python that starting value is `float(\"inf\")` (or `math.inf`), and `-float(\"inf\")` for a running maximum.",
      "Python's `int` has **no size limit**: `2 ** 200` is exact, and there's no overflow like C++'s `INT_MAX`. You'll still see answers \"mod 1,000,000,007\" in problems: that keeps numbers small and fast, so reduce as you go with `% MOD`.",
      "Floats are different: they're approximate and lose precision above about 9 × 10¹⁵. Keep integer maths in integers: use `//` for division, never `/` followed by `int()`.",
    ],
    example: {
      title: "Indexes must be ints",
      text: ["`mid = (lo + hi) / 2` gives a float like 3.0, and `nums[3.0]` is a TypeError. Binary search always uses `mid = (lo + hi) // 2`."],
    },
  },

  example: {
    intro: "Running minimum and maximum with infinity, huge exact integers, and why // matters.",
    code: `import math

temps = [12, -3, 7, 25, 0]
coldest = float("inf")
hottest = -math.inf
for t in temps:
    coldest = min(coldest, t)
    hottest = max(hottest, t)
print(coldest, hottest)

print(2 ** 100)                       # exact, no overflow
MOD = 10 ** 9 + 7
product = 1
for x in range(1, 51):
    product = product * x % MOD       # keep it small as you go
print("50! mod MOD =", product)

big = 10 ** 17 + 1
print(big // 1, int(big / 1))         # // stays exact; / goes through a float
print(-7 // 2, int(-7 / 2))           # // rounds down, int() rounds toward 0
`,
    tryThis: ["Print `float(\"inf\") > 10 ** 300`.", "Print `1e16 + 1 == 1e16`. Why is it True?"],
  },

  keyPoints: [
    "`float(\"inf\")` is bigger than every number; `-float(\"inf\")` is smaller. Use them as starting values for minimums and maximums.",
    "Python ints never overflow, but huge ones get slow: apply `% MOD` at every step when a problem asks for it.",
    "Floats are approximate. For integer maths, use `//` and `%`, not `/`.",
    "`//` rounds **down** (−7 // 2 is −4), while `int(-7 / 2)` rounds toward zero (−3).",
  ],
  mistake: {
    title: "A float sneaking into an index",
    wrong: `lo, hi = 0, len(nums) - 1
mid = (lo + hi) / 2
print(nums[mid])     # TypeError: list indices must be integers`,
    right: `lo, hi = 0, len(nums) - 1
mid = (lo + hi) // 2
print(nums[mid])`,
    why: "`/` always returns a float, even for 6 / 2. Lists only accept integer indexes.",
  },

  predict: {
    code: `best = float("inf")
for x in [7, 3, 9]:
    best = min(best, x)
print(best, 2 ** 64 > 10 ** 19)
`,
    options: ["3 True", "inf True", "3 False", "7 True"],
    answer: 0,
    explanation: "The first number replaces infinity, then 3 is the smallest. 2⁶⁴ is about 1.8 × 10¹⁹, which is more than 10¹⁹, and Python compares big ints exactly.",
  },

  exercises: [
    {
      id: "dsapy-inf-1",
      title: "Smallest and largest",
      difficulty: "easy",
      prompt: [
        "Write `min_max(nums)` that returns a tuple `(smallest, largest)` **without** using `min()` or `max()`. For an empty list, return `(None, None)`.",
        "Start with `smallest = float(\"inf\")` and `largest = -float(\"inf\")`, and update them in one loop.",
      ],
      starter: `def min_max(nums):
    pass

print(min_max([4, -2, 9, 0]))   # (-2, 9)
`,
      tests: `
assert min_max([4, -2, 9, 0]) == (-2, 9), f"Expected (-2, 9), got {min_max([4, -2, 9, 0])!r}."
assert min_max([5]) == (5, 5), "One number is both the smallest and the largest."
assert min_max([]) == (None, None), "An empty list gives (None, None)."
assert min_max([10 ** 30, -10 ** 30]) == (-10 ** 30, 10 ** 30), "Huge integers work too."
import re as _re
assert not _re.search(r"\\b(min|max)\\(", __source__), "Don't use min() or max(): compare with < and > yourself."
`,
      hints: ["`if not nums: return (None, None)` first.", "In the loop: `if x < smallest: smallest = x` and `if x > largest: largest = x`."],
      solution: `def min_max(nums):
    if not nums:
        return (None, None)
    smallest = float("inf")
    largest = -float("inf")
    for x in nums:
        if x < smallest:
            smallest = x
        if x > largest:
            largest = x
    return (smallest, largest)

print(min_max([4, -2, 9, 0]))   # (-2, 9)
`,
    },
    {
      id: "dsapy-inf-2",
      title: "Best streak of profit",
      difficulty: "medium",
      prompt: [
        "`best_streak(changes)` returns the largest total of any **non-empty run of consecutive days**. The list may be all negative (then the answer is the least-bad single day).",
        "Keep `current` (the best run ending today) and `best` (the best seen so far, starting at `-float(\"inf\")`). Each day: `current = max(day, current + day)`.",
      ],
      starter: `def best_streak(changes):
    pass

print(best_streak([-2, 1, -3, 4, -1, 2, 1, -5, 4]))   # 6
`,
      tests: `
assert best_streak([-2, 1, -3, 4, -1, 2, 1, -5, 4]) == 6, "The best run is 4, -1, 2, 1 = 6."
assert best_streak([-3, -1, -2]) == -1, "All losses: the best single day is -1."
assert best_streak([5]) == 5, "One day: 5."
assert best_streak([2, 3, -10, 4]) == 5, "2 + 3 = 5 beats 4 on its own."
assert best_streak([1] * 20000) == 20000, "20,000 days of +1: 20000. (One pass, please.)"
`,
      hints: ["`best = -float(\"inf\")` and `current = 0`.", "For each day: `current = max(day, current + day)`, then `best = max(best, current)`."],
      solution: `def best_streak(changes):
    best = -float("inf")
    current = 0
    for day in changes:
        current = max(day, current + day)
        best = max(best, current)
    return best

print(best_streak([-2, 1, -3, 4, -1, 2, 1, -5, 4]))   # 6
`,
    },
    {
      id: "dsapy-inf-3",
      title: "Product, mod a prime",
      difficulty: "tricky",
      prompt: [
        "`product_mod(nums)` returns the product of all the numbers, mod `MOD = 10**9 + 7`. The numbers can be big and there can be many, so take `% MOD` **after every multiplication** to keep the running value small.",
        "An empty list's product is 1. Negative numbers are allowed; Python's `%` always returns a value between 0 and MOD − 1.",
      ],
      starter: `MOD = 10 ** 9 + 7

def product_mod(nums):
    result = 1
    for x in nums:
        result = result * x         # grows without limit
    return result

print(product_mod([10 ** 9, 10 ** 9, 7]))
`,
      tests: `
_M = 10 ** 9 + 7
assert product_mod([2, 3, 4]) == 24, "2 × 3 × 4 = 24."
assert product_mod([]) == 1, "The product of nothing is 1."
assert product_mod([10 ** 9, 10 ** 9, 7]) == (10 ** 18 * 7) % _M, "Reduce mod 1,000,000,007: the answer must be less than MOD."
assert product_mod([-1, 5]) == _M - 5, "-5 mod MOD is MOD - 5 (Python's % never returns a negative here)."
_vals = [(i * 7919) % 10 ** 12 + 1 for i in range(3000)]
_want = 1
for _v in _vals:
    _want = _want * _v % _M
assert product_mod(_vals) == _want, "3,000 big numbers: reduce after every multiplication."
`,
      hints: ["Change the loop body to `result = result * x % MOD`.", "Start from `result = 1`, so an empty list returns 1."],
      solution: `MOD = 10 ** 9 + 7

def product_mod(nums):
    result = 1
    for x in nums:
        result = result * x % MOD
    return result

print(product_mod([10 ** 9, 10 ** 9, 7]))
`,
    },
  ],

  quiz: [
    {
      question: "What is `float(\"inf\") > 10 ** 100`?",
      options: ["True", "False", "An OverflowError", "None"],
      answer: 0,
      explanation: "Infinity is bigger than every finite number, however large.",
    },
    {
      question: "What does `-7 // 2` give in Python?",
      options: ["-3", "-4", "-3.5", "3"],
      answer: 1,
      explanation: "`//` rounds down (toward minus infinity), so −3.5 becomes −4.",
    },
    {
      question: "Why do problems ask for answers \"mod 10⁹ + 7\" even though Python ints don't overflow?",
      options: ["Python can't print big numbers", "To keep numbers small and fast, and the same in every language", "Because 10⁹ + 7 is lucky", "To avoid floats"],
      answer: 1,
      explanation: "Huge integers are slow to multiply. Reducing at each step keeps every value under about a billion.",
    },
  ],
};

export default lesson;
