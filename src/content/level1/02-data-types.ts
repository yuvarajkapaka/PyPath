import type { Lesson } from "../types.ts";
import VISUALS from "./visuals.ts";
import TALKS from "./talks.ts";

const lesson: Lesson = {
  id: "data-types",
  level: 1,
  title: "Data types & conversion",
  summary: "Numbers, text, True/False, and how to switch between them.",
  glyph: "int str",
  topic: "Basics",
  minutes: 12,

  visual: VISUALS["data-types"],
  talk: TALKS["data-types"],

  idea: {
    text: [
      "Every value in Python has a **type**. Whole numbers are `int`, decimal numbers are `float`, text is `str`, and `True`/`False` are `bool`.",
      "The type decides what you can do with a value. You can do maths with numbers, but not with text.",
      "You can change a value's type with `int()`, `float()`, `str()` and `bool()`.",
    ],
    example: {
      title: "Your phone's contact card",
      text: [
        "Your phone saves a contact's name as text, their age as a number, and \"favourite\" as yes or no.",
        "It can add 1 to the age on their birthday, but adding 1 to a name makes no sense. Python is the same: it needs to know what kind of value it is holding.",
      ],
    },
  },

  example: {
    intro: "Here are all four basic types, and what happens when text looks like a number.",
    code: `item = "Notebook"     # str   (text)
quantity = 3          # int   (whole number)
price = 45.50         # float (decimal number)
in_stock = True       # bool  (True or False)

print(type(item), type(quantity), type(price), type(in_stock))

# Text that looks like a number is still text
qty_text = "3"
print(qty_text * 2)          # repeats the text!
print(int(qty_text) * 2)     # real maths

total = quantity * price
print("Total: " + str(total))
`,
    tryThis: ["Change `qty_text` to `\"10\"` and run again.", "Try `print(int(9.99))`. What happens to the decimals?"],
  },

  keyPoints: [
    "`int` is a whole number (`7`), `float` is a decimal (`7.5`), `str` is text in quotes (`\"7\"`), `bool` is `True` or `False`.",
    "`type(x)` tells you the type of any value.",
    "`\"7\"` and `7` are different: one is text, the other is a number.",
    "Convert with `int()`, `float()` and `str()`. For example, `int(\"42\")` gives the number `42`.",
    "`int()` on a decimal just cuts off the part after the point: `int(9.99)` is `9`.",
  ],
  mistake: {
    title: "Joining text and a number with +",
    wrong: `age = 20
print("Age: " + age)`,
    right: `age = 20
print("Age: " + str(age))`,
    why: "`+` can join two pieces of text, or add two numbers, but it can't mix them. Turn the number into text with `str()` first.",
  },

  predict: {
    code: `a = "5"
b = 2
print(a * b)
print(int(a) * b)
`,
    options: ["10\n10", "55\n10", "52\n10", "An error"],
    answer: 1,
    explanation:
      "`a` is the text \"5\". Text times 2 repeats it, giving `55`. After `int(a)` it's the number 5, so 5 × 2 is `10`.",
  },

  exercises: [
    {
      id: "types-1",
      title: "Know your types",
      difficulty: "easy",
      prompt: [
        "Create `marks` as the whole number `87`, `percentage` as the decimal `87.5`, and `grade` as the text `\"A\"`.",
        "Then print the type of `percentage` using `type()`.",
      ],
      starter: `# Create marks, percentage and grade

# Print the type of percentage
`,
      tests: `
assert marks == 87 and type(marks) is int, f"marks should be the whole number 87, but it is {marks!r}."
assert percentage == 87.5 and type(percentage) is float, f"percentage should be the decimal 87.5, but it is {percentage!r}."
assert grade == "A", f"grade should be the text 'A', but it is {grade!r}."
assert "<class 'float'>" in __output__, "Print the type of percentage: print(type(percentage))"
`,
      hints: ["Whole numbers have no decimal point. Text goes in quotes.", "The last line is `print(type(percentage))`."],
      solution: `marks = 87
percentage = 87.5
grade = "A"

print(type(percentage))
`,
    },
    {
      id: "types-2",
      title: "Fix the chai bill",
      difficulty: "medium",
      prompt: [
        "The bill should be 4 cups × Rs 15 = 60, but it prints `444444...` instead!",
        "`cups` came from a form, so it's text. Use `int()` to convert it, so that `total` becomes `60`.",
      ],
      starter: `cups = "4"        # this came from a form, so it's text
price = 15

total = cups * price
print("Total:", total)
`,
      tests: `
assert total == 60, f"total should be 60, but it is {total!r}. Is cups still text?"
assert "int(" in __source__, "Use int() to turn the text into a number."
`,
      hints: [
        "Text times a number repeats the text. You need the number 4, not the text \"4\".",
        "Change the total line to `total = int(cups) * price`.",
      ],
      solution: `cups = "4"        # this came from a form, so it's text
price = 15

total = int(cups) * price
print("Total:", total)
`,
    },
    {
      id: "types-3",
      title: "Rupees and paise",
      difficulty: "tricky",
      prompt: [
        "A UPI payment arrived as text: `amount = \"249.75\"`.",
        "Make `rupees` the whole-rupee part as an `int` (249), and `paise` the paise as an `int` (75).",
        "Work them out from `amount`. Don't type 249 or 75 yourself.",
      ],
      starter: `amount = "249.75"

# Make rupees and paise from amount


print(rupees, "rupees and", paise, "paise")
`,
      tests: `
assert rupees == 249 and type(rupees) is int, f"rupees should be the int 249, but it is {rupees!r}."
assert paise == 75 and type(paise) is int, f"paise should be the int 75, but it is {paise!r}."
_rest = __source__.replace("249.75", "")
assert "249" not in _rest and "75" not in _rest, "Work the numbers out from amount instead of typing 249 or 75 yourself."
_check = __rerun__({'amount = "249.75"': 'amount = "18.40"'})
assert _check["rupees"] == 18 and _check["paise"] == 40, f"With amount = '18.40' you should get 18 rupees and 40 paise, but got {_check['rupees']} and {_check['paise']}."
`,
      hints: [
        "First turn the text into a decimal with `float()`. Then `int()` drops the part after the point.",
        "`value = float(amount)`, `rupees = int(value)`, and `paise = round((value - rupees) * 100)`.",
      ],
      solution: `amount = "249.75"

value = float(amount)
rupees = int(value)
paise = round((value - rupees) * 100)

print(rupees, "rupees and", paise, "paise")
`,
    },
  ],

  quiz: [
    {
      question: "What is the type of `3.0`?",
      options: ["int", "float", "str", "bool"],
      answer: 1,
      explanation: "It has a decimal point, so it's a `float`, even though the part after the point is zero.",
    },
    {
      question: "What does this print?",
      code: `print(int("12") + 3)`,
      options: ["123", "15", "An error", "12 3"],
      answer: 1,
      explanation: "`int(\"12\")` turns the text into the number 12, and 12 + 3 is 15.",
    },
    {
      question: "Which one gives an error?",
      options: ["int(\"42\")", "float(\"3.5\")", "int(\"3.5\")", "str(99)"],
      answer: 2,
      explanation:
        "`int()` can't read text with a decimal point. Use `float()` first: `int(float(\"3.5\"))` gives `3`.",
    },
  ],
};

export default lesson;
