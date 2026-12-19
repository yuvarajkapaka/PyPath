import type { Lesson } from "../types.ts";
import VISUALS from "./visuals.ts";
import TALKS from "./talks.ts";

const IS_GEN = (fn: string) =>
  `import inspect as _inspect
assert _inspect.isgeneratorfunction(${fn}), "It works! Now make ${fn} a generator: use yield instead of building and returning a list."`;

const lesson: Lesson = {
  id: "iterators-generators",
  level: 3,
  title: "Iterators & generators",
  summary: "Produce values one at a time with yield.",
  glyph: "yield",
  topic: "Functions",
  minutes: 18,
  depth: "full",

  visual: VISUALS["iterators-generators"],
  talk: TALKS["iterators-generators"],

  idea: {
    text: [
      "An **iterator** hands out values one at a time. Every `for` loop uses one: it keeps asking for the `next()` value until there are none left.",
      "A **generator** is the easiest way to make your own iterator. It's a function that uses `yield` instead of `return`. Each `yield` hands out one value and *pauses*; the function carries on from that spot when the next value is wanted.",
      "Generators make values only when asked, so they can handle huge, or even endless, sequences without filling up memory.",
    ],
    example: {
      title: "The token machine at the bank",
      text: [
        "The token machine doesn't print 500 tokens every morning. It prints the next one only when a customer presses the button.",
        "A generator works the same way: one value per request, and it remembers where it was.",
      ],
    },
  },

  example: {
    intro: "An endless token machine, a countdown used in a for loop, a lazy generator expression, and `next()` by hand.",
    code: `def token_machine(start):
    number = start
    while True:                  # endless, and that's fine
        yield f"A{number:03}"
        number += 1

tokens = token_machine(1)
print(next(tokens))
print(next(tokens))
print(next(tokens))

def countdown(n):
    while n > 0:
        yield n
        n -= 1

for x in countdown(3):
    print("T-minus", x)

# A generator expression: like a list comprehension, but lazy
squares = (n * n for n in range(1, 100_001))
print("Sum of 100,000 squares:", sum(squares))

nums = iter([10, 20])
print(next(nums), next(nums))
`,
    tryThis: ["Call `next(nums)` a third time. What happens?", "Start the token machine at 99."],
  },

  keyPoints: [
    "A function with `yield` returns a **generator**. Calling it doesn't run the body yet.",
    "`next(gen)` runs it up to the next `yield`. A `for` loop calls `next` for you until the generator ends.",
    "A generator can only be used **once**. When it's finished, it gives nothing more.",
    "`(x for x in items)`, with round brackets, is a generator expression: a lazy list comprehension.",
  ],
  mistake: {
    title: "Using a generator twice",
    wrong: `evens = (n for n in range(10) if n % 2 == 0)
print(sum(evens))    # 20
print(sum(evens))    # 0 -- already used up!`,
    right: `evens = [n for n in range(10) if n % 2 == 0]
print(sum(evens))    # 20
print(sum(evens))    # 20`,
    why: "A generator hands out each value once. To use the values again, keep them in a list, or make a fresh generator.",
  },

  predict: {
    code: `def gen():
    print("start")
    yield 1
    print("middle")
    yield 2

g = gen()
print("made")
print(next(g))
`,
    options: ["made\nstart\n1", "start\nmade\n1", "start\n1\nmiddle\n2\nmade", "made\n1"],
    answer: 0,
    explanation: "`gen()` only creates the generator, so \"made\" prints first. `next(g)` runs until the first `yield`: \"start\", then 1. \"middle\" never runs because nobody asked for a second value.",
  },

  exercises: [
    {
      id: "generators-1",
      title: "Even numbers",
      difficulty: "easy",
      prompt: [
        "Write a **generator** `evens(n)` that yields 0, 2, 4, ... up to and including `n` (if `n` is even).",
        "`list(evens(10))` → `[0, 2, 4, 6, 8, 10]`",
      ],
      starter: `def evens(n):
    # Use yield inside a loop
    pass

print(list(evens(10)))
`,
      tests: `
assert list(evens(10)) == [0, 2, 4, 6, 8, 10], f"list(evens(10)) should be [0, 2, 4, 6, 8, 10], but it is {list(evens(10))!r}."
assert list(evens(5)) == [0, 2, 4], f"list(evens(5)) should be [0, 2, 4], but it is {list(evens(5))!r}."
assert list(evens(0)) == [0], f"list(evens(0)) should be [0], but it is {list(evens(0))!r}."
${IS_GEN("evens")}
`,
      hints: ["`for x in range(0, n + 1, 2):`", "Inside the loop: `yield x`."],
      solution: `def evens(n):
    for x in range(0, n + 1, 2):
        yield x

print(list(evens(10)))
`,
    },
    {
      id: "generators-2",
      title: "Running balance",
      difficulty: "medium",
      prompt: [
        "Write a generator `running_total(amounts)` that yields the total **so far** after each amount.",
        "`list(running_total([100, 50, -30]))` → `[100, 150, 120]`",
      ],
      starter: `def running_total(amounts):
    pass

for balance in running_total([100, 50, -30]):
    print(balance)
`,
      tests: `
assert list(running_total([100, 50, -30])) == [100, 150, 120], f"Expected [100, 150, 120], got {list(running_total([100, 50, -30]))!r}."
assert list(running_total([])) == [], "An empty list should yield nothing."
assert list(running_total([5])) == [5], "A single amount should yield just that amount."
${IS_GEN("running_total")}
`,
      hints: ["Start with `total = 0`, then loop over the amounts.", "In the loop: `total += a` and then `yield total`."],
      solution: `def running_total(amounts):
    total = 0
    for a in amounts:
        total += a
        yield total

for balance in running_total([100, 50, -30]):
    print(balance)
`,
    },
    {
      id: "generators-3",
      title: "Endless Fibonacci",
      difficulty: "tricky",
      prompt: [
        "Write an **endless** generator `fibonacci()` that yields 0, 1, 1, 2, 3, 5, 8, ... (each number is the sum of the two before it).",
        "Then write `take(gen, n)` that returns the first `n` values of any generator as a list. Careful: you can't loop over an endless generator to the end!",
      ],
      starter: `def fibonacci():
    pass

def take(gen, n):
    pass

print(take(fibonacci(), 10))
`,
      tests: `
_got = take(fibonacci(), 10)
assert _got == [0, 1, 1, 2, 3, 5, 8, 13, 21, 34], f"take(fibonacci(), 10) should be [0, 1, 1, 2, 3, 5, 8, 13, 21, 34], but it is {_got!r}."
assert take(fibonacci(), 0) == [], "take(..., 0) should give []."
assert take(iter("abc"), 2) == ["a", "b"], "take should work with any iterator: take(iter('abc'), 2) == ['a', 'b']."
${IS_GEN("fibonacci")}
`,
      hints: [
        "fibonacci: `a, b = 0, 1`, then `while True:` `yield a` and `a, b = b, a + b`.",
        "take: `return [next(gen) for _ in range(n)]`.",
      ],
      solution: `def fibonacci():
    a, b = 0, 1
    while True:
        yield a
        a, b = b, a + b

def take(gen, n):
    return [next(gen) for _ in range(n)]

print(take(fibonacci(), 10))
`,
    },
  ],

  quiz: [
    {
      question: "What does `yield` do?",
      options: ["Ends the function for good", "Hands out a value and pauses the function", "Prints a value", "Creates a list"],
      answer: 1,
      explanation: "`yield` gives one value back and freezes the function right there until the next value is asked for.",
    },
    {
      question: "What does this print?",
      code: `g = (n * 2 for n in [1, 2, 3])
print(list(g), list(g))`,
      options: ["[2, 4, 6] []", "[2, 4, 6] [2, 4, 6]", "[] []", "An error"],
      answer: 0,
      explanation: "The first `list(g)` uses up the generator. The second one gets nothing.",
    },
    {
      question: "Why use a generator for a huge range of numbers?",
      options: ["It's always quicker to write", "It makes values one at a time, so it doesn't fill memory", "It sorts them for you", "It can be reused many times"],
      answer: 1,
      explanation: "Only one value exists at a time, so a million values need about as much memory as one.",
    },
  ],
};

export default lesson;
