import type { Lesson } from "../types.ts";
import VISUALS from "./visuals.ts";
import TALKS from "./talks.ts";

const lesson: Lesson = {
  id: "dsa-big-o-timing",
  level: 4,
  title: "Big-O, timed live",
  summary: "Know before you run it whether your code will be fast enough.",
  glyph: "⏱",
  topic: "Performance",
  minutes: 15,

  visual: VISUALS["dsa-big-o-timing"],
  talk: TALKS["dsa-big-o-timing"],

  idea: {
    text: [
      "A ticket checker at a concert gate scans each ticket once: 10,000 fans, 10,000 scans. Now imagine a checker who, for every fan, re-reads every ticket already scanned to look for copies: 10,000 fans means 50 million reads. Same job, wildly different waits.",
      "**Big-O** counts how often the busiest line of your code runs as the input grows. One loop over n items is O(n). A loop inside a loop is O(n²). Cutting the range in half each step is O(log n), and sorting is O(n log n).",
      "DSA problems give you **constraints** like `n ≤ 100,000`, and your code must finish in about a second. Python manages roughly 10 million simple steps a second (a bit less in the browser), so plug the biggest n into your Big-O and you know, before running anything, whether it will pass.",
    ],
    example: {
      title: "The budget math",
      text: [
        "n = 100,000 with O(n²) is 10,000,000,000 steps: about 20 minutes. With O(n log n) it's about 1,700,000 steps: instant. That gap is why the same problem can have a \"too slow\" and an \"accepted\" solution.",
      ],
    },
  },

  example: {
    intro: "Time an O(n) and an O(n²) function side by side. Watch what happens to each when n doubles.",
    code: `import time

def linear(n):
    total = 0
    for i in range(n):
        total += i
    return total

def quadratic(n):
    total = 0
    for i in range(n):
        for j in range(n):
            total += 1
    return total

print(f"{'n':>6} | {'O(n)':>9} | {'O(n²)':>9}")
for n in [200, 400, 800, 1600]:
    t0 = time.perf_counter()
    linear(n)
    t1 = time.perf_counter()
    quadratic(n)
    t2 = time.perf_counter()
    print(f"{n:>6} | {(t1 - t0) * 1000:>7.2f}ms | {(t2 - t1) * 1000:>7.1f}ms")

print("Doubling n doubles O(n), but makes O(n²) four times slower.")
`,
    tryThis: [
      "Before running, guess the O(n²) time for n = 3200, then add it to the list and check.",
      "Change `quadratic` so the inner loop is `range(10)`. What is its Big-O now?",
    ],
  },

  keyPoints: [
    "Count how often the busiest line runs: one loop → O(n), a loop inside a loop → O(n²), halving each step → O(log n), sorting → O(n log n).",
    "Budget: about 10 million simple steps per second. Multiply out your Big-O with the largest n from the constraints.",
    "Constraints hint at the answer: n ≤ 1,000 allows O(n²); n ≤ 100,000 needs O(n log n) or O(n); n ≤ 20 often means trying every subset, O(2ⁿ).",
    "Hidden loops count too: `x in a_list`, `a_list.index(x)`, `a_list.pop(0)`, slicing and `sum()` are each O(n). Inside a loop they make it O(n²).",
  ],
  mistake: {
    title: "A hidden loop inside a loop",
    wrong: `def count_unique(nums):
    seen = []
    for x in nums:
        if x not in seen:      # scans the whole list: O(n)
            seen.append(x)
    return len(seen)           # O(n²) overall`,
    right: `def count_unique(nums):
    seen = set()
    for x in nums:
        if x not in seen:      # a set looks it up directly: O(1)
            seen.add(x)
    return len(seen)           # O(n) overall`,
    why: "There's only one visible loop, but `in` on a list is a loop too. A set (or `len(set(nums))`) makes each check instant.",
  },

  predict: {
    code: `n = 8
steps = 0
while n > 1:
    n //= 2
    steps += 1
print(steps)
`,
    options: ["3", "8", "4", "7"],
    answer: 0,
    explanation: "8 → 4 → 2 → 1 takes 3 halvings. That's log₂ 8 = 3: halving loops are O(log n), so even n = 1,000,000 needs only 20 steps.",
  },

  exercises: [
    {
      id: "dsapy-bigo-1",
      title: "Will it fit the budget?",
      difficulty: "easy",
      prompt: [
        "Write `fits(n, kind)` that returns True when the number of steps is at most **10,000,000** (one second of Python).",
        "The kinds are `\"n\"` (n steps), `\"n^2\"` (n × n), `\"n log n\"` (n × log₂ n, use `math.log2`) and `\"2^n\"` (2 to the power n).",
      ],
      starter: `import math

def fits(n, kind):
    pass

print(fits(100_000, "n^2"))      # False: 10 billion steps
print(fits(100_000, "n log n"))  # True: about 1.7 million
`,
      tests: `
assert fits(100_000, "n^2") is False, "100,000² is 10 billion steps: far too many, so False."
assert fits(1_000, "n^2") is True, "1,000² is 1 million steps: that fits, so True."
assert fits(100_000, "n log n") is True, "100,000 × log₂(100,000) is about 1.7 million: True."
assert fits(20, "2^n") is True, "2²⁰ is about 1 million: True."
assert fits(30, "2^n") is False, "2³⁰ is about 1 billion: False."
assert fits(10_000_000, "n") is True and fits(10_000_001, "n") is False, "Exactly 10,000,000 steps still fits; one more doesn't."
`,
      hints: [
        "First work out `steps` with an if/elif for each kind, then `return steps <= 10_000_000`.",
        "`n * n`, `n * math.log2(n)` and `2 ** n` give the step counts.",
      ],
      solution: `import math

def fits(n, kind):
    if kind == "n":
        steps = n
    elif kind == "n^2":
        steps = n * n
    elif kind == "n log n":
        steps = n * math.log2(n)
    else:
        steps = 2 ** n
    return steps <= 10_000_000

print(fits(100_000, "n^2"))      # False: 10 billion steps
print(fits(100_000, "n log n"))  # True: about 1.7 million
`,
    },
    {
      id: "dsapy-bigo-2",
      title: "First repeat",
      difficulty: "medium",
      prompt: [
        "`first_repeat(items)` returns the first item that shows up for the **second** time, reading left to right, or None if nothing repeats.",
        "Make it O(n): remember what you've seen in a **set**, not a list.",
      ],
      starter: `def first_repeat(items):
    seen = []
    for x in items:
        if x in seen:          # O(n) every time
            return x
        seen.append(x)

print(first_repeat([4, 7, 1, 7, 4]))   # 7
`,
      tests: `
assert first_repeat([4, 7, 1, 7, 4]) == 7, "7 is the first value seen twice (at index 3), so the answer is 7."
assert first_repeat([1, 2, 3]) is None, "Nothing repeats, so return None."
assert first_repeat([]) is None, "An empty list has no repeats: None."
assert first_repeat(["a", "a"]) == "a", "Two equal items in a row: 'a'."
class _Tag:
    checks = 0
    def __init__(self, n): self.n = n
    def __eq__(self, other):
        _Tag.checks += 1
        return isinstance(other, _Tag) and self.n == other.n
    def __hash__(self): return hash(self.n)
_items = [_Tag(i) for i in range(1500)] + [_Tag(0)]
_Tag.checks = 0
_r = first_repeat(_items)
assert _r is not None and _r.n == 0, "The only repeat in the big test is the first tag, which comes back at the very end."
assert _Tag.checks <= 5000, f"Your function compared items {_Tag.checks:,} times for 1,501 items. Keep a set of seen items so each check is one lookup."
`,
      hints: ["Start with `seen = set()` and use `seen.add(x)`.", "`x in seen` on a set is a single lookup, however big the set gets."],
      solution: `def first_repeat(items):
    seen = set()
    for x in items:
        if x in seen:
            return x
        seen.add(x)
    return None

print(first_repeat([4, 7, 1, 7, 4]))   # 7
`,
    },
    {
      id: "dsapy-bigo-3",
      title: "Best k days in a row",
      difficulty: "tricky",
      prompt: [
        "`best_window(sales, k)` returns the largest total of **k consecutive** days. The starter re-adds every window from scratch: O(n × k).",
        "Make it O(n) with a **sliding window**: add up the first k days once, then for each step add the new day and subtract the day that drops out.",
      ],
      starter: `def best_window(sales, k):
    best = None
    for i in range(len(sales) - k + 1):
        total = sum(sales[i:i + k])      # k additions for every window
        if best is None or total > best:
            best = total
    return best

print(best_window([1, 4, 2, 10, 2, 3, 1, 0, 20], 4))   # 24
`,
      tests: `
assert best_window([1, 4, 2, 10, 2, 3, 1, 0, 20], 4) == 24, "The best 4 days in a row are 3 + 1 + 0 + 20 = 24."
assert best_window([5, 5, 5], 3) == 15, "When k equals the number of days, the answer is the total: 15."
assert best_window([-5, -2, -9], 2) == -7, "All losses: the best window is -5 + -2 = -7."
assert best_window([3, 8, 1], 1) == 8, "With k = 1 it's the single best day: 8."
class _Num(int):
    ops = 0
    def __add__(self, o): _Num.ops += 1; return int(self) + int(o)
    def __radd__(self, o): _Num.ops += 1; return int(o) + int(self)
    def __sub__(self, o): _Num.ops += 1; return int(self) - int(o)
    def __rsub__(self, o): _Num.ops += 1; return int(o) - int(self)
_sales = [_Num(i % 97) for i in range(3000)]
_Num.ops = 0
_r = best_window(_sales, 600)
_plain = [i % 97 for i in range(3000)]
_want = max(sum(_plain[i:i + 600]) for i in range(3000 - 600 + 1))
assert _r == _want, f"For the big test the best 600-day total is {_want}, but you returned {_r!r}."
assert _Num.ops <= 7000, f"Your function did {_Num.ops:,} additions and subtractions for 3,000 days with k = 600. Slide the window: add the new day, subtract the old one."
`,
      hints: [
        "`window = sum(sales[:k])` once, and `best = window`. Then loop `for i in range(k, len(sales)):`.",
        "Inside the loop: `window += sales[i] - sales[i - k]`, then `best = max(best, window)`.",
      ],
      solution: `def best_window(sales, k):
    window = sum(sales[:k])
    best = window
    for i in range(k, len(sales)):
        window += sales[i] - sales[i - k]
        best = max(best, window)
    return best

print(best_window([1, 4, 2, 10, 2, 3, 1, 0, 20], 4))   # 24
`,
    },
  ],

  quiz: [
    {
      question: "A problem says n ≤ 100,000. Which solution is too slow?",
      options: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"],
      answer: 2,
      explanation: "100,000² is 10 billion steps, far over the roughly 10 million Python manages in a second.",
    },
    {
      question: "What is the Big-O of this loop?",
      code: `for x in nums:
    if x in other_list:
        print(x)`,
      options: ["O(n)", "O(n × m), where m is len(other_list)", "O(1)", "O(log n)"],
      answer: 1,
      explanation: "`in` on a list scans it, so each of the n rounds can cost m steps. Turning `other_list` into a set makes it O(n).",
    },
    {
      question: "Doubling n made a function take 4 times as long. Its Big-O is most likely…",
      options: ["O(n)", "O(log n)", "O(n²)", "O(2ⁿ)"],
      answer: 2,
      explanation: "(2n)² = 4n²: quadratic code gets four times slower when the input doubles.",
    },
  ],
};

export default lesson;
