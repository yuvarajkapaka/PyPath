import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s12-remove-k-digits",
  story: "A price tag with too many digits: erase exactly k of them to leave the smallest possible price.",
  task: [
    "`num` is a non-negative integer as a string. Remove exactly `k` digits so the remaining number is as **small** as possible. Return it as a string without leading zeros (`\"0\"` if nothing is left).",
  ],
  examples: [
    { input: "num = \"1432219\", k = 3", output: "'1219'", why: "Remove 4, 3 and 2: \"1219\"." },
    { input: "num = \"10200\", k = 1", output: "'200'", why: "Remove the 1; leading zeros go: \"200\"." },
    { input: "num = \"10\", k = 2", output: "'0'", why: "Nothing left: \"0\"." },
  ],
  constraints: ["1 ≤ k ≤ len(num) ≤ 10⁵", "num has no leading zeros (except \"0\")"],
  starter: `def remove_k_digits(num: str, k: int) -> str:
    # Return the smallest number after removing k digits.
    pass
`,
  judge: {
    mode: "exact",
    fn: "remove_k_digits",
    complexity: "O(n)",
    reference: `def remove_k_digits(num: str, k: int) -> str:
    stack = []
    for d in num:
        while k and stack and stack[-1] > d:
            stack.pop()
            k -= 1
        stack.append(d)
    if k:
        stack = stack[:-k]
    return "".join(stack).lstrip("0") or "0"
`,
    tests: [
      { args: "\"1432219\", 3", visible: true, note: "example 1" },
      { args: "\"10200\", 1", visible: true, note: "example 2 – leading zeros" },
      { args: "\"10\", 2", visible: true, note: "example 3 – remove all" },
      { args: "\"12345\", 2", note: "rising: drop from the end" },
      { args: "\"54321\", 2", note: "falling: drop from the front" },
      { args: "\"112\", 1", note: "equal digits" },
      { args: "\"9\", 1", note: "a single digit" },
      { args: "\"100200\", 1", note: "zeros appear in front" },
      { gen: "args = ('1' * 50000 + '9' * 50000, 50000)", large: true, note: "100,000 digits, k = 50,000" },
      { gen: "args = (''.join(random.choice('0123456789') for _ in range(10**5)).lstrip('0') or '1', 30000)", large: true, note: "100,000 random digits" },
    ],
  },
  hints: [
    "A number is smaller when its **leftmost** digits are smaller. Where should the first removal happen?",
    "Remove the first digit that's bigger than the digit after it. Doing that k times naively is slow; a stack does it in one pass: pop while the top is bigger than the incoming digit and removals remain.",
    "for d in num:\n    while k and stack and stack[-1] > d: stack.pop(); k -= 1\n    stack.append(d)\ndrop the last k if any remain\nstrip leading zeros; return result or '0'",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["k times: scan for the first digit bigger than its right neighbour (or the last digit) and delete it."],
      code: `def remove_k_digits(num: str, k: int) -> str:
    for _ in range(k):
        i = 0
        while i < len(num) - 1 and num[i] <= num[i + 1]:
            i += 1
        num = num[:i] + num[i + 1:]
    return num.lstrip("0") or "0"
`,
      time: "O(n · k)",
      space: "O(n)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Increasing monotonic stack.** Each digit is pushed once and popped at most once; leftover removals come off the end, where the digits are largest."],
      code: `def remove_k_digits(num: str, k: int) -> str:
    stack = []
    for d in num:
        while k and stack and stack[-1] > d:
            stack.pop()
            k -= 1
        stack.append(d)
    if k:
        stack = stack[:-k]
    return "".join(stack).lstrip("0") or "0"
`,
      time: "O(n)",
      space: "O(n)",
      why: "Greedy plus a stack.",
    },
  ],
  vizInput: "\"1432219\", 3",
};

export default content;
