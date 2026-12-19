import type { Lesson } from "../types.ts";
import VISUALS from "./visuals.ts";
import TALKS from "./talks.ts";

const lesson: Lesson = {
  id: "dsa-recursion-limit",
  level: 4,
  title: "Recursion and its limit",
  summary: "Base cases, the call stack, memoising, and Python's 1000-call limit.",
  glyph: "f(n−1)",
  topic: "Recursion",
  minutes: 16,

  visual: VISUALS["dsa-recursion-limit"],
  talk: TALKS["dsa-recursion-limit"],

  idea: {
    text: [
      "You're in a long queue and want to know your place. You can't see the front, so you ask the person ahead. They ask the person ahead of them, and so on, until the very first person says \"I'm number 1\". Each answer travels back down the line, plus one each time. That's **recursion**: a function that solves a problem by asking a smaller version of itself.",
      "Every recursive function needs a **base case** that answers directly (the first person in line), and a **recursive case** that moves closer to it. Each waiting call sits on the **call stack** until the answer comes back.",
      "Python allows about **1000** nested calls; go deeper and you get a `RecursionError`. DSA tests on PyPath keep recursion depth under about 900. For deeper inputs (like a 100,000-node linked list), use a loop. And if the same calls repeat (like Fibonacci), **memoise** them with `@cache`.",
    ],
    example: {
      title: "Why not just raise the limit?",
      text: ["`sys.setrecursionlimit(10**6)` lets Python go deeper, but each call still uses real memory. Very deep recursion can crash Python entirely, especially in a browser. A loop with your own stack is the safe fix."],
    },
  },

  example: {
    intro: "The queue question, a RecursionError being caught, and the same Fibonacci with and without memo.",
    code: `def place_in_line(people_ahead):
    if people_ahead == 0:            # base case: I'm at the front
        return 1
    return place_in_line(people_ahead - 1) + 1

print(place_in_line(4))

try:
    place_in_line(5000)
except RecursionError as e:
    print("RecursionError:", e)

calls = 0
def slow_fib(n):
    global calls
    calls += 1
    return n if n < 2 else slow_fib(n - 1) + slow_fib(n - 2)

slow_fib(20)
print("calls without memo:", calls)

from functools import cache

@cache
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)

print("fib(90) =", fib(90))
`,
    tryThis: ["Change `slow_fib(20)` to `slow_fib(25)`. How much does `calls` grow?", "Rewrite `place_in_line` as a loop."],
  },

  keyPoints: [
    "Base case first, then a recursive call on a **smaller** input. Make sure every path reaches the base case.",
    "Python stops at about 1000 nested calls with `RecursionError`. Deep inputs need a loop (and a list used as a stack).",
    "When the same arguments come up again and again, add `@cache` (from functools) or a dict memo: exponential becomes linear.",
    "Halving the input each call (`n // 2`) needs only about log₂ n calls, so it never gets near the limit.",
  ],
  mistake: {
    title: "A base case that gets skipped",
    wrong: `def count_down(n):
    if n == 0:
        return "lift off"
    return count_down(n - 2)    # count_down(5) jumps 5, 3, 1, -1, … never 0`,
    right: `def count_down(n):
    if n <= 0:                  # catches every way of getting past the end
        return "lift off"
    return count_down(n - 2)`,
    why: "If the recursive step can jump over the base case, the calls never stop until Python hits the limit.",
  },

  predict: {
    code: `def f(n):
    if n == 0:
        return 0
    return n + f(n - 1)

print(f(4))
`,
    options: ["10", "4", "24", "0"],
    answer: 0,
    explanation: "f(4) = 4 + f(3) = 4 + 3 + f(2) = … = 4 + 3 + 2 + 1 + 0 = 10.",
  },

  exercises: [
    {
      id: "dsapy-rec-1",
      title: "Digit sum, recursively",
      difficulty: "easy",
      prompt: [
        "Write `digit_sum(n)` for a non-negative integer, **using recursion**: the last digit `n % 10` plus the digit sum of the rest, `n // 10`.",
        "The base case: a number below 10 is its own digit sum.",
      ],
      starter: `def digit_sum(n):
    pass

print(digit_sum(4096))   # 19
`,
      tests: `
assert digit_sum(4096) == 19, f"4 + 0 + 9 + 6 = 19, got {digit_sum(4096)!r}."
assert digit_sum(7) == 7, "A single digit is its own sum."
assert digit_sum(0) == 0, "digit_sum(0) is 0."
assert digit_sum(10 ** 50) == 1, "1 followed by 50 zeros: 1."
assert __source__.count("digit_sum(") >= 2, "Use recursion: digit_sum should call itself."
`,
      hints: ["Base case: `if n < 10: return n`.", "Recursive case: `return n % 10 + digit_sum(n // 10)`."],
      solution: `def digit_sum(n):
    if n < 10:
        return n
    return n % 10 + digit_sum(n // 10)

print(digit_sum(4096))   # 19
`,
    },
    {
      id: "dsapy-rec-2",
      title: "Fast power",
      difficulty: "medium",
      prompt: [
        "`power(x, n, m)` returns xⁿ mod m, **recursively**, without `**` or `pow()`. Calling it n times would hit the recursion limit for n = 1,000,000.",
        "Halve instead: compute `half = power(x, n // 2, m)`; then xⁿ is `half * half` (times one more x if n is odd), all mod m. The base case: n = 0 gives `1 % m`.",
      ],
      starter: `def power(x, n, m):
    if n == 0:
        return 1 % m
    return x * power(x, n - 1, m) % m     # n calls deep: too many!

print(power(2, 10, 1000))   # 24
`,
      tests: `
assert power(2, 10, 1000) == 24, "2¹⁰ = 1024, and 1024 mod 1000 is 24."
assert power(3, 0, 7) == 1, "Anything to the power 0 is 1."
assert power(5, 3, 1) == 0, "Everything mod 1 is 0."
_r = power(2, 10 ** 6, 10 ** 9 + 7)
_want = pow(2, 10 ** 6, 10 ** 9 + 7)
assert _r == _want, f"2 to the power 1,000,000 mod 1,000,000,007 should be {_want}, got {_r!r}."
assert "**" not in __source__ and "pow(" not in __source__, "Don't use ** or pow(): halve n in each call instead."
`,
      hints: ["`half = power(x, n // 2, m)` and `result = half * half % m`.", "If `n % 2 == 1`, multiply by x once more: `result = result * x % m`."],
      solution: `def power(x, n, m):
    if n == 0:
        return 1 % m
    half = power(x, n // 2, m)
    result = half * half % m
    if n % 2 == 1:
        result = result * x % m
    return result

print(power(2, 10, 1000))   # 24
`,
    },
    {
      id: "dsapy-rec-3",
      title: "Climbing stairs",
      difficulty: "tricky",
      prompt: [
        "You climb stairs 1 or 2 steps at a time. `ways(n)` returns how many different ways there are to reach step n (`ways(0) = 1`, `ways(1) = 1`, `ways(3) = 3`).",
        "The rule `ways(n) = ways(n - 1) + ways(n - 2)` is right but repeats the same calls billions of times for n = 80. Memoise it with `@cache` so each n is worked out once.",
      ],
      starter: `def ways(n):
    if n <= 1:
        return 1
    return ways(n - 1) + ways(n - 2)

print(ways(10))   # 89
`,
      tests: `
assert ways(0) == 1 and ways(1) == 1, "ways(0) and ways(1) are both 1."
assert ways(3) == 3, "To reach step 3: 1+1+1, 1+2 or 2+1 = 3 ways."
assert ways(10) == 89, f"ways(10) is 89, got {ways(10)!r}."
assert hasattr(ways, "cache_info") or "memo" in __source__, "Memoise ways: put @cache (from functools) above it, or keep a memo dict."
if hasattr(ways, "cache_info") or "memo" in __source__:
    assert ways(80) == 37889062373143906, f"ways(80) is 37889062373143906, got {ways(80)!r}."
`,
      hints: ["`from functools import cache`, then put `@cache` on the line above `def ways(n):`.", "Nothing else changes: the cache remembers every answer."],
      solution: `from functools import cache

@cache
def ways(n):
    if n <= 1:
        return 1
    return ways(n - 1) + ways(n - 2)

print(ways(10))   # 89
`,
    },
  ],

  quiz: [
    {
      question: "What happens when a recursive function never reaches its base case?",
      options: ["It returns None", "It runs forever without error", "Python raises RecursionError after about 1000 calls", "It returns 0"],
      answer: 2,
      explanation: "Every call waits on the stack. Python stops at its recursion limit with a RecursionError.",
    },
    {
      question: "How deep does the recursion go for `power(x, 1_000_000, m)` when n is halved each call?",
      options: ["About 20 calls", "About 1,000 calls", "1,000,000 calls", "500,000 calls"],
      answer: 0,
      explanation: "Halving a million takes about 20 steps to reach 0 (2²⁰ ≈ 1,000,000).",
    },
    {
      question: "What does `@cache` do to a recursive function?",
      options: ["Raises the recursion limit", "Remembers results for arguments it has seen", "Makes it run in parallel", "Turns it into a loop"],
      answer: 1,
      explanation: "Repeated calls with the same arguments return the stored answer straight away, so overlapping subproblems are solved once.",
    },
  ],
};

export default lesson;
