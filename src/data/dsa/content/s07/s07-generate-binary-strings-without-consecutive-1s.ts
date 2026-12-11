import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s07-generate-binary-strings-without-consecutive-1s",
  story: "Planning which nights a guard works: never two nights in a row. List every rota for n nights.",
  task: [
    "Return every binary string of length `n` that has no two `1`s next to each other, in increasing (dictionary) order.",
  ],
  examples: [
    { input: "n = 3", output: "['000', '001', '010', '100', '101']", why: "000, 001, 010, 100 and 101. (011, 110 and 111 have two 1s together.)" },
    { input: "n = 1", output: "['0', '1']", why: "Both strings are fine." },
    { input: "n = 2", output: "['00', '01', '10']", why: "Only 11 is ruled out." },
  ],
  constraints: ["1 ≤ n ≤ 20"],
  starter: `def generate_strings(n: int) -> list[str]:
    # Return all length-n binary strings with no '11', sorted.
    pass
`,
  judge: {
    mode: "exact",
    fn: "generate_strings",
    complexity: "O(answer)",
    reference: `def generate_strings(n: int) -> list[str]:
    out = []
    path = []

    def build(i: int) -> None:
        if i == n:
            out.append("".join(path))
            return
        path.append("0")  # 0 is always allowed
        build(i + 1)
        path.pop()
        if not path or path[-1] == "0":  # 1 only after a 0 (or at the start)
            path.append("1")
            build(i + 1)
            path.pop()

    build(0)
    return out
`,
    tests: [
      { args: "3", visible: true, note: "example 1" },
      { args: "1", visible: true, note: "example 2" },
      { args: "2", visible: true, note: "example 3" },
      { args: "4", note: "n = 4" },
      { args: "5", note: "n = 5" },
      { args: "8", note: "n = 8" },
      { args: "12", note: "n = 12" },
      { args: "16", note: "n = 16" },
      { gen: "args = (20,)", large: true, note: "n = 20: 17,711 strings" },
    ],
  },
  hints: [
    "Build the string one character at a time. When is a 1 not allowed?",
    "At each position you can always place 0. Place 1 only if the previous character isn't 1. Trying 0 before 1 gives the strings in sorted order.",
    "def build(i):\n    if i == n: record; return\n    add '0'; build(i + 1); remove\n    if last char isn't '1': add '1'; build(i + 1); remove",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Generate all 2ⁿ binary strings in order and keep the ones without '11'."],
      code: `def generate_strings(n: int) -> list[str]:
    out = []
    for v in range(2 ** n):
        s = format(v, "b").zfill(n)
        if "11" not in s:
            out.append(s)
    return out
`,
      time: "O(2ⁿ · n)",
      space: "O(1) extra",
      why: "Checks about a million strings for n = 20 to keep 17,711.",
    },
    {
      name: "Optimal",
      idea: ["**Backtracking that never builds a bad string.** A 1 is only placed after a 0, so every leaf is an answer."],
      code: `def generate_strings(n: int) -> list[str]:
    out = []
    path = []

    def build(i: int) -> None:
        if i == n:
            out.append("".join(path))
            return
        path.append("0")  # 0 is always allowed
        build(i + 1)
        path.pop()
        if not path or path[-1] == "0":  # 1 only after a 0 (or at the start)
            path.append("1")
            build(i + 1)
            path.pop()

    build(0)
    return out
`,
      time: "O(answer · n)",
      space: "O(n)",
      why: "The number of answers grows like the Fibonacci numbers, far fewer than 2ⁿ.",
    },
  ],
  vizInput: "3",
};

export default content;
