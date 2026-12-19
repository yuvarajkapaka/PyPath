import type { Lesson } from "../types.ts";
import VISUALS from "./visuals.ts";
import TALKS from "./talks.ts";

const lesson: Lesson = {
  id: "if-else",
  level: 1,
  title: "if, elif & else",
  summary: "Let your program make decisions.",
  glyph: "if:",
  topic: "Control flow",
  minutes: 14,

  visual: VISUALS["if-else"],
  talk: TALKS["if-else"],

  idea: {
    text: [
      "Programs make choices with `if`. When the condition is `True`, the indented code under it runs.",
      "`elif` (short for \"else if\") checks another condition. `else` runs when nothing above was True.",
      "Python checks from top to bottom and runs **only the first** branch that matches.",
    ],
    example: {
      title: "A traffic signal",
      text: [
        "Red: stop. Yellow: get ready. Green: go. You look at one light and do one thing.",
        "`if / elif / else` works exactly like that: check each rule in order, act on the first one that's true, and skip the rest.",
      ],
    },
  },

  example: {
    intro: "Turn exam marks into a grade, then check an ATM withdrawal.",
    code: `marks = 72

if marks >= 90:
    grade = "A+"
elif marks >= 75:
    grade = "A"
elif marks >= 60:
    grade = "B"
elif marks >= 35:
    grade = "C"
else:
    grade = "Fail"

print("Marks:", marks, "Grade:", grade)

balance = 500
withdraw = 800
if withdraw <= balance and withdraw % 100 == 0:
    print("Please collect your cash")
else:
    print("Sorry, can't do that")
`,
    tryThis: ["Change `marks` to 95, then to 20.", "Change `withdraw` to 300. Then try 350."],
  },

  keyPoints: [
    "Every `if`, `elif` and `else` line ends with a colon `:`.",
    "The code inside is indented (4 spaces). That's how Python knows what belongs to the `if`.",
    "Compare with `==`, `!=`, `>`, `<`, `>=` and `<=`.",
    "Join conditions with `and` (both must be True) or `or` (at least one). `not` flips True and False.",
    "Only the first True branch runs, so order matters. Put the strictest check first.",
  ],
  mistake: {
    title: "Checks in the wrong order",
    wrong: `marks = 95
if marks >= 35:
    result = "Pass"
elif marks >= 90:
    result = "Distinction"   # never reached!`,
    right: `marks = 95
if marks >= 90:
    result = "Distinction"
elif marks >= 35:
    result = "Pass"`,
    why: "Python stops at the first True condition. 95 is also ≥ 35, so the first branch wins. Check the biggest number first.",
  },

  predict: {
    code: `temp = 31
if temp > 35:
    print("Very hot")
elif temp > 25:
    print("Warm")
elif temp > 15:
    print("Pleasant")
else:
    print("Cold")
`,
    options: ["Very hot", "Warm", "Warm\nPleasant", "Pleasant"],
    answer: 1,
    explanation: "31 is not > 35, but it is > 25, so `Warm` prints. Python then skips every other branch, even though 31 > 15 too.",
  },

  exercises: [
    {
      id: "if-1",
      title: "Even or odd",
      difficulty: "easy",
      prompt: [
        "Set `result` to `\"even\"` or `\"odd\"` depending on `number`, then print it.",
        "A number is even when dividing by 2 leaves no remainder.",
      ],
      starter: `number = 17

# Set result to "even" or "odd"


print(result)
`,
      tests: `
assert result == "odd", f"17 is odd, so result should be 'odd', but it is {result!r}."
assert __rerun__({"number = 17": "number = 10"})["result"] == "even", "When number is 10, result should be 'even'. Use % 2 to check."
assert __rerun__({"number = 17": "number = 0"})["result"] == "even", "0 counts as even too."
`,
      hints: ["`number % 2` is 0 for even numbers and 1 for odd numbers.", "`if number % 2 == 0:` then `result = \"even\"`, `else:` then `result = \"odd\"`."],
      solution: `number = 17

if number % 2 == 0:
    result = "even"
else:
    result = "odd"

print(result)
`,
    },
    {
      id: "if-2",
      title: "Movie ticket price",
      difficulty: "medium",
      prompt: [
        "Set `price` based on `age`:",
        "Under 12: Rs `100`. Age 60 or more: Rs `120`. Everyone else: Rs `200`.",
      ],
      starter: `age = 67

# Set price


print("Ticket price:", price)
`,
      tests: `
assert price == 120, f"Age 67 is a senior, so price should be 120, but it is {price!r}."
for _age, _want in [(8, 100), (11, 100), (12, 200), (30, 200), (59, 200), (60, 120)]:
    _got = __rerun__({"age = 67": f"age = {_age}"})["price"]
    assert _got == _want, f"For age {_age} the price should be {_want}, but your code gives {_got}."
`,
      hints: ["Use `if`, `elif` and `else` with three branches.", "`if age < 12:` → 100, `elif age >= 60:` → 120, `else:` → 200."],
      solution: `age = 67

if age < 12:
    price = 100
elif age >= 60:
    price = 120
else:
    price = 200

print("Ticket price:", price)
`,
    },
    {
      id: "if-3",
      title: "Leap year",
      difficulty: "tricky",
      prompt: [
        "Set `is_leap` to `True` or `False` for `year`. The rules:",
        "A year is a leap year if it divides by 4, **except** years that divide by 100, which are only leap years if they also divide by 400.",
        "So 2024 is a leap year, 1900 is not, and 2000 is.",
      ],
      starter: `year = 2024

# Set is_leap to True or False


print(year, "leap year?", is_leap)
`,
      tests: `
for _y, _want in [(2024, True), (2023, False), (1900, False), (2000, True), (2100, False), (1996, True)]:
    _got = __rerun__({"year = 2024": f"year = {_y}"})["is_leap"]
    assert _got is _want, f"For {_y}, is_leap should be {_want}, but your code gives {_got!r}."
`,
      hints: [
        "Check the 400 rule first, then the 100 rule, then the 4 rule.",
        "`is_leap = (year % 4 == 0 and year % 100 != 0) or year % 400 == 0`",
      ],
      solution: `year = 2024

if year % 400 == 0:
    is_leap = True
elif year % 100 == 0:
    is_leap = False
elif year % 4 == 0:
    is_leap = True
else:
    is_leap = False

print(year, "leap year?", is_leap)
`,
    },
  ],

  quiz: [
    {
      question: "What does this print?",
      code: `x = 10
if x > 5:
    print("big")
else:
    print("small")`,
      options: ["big", "small", "big\nsmall", "Nothing"],
      answer: 0,
      explanation: "10 > 5 is True, so the `if` branch runs and the `else` is skipped.",
    },
    {
      question: "What is `True and False`?",
      options: ["True", "False", "None", "An error"],
      answer: 1,
      explanation: "`and` needs **both** sides to be True. One is False, so the result is False.",
    },
    {
      question: "What's wrong with this code?",
      code: `if age > 18
    print("Adult")`,
      options: ["The colon is missing after the condition", "print doesn't need brackets", "age must be in quotes", "Nothing is wrong"],
      answer: 0,
      explanation: "Every `if` line must end with a colon. Without it, Python gives a SyntaxError: `expected ':'`.",
    },
  ],
};

export default lesson;
