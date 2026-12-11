import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s12-prefix-to-postfix-conversion",
  story: "Two machines speak operator-first and operator-last. Translate between them.",
  task: [
    "Convert the valid **prefix** expression `s` to **postfix**. Operands are single characters; operators are `+ - * / ^`.",
  ],
  examples: [
    { input: "s = \"*-A/BC-/AKL\"", output: "'ABC/-AK/L-*'", why: "Each operator moves from before its operands to after them." },
    { input: "s = \"+ab\"", output: "'ab+'", why: "\"ab+\"." },
    { input: "s = \"q\"", output: "'q'", why: "Unchanged." },
  ],
  constraints: ["1 ≤ len(s) ≤ 2 · 10⁴", "s is a valid prefix expression"],
  starter: `def prefix_to_postfix(s: str) -> str:
    # Return the postfix form of the prefix expression s.
    pass
`,
  judge: {
    mode: "exact",
    fn: "prefix_to_postfix",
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
    reference: `def prefix_to_postfix(s: str) -> str:
    stack = []
    for ch in reversed(s):
        if ch.isalnum():
            stack.append(ch)
        else:
            left = stack.pop()
            right = stack.pop()
            stack.append(left + right + ch)
    return stack[-1]
`,
    tests: [
      { args: "\"*-A/BC-/AKL\"", visible: true, note: "example 1" },
      { args: "\"+ab\"", visible: true, note: "example 2" },
      { args: "\"q\"", visible: true, note: "example 3 – one operand" },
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
    "Same scan direction as prefix to infix. What changes is how you join the two operands.",
    "Right to left with a stack of strings: push operands; at an operator, pop `left` then `right` and push `left + right + op`.",
    "for ch in reversed(s):\n    operand: push\n    operator: a = pop(); b = pop(); push(a + b + ch)\nreturn the top",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Go through infix: convert prefix to a fully bracketed infix string, then convert that to postfix."],
      code: `def prefix_to_postfix(s: str) -> str:
    stack = []
    for ch in reversed(s):
        if ch.isalnum():
            stack.append(ch)
        else:
            a, b = stack.pop(), stack.pop()
            stack.append("(" + a + ch + b + ")")
    infix = stack[-1]
    out, ops = [], []
    for ch in infix:  # every operator is bracketed, so no precedence is needed
        if ch.isalnum():
            out.append(ch)
        elif ch == ")":
            out.append(ops.pop())
        elif ch != "(":
            ops.append(ch)
    return "".join(out)
`,
      time: "O(n²) for the strings",
      space: "O(n)",
      why: "Two conversions where one will do.",
    },
    {
      name: "Optimal",
      idea: ["**One stack, right to left.** Join as `left + right + op`."],
      code: `def prefix_to_postfix(s: str) -> str:
    stack = []
    for ch in reversed(s):
        if ch.isalnum():
            stack.append(ch)
        else:
            left = stack.pop()
            right = stack.pop()
            stack.append(left + right + ch)
    return stack[-1]
`,
      time: "O(n²) for the strings",
      space: "O(n)",
      why: "A direct translation.",
    },
  ],
  vizInput: "\"*-A/BC-/AKL\"",
};

export default content;
