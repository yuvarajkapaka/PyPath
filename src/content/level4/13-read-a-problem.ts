import type { Lesson } from "../types.ts";
import VISUALS from "./visuals.ts";
import TALKS from "./talks.ts";

const lesson: Lesson = {
  id: "dsa-read-problem",
  level: 4,
  title: "How to read a problem",
  summary: "Signature, examples, constraints, edge cases: a routine before you code.",
  glyph: "f(x)?",
  topic: "Problem solving",
  minutes: 14,

  visual: VISUALS["dsa-read-problem"],
  talk: TALKS["dsa-read-problem"],

  idea: {
    text: [
      "A recipe card tells you the ingredients, what should end up on the plate, and how many people it serves. A DSA problem has the same three parts: the **inputs** (the function's parameters), the **output** (what to return), and the **constraints** (how big the inputs can get, which tells you how fast your code must be).",
      "Read the **signature** first. `def two_sum(nums: list[int], target: int) -> list[int]` says: a list of ints and an int come in, a list of ints goes out. `Optional[ListNode]` means it might be `None`. `-> None` means change the input **in place** and return nothing. Keep the function name exactly as given.",
      "Then work the examples by hand, read the constraints to pick a target Big-O, and list the edge cases (empty input, one item, duplicates, negatives, the biggest size). Write the simple, slow solution first if you're stuck, then improve it.",
    ],
    example: {
      title: "A five-step routine",
      text: [
        "1. Signature: what goes in, what comes out? 2. Examples: solve them on paper. 3. Constraints: what Big-O fits? 4. Edge cases: what could break? 5. Code the simplest correct idea, test it on the examples, then speed it up.",
      ],
    },
  },

  example: {
    intro: "A tiny problem solved with the routine, checking every example (and edge case) as you go.",
    code: `# Problem: return the second largest DIFFERENT number in nums, or -1 if there isn't one.
# Signature: def second_largest(nums: list[int]) -> int
# Constraints: 0 <= len(nums) <= 100_000  →  aim for O(n): one pass
# Edge cases: empty list, all equal, negatives

def second_largest(nums: list[int]) -> int:
    first = second = float("-inf")
    for x in nums:
        if x > first:
            first, second = x, first
        elif first > x > second:
            second = x
    return second if second != float("-inf") else -1

checks = [([3, 5, 1], 3), ([7, 7], -1), ([], -1), ([-2, -5], -5)]
for nums, expected in checks:
    got = second_largest(nums)
    mark = "✓" if got == expected else f"✗ expected {expected}"
    print(nums, "→", got, mark)
`,
    tryThis: ["Add the case `[1, 2, 2]`. What should it return?", "What's the Big-O if you used `sorted(set(nums))` instead?"],
  },

  keyPoints: [
    "Keep the exact function name and parameters from the starter: the tests call it by that name.",
    "**Return** the answer; don't print it. `-> None` means change the input in place instead.",
    "Constraints set the target: n ≤ 10³ → O(n²) is fine; n ≤ 10⁵ → O(n log n) or O(n); n ≤ 20 → trying everything can work.",
    "Before coding, write down the edge cases: empty, one item, all equal, negatives, already sorted, the maximum size.",
  ],
  mistake: {
    title: "Printing instead of returning",
    wrong: `def total(nums: list[int]) -> int:
    print(sum(nums))      # shows the answer, but returns None`,
    right: `def total(nums: list[int]) -> int:
    return sum(nums)`,
    why: "The tests look at what your function returns. A function without `return` gives back None, whatever it printed.",
  },

  predict: {
    code: `def f(nums):
    nums.append(0)

a = [1, 2]
result = f(a)
print(result, a)
`,
    options: ["None [1, 2, 0]", "[1, 2, 0] [1, 2, 0]", "None [1, 2]", "[1, 2, 0] [1, 2]"],
    answer: 0,
    explanation: "f changes the list in place and has no return, so it returns None. The caller's list now has the 0.",
  },

  exercises: [
    {
      id: "dsapy-read-1",
      title: "Return, don't print",
      difficulty: "easy",
      prompt: [
        "Signature: `def average(nums: list[float]) -> float`. Return the average of the numbers, or `0.0` for an empty list.",
        "Read it carefully: it must **return** a float, and the empty list is an edge case.",
      ],
      starter: `def average(nums: list[float]) -> float:
    print(sum(nums) / len(nums))

average([2, 4, 9])
`,
      tests: `
assert average([2, 4, 9]) == 5, f"(2 + 4 + 9) / 3 = 5. Got {average([2, 4, 9])!r}: did you return it?"
assert average([]) == 0.0, "An empty list should return 0.0 (and not divide by zero)."
assert average([1.5]) == 1.5, "One number: its own average."
assert isinstance(average([1, 2]), float), "Return a float: 1.5 for [1, 2]."
`,
      hints: ["Handle the edge case first: `if not nums: return 0.0`.", "Then `return sum(nums) / len(nums)` instead of printing."],
      solution: `def average(nums: list[float]) -> float:
    if not nums:
        return 0.0
    return sum(nums) / len(nums)

print(average([2, 4, 9]))
`,
    },
    {
      id: "dsapy-read-2",
      title: "Edge cases first",
      difficulty: "medium",
      prompt: [
        "Signature: `def first_unique(s: str) -> int`. Return the **index** of the first character that appears exactly once in `s`, or `-1` if there's none.",
        "Constraints: `0 <= len(s) <= 100_000`, so aim for O(n): count with a dict first, then scan. Think about `\"\"`, `\"aabb\"` and `\"z\"` before you code.",
      ],
      starter: `def first_unique(s: str) -> int:
    pass

print(first_unique("leetcode"))   # 0
print(first_unique("aabb"))       # -1
`,
      tests: `
assert first_unique("leetcode") == 0, "'l' appears once and comes first: index 0."
assert first_unique("loveleetcode") == 2, "'v' at index 2 is the first character that appears once."
assert first_unique("aabb") == -1, "Every character repeats: -1."
assert first_unique("") == -1, "An empty string has no unique character: -1."
assert first_unique("z") == 0, "One character: index 0."
assert first_unique("ab" * 20000 + "c") == 40000, "A long string: 'c' at the end is the only unique character. (One pass to count, one to find.)"
`,
      hints: ["Count first: `counts = {}` and `counts[ch] = counts.get(ch, 0) + 1`.", "Then `for i, ch in enumerate(s): if counts[ch] == 1: return i`, and `return -1` after the loop."],
      solution: `def first_unique(s: str) -> int:
    counts = {}
    for ch in s:
        counts[ch] = counts.get(ch, 0) + 1
    for i, ch in enumerate(s):
        if counts[ch] == 1:
            return i
    return -1

print(first_unique("leetcode"))   # 0
print(first_unique("aabb"))       # -1
`,
    },
    {
      id: "dsapy-read-3",
      title: "In place means in place",
      difficulty: "tricky",
      prompt: [
        "Signature: `def evens_first(nums: list[int]) -> None`. Rearrange `nums` **in place** so all even numbers come before all odd numbers, keeping the original order **within** the evens and within the odds. Return nothing.",
        "`[3, 8, 5, 2, 6, 1]` becomes `[8, 2, 6, 3, 5, 1]`. The `-> None` is the clue: the tests check the list they passed in.",
      ],
      starter: `def evens_first(nums: list[int]) -> None:
    evens = [x for x in nums if x % 2 == 0]
    odds = [x for x in nums if x % 2 == 1]
    return evens + odds          # the caller's list never changes

data = [3, 8, 5, 2, 6, 1]
evens_first(data)
print(data)   # [8, 2, 6, 3, 5, 1]
`,
      tests: `
_a = [3, 8, 5, 2, 6, 1]
_r = evens_first(_a)
assert _a == [8, 2, 6, 3, 5, 1], f"The list itself should become [8, 2, 6, 3, 5, 1], but it is {_a}."
assert _r is None, "The signature says -> None: change nums and return nothing."
_b = []
evens_first(_b)
assert _b == [], "An empty list stays empty."
_c = [-3, -2, 0, 7]
evens_first(_c)
assert _c == [-2, 0, -3, 7], "Negative numbers too: -2 and 0 are even, -3 and 7 are odd."
`,
      hints: ["Building `evens` and `odds` is fine; the problem is the last line.", "Replace the contents of the caller's list: `nums[:] = evens + odds`, with no return."],
      solution: `def evens_first(nums: list[int]) -> None:
    evens = [x for x in nums if x % 2 == 0]
    odds = [x for x in nums if x % 2 == 1]
    nums[:] = evens + odds

data = [3, 8, 5, 2, 6, 1]
evens_first(data)
print(data)   # [8, 2, 6, 3, 5, 1]
`,
    },
  ],

  quiz: [
    {
      question: "What does `-> None` in a problem's signature usually mean?",
      options: ["The function can return anything", "Change the input in place and return nothing", "The answer is always None", "The function is unfinished"],
      answer: 1,
      explanation: "The tests will look at the input you were given after your function runs.",
    },
    {
      question: "Constraints say n ≤ 100,000. Which approach should you aim for?",
      options: ["O(n²)", "O(n³)", "O(n log n) or better", "O(2ⁿ)"],
      answer: 2,
      explanation: "100,000² is 10 billion steps: too slow. n log n is under 2 million.",
    },
    {
      question: "What does `Optional[ListNode]` tell you about a parameter?",
      options: ["It's a list", "It can be a ListNode or None", "It's optional to pass", "It's always None"],
      answer: 1,
      explanation: "Optional[X] means \"X or None\". For linked lists, None is the empty list, an edge case to handle.",
    },
  ],
};

export default lesson;
