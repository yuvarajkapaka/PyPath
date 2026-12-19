import type { Lesson } from "../types.ts";
import VISUALS from "./visuals.ts";
import TALKS from "./talks.ts";

const lesson: Lesson = {
  id: "print-and-variables",
  level: 1,
  title: "Print & variables",
  summary: "Show things on screen and give values a name.",
  glyph: "print()",
  topic: "Basics",
  minutes: 10,

  visual: VISUALS["print-and-variables"],
  talk: TALKS["print-and-variables"],

  idea: {
    text: [
      "`print()` shows something on the screen. It's how your program talks to you.",
      "A **variable** is a name that holds a value. You make one with `=`: the name on the left, the value on the right.",
      "Later, you just use the name, and Python hands you the value.",
    ],
    example: {
      title: "A label on a jar",
      text: [
        "A variable is like a label on a jar. You write \"sugar\" on the jar, and later you just ask for \"sugar\".",
        "You don't need to remember which shelf it's on. And if you fill the jar with jaggery tomorrow, the label stays the same but what's inside changes. Variables work the same way.",
      ],
    },
  },

  example: {
    intro: "A chai stall keeps track of its day. Press **Run** and watch the output.",
    code: `# A chai stall's day
stall_name = "Raju's Chai"
cups_sold = 42
price = 15

print("Welcome to", stall_name)
print("Cups sold today:", cups_sold)
print("Money made:", cups_sold * price)

cups_sold = cups_sold + 8   # 8 more customers came
print("Cups sold now:", cups_sold)
`,
    tryThis: [
      "Change `price` to `20` and run it again.",
      "Add a new variable `snacks_sold = 10` and print it.",
    ],
  },

  keyPoints: [
    "`print()` shows values on the screen. Text goes inside quotes: `print(\"Hello\")`.",
    "`name = value` creates a variable. Read it as \"name gets value\".",
    "You can change a variable any time. The new value replaces the old one.",
    "Names can use letters, numbers and `_`, but can't start with a number. `Price` and `price` are different names.",
    "`print()` can show many things at once. Separate them with commas, and Python puts a space between them.",
  ],
  mistake: {
    title: "Forgetting the quotes around text",
    wrong: `print(Hello)`,
    right: `print("Hello")`,
    why: "Without quotes, Python thinks `Hello` is a variable name. There's no variable called Hello, so you get a NameError.",
  },

  predict: {
    code: `runs = 50
runs = runs + 4
print("Score:", runs)
`,
    options: ["Score: 50", "Score: 54", "Score:54", "Score: runs + 4"],
    answer: 1,
    explanation:
      "`runs` starts at 50. The second line takes 50, adds 4, and stores 54 back into `runs`. The comma in `print` adds a space.",
  },

  exercises: [
    {
      id: "variables-1",
      title: "Your first print",
      difficulty: "easy",
      prompt: ["Print this message exactly: `Hello, PyPath!`"],
      starter: `# Print the message below this line

`,
      tests: `
assert "Hello, PyPath!" in __output__, "Print exactly: Hello, PyPath!  (check the comma, the capital letters and the !)"
`,
      hints: ["Use `print()` with the message inside quotes.", "It looks like this: `print(\"Hello, PyPath!\")`"],
      solution: `print("Hello, PyPath!")
`,
    },
    {
      id: "variables-2",
      title: "Train ticket",
      difficulty: "medium",
      prompt: [
        "Create three variables for a train ticket:",
        "`train` with the text `\"Rajdhani Express\"`, `seats` with the number `72`, and `fare` with the number `1450`.",
        "Then print the train's name using your variable.",
      ],
      starter: `# Make your three variables here


# Then print the train name
`,
      tests: `
assert train == "Rajdhani Express", f"train should be 'Rajdhani Express', but it is {train!r}."
assert seats == 72, f"seats should be the number 72, but it is {seats!r}."
assert fare == 1450, f"fare should be the number 1450, but it is {fare!r}."
assert "Rajdhani Express" in __output__, "Print the train name, for example with print(train)."
`,
      hints: [
        "A variable is made like this: `name = value`. Text needs quotes, numbers don't.",
        "`train = \"Rajdhani Express\"`, then `seats = 72`, `fare = 1450`, and finally `print(train)`.",
      ],
      solution: `train = "Rajdhani Express"
seats = 72
fare = 1450

print(train)
`,
    },
    {
      id: "variables-3",
      title: "Swap the cups",
      difficulty: "tricky",
      prompt: [
        "Two friends ordered drinks: `a` is `\"chai\"` and `b` is `\"coffee\"`. The waiter mixed them up!",
        "Swap the values so `a` holds `\"coffee\"` and `b` holds `\"chai\"`. Don't type the words again: move the values using variables.",
      ],
      starter: `a = "chai"
b = "coffee"

# Swap a and b here


print("a is", a)
print("b is", b)
`,
      tests: `
assert a == "coffee", f"After the swap, a should be 'coffee', but it is {a!r}."
assert b == "chai", f"After the swap, b should be 'chai', but it is {b!r}."
assert __source__.count("coffee") == 1 and __source__.count("chai") == 1, "Swap using the variables. Don't type 'chai' or 'coffee' a second time."
`,
      hints: [
        "If you write `a = b` first, the old value of `a` is lost. Save it somewhere before that.",
        "Use a third variable: `temp = a`, then `a = b`, then `b = temp`.",
      ],
      solution: `a = "chai"
b = "coffee"

temp = a
a = b
b = temp

print("a is", a)
print("b is", b)
`,
    },
  ],

  quiz: [
    {
      question: "What does this code print?",
      code: `city = "Pune"
print("city")`,
      options: ["Pune", "city", "\"city\"", "An error"],
      answer: 1,
      explanation:
        "The quotes make it text, so Python prints the word `city`. To print the value of the variable, write `print(city)` with no quotes.",
    },
    {
      question: "Which of these is a valid variable name?",
      options: ["2nd_place", "my score", "total_marks", "class"],
      answer: 2,
      explanation:
        "Names can't start with a number, can't have spaces, and can't be Python's own words like `class`. `total_marks` follows all the rules.",
    },
    {
      question: "What is the value of x at the end?",
      code: `x = 5
x = 10
x = x + 1`,
      options: ["5", "10", "11", "16"],
      answer: 2,
      explanation: "Each `=` replaces the old value. x becomes 10, then 10 + 1 = 11.",
    },
  ],
};

export default lesson;
