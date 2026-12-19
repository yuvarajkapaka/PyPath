import type { Lesson } from "../types.ts";
import VISUALS from "./visuals.ts";
import TALKS from "./talks.ts";

const lesson: Lesson = {
  id: "error-handling",
  level: 2,
  title: "Error handling",
  summary: "Catch problems with try and except instead of crashing.",
  glyph: "try",
  topic: "Errors",
  minutes: 18,
  depth: "full",

  visual: VISUALS["error-handling"],
  talk: TALKS["error-handling"],

  idea: {
    text: [
      "Errors (Python calls them **exceptions**) stop your program. With `try` and `except` you can catch an error and decide what to do, instead of crashing.",
      "Put the risky code under `try:`. If a matching error happens, Python jumps to `except`. `else:` runs only if nothing went wrong, and `finally:` runs no matter what.",
      "You can also **raise** your own errors, like `raise ValueError(\"Amount must be positive\")`, when someone gives your function bad input.",
    ],
    example: {
      title: "The ATM and the wrong PIN",
      text: [
        "Type the wrong PIN and the ATM doesn't switch off. It says \"Incorrect PIN, try again\" and carries on.",
        "`try` / `except` lets your program react calmly in the same way: notice the problem, explain it, keep going.",
      ],
    },
  },

  example: {
    intro: "A safe divide with every part of try, then a function that raises its own error and the code that catches it.",
    code: `def split_bill(total, people):
    try:
        share = total / people
    except ZeroDivisionError:
        print("Can't split a bill between 0 people!")
        return None
    else:
        print("Split worked")
        return share
    finally:
        print("-- done --")

print(split_bill(900, 3))
print(split_bill(900, 0))

def withdraw(balance, amount):
    if amount > balance:
        raise ValueError(f"Only Rs {balance} available")
    return balance - amount

try:
    withdraw(500, 800)
except ValueError as e:
    print("ATM says:", e)
`,
    tryThis: ["Call `split_bill(100, \"two\")`. Which error is that, and is it caught?", "Change the withdraw amount to 200 and print the result."],
  },

  keyPoints: [
    "Put only the risky line(s) under `try:`, then handle the problem in `except SomeError:`.",
    "Catch **specific** errors like `ValueError` or `KeyError`. A bare `except:` also hides real bugs.",
    "`except ValueError as e:` gives you the error object, and `print(e)` shows its message.",
    "`else` runs when there was no error. `finally` always runs, so it's good for clean-up.",
    "Use `raise ValueError(\"...\")` to stop bad input with a clear message.",
  ],
  mistake: {
    title: "A bare except that hides a typo",
    wrong: `text = "21"
try:
    age = int(text)
    print("Next year:", agee + 1)   # typo!
except:
    print("Please type a number")   # blames the user`,
    right: `text = "21"
try:
    age = int(text)
except ValueError:
    print("Please type a number")
else:
    print("Next year:", age + 1)`,
    why: "The bare `except` also caught the NameError from the typo, so the program blamed the user. Catch only the error you expect, and keep the `try` part small.",
  },

  predict: {
    code: `try:
    print("A")
    x = int("ten")
    print("B")
except ValueError:
    print("C")
finally:
    print("D")
`,
    options: ["A\nC\nD", "A\nB\nC\nD", "A\nB\nD", "C\nD"],
    answer: 0,
    explanation:
      "\"A\" prints, then `int(\"ten\")` fails, so Python skips straight to `except` (B never prints). `finally` always runs, so D prints last.",
  },

  exercises: [
    {
      id: "errors-1",
      title: "Safe number",
      difficulty: "easy",
      prompt: [
        "Write `to_number(text)` that returns `int(text)`. If the text isn't a whole number, return `0` instead of crashing.",
      ],
      starter: `def to_number(text):
    # Try int(text). If it fails with ValueError, return 0
    pass

print(to_number("42"))
print(to_number("forty two"))
`,
      tests: `
assert to_number("42") == 42, f"to_number('42') should return 42, but you returned {to_number('42')!r}."
assert to_number("7") == 7, f"to_number('7') should return 7, but you returned {to_number('7')!r}."
assert to_number("abc") == 0, f"to_number('abc') should return 0, but you returned {to_number('abc')!r}."
assert to_number("") == 0, f"to_number('') should return 0, but you returned {to_number('')!r}."
`,
      hints: [
        "Put `return int(text)` inside `try:`.",
        "Add `except ValueError:` with `return 0` under it.",
      ],
      solution: `def to_number(text):
    try:
        return int(text)
    except ValueError:
        return 0

print(to_number("42"))
print(to_number("forty two"))
`,
    },
    {
      id: "errors-2",
      title: "Clean up the ages",
      difficulty: "medium",
      prompt: [
        "A sign-up form collected ages as text, and people typed all sorts of things. Write `parse_ages(texts)` that returns a list of the ages as ints.",
        "Skip anything that isn't a whole number, and skip negative numbers too.",
        "`parse_ages([\"21\", \"abc\", \"35\", \"-4\", \"18\"])` → `[21, 35, 18]`",
      ],
      starter: `def parse_ages(texts):
    ages = []
    # Loop over texts, convert each one, skip the bad ones
    return ages

print(parse_ages(["21", "abc", "35", "-4", "18"]))
`,
      tests: `
_got = parse_ages(["21", "abc", "35", "-4", "18"])
assert _got == [21, 35, 18], f"parse_ages should return [21, 35, 18], but you returned {_got!r}."
_got = parse_ages(["twenty", "", "3.5"])
assert _got == [], f"None of those are whole numbers, so the result should be [], but you returned {_got!r}."
_got = parse_ages([" 40 ", "0"])
assert _got == [40, 0], f"int() ignores spaces, and 0 isn't negative, so expect [40, 0]. You returned {_got!r}."
`,
      hints: [
        "Inside the loop: `try:` `n = int(t)` then `except ValueError:` `continue`.",
        "After the try/except, only `ages.append(n)` if `n >= 0`.",
      ],
      solution: `def parse_ages(texts):
    ages = []
    for t in texts:
        try:
            n = int(t)
        except ValueError:
            continue
        if n >= 0:
            ages.append(n)
    return ages

print(parse_ages(["21", "abc", "35", "-4", "18"]))
`,
    },
    {
      id: "errors-3",
      title: "Raise your own errors",
      difficulty: "tricky",
      prompt: [
        "Write `book_tickets(available, wanted)` for a cinema:",
        "If `wanted` is less than 1, `raise ValueError(\"You must book at least 1 ticket\")`.",
        "If `wanted` is more than `available`, `raise ValueError(f\"Only {available} tickets left\")`.",
        "Otherwise return how many tickets are left after booking.",
      ],
      starter: `def book_tickets(available, wanted):
    # Raise ValueError for bad requests, else return the tickets left
    pass

print(book_tickets(10, 3))
try:
    book_tickets(2, 5)
except ValueError as e:
    print("Error:", e)
`,
      tests: `
assert book_tickets(10, 3) == 7, f"book_tickets(10, 3) should return 7, but it returned {book_tickets(10, 3)!r}."
assert book_tickets(4, 4) == 0, f"Booking all 4 of 4 tickets should return 0, but it returned {book_tickets(4, 4)!r}."
try:
    book_tickets(5, 0)
except ValueError as _e:
    assert "at least 1" in str(_e), f"The message for 0 tickets should be 'You must book at least 1 ticket', but it was {str(_e)!r}."
else:
    assert False, "book_tickets(5, 0) should raise ValueError, but nothing was raised."
try:
    book_tickets(2, 5)
except ValueError as _e:
    assert str(_e) == "Only 2 tickets left", f"The message should be 'Only 2 tickets left', but it was {str(_e)!r}."
else:
    assert False, "book_tickets(2, 5) should raise ValueError, because only 2 tickets are left."
`,
      hints: [
        "Check the bad cases first, each with its own `if` and `raise ValueError(...)`.",
        "Use an f-string for the second message: `raise ValueError(f\"Only {available} tickets left\")`. Finally `return available - wanted`.",
      ],
      solution: `def book_tickets(available, wanted):
    if wanted < 1:
        raise ValueError("You must book at least 1 ticket")
    if wanted > available:
        raise ValueError(f"Only {available} tickets left")
    return available - wanted

print(book_tickets(10, 3))
try:
    book_tickets(2, 5)
except ValueError as e:
    print("Error:", e)
`,
    },
  ],

  quiz: [
    {
      question: "Which block runs **whether or not** an error happened?",
      options: ["try", "except", "else", "finally"],
      answer: 3,
      explanation: "`finally` always runs, which makes it the place for clean-up like closing things.",
    },
    {
      question: "What does this print?",
      code: `try:
    d = {"a": 1}
    print(d["b"])
except KeyError:
    print("missing")
except Exception:
    print("other")`,
      options: ["missing", "other", "missing and other", "1"],
      answer: 0,
      explanation: "The key \"b\" doesn't exist, so a KeyError is raised. The first matching `except` wins, and only one runs.",
    },
    {
      question: "Why should you avoid a bare `except:`?",
      options: [
        "It's slower",
        "It catches every error, even bugs like typos, and hides them",
        "It's not allowed in Python 3",
        "It only catches SyntaxError",
      ],
      answer: 1,
      explanation: "A bare `except:` swallows *everything*, so real bugs get hidden behind your friendly message.",
    },
  ],
};

export default lesson;
