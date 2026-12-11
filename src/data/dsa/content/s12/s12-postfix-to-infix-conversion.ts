import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s12-postfix-to-infix-conversion",
  story: "A calculator stores formulas in postfix. Show the user something they can read.",
  task: [
    "`s` is a valid **postfix** expression with single-character operands and the operators `+ - * / ^`. Return it in **infix** form. Every operator is wrapped in its own brackets: `(left op right)`.",
  ],
  examples: [
    { input: "s = \"ab*c+\"", output: "'((a*b)+c)'", why: "((a * b) + c)." },
    { input: "s = \"abc++\"", output: "'(a+(b+c))'", why: "(a + (b + c))." },
    { input: "s = \"z\"", output: "'z'", why: "Just the operand." },
  ],
  constraints: ["1 ≤ len(s) ≤ 2 · 10⁴", "s is a valid postfix expression"],
  starter: `def postfix_to_infix(s: str) -> str:
    # Return s in fully bracketed infix.
    pass
`,
  judge: {
    mode: "exact",
    fn: "postfix_to_infix",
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
    reference: `def postfix_to_infix(s: str) -> str:
    stack = []
    for ch in s:
        if ch.isalnum():
            stack.append(ch)
        else:
            right = stack.pop()  # popped first: it was pushed last
            left = stack.pop()
            stack.append("(" + left + ch + right + ")")
    return stack[-1]
`,
    tests: [
      { args: "\"ab*c+\"", visible: true, note: "example 1" },
      { args: "\"abc++\"", visible: true, note: "example 2" },
      { args: "\"z\"", visible: true, note: "example 3 – one operand" },
      { args: "\"ab-c-\"", note: "left-heavy" },
      { args: "\"abc^^\"", note: "power chain" },
      { args: "\"ab+cd+*\"", note: "two groups" },
      { args: "\"12/\"", note: "digits" },
      { args: "\"abcd^e-fgh*+^*+i-\"", note: "a long one" },
      { args: "\"ab*cd*+\"", note: "a sum of products" },
      { gen: "args = (_post(_rand_tree(10**4)),)", large: true, note: "a random 10,000-operand expression" },
      { gen: "args = (_post(_deep_tree(3000)),)", large: true, note: "3,000 operators in a chain" },
    ],
  },
  hints: [
    "In postfix, both operands are complete by the time their operator arrives.",
    "Left to right with a stack of strings: push operands. At an operator, pop **right** first, then left, and push `(left op right)`.",
    "for ch in s:\n    operand: push\n    operator: b = pop(); a = pop(); push('(' + a + ch + b + ')')\nreturn the top",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Build an expression tree with a stack of nodes, then print it inorder with brackets."],
      code: `def postfix_to_infix(s: str) -> str:
    stack = []
    for ch in s:
        if ch.isalnum():
            stack.append(ch)
        else:
            r, l = stack.pop(), stack.pop()
            stack.append((ch, l, r))
    out = []
    todo = [stack[-1]]
    while todo:  # inorder walk with an explicit stack
        node = todo.pop()
        if isinstance(node, str):
            out.append(node)
        else:
            op, l, r = node
            todo += [")", r, op, l, "("]
    return "".join(out)
`,
      time: "O(n)",
      space: "O(n)",
      why: "Builds a tree first; the strings are only joined once.",
    },
    {
      name: "Optimal",
      idea: ["**Stack of strings.** Each operator wraps its two operands in brackets."],
      code: `def postfix_to_infix(s: str) -> str:
    stack = []
    for ch in s:
        if ch.isalnum():
            stack.append(ch)
        else:
            right = stack.pop()  # popped first: it was pushed last
            left = stack.pop()
            stack.append("(" + left + ch + right + ")")
    return stack[-1]
`,
      time: "O(n²) for the strings",
      space: "O(n)",
      why: "The shortest code. For huge inputs the tree version avoids copying long strings.",
    },
  ],
  vizInput: "\"ab*c+\"",
};

export default content;
