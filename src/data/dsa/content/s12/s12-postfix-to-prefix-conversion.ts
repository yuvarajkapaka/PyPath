import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s12-postfix-to-prefix-conversion",
  story: "Moving each operator from after its operands to before them.",
  task: [
    "Convert the valid **postfix** expression `s` to **prefix**. Operands are single characters; operators are `+ - * / ^`.",
  ],
  examples: [
    { input: "s = \"AB+CD-*\"", output: "'*+AB-CD'", why: "(A + B) * (C − D) becomes *+AB-CD." },
    { input: "s = \"ab-c-\"", output: "'--abc'", why: "(a − b) − c becomes --abc." },
    { input: "s = \"k\"", output: "'k'", why: "Unchanged." },
  ],
  constraints: ["1 ≤ len(s) ≤ 2 · 10⁴", "s is a valid postfix expression"],
  starter: `def postfix_to_prefix(s: str) -> str:
    # Return the prefix form of the postfix expression s.
    pass
`,
  judge: {
    mode: "exact",
    fn: "postfix_to_prefix",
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
    reference: `def postfix_to_prefix(s: str) -> str:
    stack = []
    for ch in s:
        if ch.isalnum():
            stack.append(ch)
        else:
            right = stack.pop()
            left = stack.pop()
            stack.append(ch + left + right)
    return stack[-1]
`,
    tests: [
      { args: "\"AB+CD-*\"", visible: true, note: "example 1" },
      { args: "\"ab-c-\"", visible: true, note: "example 2" },
      { args: "\"k\"", visible: true, note: "example 3 – one operand" },
      { args: "\"abc^^\"", note: "power chain" },
      { args: "\"abc++\"", note: "right-heavy" },
      { args: "\"ab+cd+*\"", note: "two groups" },
      { args: "\"12/\"", note: "digits" },
      { args: "\"abcd^e-fgh*+^*+i-\"", note: "a long one" },
      { args: "\"ab*cd*+\"", note: "a sum of products" },
      { gen: "args = (_post(_rand_tree(10**4)),)", large: true, note: "a random 10,000-operand expression" },
      { gen: "args = (_post(_deep_tree(3000)),)", large: true, note: "3,000 operators in a chain" },
    ],
  },
  hints: [
    "Which direction do you read postfix so that operands are ready before their operator?",
    "Left to right with a stack of strings: push operands; at an operator, pop right, then left, and push `op + left + right`.",
    "for ch in s:\n    operand: push\n    operator: b = pop(); a = pop(); push(ch + a + b)\nreturn the top",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Convert to fully bracketed infix, then read the brackets to place each operator before its operands."],
      code: `def postfix_to_prefix(s: str) -> str:
    stack = []
    for ch in s:
        if ch.isalnum():
            stack.append((ch, ""))
        else:
            r, l = stack.pop(), stack.pop()
            stack.append((ch, l, r))
    out, todo = [], [stack[-1]]
    while todo:  # preorder walk of the tree
        node = todo.pop()
        out.append(node[0])
        if len(node) == 3:
            todo += [node[2], node[1]]
    return "".join(out)
`,
      time: "O(n)",
      space: "O(n)",
      why: "Builds the expression tree, then prints it in preorder.",
    },
    {
      name: "Optimal",
      idea: ["**Stack of strings, left to right.** Join as `op + left + right`."],
      code: `def postfix_to_prefix(s: str) -> str:
    stack = []
    for ch in s:
        if ch.isalnum():
            stack.append(ch)
        else:
            right = stack.pop()
            left = stack.pop()
            stack.append(ch + left + right)
    return stack[-1]
`,
      time: "O(n²) for the strings",
      space: "O(n)",
      why: "Mirror image of prefix to postfix.",
    },
  ],
  vizInput: "\"AB+CD-*\"",
};

export default content;
