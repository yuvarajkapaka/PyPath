import type { Lesson } from "../types.ts";
import VISUALS from "./visuals.ts";
import TALKS from "./talks.ts";

const lesson: Lesson = {
  id: "itertools-functools",
  level: 3,
  title: "itertools & functools",
  summary: "Ready-made power tools for loops and functions.",
  glyph: "iter",
  topic: "Modules",
  minutes: 15,
  depth: "outline",

  visual: VISUALS["itertools-functools"],
  talk: TALKS["itertools-functools"],

  idea: {
    text: [
      "`itertools` is a box of loop helpers: `combinations` and `permutations` for picking, `accumulate` for running totals, `groupby` for grouping, and `chain` for joining.",
      "`functools` has helpers for functions: `reduce` folds a list into one value, `lru_cache` remembers results so slow functions don't repeat work, and `partial` pre-fills some arguments.",
    ],
    example: {
      title: "Picking the opening pair",
      text: ["How many ways can you choose 2 openers from 4 batters? `combinations` lists every pair for you, so you don't write nested loops by hand."],
    },
  },

  example: {
    intro: "Six tools, one line each, then lru_cache turning a slow recursion into an instant one.",
    code: `from itertools import combinations, accumulate, groupby, chain
from functools import reduce, lru_cache, partial

batters = ["Rohit", "Gill", "Virat", "Rahul"]
pairs = list(combinations(batters, 2))
print(len(pairs), "pairs, e.g.", pairs[0])

print(list(accumulate([100, 50, 25])))              # running total

orders = ["chai", "chai", "coffee", "chai"]
print([(k, len(list(g))) for k, g in groupby(orders)])  # groups neighbours

print(list(chain([1, 2], [3], [4, 5])))

print(reduce(lambda a, b: a * b, [1, 2, 3, 4]))     # 24

@lru_cache
def ways(steps):          # ways to climb stairs, 1 or 2 steps at a time
    if steps <= 1:
        return 1
    return ways(steps - 1) + ways(steps - 2)

print(ways(60))

to_two = partial(round, ndigits=2)
print(to_two(118.4567))
`,
  },

  keyPoints: [
    "`combinations(items, r)` picks r items where order doesn't matter. `permutations` gives every order too.",
    "`groupby` only groups items that sit **next to each other**, so sort first if you want every match in one group.",
    "`@lru_cache` remembers past answers. It turns slow, repeated recursion into fast code.",
  ],
  mistake: {
    title: "groupby without sorting",
    wrong: `from itertools import groupby
data = ["chai", "coffee", "chai"]
print([k for k, g in groupby(data)])
# ['chai', 'coffee', 'chai']`,
    right: `from itertools import groupby
data = ["chai", "coffee", "chai"]
print([k for k, g in groupby(sorted(data))])
# ['chai', 'coffee']`,
    why: "`groupby` starts a new group whenever the value changes. Sort first so equal items sit together.",
  },

  predict: {
    code: `from itertools import accumulate
print(list(accumulate([1, 2, 3, 4])))
`,
    options: ["[1, 3, 6, 10]", "[10]", "[1, 2, 3, 4]", "[1, 2, 6, 24]"],
    answer: 0,
    explanation: "`accumulate` gives the running total: 1, 1+2, 1+2+3, 1+2+3+4.",
  },

  exercises: [
    {
      id: "itertools-1",
      title: "Every pair",
      difficulty: "easy",
      prompt: [
        "Write `all_pairs(players)` that returns a **list** of every possible pair of players, using `combinations`.",
        "`all_pairs([\"A\", \"B\", \"C\"])` → `[(\"A\", \"B\"), (\"A\", \"C\"), (\"B\", \"C\")]`",
      ],
      starter: `from itertools import combinations

def all_pairs(players):
    pass

print(all_pairs(["Rohit", "Gill", "Virat"]))
`,
      tests: `
_got = all_pairs(["A", "B", "C"])
assert _got == [("A", "B"), ("A", "C"), ("B", "C")], f"Expected [('A', 'B'), ('A', 'C'), ('B', 'C')], got {_got!r}."
assert len(all_pairs(["a", "b", "c", "d"])) == 6, "4 players make 6 pairs."
assert isinstance(all_pairs(["x", "y"]), list), "Return a list: wrap combinations(...) in list()."
`,
      hints: ["`combinations(players, 2)` makes the pairs.", "`return list(combinations(players, 2))`"],
      solution: `from itertools import combinations

def all_pairs(players):
    return list(combinations(players, 2))

print(all_pairs(["Rohit", "Gill", "Virat"]))
`,
    },
    {
      id: "itertools-2",
      title: "Multiply them all",
      difficulty: "medium",
      prompt: [
        "Write `product(nums)` that multiplies every number together using `functools.reduce`.",
        "An empty list should give `1`. Tip: `reduce(func, items, 1)` starts from 1.",
      ],
      starter: `from functools import reduce

def product(nums):
    pass

print(product([2, 3, 4]))
`,
      tests: `
assert product([2, 3, 4]) == 24, f"2 x 3 x 4 = 24, but you returned {product([2, 3, 4])!r}."
assert product([7]) == 7, f"product([7]) should be 7, got {product([7])!r}."
assert product([]) == 1, f"product([]) should be 1, got {product([])!r}. Give reduce a starting value of 1."
assert product([5, 0, 9]) == 0, "Anything times 0 is 0."
`,
      hints: ["The function to fold with: `lambda a, b: a * b`.", "`return reduce(lambda a, b: a * b, nums, 1)`"],
      solution: `from functools import reduce

def product(nums):
    return reduce(lambda a, b: a * b, nums, 1)

print(product([2, 3, 4]))
`,
    },
    {
      id: "itertools-3",
      title: "Stairs, fast",
      difficulty: "tricky",
      prompt: [
        "You can climb 1, 2 or 3 steps at a time. Write a recursive `stairs(n)` that returns how many different ways there are to climb `n` steps.",
        "`stairs(0)` = 1, `stairs(1)` = 1, `stairs(2)` = 2, and otherwise `stairs(n-1) + stairs(n-2) + stairs(n-3)`.",
        "Plain recursion is far too slow for `stairs(100)`. Add `@lru_cache` so it remembers answers.",
      ],
      starter: `def stairs(n):
    if n <= 1:
        return 1
    if n == 2:
        return 2
    return stairs(n - 1) + stairs(n - 2) + stairs(n - 3)

print(stairs(10))
`,
      tests: `
assert [stairs(i) for i in range(6)] == [1, 1, 2, 4, 7, 13], f"The first values should be [1, 1, 2, 4, 7, 13], got {[stairs(i) for i in range(6)]!r}."
assert hasattr(stairs, "cache_info"), "Correct, but far too slow for big n. Add @lru_cache (from functools) above def stairs."
_t = [1, 1, 2]
for _i in range(3, 101): _t.append(_t[-1] + _t[-2] + _t[-3])
if hasattr(stairs, "cache_info"):  # without the cache, stairs(100) would never finish
    assert stairs(100) == _t[100], "stairs(100) gave the wrong answer."
`,
      hints: ["`from functools import lru_cache` at the top.", "Put `@lru_cache` on the line right above `def stairs(n):`."],
      solution: `from functools import lru_cache

@lru_cache
def stairs(n):
    if n <= 1:
        return 1
    if n == 2:
        return 2
    return stairs(n - 1) + stairs(n - 2) + stairs(n - 3)

print(stairs(10))
print(stairs(100))
`,
    },
  ],

  quiz: [
    {
      question: "How many pairs does `combinations([1, 2, 3], 2)` give?",
      options: ["3", "6", "2", "9"],
      answer: 0,
      explanation: "(1, 2), (1, 3) and (2, 3). Order doesn't matter, so (2, 1) isn't counted again.",
    },
    {
      question: "What does `@lru_cache` do?",
      options: ["Deletes old variables", "Remembers results for inputs it has already seen", "Runs the function in parallel", "Limits how often you can call it"],
      answer: 1,
      explanation: "When the same input comes again, it hands back the saved answer instead of recomputing.",
    },
    {
      question: "What does this give?",
      code: `from functools import reduce
reduce(lambda a, b: a + b, [1, 2, 3, 4])`,
      options: ["10", "24", "[1, 3, 6, 10]", "4"],
      answer: 0,
      explanation: "`reduce` folds the list into one value: ((1 + 2) + 3) + 4 = 10.",
    },
  ],
};

export default lesson;
