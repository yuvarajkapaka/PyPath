import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s12-infix-to-prefix-conversion",
  story: "Some old calculators wanted the operator first: '+ 3 4' instead of '3 + 4'.",
  task: [
    "Convert the infix expression `s` to **prefix** (operator before its operands) with no spaces. Same operands, operators, precedence and associativity as infix to postfix: `^` is right-associative, the rest go left to right.",
  ],
  examples: [
    { input: "s = \"x+y*z/w+u\"", output: "'++x/*yzwu'", why: "(x + ((y·z)/w)) + u." },
    { input: "s = \"a-b-c\"", output: "'--abc'", why: "(a − b) − c, so the outer − comes first." },
    { input: "s = \"(a+b)^c^d\"", output: "'^+ab^cd'", why: "(a + b) ^ (c ^ d)." },
  ],
  constraints: ["1 ≤ len(s) ≤ 10⁵", "s is a valid expression"],
  starter: `def infix_to_prefix(s: str) -> str:
    # Return the prefix form of s.
    pass
`,
  judge: {
    mode: "exact",
    fn: "infix_to_prefix",
    complexity: "O(n)",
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
    reference: `PREC = {"+": 1, "-": 1, "*": 2, "/": 2, "^": 3}


def infix_to_prefix(s: str) -> str:
    # Read the expression backwards (swapping brackets), build a postfix-like string, then reverse it.
    out = []
    stack = []
    for ch in reversed(s):
        if ch.isalnum():
            out.append(ch)
        elif ch == ")":  # a "(" when read backwards
            stack.append(ch)
        elif ch == "(":
            while stack[-1] != ")":
                out.append(stack.pop())
            stack.pop()
        else:
            # backwards, left-to-right operators must NOT pop equals; ^ (right-to-left) must
            while stack and stack[-1] != ")" and (PREC[stack[-1]] > PREC[ch] or (PREC[stack[-1]] == PREC[ch] and ch == "^")):
                out.append(stack.pop())
            stack.append(ch)
    while stack:
        out.append(stack.pop())
    return "".join(reversed(out))
`,
    tests: [
      { args: "\"x+y*z/w+u\"", visible: true, note: "example 1" },
      { args: "\"a-b-c\"", visible: true, note: "example 2 – left to right" },
      { args: "\"(a+b)^c^d\"", visible: true, note: "example 3 – right to left" },
      { args: "\"a\"", note: "one operand" },
      { args: "\"a+b*c\"", note: "* before +" },
      { args: "\"(a-b)/c*(d+e)\"", note: "brackets on both sides" },
      { args: "\"a/b/c/d\"", note: "a chain of /" },
      { args: "\"a^b^c^d\"", note: "a chain of ^" },
      { args: "\"1+2*3-4\"", note: "digits" },
      { gen: "t = _rand_tree(10**4)\nargs = (_infix(t),)", large: true, note: "a random 10,000-operand expression" },
      { gen: "args = (_infix(_deep_tree(3000, '*', left=False)),)", large: true, note: "3,000 levels of brackets" },
    ],
  },
  hints: [
    "Prefix is a mirror image of postfix. What happens if you read the expression from right to left?",
    "Reverse the string and swap `(` with `)`. Run the postfix algorithm, but flip the rule for equal precedence (left-to-right operators don't pop equals; `^` does). Reverse the result.",
    "for ch in reversed(s):\n    operand: output\n    ')': push\n    '(': pop until ')'\n    operator: pop while top binds tighter (or equal and ch is ^), push\npop the rest\nreturn reversed output",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Parse into an expression tree with recursive descent, then print it in preorder."],
      code: `def infix_to_prefix(s: str) -> str:
    import sys
    sys.setrecursionlimit(1000000)
    pos = 0

    def atom():
        nonlocal pos
        if s[pos] == "(":
            pos += 1
            t = expr()
            pos += 1
            return t
        pos += 1
        return s[pos - 1]

    def power():
        nonlocal pos
        base = atom()
        if pos < len(s) and s[pos] == "^":
            pos += 1
            return "^" + base + power()
        return base

    def term():
        nonlocal pos
        t = power()
        while pos < len(s) and s[pos] in "*/":
            op = s[pos]
            pos += 1
            t = op + t + power()
        return t

    def expr():
        nonlocal pos
        t = term()
        while pos < len(s) and s[pos] in "+-":
            op = s[pos]
            pos += 1
            t = op + t + term()
        return t

    return expr()
`,
      time: "O(n²) string joins",
      space: "O(n)",
      why: "Easy to trust, but the string joins and deep recursion add up.",
    },
    {
      name: "Optimal",
      idea: ["**Reverse, convert, reverse.** The postfix stack algorithm run backwards, with the equal-precedence rule flipped."],
      code: `PREC = {"+": 1, "-": 1, "*": 2, "/": 2, "^": 3}


def infix_to_prefix(s: str) -> str:
    # Read the expression backwards (swapping brackets), build a postfix-like string, then reverse it.
    out = []
    stack = []
    for ch in reversed(s):
        if ch.isalnum():
            out.append(ch)
        elif ch == ")":  # a "(" when read backwards
            stack.append(ch)
        elif ch == "(":
            while stack[-1] != ")":
                out.append(stack.pop())
            stack.pop()
        else:
            # backwards, left-to-right operators must NOT pop equals; ^ (right-to-left) must
            while stack and stack[-1] != ")" and (PREC[stack[-1]] > PREC[ch] or (PREC[stack[-1]] == PREC[ch] and ch == "^")):
                out.append(stack.pop())
            stack.append(ch)
    while stack:
        out.append(stack.pop())
    return "".join(reversed(out))
`,
      time: "O(n)",
      space: "O(n)",
      why: "The flipped rule is the part people forget: without it `a-b-c` comes out as `-a-bc`.",
    },
  ],
  vizInput: "\"a-b-c\"",
};

export default content;
