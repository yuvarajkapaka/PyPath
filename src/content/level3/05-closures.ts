import type { Lesson } from "../types.ts";
import VISUALS from "./visuals.ts";
import TALKS from "./talks.ts";

const lesson: Lesson = {
  id: "closures",
  level: 3,
  title: "Closures",
  summary: "Inner functions that remember their surroundings.",
  glyph: "inner",
  topic: "Functions",
  minutes: 12,
  depth: "outline",

  visual: VISUALS["closures"],
  talk: TALKS["closures"],

  idea: {
    text: [
      "A **closure** is an inner function that remembers variables from the function it was made in, even after that outer function has finished.",
      "This lets you build little function factories: `make_multiplier(3)` returns a function that always multiplies by 3. Use `nonlocal` if the inner function needs to *change* a remembered value.",
    ],
    example: {
      title: "The pre-set coffee button",
      text: ["A café sets one button to \"strong, two sugars\". Every press remembers that setting. A closure is a function with its settings baked in."],
    },
  },

  example: {
    intro: "A multiplier factory, a counter that remembers its count, and a GST calculator with its rate baked in.",
    code: `def make_multiplier(factor):
    def multiply(x):
        return x * factor          # remembers factor
    return multiply

double = make_multiplier(2)
triple = make_multiplier(3)
print(double(10), triple(10))

def make_counter():
    count = 0
    def counter():
        nonlocal count             # change the remembered value
        count += 1
        return count
    return counter

next_token = make_counter()
print(next_token(), next_token(), next_token())

def make_gst(rate):
    return lambda price: round(price * (1 + rate / 100), 2)

food_gst = make_gst(5)
print(food_gst(200))
`,
  },

  keyPoints: [
    "An inner function can use the outer function's variables, and it keeps them after the outer one returns.",
    "Every call of the outer function makes a **fresh** closure with its own remembered values.",
    "To change a remembered variable, declare it `nonlocal` inside the inner function.",
  ],
  mistake: {
    title: "Closures in a loop all see the last value",
    wrong: `funcs = []
for i in range(3):
    funcs.append(lambda: i)
print([f() for f in funcs])    # [2, 2, 2]`,
    right: `funcs = []
for i in range(3):
    funcs.append(lambda i=i: i)
print([f() for f in funcs])    # [0, 1, 2]`,
    why: "Closures remember the *variable*, not its value at that moment. By the time you call them, the loop has finished and `i` is 2. A default argument (`i=i`) saves the current value.",
  },

  predict: {
    code: `def outer():
    msg = "hello"
    def inner():
        return msg + "!"
    msg = "bye"
    return inner

print(outer()())
`,
    options: ["bye!", "hello!", "hello", "An error"],
    answer: 0,
    explanation: "`inner` looks up `msg` when it *runs*, not when it was written. By then `msg` is \"bye\".",
  },

  exercises: [
    {
      id: "closures-1",
      title: "Make a greeter",
      difficulty: "easy",
      prompt: [
        "Write `make_greeter(greeting)` that returns a function. The returned function takes a `name` and returns `f\"{greeting}, {name}!\"`.",
      ],
      starter: `def make_greeter(greeting):
    # Define an inner function and return it
    pass

hello = make_greeter("Namaste")
print(hello("Asha"))
`,
      tests: `
_g = make_greeter("Namaste")
assert callable(_g), "make_greeter should return a function."
assert _g("Asha") == "Namaste, Asha!", f"Expected 'Namaste, Asha!', got {_g('Asha')!r}."
_v = make_greeter("Vanakkam")
assert _v("Ravi") == "Vanakkam, Ravi!" and _g("Ravi") == "Namaste, Ravi!", "Each greeter should remember its own greeting."
`,
      hints: ["Inside: `def greet(name):` that returns the f-string.", "After the inner function: `return greet` (no brackets)."],
      solution: `def make_greeter(greeting):
    def greet(name):
        return f"{greeting}, {name}!"
    return greet

hello = make_greeter("Namaste")
print(hello("Asha"))
`,
    },
    {
      id: "closures-2",
      title: "Discount factory",
      difficulty: "medium",
      prompt: [
        "Write `make_discount(percent)` that returns a function taking a `price` and returning the price after that percent off, rounded to 2 decimals.",
        "`ten_off = make_discount(10)` then `ten_off(500)` → `450.0`",
      ],
      starter: `def make_discount(percent):
    pass

ten_off = make_discount(10)
print(ten_off(500))
`,
      tests: `
_ten = make_discount(10)
assert _ten(500) == 450.0, f"10% off 500 is 450.0, but you returned {_ten(500)!r}."
assert make_discount(25)(80) == 60.0, f"25% off 80 is 60.0, but you returned {make_discount(25)(80)!r}."
assert make_discount(33)(99.99) == 66.99, f"33% off 99.99 is 66.99 after rounding, but you returned {make_discount(33)(99.99)!r}."
assert _ten(100) == 90.0, "The first discount should still be 10% after making another one."
`,
      hints: [
        "The inner function: `def apply(price): return round(price * (100 - percent) / 100, 2)`.",
        "Return the inner function: `return apply`.",
      ],
      solution: `def make_discount(percent):
    def apply(price):
        return round(price * (100 - percent) / 100, 2)
    return apply

ten_off = make_discount(10)
print(ten_off(500))
`,
    },
    {
      id: "closures-3",
      title: "Average so far",
      difficulty: "tricky",
      prompt: [
        "Write `make_averager()` that returns a function `add(score)`. Each call adds a score and returns the **average of all scores added so far**.",
        "Each averager must keep its own scores.",
      ],
      starter: `def make_averager():
    pass

avg = make_averager()
print(avg(10))
print(avg(20))
print(avg(30))
`,
      tests: `
_avg = make_averager()
assert callable(_avg), "make_averager() should return a function."
_r1 = _avg(10)
assert _r1 == 10, f"After adding 10, the average is 10, but you returned {_r1!r}."
_r2 = _avg(20)
assert _r2 == 15, f"After 10 and 20, the average is 15, but you returned {_r2!r}."
_r3 = _avg(30)
assert _r3 == 20, f"After 10, 20 and 30, the average is 20, but you returned {_r3!r}."
_other = make_averager()
assert _other(100) == 100, "A new averager should start fresh: make_averager(), then add(100), should return 100."
`,
      hints: [
        "Keep `scores = []` in the outer function. Lists can be changed without `nonlocal` (you're not re-assigning the name).",
        "In `add(score)`: `scores.append(score)` then `return sum(scores) / len(scores)`.",
      ],
      solution: `def make_averager():
    scores = []
    def add(score):
        scores.append(score)
        return sum(scores) / len(scores)
    return add

avg = make_averager()
print(avg(10))
print(avg(20))
print(avg(30))
`,
    },
  ],

  quiz: [
    {
      question: "What does a closure remember?",
      options: ["Nothing after the outer function ends", "Variables from the function it was created in", "Only global variables", "Its own past return values"],
      answer: 1,
      explanation: "The inner function carries the outer function's variables with it.",
    },
    {
      question: "What does this print?",
      code: `def make_adder(n):
    return lambda x: x + n

add5 = make_adder(5)
print(add5(10))`,
      options: ["15", "5", "10", "An error"],
      answer: 0,
      explanation: "`add5` remembers n = 5, so `add5(10)` is 10 + 5.",
    },
    {
      question: "Which keyword lets an inner function change a remembered variable?",
      options: ["global", "nonlocal", "static", "outer"],
      answer: 1,
      explanation: "`nonlocal` points at the enclosing function's variable. `global` would point at the file-level one.",
    },
  ],
};

export default lesson;
