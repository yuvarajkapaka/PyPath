import type { Lesson } from "../types.ts";
import VISUALS from "./visuals.ts";
import TALKS from "./talks.ts";

const lesson: Lesson = {
  id: "project-guess-calc",
  level: 1,
  kind: "project",
  title: "Mini project: Guess & Calculate",
  summary: "Build a number guessing game and a calculator.",
  glyph: "★",
  topic: "Projects",
  minutes: 25,

  visual: VISUALS["project-guess-calc"],
  talk: TALKS["project-guess-calc"],

  idea: {
    text: [
      "Time to build something real! You'll mix everything from Level 1: variables, input, if/elif/else, loops and functions.",
      "You'll make two small programs: a **number guessing game** and a **calculator**.",
      "Big programs are just small pieces like these, joined together. Build one piece, test it, then add the next.",
    ],
    example: {
      title: "Building with LEGO",
      text: [
        "You already have the LEGO bricks: variables, loops, ifs and functions.",
        "A project is just snapping them together into something you can play with. Small bricks, one at a time.",
      ],
    },
  },

  example: {
    intro: "Here's the finished guessing game. The guesses come from the Input box. Change them and run again!",
    code: `import random

secret = random.randint(1, 20)
secret = 13     # fixed so the demo is the same every time. Delete this line to play for real!
print("I'm thinking of a number from 1 to 20.")

tries = 0
while True:
    guess = int(input("Your guess: "))
    tries += 1
    if guess < secret:
        print("Too low!")
    elif guess > secret:
        print("Too high!")
    else:
        print(f"Correct! You got it in {tries} tries.")
        break
`,
    stdin: "10\n15\n13",
    tryThis: [
      "Delete the `secret = 13` line, then play with your own guesses in the Input box.",
      "Make the game say \"Very close!\" when the guess is only 1 away.",
    ],
  },

  keyPoints: [
    "Break a big problem into small functions that each do one job.",
    "`while True:` with `break` is a handy pattern for games: repeat until the player wins.",
    "Test each piece on its own before joining them together.",
    "`import random`, then `random.randint(1, 20)` picks a random whole number from 1 to 20.",
    "Always convert `input()` to `int` before comparing it with numbers.",
  ],
  mistake: {
    title: "Comparing input text with a number",
    wrong: `guess = input("Guess: ")
if guess == 13:          # never True!
    print("Correct!")`,
    right: `guess = int(input("Guess: "))
if guess == 13:
    print("Correct!")`,
    why: "\"13\" (text) is never equal to 13 (a number), so the game could never be won. Convert with `int()` first.",
  },

  predict: {
    code: `def calc(a, op, b):
    if op == "+":
        return a + b
    elif op == "*":
        return a * b
    return "?"

print(calc(6, "*", 7))
print(calc(6, "%", 7))
`,
    options: ["42\n?", "13\n?", "42\nNone", "42\n6"],
    answer: 0,
    explanation: "6 * 7 is 42. For \"%\", neither the `if` nor the `elif` matches, so the function reaches `return \"?\"`.",
  },

  exercises: [
    {
      id: "project1-1",
      title: "Step 1: The hint function",
      difficulty: "easy",
      prompt: [
        "Write `check_guess(secret, guess)` for the game. It should **return**:",
        "`\"Too low!\"` if the guess is smaller than the secret, `\"Too high!\"` if it's bigger, and `\"Correct!\"` if it's equal.",
      ],
      starter: `def check_guess(secret, guess):
    # Return "Too low!", "Too high!" or "Correct!"
    pass


print(check_guess(13, 10))
`,
      tests: `
for _s, _g, _want in [(13, 10, "Too low!"), (13, 20, "Too high!"), (13, 13, "Correct!"), (1, 2, "Too high!"), (50, 49, "Too low!")]:
    _got = check_guess(_s, _g)
    assert _got == _want, f"check_guess({_s}, {_g}) should return {_want!r}, but you returned {_got!r}."
`,
      hints: ["Use `if guess < secret:`, `elif guess > secret:` and `else:`.", "Each branch has a `return` with the right message."],
      solution: `def check_guess(secret, guess):
    if guess < secret:
        return "Too low!"
    elif guess > secret:
        return "Too high!"
    else:
        return "Correct!"


print(check_guess(13, 10))
`,
    },
    {
      id: "project1-2",
      title: "Step 2: A calculator",
      difficulty: "medium",
      prompt: [
        "Write `calculate(a, op, b)` that handles `\"+\"`, `\"-\"`, `\"*\"` and `\"/\"`.",
        "If `op` is `\"/\"` and `b` is 0, return the text `\"Can't divide by zero\"`. For any other operator, return `\"Unknown operator\"`.",
      ],
      starter: `def calculate(a, op, b):
    # Your calculator here
    pass


print(calculate(8, "*", 5))
print(calculate(8, "/", 0))
`,
      tests: `
_cases = [(8, "+", 5, 13), (8, "-", 5, 3), (8, "*", 5, 40), (8, "/", 2, 4), (7, "/", 2, 3.5), (8, "/", 0, "Can't divide by zero"), (8, "^", 2, "Unknown operator")]
for _a, _op, _b, _want in _cases:
    _got = calculate(_a, _op, _b)
    assert _got == _want, f"calculate({_a}, {_op!r}, {_b}) should return {_want!r}, but you returned {_got!r}."
`,
      hints: [
        "Use `if op == \"+\":` ... `elif op == \"-\":` and so on, with a `return` in each.",
        "Inside the `\"/\"` branch, first check `if b == 0:` and return the message. End the function with `return \"Unknown operator\"`.",
      ],
      solution: `def calculate(a, op, b):
    if op == "+":
        return a + b
    elif op == "-":
        return a - b
    elif op == "*":
        return a * b
    elif op == "/":
        if b == 0:
            return "Can't divide by zero"
        return a / b
    return "Unknown operator"


print(calculate(8, "*", 5))
print(calculate(8, "/", 0))
`,
    },
    {
      id: "project1-3",
      title: "Step 3: The full game",
      difficulty: "tricky",
      prompt: [
        "Now build the game loop. The secret is `34`. Keep reading guesses with `input()` and print the hint from `check_guess` after each one.",
        "When the guess is correct, stop the loop and print `Number of tries: N`.",
        "The Input box has five guesses: 50, 25, 37, 31 and 34, so it should end with `Number of tries: 5`.",
      ],
      starter: `def check_guess(secret, guess):
    if guess < secret:
        return "Too low!"
    elif guess > secret:
        return "Too high!"
    return "Correct!"


secret = 34
tries = 0
# Your game loop here
`,
      stdin: "50\n25\n37\n31\n34",
      tests: `
assert __output__.count("Too high!") == 2 and __output__.count("Too low!") == 2, "Print the hint after every guess. With these guesses you should see 'Too high!' twice and 'Too low!' twice."
assert "Correct!" in __output__, "Print 'Correct!' when the guess is right."
assert "Number of tries: 5" in __output__, "At the end, print exactly: Number of tries: 5"
_r = __rerun__(stdin="34\\n")
assert "Number of tries: 1" in _r["__output__"], "If the very first guess is right, it should print Number of tries: 1."
`,
      hints: [
        "Use `while True:`. Inside: read a guess with `int(input())`, add 1 to `tries`, and print `check_guess(secret, guess)`.",
        "Save the hint in a variable. `if hint == \"Correct!\":` then `break`. After the loop, `print(f\"Number of tries: {tries}\")`.",
      ],
      solution: `def check_guess(secret, guess):
    if guess < secret:
        return "Too low!"
    elif guess > secret:
        return "Too high!"
    return "Correct!"


secret = 34
tries = 0
while True:
    guess = int(input("Your guess: "))
    tries += 1
    hint = check_guess(secret, guess)
    print(hint)
    if hint == "Correct!":
        break

print(f"Number of tries: {tries}")
`,
    },
  ],

  quiz: [
    {
      question: "What does `while True:` do on its own?",
      options: ["Runs once", "Never runs", "Repeats forever, until something like `break` stops it", "Gives an error"],
      answer: 2,
      explanation: "`True` is always true, so the loop repeats until a `break` (or the end of the program) stops it.",
    },
    {
      question: "Why do we write `int(input())` in the game?",
      options: ["To make input faster", "Because input() gives text, and we need a number to compare", "Because int() shows the question", "It isn't needed"],
      answer: 1,
      explanation: "`input()` always gives a string. `int()` turns it into a number so `<` and `>` work properly.",
    },
    {
      question: "Which numbers can `random.randint(1, 6)` give?",
      options: ["1 to 5", "0 to 6", "1 to 6, including 1 and 6", "Any decimal from 1 to 6"],
      answer: 2,
      explanation: "`randint` includes both ends, just like a dice: 1, 2, 3, 4, 5 or 6.",
    },
  ],
};

export default lesson;
