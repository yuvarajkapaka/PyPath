import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s12-prefix-to-infix-conversion",
  story: "Translating a robot's operator-first instructions back into a formula people can read.",
  task: [
    "`s` is a valid **prefix** expression with single-character operands and the operators `+ - * / ^`. Return it in **infix** form. Every operator is wrapped in its own brackets: `(left op right)`.",
  ],
  examples: [
    { input: "s = \"*-A/BC-/AKL\"", output: "'((A-(B/C))*((A/K)-L))'", why: "((A − (B / C)) * ((A / K) − L))." },
    { input: "s = \"+ab\"", output: "'(a+b)'", why: "(a + b)." },
    { input: "s = \"x\"", output: "'x'", why: "An operand on its own needs no brackets." },
  ],
  constraints: ["1 ≤ len(s) ≤ 2 · 10⁴", "s is a valid prefix expression"],
  starter: `def prefix_to_infix(s: str) -> str:
    # Return s in fully bracketed infix.
    pass
`,
  judge: {
    mode: "exact",
    fn: "prefix_to_infix",
    complexity: "O(n²) for the strings",
    setup: `def _rand_tree(n, ops="+-*/^"):
    # n operands; returns nested tuples (op, left, right) or a single letter
    import random as _r
    leaves = [_r.choice("abcdefghijklmnopqrstuvwxyz") for _ in range(n)]
    nodes = leaves
    while len(nodes) > 1:
        i = _r.randrange(len(nodes) - 1)
        nodes[i:i + 2] = [(_r.choice(ops), nodes[i], nodes[i + 1])]
    return nodes[0]


def _deep_tree(n, op="+", left=True):
    t = "a"
    for k in range(1, n):
        leaf = "abcdefghijklmnopqrstuvwxyz"[k % 26]
        t = (op, t, leaf) if left else (op, leaf, t)
    return t


def _post(t):
    out, stack = [], [(t, False)]
    while stack:
        node, done = stack.pop()
        if isinstance(node, str):
            out.append(node)
        elif done:
            out.append(node[0])
        else:
            stack += [(node, True), (node[2], False), (node[1], False)]
    return "".join(out)


def _pre(t):
    out, stack = [], [t]
    while stack:
        node = stack.pop()
        if isinstance(node, str):
            out.append(node)
        else:
            out.append(node[0])
            stack += [node[2], node[1]]
    return "".join(out)


_PREC = {"+": 1, "-": 1, "*": 2, "/": 2, "^": 3}


def _infix(t):
    # minimal brackets, so the parse gives back the same tree (^ is right-associative)
    import sys
    sys.setrecursionlimit(100000)

    def go(node):
        if isinstance(node, str):
            return node, 4
        op, l, r = node
        ls, lp = go(l)
        rs, rp = go(r)
        p = _PREC[op]
        if lp < p or (lp == p and op == "^"):
            ls = "(" + ls + ")"
        if rp < p or (rp == p and op != "^"):
            rs = "(" + rs + ")"
        return ls + op + rs, p

    return go(t)[0]
`,
    reference: `def prefix_to_infix(s: str) -> str:
    stack = []
    for ch in reversed(s):  # read from the right: operands come before their operator
        if ch.isalnum():
            stack.append(ch)
        else:
            left = stack.pop()
            right = stack.pop()
            stack.append("(" + left + ch + right + ")")
    return stack[-1]
`,
    tests: [
      { args: "\"*-A/BC-/AKL\"", visible: true, note: "example 1" },
      { args: "\"+ab\"", visible: true, note: "example 2" },
      { args: "\"x\"", visible: true, note: "example 3 – one operand" },
      { args: "\"-+abc\"", note: "left-heavy" },
      { args: "\"-a+bc\"", note: "right-heavy" },
      { args: "\"^a^bc\"", note: "power chain" },
      { args: "\"*+ab+cd\"", note: "two groups" },
      { args: "\"/12\"", note: "digits" },
      { args: "\"+*ab*cd\"", note: "a sum of products" },
      { gen: "args = (_pre(_rand_tree(10**4)),)", large: true, note: "a random 10,000-operand expression" },
      { gen: "args = (_pre(_deep_tree(3000)),)", large: true, note: "3,000 operators in a chain" },
    ],
  },
  hints: [
    "In prefix, an operator comes before its two operands. Which direction should you read so the operands appear first?",
    "Scan from right to left with a stack of strings. Push operands. At an operator, pop two strings: the first popped is the **left** operand. Push `(left op right)`.",
    "for ch in reversed(s):\n    operand: push ch\n    operator: a = pop(); b = pop(); push('(' + a + ch + b + ')')\nreturn the top",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Recursion: the first character is either an operand or an operator followed by two prefix expressions."],
      code: `def prefix_to_infix(s: str) -> str:
    import sys
    sys.setrecursionlimit(1000000)
    pos = 0

    def read() -> str:
        nonlocal pos
        ch = s[pos]
        pos += 1
        if ch.isalnum():
            return ch
        left = read()
        right = read()
        return "(" + left + ch + right + ")"

    return read()
`,
      time: "O(n²) for the strings",
      space: "O(n) call stack",
      why: "Natural to write, but a long chain means very deep recursion.",
    },
    {
      name: "Optimal",
      idea: ["**Stack of strings, right to left.** Each operator pops its two finished operands."],
      code: `def prefix_to_infix(s: str) -> str:
    stack = []
    for ch in reversed(s):  # read from the right: operands come before their operator
        if ch.isalnum():
            stack.append(ch)
        else:
            left = stack.pop()
            right = stack.pop()
            stack.append("(" + left + ch + right + ")")
    return stack[-1]
`,
      time: "O(n²) for the strings",
      space: "O(n)",
      why: "The stack pattern is the same for all four prefix/postfix conversions.",
    },
  ],
  vizInput: "\"*-A/BC-/AKL\"",
};

export default content;
