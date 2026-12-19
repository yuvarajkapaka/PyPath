import type { Lesson } from "../types.ts";
import VISUALS from "./visuals.ts";
import TALKS from "./talks.ts";

const lesson: Lesson = {
  id: "modules",
  level: 2,
  title: "Modules",
  summary: "Use Python's ready-made toolboxes with import.",
  glyph: "import",
  topic: "Modules",
  minutes: 12,
  depth: "outline",

  visual: VISUALS["modules"],
  talk: TALKS["modules"],

  idea: {
    text: [
      "A **module** is a file of ready-made Python code. `import math` loads it, then you use its tools with a dot: `math.sqrt(16)`.",
      "Python comes with a big **standard library**: `math`, `random`, `datetime`, `statistics`, `collections` and many more. `from math import pi` grabs one name, and `import random as rnd` gives the module a short nickname.",
    ],
    example: {
      title: "The kitchen cupboard",
      text: ["You don't build a mixer before making chutney. You take it out of the cupboard and use it. Modules are Python's cupboard of ready tools."],
    },
  },

  example: {
    intro: "Four modules in a few lines: maths, an average, days until an exam, and a dice roll.",
    code: `import math
from statistics import mean
from datetime import date
import random as rnd

print(math.sqrt(144), math.ceil(4.1), round(math.pi, 4))

marks = [78, 85, 92]
print("Average:", mean(marks))

exam = date(2025, 3, 15)
today = date(2025, 3, 1)
print("Days left:", (exam - today).days)

rnd.seed(7)                  # same "random" numbers every run
print("Dice:", rnd.randint(1, 6))
`,
  },

  keyPoints: [
    "`import module`, then `module.name`. Or `from module import name` to use `name` directly.",
    "`import module as nick` gives a shorter name, like `import random as rnd`.",
    "Don't name your own file `random.py` or `math.py`: Python would import yours instead of the real one.",
  ],
  mistake: {
    title: "Forgetting the module name",
    wrong: `import math
print(sqrt(25))
# NameError: name 'sqrt' is not defined`,
    right: `import math
print(math.sqrt(25))

# or
from math import sqrt
print(sqrt(25))`,
    why: "`import math` brings in the module, not each function inside it. Use `math.sqrt`, or import the name itself with `from math import sqrt`.",
  },

  predict: {
    code: `from math import floor, ceil
print(floor(7.9), ceil(7.1))
`,
    options: ["7 8", "8 7", "7.9 7.1", "8 8"],
    answer: 0,
    explanation: "`floor` rounds down (7.9 → 7) and `ceil` rounds up (7.1 → 8).",
  },

  exercises: [
    {
      id: "modules-1",
      title: "Ladder length",
      difficulty: "easy",
      prompt: [
        "A ladder leans against a wall. Write `ladder_length(height, distance)` that returns its length using Pythagoras: the square root of `height² + distance²`.",
        "Use `math.sqrt`. `ladder_length(3, 4)` → `5.0`",
      ],
      starter: `import math

def ladder_length(height, distance):
    # Return the square root of height squared plus distance squared
    pass

print(ladder_length(3, 4))
`,
      tests: `
assert ladder_length(3, 4) == 5.0, f"ladder_length(3, 4) should be 5.0, but you returned {ladder_length(3, 4)!r}."
assert ladder_length(6, 8) == 10.0, f"ladder_length(6, 8) should be 10.0, but you returned {ladder_length(6, 8)!r}."
assert ladder_length(5, 12) == 13.0, f"ladder_length(5, 12) should be 13.0, but you returned {ladder_length(5, 12)!r}."
`,
      hints: ["`height ** 2` is height squared.", "`return math.sqrt(height ** 2 + distance ** 2)`"],
      solution: `import math

def ladder_length(height, distance):
    return math.sqrt(height ** 2 + distance ** 2)

print(ladder_length(3, 4))
`,
    },
    {
      id: "modules-2",
      title: "Days between dates",
      difficulty: "medium",
      prompt: [
        "Write `days_between(start, end)`. Both are dates written as text like `\"2025-01-01\"`. Return the number of days from start to end.",
        "`date.fromisoformat(\"2025-01-01\")` turns the text into a date. Subtracting two dates gives a gap with a `.days` value.",
      ],
      starter: `from datetime import date

def days_between(start, end):
    # Turn both texts into dates, subtract, return the days
    pass

print(days_between("2025-01-01", "2025-03-01"))
`,
      tests: `
assert days_between("2025-01-01", "2025-03-01") == 59, f"From 1 Jan to 1 Mar 2025 is 59 days, but you returned {days_between('2025-01-01', '2025-03-01')!r}."
assert days_between("2024-02-28", "2024-03-01") == 2, f"2024 is a leap year, so 28 Feb to 1 Mar is 2 days. You returned {days_between('2024-02-28', '2024-03-01')!r}."
assert days_between("2025-08-15", "2025-08-15") == 0, "The same date twice should give 0."
`,
      hints: [
        "`a = date.fromisoformat(start)` and the same for `end`.",
        "`return (b - a).days`",
      ],
      solution: `from datetime import date

def days_between(start, end):
    a = date.fromisoformat(start)
    b = date.fromisoformat(end)
    return (b - a).days

print(days_between("2025-01-01", "2025-03-01"))
`,
    },
    {
      id: "modules-3",
      title: "Most ordered items",
      difficulty: "tricky",
      prompt: [
        "Write `top_orders(orders, n)` that returns the `n` most common items as `(item, count)` tuples, most common first.",
        "Use `Counter` from the `collections` module: `Counter(list)` counts everything, and `.most_common(n)` gives the top n.",
        "Treat `\"Chai\"` and `\"chai\"` as the same item (use lower-case).",
      ],
      starter: `from collections import Counter

def top_orders(orders, n):
    # Count lower-case items and return the n most common
    pass

orders = ["chai", "Coffee", "chai", "samosa", "CHAI", "coffee"]
print(top_orders(orders, 2))
`,
      tests: `
_o = ["chai", "Coffee", "chai", "samosa", "CHAI", "coffee"]
_got = top_orders(_o, 2)
assert _got == [("chai", 3), ("coffee", 2)], f"Expected [('chai', 3), ('coffee', 2)], but you returned {_got!r}. Did you lower-case each item?"
_got = top_orders(["vada"], 1)
assert _got == [("vada", 1)], f"Expected [('vada', 1)], got {_got!r}."
assert isinstance(top_orders(_o, 1), list), "Return a list of tuples (most_common already gives one)."
`,
      hints: [
        "Make the lower-case list first: `[o.lower() for o in orders]`.",
        "`return Counter([o.lower() for o in orders]).most_common(n)`",
      ],
      solution: `from collections import Counter

def top_orders(orders, n):
    return Counter([o.lower() for o in orders]).most_common(n)

orders = ["chai", "Coffee", "chai", "samosa", "CHAI", "coffee"]
print(top_orders(orders, 2))
`,
    },
  ],

  quiz: [
    {
      question: "After `import random as rnd`, how do you call `randint`?",
      options: ["random.randint(1, 6)", "rnd.randint(1, 6)", "randint(1, 6)", "rnd(1, 6)"],
      answer: 1,
      explanation: "The nickname replaces the module name, so it's `rnd.randint`.",
    },
    {
      question: "Which line lets you write `sqrt(9)` directly?",
      options: ["import math", "from math import sqrt", "import sqrt", "math import sqrt"],
      answer: 1,
      explanation: "`from math import sqrt` brings the name `sqrt` itself into your file.",
    },
    {
      question: "Why is naming your own file `random.py` a bad idea?",
      options: [
        "`random` is a reserved word",
        "Python may import your file instead of the real random module",
        "File names can't start with r",
        "It deletes the real module",
      ],
      answer: 1,
      explanation: "Python looks in your folder first, so `import random` would load your file and the real tools would be missing.",
    },
  ],
};

export default lesson;
