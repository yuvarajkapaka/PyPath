import type { Lesson } from "../types.ts";
import VISUALS from "./visuals.ts";
import TALKS from "./talks.ts";

const lesson: Lesson = {
  id: "functions",
  level: 1,
  title: "Functions",
  summary: "Name a set of steps and reuse it with def and return.",
  glyph: "def",
  topic: "Functions",
  minutes: 18,

  visual: VISUALS["functions"],
  talk: TALKS["functions"],

  idea: {
    text: [
      "A **function** is a named set of steps you can use again and again.",
      "You create it once with `def`, then **call** it by name whenever you need it.",
      "You can give it inputs (called **parameters**), and it can hand back an answer with `return`.",
    ],
    example: {
      title: "Paying with UPI",
      text: [
        "When you pay with UPI, you only enter the amount and who to pay. You don't think about all the bank steps happening inside.",
        "A function is the same: you give it inputs, it does the work, and it hands back the result.",
      ],
    },
  },

  example: {
    intro: "Three small functions: one prints, one returns a price, one decides a grade.",
    code: `def greet(name):
    print(f"Namaste, {name}!")

greet("Asha")
greet("Ravi")

def gst_price(price, rate=18):
    tax = price * rate / 100
    return price + tax

print(gst_price(100))        # uses the default rate of 18
print(gst_price(100, 5))     # 5% GST

def grade(marks):
    if marks >= 75:
        return "Distinction"
    if marks >= 35:
        return "Pass"
    return "Fail"

for m in [92, 50, 20]:
    print(m, "->", grade(m))
`,
    tryThis: ["Call `greet` with your own name.", "Print `gst_price(250, 12)`."],
  },

  keyPoints: [
    "Define a function with `def name(parameters):` and indent the steps under it.",
    "Run it by calling it: `name(arguments)`. Defining it alone doesn't run anything.",
    "`return` sends a value back and ends the function. With no `return`, a function gives back `None`.",
    "Parameters can have default values: `def pay(amount, tip=0):`.",
    "`print` shows a value on the screen. `return` hands it back to your code so you can use it.",
  ],
  mistake: {
    title: "Printing instead of returning",
    wrong: `def add(a, b):
    print(a + b)

total = add(2, 3)
print(total * 2)     # TypeError: None * 2`,
    right: `def add(a, b):
    return a + b

total = add(2, 3)
print(total * 2)     # 10`,
    why: "The first function only shows the answer on screen. It gives back `None`, so `total` is None and the maths fails.",
  },

  predict: {
    code: `def double(n):
    return n * 2

def show(n):
    print(n * 2)

a = double(4)
b = show(4)
print(a, b)
`,
    options: ["8\n8 None", "8 8", "8\n8 8", "None 8"],
    answer: 0,
    explanation:
      "`show(4)` prints 8 straight away, but returns nothing, so `b` is None. Then the last line prints `8 None`.",
  },

  exercises: [
    {
      id: "functions-1",
      title: "Area of a rectangle",
      difficulty: "easy",
      prompt: ["Finish `area(width, height)` so it **returns** the area of a rectangle (width × height)."],
      starter: `def area(width, height):
    # Return the area of the rectangle
    pass


print(area(4, 5))
`,
      tests: `
assert area(4, 5) == 20, f"Your function returned {area(4, 5)!r}, but area(4, 5) should return 20."
assert area(1, 1) == 1, f"area(1, 1) should return 1, but you returned {area(1, 1)!r}."
assert area(7, 3) == 21, f"area(7, 3) should return 21, but you returned {area(7, 3)!r}."
`,
      hints: ["Replace `pass` with a `return` line.", "`return width * height`"],
      solution: `def area(width, height):
    return width * height


print(area(4, 5))
`,
    },
    {
      id: "functions-2",
      title: "Auto-rickshaw fare",
      difficulty: "medium",
      prompt: [
        "Write `auto_fare(km)`. The first 2 km cost Rs 30 in total (the minimum fare). Every km after that costs Rs 15 more.",
        "So `auto_fare(1)` is 30, `auto_fare(2)` is 30, and `auto_fare(5)` is 30 + 3 × 15 = 75.",
      ],
      starter: `def auto_fare(km):
    # Return the fare in rupees
    pass


print(auto_fare(5))
`,
      tests: `
for _km, _want in [(1, 30), (2, 30), (3, 45), (5, 75), (10, 150)]:
    assert auto_fare(_km) == _want, f"auto_fare({_km}) should be {_want}, but your function returned {auto_fare(_km)!r}."
`,
      hints: ["Use `if km <= 2:` for the minimum fare.", "Otherwise `return 30 + (km - 2) * 15`."],
      solution: `def auto_fare(km):
    if km <= 2:
        return 30
    return 30 + (km - 2) * 15


print(auto_fare(5))
`,
    },
    {
      id: "functions-3",
      title: "Strong password?",
      difficulty: "tricky",
      prompt: [
        "Write `is_strong(password)` that returns `True` only if the password:",
        "has at least 8 characters, has at least one digit, **and** has at least one capital letter. Otherwise it returns `False`.",
        "Tip: `\"7\".isdigit()` is True and `\"K\".isupper()` is True.",
      ],
      starter: `def is_strong(password):
    # Return True or False
    pass


print(is_strong("Chai2024"))
`,
      tests: `
_cases = [("Chai2024", True), ("chai2024", False), ("Chai", False), ("CHAITIME", False), ("Mumbai@9876", True), ("12345678", False), ("A1bcdefg", True)]
for _pw, _want in _cases:
    _got = is_strong(_pw)
    assert _got is _want, f"is_strong({_pw!r}) should return {_want}, but your function returned {_got!r}."
`,
      hints: [
        "Start with `has_digit = False` and `has_upper = False`, then loop over each character and switch them to True when you find one.",
        "At the end: `return len(password) >= 8 and has_digit and has_upper`.",
      ],
      solution: `def is_strong(password):
    has_digit = False
    has_upper = False
    for ch in password:
        if ch.isdigit():
            has_digit = True
        if ch.isupper():
            has_upper = True
    return len(password) >= 8 and has_digit and has_upper


print(is_strong("Chai2024"))
`,
    },
  ],

  quiz: [
    {
      question: "What does a function give back if it has no `return`?",
      options: ["0", "An empty string", "None", "An error"],
      answer: 2,
      explanation: "A function without `return` gives back `None`, Python's way of saying \"nothing\".",
    },
    {
      question: "What does `f()` give?",
      code: `def f(x=3):
    return x * 2`,
      options: ["3", "6", "None", "An error, because x is missing"],
      answer: 1,
      explanation: "x has a default value of 3, so calling `f()` uses it: 3 × 2 = 6.",
    },
    {
      question: "Which line actually runs the function?",
      options: ["def greet():", "greet", "greet()", "return greet"],
      answer: 2,
      explanation: "The brackets `()` call the function. Just writing `greet` only names it without running it.",
    },
  ],
};

export default lesson;
