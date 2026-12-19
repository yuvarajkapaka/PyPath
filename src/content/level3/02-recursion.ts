import type { Lesson } from "../types.ts";
import VISUALS from "./visuals.ts";
import TALKS from "./talks.ts";

const RECURSES = (fn: string) =>
  `import ast as _ast
_defs = [_n for _n in _ast.walk(_ast.parse(__source__)) if isinstance(_n, _ast.FunctionDef) and _n.name == "${fn}"]
assert _defs and any(isinstance(_c, _ast.Call) and getattr(_c.func, "id", None) == "${fn}" for _c in _ast.walk(_defs[0])), "It works, but solve it with recursion: ${fn} should call itself."`;

const lesson: Lesson = {
  id: "recursion",
  level: 3,
  title: "Recursion",
  summary: "Functions that solve a problem by calling themselves.",
  glyph: "f(f)",
  topic: "Functions",
  minutes: 18,
  depth: "full",

  visual: VISUALS["recursion"],
  talk: TALKS["recursion"],

  idea: {
    text: [
      "A **recursive** function calls itself to solve a smaller version of the same problem.",
      "Every recursive function needs a **base case**: a simple input it answers directly, without calling itself. Without one, it would call itself forever.",
      "Each call waits for the smaller call to finish, then uses its answer. Python stops you at about 1000 calls deep with a `RecursionError`.",
    ],
    example: {
      title: "Your place in the ticket queue",
      text: [
        "You're in a long queue and want to know your position. You ask the person in front, \"what's your position?\" They ask the person in front of them, and so on.",
        "The first person says \"I'm number 1\". That's the base case. The answers travel back, each person adding one.",
      ],
    },
  },

  example: {
    intro: "A countdown, the classic factorial, and the real reason to use recursion: things inside things.",
    code: `def countdown(n):
    if n == 0:                    # base case
        print("Liftoff!")
        return
    print(n)
    countdown(n - 1)              # a smaller problem

countdown(3)

def factorial(n):
    if n <= 1:                    # base case
        return 1
    return n * factorial(n - 1)

print("5! =", factorial(5))

def total_size(folder):
    # A folder holds files (numbers) and sub-folders (lists)
    size = 0
    for item in folder:
        if isinstance(item, list):
            size += total_size(item)    # look inside the sub-folder
        else:
            size += item
    return size

photos = [120, [300, 250], [80, [40, 10]]]
print("Total MB:", total_size(photos))
`,
    tryThis: ["Call `factorial(10)`.", "Add another folder inside `photos`, like `[5, [5]]`."],
  },

  keyPoints: [
    "A recursive function calls itself with a **smaller** input each time.",
    "The **base case** stops the calls. Write it first, at the top of the function.",
    "Recursion is great for things inside things: folders in folders, comments with replies, family trees.",
    "Too many calls deep gives `RecursionError`. For simple counting, a loop is often the better tool.",
  ],
  mistake: {
    title: "No base case",
    wrong: `def countdown(n):
    print(n)
    countdown(n - 1)
# 3, 2, 1, 0, -1, -2 ... RecursionError`,
    right: `def countdown(n):
    if n == 0:
        return
    print(n)
    countdown(n - 1)`,
    why: "Without a base case nothing stops the calls. The function keeps going below zero until Python gives up.",
  },

  predict: {
    code: `def f(n):
    if n == 0:
        return 0
    return n + f(n - 1)

print(f(4))
`,
    options: ["10", "4", "0", "24"],
    answer: 0,
    explanation: "f(4) = 4 + f(3) = 4 + 3 + f(2) = 4 + 3 + 2 + 1 + f(0) = 10. It adds, it doesn't multiply.",
  },

  exercises: [
    {
      id: "recursion-1",
      title: "Sum of digits",
      difficulty: "easy",
      prompt: [
        "Write `digit_sum(n)` that adds up the digits of a positive whole number, **using recursion**.",
        "Base case: a number below 10 is its own digit sum. Otherwise: the last digit (`n % 10`) plus `digit_sum` of the rest (`n // 10`).",
      ],
      starter: `def digit_sum(n):
    # Base case: a single digit
    # Otherwise: last digit + digit_sum(the rest)
    pass

print(digit_sum(1234))
`,
      tests: `
assert digit_sum(1234) == 10, f"1 + 2 + 3 + 4 = 10, but digit_sum(1234) returned {digit_sum(1234)!r}."
assert digit_sum(7) == 7, f"digit_sum(7) should be 7, but you returned {digit_sum(7)!r}."
assert digit_sum(9999) == 36, f"digit_sum(9999) should be 36, but you returned {digit_sum(9999)!r}."
${RECURSES("digit_sum")}
`,
      hints: ["`if n < 10: return n`", "`return n % 10 + digit_sum(n // 10)`"],
      solution: `def digit_sum(n):
    if n < 10:
        return n
    return n % 10 + digit_sum(n // 10)

print(digit_sum(1234))
`,
    },
    {
      id: "recursion-2",
      title: "Palindrome check",
      difficulty: "medium",
      prompt: [
        "A palindrome reads the same both ways, like `malayalam`. Write `is_palindrome(text)` **using recursion**:",
        "Text of length 0 or 1 is a palindrome. If the first and last letters differ, it isn't. Otherwise, check the middle part: `text[1:-1]`.",
      ],
      starter: `def is_palindrome(text):
    pass

print(is_palindrome("malayalam"))
print(is_palindrome("python"))
`,
      tests: `
for _t, _want in [("malayalam", True), ("level", True), ("python", False), ("", True), ("a", True), ("ab", False), ("abca", False)]:
    _got = is_palindrome(_t)
    assert _got is _want, f"is_palindrome({_t!r}) should return {_want}, but you returned {_got!r}."
${RECURSES("is_palindrome")}
`,
      hints: [
        "`if len(text) <= 1: return True` and `if text[0] != text[-1]: return False`.",
        "Finally `return is_palindrome(text[1:-1])`.",
      ],
      solution: `def is_palindrome(text):
    if len(text) <= 1:
        return True
    if text[0] != text[-1]:
        return False
    return is_palindrome(text[1:-1])

print(is_palindrome("malayalam"))
print(is_palindrome("python"))
`,
    },
    {
      id: "recursion-3",
      title: "Flatten the comment thread",
      difficulty: "tricky",
      prompt: [
        "Comments can have replies, which can have replies... Write `flatten(items)` that takes a list that may contain other lists (as deep as you like) and returns **one flat list**, keeping the order.",
        "`flatten([1, [2, [3, 4]], 5])` → `[1, 2, 3, 4, 5]`",
      ],
      starter: `def flatten(items):
    result = []
    # For each item: if it's a list, flatten it too; otherwise keep it
    return result

print(flatten([1, [2, [3, 4]], 5]))
`,
      tests: `
_got = flatten([1, [2, [3, 4]], 5])
assert _got == [1, 2, 3, 4, 5], f"Expected [1, 2, 3, 4, 5], but you returned {_got!r}."
_got = flatten(["hi", [["deep", ["deeper"]]], []])
assert _got == ["hi", "deep", "deeper"], f"Expected ['hi', 'deep', 'deeper'], but you returned {_got!r}."
assert flatten([]) == [], "flatten([]) should be []."
${RECURSES("flatten")}
`,
      hints: [
        "Loop over `items`. Use `isinstance(item, list)` to spot a list inside.",
        "For a list: `result.extend(flatten(item))`. Otherwise: `result.append(item)`.",
      ],
      solution: `def flatten(items):
    result = []
    for item in items:
        if isinstance(item, list):
            result.extend(flatten(item))
        else:
            result.append(item)
    return result

print(flatten([1, [2, [3, 4]], 5]))
`,
    },
  ],

  quiz: [
    {
      question: "What is a **base case**?",
      options: [
        "The first line of any function",
        "The simple case the function answers without calling itself",
        "The biggest possible input",
        "A case that raises an error",
      ],
      answer: 1,
      explanation: "The base case is where the chain of calls stops and answers start coming back.",
    },
    {
      question: "What does this print?",
      code: `def f(n):
    if n == 1:
        return 1
    return n * f(n - 1)

print(f(4))`,
      options: ["24", "10", "4", "1"],
      answer: 0,
      explanation: "4 × 3 × 2 × 1 = 24. That's the factorial of 4.",
    },
    {
      question: "What happens if a recursive function has no base case?",
      options: ["It returns None", "It keeps calling itself until a RecursionError", "Python adds one for you", "It runs only once"],
      answer: 1,
      explanation: "Nothing stops the calls, so Python eventually raises RecursionError.",
    },
  ],
};

export default lesson;
