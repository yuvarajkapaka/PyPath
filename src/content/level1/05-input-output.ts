import type { Lesson } from "../types.ts";
import VISUALS from "./visuals.ts";
import TALKS from "./talks.ts";

const lesson: Lesson = {
  id: "input-output",
  level: 1,
  title: "Input & output",
  summary: "Ask the user a question and use their answer.",
  glyph: "input()",
  topic: "Basics",
  minutes: 10,

  visual: VISUALS["input-output"],
  talk: TALKS["input-output"],

  idea: {
    text: [
      "`input()` lets your program ask a question and wait for an answer.",
      "Whatever the user types comes back as a **string**, even if they typed a number.",
      "`print()` sends things out. Together, input and print let your program have a conversation.",
    ],
    example: {
      title: "Talking to an ATM",
      text: [
        "An ATM asks \"Enter amount\", waits for you, then reacts. `input()` is the asking-and-waiting part.",
        "The ATM first reads your key presses as characters, then turns them into a number. Python works the same way: you convert the text yourself.",
      ],
    },
  },

  example: {
    intro: "In PyPath, answers come from the **Input** box under the editor, one per line. Change them and run again!",
    code: `name = input("What's your name? ")
tickets = int(input("How many movie tickets? "))

price = 180
total = tickets * price

print(f"Hi {name}! {tickets} tickets cost Rs {total}.")

print("Chai", "Coffee", "Lassi", sep=" | ")
print("Enjoy the movie", end="! ")
print("Don't forget the popcorn.")
`,
    stdin: "Meera\n3",
    tryThis: ["Change the Input box to your own name and 5 tickets.", "Remove `int(` and `)` from the second line. What breaks?"],
  },

  keyPoints: [
    "`input(\"question\")` shows the question and gives back what the user typed, always as a string.",
    "Convert numbers straight away: `age = int(input(\"Age? \"))`.",
    "`print()` puts a space between items. Change that with `sep`: `print(\"a\", \"b\", sep=\"-\")` shows `a-b`.",
    "`print()` ends with a new line. Change that with `end`: `print(\"Hi\", end=\"!\")`.",
    "In PyPath, type answers in the **Input** box, one per line. Each `input()` takes the next line.",
  ],
  mistake: {
    title: "Doing maths with input() directly",
    wrong: `age = input("Age? ")
print(age + 1)       # TypeError`,
    right: `age = int(input("Age? "))
print(age + 1)`,
    why: "`input()` always gives text. Convert it with `int()` or `float()` before doing any maths.",
  },

  predict: {
    code: `print("Chai", "Coffee", sep=" | ")
print("Total", end=": ")
print(30)
`,
    options: ["Chai | Coffee\nTotal: 30", "Chai Coffee\nTotal\n30", "Chai | Coffee\nTotal:\n30", "Chai|Coffee\nTotal: 30"],
    answer: 0,
    explanation:
      "`sep=\" | \"` goes between the items. `end=\": \"` replaces the usual new line, so the next print continues on the same line.",
  },

  exercises: [
    {
      id: "io-1",
      title: "Greet the customer",
      difficulty: "easy",
      prompt: [
        "Ask for the customer's name with `input()`, then print `Welcome, <name>!`",
        "With the name `Arjun` in the Input box, the output should include `Welcome, Arjun!`",
      ],
      starter: `# Ask for the name, then greet them
`,
      stdin: "Arjun",
      tests: `
assert "input(" in __source__, "Use input() to ask for the name."
assert "Welcome, Arjun!" in __output__, "With Arjun as the input, print exactly: Welcome, Arjun!"
_r = __rerun__(stdin="Zoya\\n")
assert "Welcome, Zoya!" in _r["__output__"], "It should work for any name. With Zoya it should print Welcome, Zoya!"
`,
      hints: ["Save the answer: `name = input(\"Name? \")`.", "Then `print(f\"Welcome, {name}!\")`."],
      solution: `name = input("What's your name? ")
print(f"Welcome, {name}!")
`,
    },
    {
      id: "io-2",
      title: "Add two prices",
      difficulty: "medium",
      prompt: [
        "Read two prices with `input()` (they're whole numbers) and print their total like this: `Total: 430`",
        "The Input box has `250` and `180`.",
      ],
      starter: `# Read two prices and print the total
`,
      stdin: "250\n180",
      tests: `
assert "Total: 430" in __output__, "With 250 and 180, print exactly: Total: 430  (did you convert the inputs with int()?)"
_r = __rerun__(stdin="99\\n1\\n")
assert "Total: 100" in _r["__output__"], "With 99 and 1 it should print Total: 100."
`,
      hints: ["Each `input()` reads one line. Convert each one with `int()`.", "`a = int(input())`, `b = int(input())`, then `print(\"Total:\", a + b)`."],
      solution: `a = int(input("First price: "))
b = int(input("Second price: "))
print("Total:", a + b)
`,
    },
    {
      id: "io-3",
      title: "Train ticket summary",
      difficulty: "tricky",
      prompt: [
        "Read three answers: the **from** city, the **to** city, and the number of passengers. The fare is Rs 350 per person.",
        "People type city names in small letters, so show them with a capital first letter. Print exactly these two lines:",
        "`Route: Chennai to Bengaluru` and `Fare: Rs 700`",
      ],
      starter: `fare_per_person = 350

# Read from, to and passengers, then print the summary
`,
      stdin: "chennai\nbengaluru\n2",
      tests: `
assert "Route: Chennai to Bengaluru" in __lines__, "Print the line exactly: Route: Chennai to Bengaluru  (use .title() for the capital letters)"
assert "Fare: Rs 700" in __lines__, "Print the line exactly: Fare: Rs 700"
_r = __rerun__(stdin="delhi\\nagra\\n4\\n")
assert "Route: Delhi to Agra" in _r["__output__"] and "Fare: Rs 1400" in _r["__output__"], "With delhi, agra and 4 passengers it should print Route: Delhi to Agra and Fare: Rs 1400."
`,
      hints: [
        "`.title()` makes `\"chennai\"` into `\"Chennai\"`. Remember to `int()` the passengers.",
        "`src = input().title()`, then `print(f\"Route: {src} to {dst}\")` and `print(f\"Fare: Rs {passengers * fare_per_person}\")`.",
      ],
      solution: `fare_per_person = 350

src = input().title()
dst = input().title()
passengers = int(input())

print(f"Route: {src} to {dst}")
print(f"Fare: Rs {passengers * fare_per_person}")
`,
    },
  ],

  quiz: [
    {
      question: "What type of value does `input()` give back?",
      options: ["int", "float", "str", "It depends on what you type"],
      answer: 2,
      explanation: "`input()` always gives a string, even if you type digits. Convert it yourself with `int()` or `float()`.",
    },
    {
      question: "What does this print?",
      code: `print("A", "B", "C", sep="")`,
      options: ["A B C", "ABC", "A,B,C", "A\nB\nC"],
      answer: 1,
      explanation: "`sep=\"\"` puts nothing between the items, so they're joined together: `ABC`.",
    },
    {
      question: "The user types `5`. What does this print?",
      code: `n = input()
print(n * 3)`,
      options: ["15", "555", "5 5 5", "An error"],
      answer: 1,
      explanation: "`n` is the text \"5\". Text times 3 repeats it: `555`. Use `int(n) * 3` to get 15.",
    },
  ],
};

export default lesson;
