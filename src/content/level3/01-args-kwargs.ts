import type { Lesson } from "../types.ts";
import VISUALS from "./visuals.ts";
import TALKS from "./talks.ts";

const lesson: Lesson = {
  id: "args-kwargs",
  level: 3,
  title: "*args & **kwargs",
  summary: "Functions that accept any number of arguments.",
  glyph: "*args",
  topic: "Functions",
  minutes: 15,
  depth: "full",

  visual: VISUALS["args-kwargs"],
  talk: TALKS["args-kwargs"],

  idea: {
    text: [
      "Sometimes you don't know how many values a function will get. `*args` collects any number of extra **positional** values into a tuple.",
      "`**kwargs` collects any number of extra **named** values (`key=value`) into a dictionary.",
      "The stars also work the other way round: `f(*my_list)` spreads a list into separate arguments, and `f(**my_dict)` spreads a dictionary into named ones.",
    ],
    example: {
      title: "Ordering at a dhaba",
      text: [
        "One customer orders a single roti, another orders five dishes. The waiter's notepad takes any number of items: that's `*args`.",
        "Special requests like \"less spicy\" or \"no onion\" are named extras: that's `**kwargs`.",
      ],
    },
  },

  example: {
    intro: "A bill that takes any number of prices, an order with any number of named requests, and the stars used to spread values.",
    code: `def bill(*prices):
    print("Got", len(prices), "prices:", prices)
    return sum(prices)

print(bill(40, 120))
print(bill(30, 30, 60, 15))

def order(dish, **requests):
    print("Dish:", dish)
    for key, value in requests.items():
        print(f"  {key} = {value}")

order("Paneer Butter Masala", spice="mild", extra_butter=True)

def greet(first, last):
    print(f"Hello, {first} {last}!")

name = ["Sachin", "Tendulkar"]
greet(*name)                      # spreads the list
info = {"first": "Mithali", "last": "Raj"}
greet(**info)                     # spreads the dictionary
`,
    tryThis: ["Call `bill()` with no prices at all.", "Add `table=4` to the order."],
  },

  keyPoints: [
    "`*args` gathers extra positional arguments into a **tuple**. `**kwargs` gathers extra named arguments into a **dict**.",
    "The names `args` and `kwargs` are just a habit. The stars are what matter, so `*prices` works too.",
    "Order in a definition: normal parameters, then `*args`, then keyword-only parameters, then `**kwargs`.",
    "In a call, `*a_list` spreads a list into positions and `**a_dict` spreads a dictionary into named arguments.",
  ],
  mistake: {
    title: "Passing a list where *args expects separate values",
    wrong: `def total(*nums):
    return sum(nums)

marks = [70, 80, 90]
print(total(marks))
# TypeError: unsupported operand type(s)`,
    right: `def total(*nums):
    return sum(nums)

marks = [70, 80, 90]
print(total(*marks))    # 240`,
    why: "Without the star, the whole list arrives as **one** argument, so `nums` is `([70, 80, 90],)`. `*marks` spreads it into three separate values.",
  },

  predict: {
    code: `def info(a, *rest, **extra):
    print(a, rest, extra)

info(1, 2, 3, x=4)
`,
    options: ["1 (2, 3) {'x': 4}", "1 [2, 3] {'x': 4}", "(1, 2, 3) {'x': 4}", "1 (2, 3, 4) {}"],
    answer: 0,
    explanation: "`a` takes the first value, `*rest` collects the other positional ones into a tuple, and `**extra` collects the named one into a dict.",
  },

  exercises: [
    {
      id: "args-1",
      title: "Average of anything",
      difficulty: "easy",
      prompt: [
        "Write `average(*nums)` that returns the average of however many numbers it's given.",
        "If it's given no numbers at all, return `0`.",
      ],
      starter: `def average(*nums):
    # nums is a tuple of all the numbers
    pass

print(average(10, 20, 30))
print(average())
`,
      tests: `
assert average(10, 20, 30) == 20, f"average(10, 20, 30) should be 20, but you returned {average(10, 20, 30)!r}."
assert average(5) == 5, f"average(5) should be 5, but you returned {average(5)!r}."
assert average(1, 2) == 1.5, f"average(1, 2) should be 1.5, but you returned {average(1, 2)!r}."
assert average() == 0, f"average() with no numbers should return 0, but you returned {average()!r}."
`,
      hints: ["`if not nums: return 0` handles the empty case.", "Otherwise `return sum(nums) / len(nums)`."],
      solution: `def average(*nums):
    if not nums:
        return 0
    return sum(nums) / len(nums)

print(average(10, 20, 30))
print(average())
`,
    },
    {
      id: "args-2",
      title: "Build a profile",
      difficulty: "medium",
      prompt: [
        "Write `make_profile(name, **details)` that returns a dictionary with `\"name\"` set to the name, plus every extra named detail.",
        "`make_profile(\"Asha\", city=\"Pune\", age=21)` → `{\"name\": \"Asha\", \"city\": \"Pune\", \"age\": 21}`",
      ],
      starter: `def make_profile(name, **details):
    # details is a dict of the named extras
    pass

print(make_profile("Asha", city="Pune", age=21))
`,
      tests: `
_got = make_profile("Asha", city="Pune", age=21)
assert _got == {"name": "Asha", "city": "Pune", "age": 21}, f"Expected {{'name': 'Asha', 'city': 'Pune', 'age': 21}}, but you returned {_got!r}."
_got = make_profile("Ravi")
assert _got == {"name": "Ravi"}, f"With no extras, expect {{'name': 'Ravi'}}, but you returned {_got!r}."
_got = make_profile("Zoya", job="pilot")
assert list(_got)[0] == "name", "Put the name first, then the details."
`,
      hints: [
        "Start with `profile = {\"name\": name}`.",
        "Then `profile.update(details)` and `return profile`. (Or in one line: `return {\"name\": name, **details}`.)",
      ],
      solution: `def make_profile(name, **details):
    return {"name": name, **details}

print(make_profile("Asha", city="Pune", age=21))
`,
    },
    {
      id: "args-3",
      title: "A flexible logger",
      difficulty: "tricky",
      prompt: [
        "Write `log(level, *messages, sep=\" \", **tags)` that returns one line of text:",
        "`[LEVEL]` in capitals, a space, then every message turned into text and joined with `sep`. If there are tags, add a space and each tag as `key=value`, **sorted by key**, separated by spaces.",
        "`log(\"info\", \"Order\", 42, \"placed\", user=\"asha\", city=\"pune\")` → `\"[INFO] Order 42 placed city=pune user=asha\"`",
      ],
      starter: `def log(level, *messages, sep=" ", **tags):
    pass

print(log("info", "Order", 42, "placed", user="asha", city="pune"))
print(log("warn", "low", "stock", sep="-"))
`,
      tests: `
_got = log("info", "Order", 42, "placed", user="asha", city="pune")
assert _got == "[INFO] Order 42 placed city=pune user=asha", f"Expected '[INFO] Order 42 placed city=pune user=asha', but you returned {_got!r}."
_got = log("warn", "low", "stock", sep="-")
assert _got == "[WARN] low-stock", f"Expected '[WARN] low-stock' (no tags, joined with '-'), but you returned {_got!r}."
_got = log("error", 404)
assert _got == "[ERROR] 404", f"Numbers must be turned into text too: expected '[ERROR] 404', got {_got!r}."
`,
      hints: [
        "`text = f\"[{level.upper()}] \" + sep.join(str(m) for m in messages)`",
        "If `tags`: `text += \" \" + \" \".join(f\"{k}={v}\" for k, v in sorted(tags.items()))`. Then return text.",
      ],
      solution: `def log(level, *messages, sep=" ", **tags):
    text = f"[{level.upper()}] " + sep.join(str(m) for m in messages)
    if tags:
        text += " " + " ".join(f"{k}={v}" for k, v in sorted(tags.items()))
    return text

print(log("info", "Order", 42, "placed", user="asha", city="pune"))
print(log("warn", "low", "stock", sep="-"))
`,
    },
  ],

  quiz: [
    {
      question: "Inside `def f(*args):`, what type is `args`?",
      options: ["list", "tuple", "dict", "set"],
      answer: 1,
      explanation: "Extra positional arguments are packed into a tuple.",
    },
    {
      question: "What does this print?",
      code: `def f(**kw):
    return len(kw)

print(f(a=1, b=2, c=3))`,
      options: ["3", "6", "1", "An error"],
      answer: 0,
      explanation: "`kw` is the dictionary `{'a': 1, 'b': 2, 'c': 3}`, which has 3 keys.",
    },
    {
      question: "What does `print(*[1, 2, 3])` show?",
      options: ["[1, 2, 3]", "1 2 3", "123", "(1, 2, 3)"],
      answer: 1,
      explanation: "The star spreads the list into three separate arguments, so it's the same as `print(1, 2, 3)`.",
    },
  ],
};

export default lesson;
