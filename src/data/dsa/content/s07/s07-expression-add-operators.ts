import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s07-expression-add-operators",
  story: "A puzzle on a train ticket: put +, − or × between the digits so the sum comes out to the target.",
  task: [
    "`num` is a string of digits. Insert `+`, `-` or `*` between digits (or nothing, to join digits into a longer number) so the expression equals `target`. Return **every** such expression, in any order.",
    "Numbers with leading zeros like `05` aren't allowed, but `0` on its own is.",
  ],
  examples: [
    { input: "num = \"123\", target = 6", output: "['1+2+3', '1*2*3']", why: "1+2+3 and 1*2*3 both make 6." },
    { input: "num = \"232\", target = 8", output: "['2+3*2', '2*3+2']", why: "2*3+2 and 2+3*2 both make 8." },
    { input: "num = \"3456237490\", target = 9191", output: "[]", why: "No expression reaches 9191." },
  ],
  constraints: ["1 ≤ len(num) ≤ 10", "−2³¹ ≤ target ≤ 2³¹ − 1"],
  starter: `def add_operators(num: str, target: int) -> list[str]:
    # Return every expression from num that evaluates to target.
    pass
`,
  judge: {
    mode: "unordered",
    fn: "add_operators",
    complexity: "O(4ⁿ)",
    reference: `def add_operators(num: str, target: int) -> list[str]:
    out = []

    def build(i: int, expr: str, value: int, last: int) -> None:
        # value: what expr evaluates to; last: the last term (undone when * follows)
        if i == len(num):
            if value == target:
                out.append(expr)
            return
        for j in range(i, len(num)):
            if j > i and num[i] == "0":  # no leading zeros
                break
            part = num[i:j + 1]
            x = int(part)
            if i == 0:
                build(j + 1, part, x, x)
            else:
                build(j + 1, expr + "+" + part, value + x, x)
                build(j + 1, expr + "-" + part, value - x, -x)
                build(j + 1, expr + "*" + part, value - last + last * x, last * x)

    build(0, "", 0, 0)
    return out
`,
    tests: [
      { args: "\"123\", 6", visible: true, note: "example 1" },
      { args: "\"232\", 8", visible: true, note: "example 2" },
      { args: "\"3456237490\", 9191", visible: true, large: true, note: "example 3 – none" },
      { args: "\"105\", 5", note: "a zero in the middle" },
      { args: "\"00\", 0", note: "two zeros" },
      { args: "\"5\", 5", note: "one digit" },
      { args: "\"1000000009\", 9", large: true, note: "zeros can't lead" },
      { args: "\"123456789\", 45", note: "many answers" },
      { args: "\"2147483648\", -2147483648", large: true, note: "big numbers" },
      { args: "\"999999999\", 81", note: "all nines" },
    ],
  },
  hints: [
    "Between each pair of digits there are four choices: +, −, ×, or join them. How do you evaluate as you go, given that × binds tighter?",
    "Recurse with the expression so far, its **value**, and the **last term**. For +x: value + x, last = x. For −x: value − x, last = −x. For ×x: undo the last term and add it multiplied: value − last + last·x, last = last·x.",
    "def build(i, expr, value, last):\n    if i == n: if value == target: record\n    for j in range(i, n):\n        x = num[i..j] (stop if it has a leading zero)\n        try +x, -x, *x (with the last-term trick)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Build every expression string, then evaluate each one with `eval`."],
      code: `def add_operators(num: str, target: int) -> list[str]:
    out = []

    def build(i: int, expr: str) -> None:
        if i == len(num):
            if all(not (len(t) > 1 and t[0] == "0") for t in expr.replace("+", " ").replace("-", " ").replace("*", " ").split()):
                if eval(expr) == target:
                    out.append(expr)
            return
        for op in ("", "+", "-", "*"):
            build(i + 1, expr + op + num[i])

    build(1, num[0])
    return out
`,
      time: "O(4ⁿ · n)",
      space: "O(n)",
      why: "Re-evaluates every full expression from scratch.",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Evaluate while building.** Carry the value and the last term so × can be applied without re-reading the expression."],
      code: `def add_operators(num: str, target: int) -> list[str]:
    out = []

    def build(i: int, expr: str, value: int, last: int) -> None:
        # value: what expr evaluates to; last: the last term (undone when * follows)
        if i == len(num):
            if value == target:
                out.append(expr)
            return
        for j in range(i, len(num)):
            if j > i and num[i] == "0":  # no leading zeros
                break
            part = num[i:j + 1]
            x = int(part)
            if i == 0:
                build(j + 1, part, x, x)
            else:
                build(j + 1, expr + "+" + part, value + x, x)
                build(j + 1, expr + "-" + part, value - x, -x)
                build(j + 1, expr + "*" + part, value - last + last * x, last * x)

    build(0, "", 0, 0)
    return out
`,
      time: "O(4ⁿ)",
      space: "O(n)",
      why: "The 'last term' trick is how a calculator handles × before +.",
    },
  ],
  vizInput: "\"123\", 6",
};

export default content;
