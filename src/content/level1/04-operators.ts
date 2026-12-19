import type { Lesson } from "../types.ts";
import VISUALS from "./visuals.ts";
import TALKS from "./talks.ts";

const lesson: Lesson = {
  id: "operators",
  level: 1,
  title: "Operators & math",
  summary: "Python as a calculator: + − × ÷, remainders, powers, comparisons.",
  glyph: "+ − ×",
  topic: "Basics",
  minutes: 12,

  visual: VISUALS["operators"],
  talk: TALKS["operators"],

  idea: {
    text: [
      "Python is a very good calculator. `+ - * /` work just like school maths.",
      "There are a few extras: `//` divides and drops the decimals, `%` gives the remainder, and `**` means \"to the power of\".",
      "Comparisons like `>` and `==` answer a question with `True` or `False`.",
    ],
    example: {
      title: "Splitting a restaurant bill",
      text: [
        "Five friends share a bill of Rs 1,234. `/` tells you each person's exact share: 246.8.",
        "`//` tells you the whole rupees each person pays (246), and `%` tells you how many rupees are left over (4) for someone to cover.",
      ],
    },
  },

  example: {
    intro: "Split a bill, try powers, and see how Python decides what to calculate first.",
    code: `bill = 1234
friends = 5

print("Exact share:", bill / friends)
print("Whole rupees each:", bill // friends)
print("Left over:", bill % friends)

print("2 to the power 10:", 2 ** 10)

# Order matters: * happens before +
print(10 + 2 * 3)      # 16
print((10 + 2) * 3)    # 36

# Comparisons give True or False
print(bill > 1000)
print(friends == 5)

score = 10
score += 5             # same as score = score + 5
print(score)
`,
    tryThis: ["Change `friends` to `4`. Is anything left over now?", "What is `7 % 2`? And `8 % 2`?"],
  },

  keyPoints: [
    "`/` always gives a float: `10 / 2` is `5.0`.",
    "`//` divides and drops the decimal part: `7 // 2` is `3`. `%` gives the remainder: `7 % 2` is `1`.",
    "`**` is power: `3 ** 2` is `9`.",
    "Python follows BODMAS: brackets first, then `**`, then `* / // %`, then `+ -`.",
    "One `=` stores a value. Two `==` compare values. Shortcuts like `x += 5` mean `x = x + 5`.",
  ],
  mistake: {
    title: "Expecting / to give a whole number",
    wrong: `boxes = 10 / 2
print(boxes)    # 5.0, not 5`,
    right: `boxes = 10 // 2
print(boxes)    # 5`,
    why: "`/` always gives a decimal number (a float). Use `//` when you want a whole number.",
  },

  predict: {
    code: `print(17 // 5)
print(17 % 5)
print(2 + 3 * 2)
`,
    options: ["3\n2\n8", "3.4\n2\n10", "3\n2\n10", "4\n2\n8"],
    answer: 0,
    explanation: "17 ÷ 5 is 3 with 2 left over, so `//` gives 3 and `%` gives 2. Then `3 * 2` happens first: 2 + 6 = 8.",
  },

  exercises: [
    {
      id: "operators-1",
      title: "Cricket run rate",
      difficulty: "easy",
      prompt: [
        "A team scored `186` runs in `20` overs. The **run rate** is runs divided by overs.",
        "Make `run_rate` and print it.",
      ],
      starter: `runs = 186
overs = 20

# Work out run_rate
`,
      tests: `
assert abs(run_rate - 9.3) < 1e-9, f"run_rate should be 9.3, but it is {run_rate!r}."
assert "/" in __source__, "Divide runs by overs using /."
assert "9.3" in __output__, "Print run_rate."
`,
      hints: ["Run rate = runs ÷ overs. In Python, ÷ is `/`.", "`run_rate = runs / overs` and then `print(run_rate)`."],
      solution: `runs = 186
overs = 20

run_rate = runs / overs
print(run_rate)
`,
    },
    {
      id: "operators-2",
      title: "Pack the laddoos",
      difficulty: "medium",
      prompt: [
        "A sweet shop has `50` laddoos. Each box holds `6`.",
        "Make `full_boxes` (how many boxes can be filled completely) and `left_over` (laddoos that don't fit in a full box).",
      ],
      starter: `laddoos = 50
per_box = 6

# Work out full_boxes and left_over


print("Full boxes:", full_boxes)
print("Left over:", left_over)
`,
      tests: `
assert full_boxes == 8, f"full_boxes should be 8, but it is {full_boxes!r}."
assert left_over == 2, f"left_over should be 2, but it is {left_over!r}."
_r = __rerun__({"laddoos = 50": "laddoos = 100"})
assert _r["full_boxes"] == 16 and _r["left_over"] == 4, "With 100 laddoos you should get 16 boxes and 4 left over. Use // and % with the variables."
`,
      hints: ["`//` gives how many whole times 6 fits into 50. `%` gives what's left.", "`full_boxes = laddoos // per_box` and `left_over = laddoos % per_box`."],
      solution: `laddoos = 50
per_box = 6

full_boxes = laddoos // per_box
left_over = laddoos % per_box

print("Full boxes:", full_boxes)
print("Left over:", left_over)
`,
    },
    {
      id: "operators-3",
      title: "ATM notes",
      difficulty: "tricky",
      prompt: [
        "An ATM pays out using as few notes as possible, with Rs 500, Rs 200 and Rs 100 notes.",
        "For `amount = 1800`, work out `notes_500`, `notes_200` and `notes_100`. (The answer is 3, 1 and 1.)",
        "Use the biggest note first, then deal with what's left.",
      ],
      starter: `amount = 1800

# Work out how many of each note


print("500 x", notes_500)
print("200 x", notes_200)
print("100 x", notes_100)
`,
      tests: `
assert (notes_500, notes_200, notes_100) == (3, 1, 1), f"For 1800 you should get 3, 1 and 1 notes, but got {notes_500}, {notes_200} and {notes_100}."
_r = __rerun__({"amount = 1800": "amount = 2600"})
assert (_r["notes_500"], _r["notes_200"], _r["notes_100"]) == (5, 0, 1), "For 2600 you should get 5 x 500, 0 x 200 and 1 x 100. Make it work for any amount."
_r = __rerun__({"amount = 1800": "amount = 400"})
assert (_r["notes_500"], _r["notes_200"], _r["notes_100"]) == (0, 2, 0), "For 400 you should get 0 x 500, 2 x 200 and 0 x 100."
`,
      hints: [
        "`amount // 500` gives the number of 500 notes. `amount % 500` gives the money still to pay.",
        "`notes_500 = amount // 500`, `rest = amount % 500`, `notes_200 = rest // 200`, `rest = rest % 200`, `notes_100 = rest // 100`.",
      ],
      solution: `amount = 1800

notes_500 = amount // 500
rest = amount % 500
notes_200 = rest // 200
rest = rest % 200
notes_100 = rest // 100

print("500 x", notes_500)
print("200 x", notes_200)
print("100 x", notes_100)
`,
    },
  ],

  quiz: [
    {
      question: "What is `10 / 4`?",
      options: ["2", "2.5", "2.0", "3"],
      answer: 1,
      explanation: "`/` gives the exact answer as a float: 2.5. Use `//` if you want the whole number 2.",
    },
    {
      question: "What is `2 ** 3 + 1`?",
      options: ["7", "9", "16", "6"],
      answer: 1,
      explanation: "`**` happens first: 2 × 2 × 2 = 8. Then add 1 to get 9.",
    },
    {
      question: "Which one checks if `a` is equal to `b`?",
      options: ["a = b", "a == b", "a := b", "a === b"],
      answer: 1,
      explanation: "`==` compares two values and gives `True` or `False`. A single `=` stores a value instead.",
    },
  ],
};

export default lesson;
