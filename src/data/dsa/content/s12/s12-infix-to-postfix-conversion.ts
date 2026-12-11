import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s12-infix-to-postfix-conversion",
  story: "A pocket calculator can't read brackets, so it first rewrites a formula so every operator comes right after its two operands.",
  task: [
    "`s` is an infix expression with single-letter (or single-digit) operands, the operators `+ - * / ^` and brackets. Convert it to **postfix** (operator after its operands) with no spaces.",
    "Precedence: `^` highest, then `* /`, then `+ -`. Operators of equal precedence go left to right, except `^`, which goes right to left (`a^b^c` = `a^(b^c)`).",
  ],
  examples: [
    { input: "s = \"a+b*(c^d-e)^(f+g*h)-i\"", output: "'abcd^e-fgh*+^*+i-'", why: "Each operator appears right after the two things it combines." },
    { input: "s = \"a-b-c\"", output: "'ab-c-'", why: "Left to right: (a − b) − c." },
    { input: "s = \"a^b^c\"", output: "'abc^^'", why: "Right to left: a ^ (b ^ c)." },
  ],
  constraints: ["1 ≤ len(s) ≤ 10⁵", "s is a valid expression"],
  starter: `def infix_to_postfix(s: str) -> str:
    # Return the postfix form of s.
    pass
`,
  judge: {
    mode: "exact",
    fn: "infix_to_postfix",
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


def infix_to_postfix(s: str) -> str:
    out = []
    stack = []
    for ch in s:
        if ch.isalnum():
            out.append(ch)
        elif ch == "(":
            stack.append(ch)
        elif ch == ")":
            while stack[-1] != "(":
                out.append(stack.pop())
            stack.pop()  # drop the "("
        else:
            # pop operators that must be applied first: higher precedence, or equal and left-to-right
            while stack and stack[-1] != "(" and (PREC[stack[-1]] > PREC[ch] or (PREC[stack[-1]] == PREC[ch] and ch != "^")):
                out.append(stack.pop())
            stack.append(ch)
    while stack:
        out.append(stack.pop())
    return "".join(out)
`,
    tests: [
      { args: "\"a+b*(c^d-e)^(f+g*h)-i\"", visible: true, note: "example 1" },
      { args: "\"a-b-c\"", visible: true, note: "example 2 – left to right" },
      { args: "\"a^b^c\"", visible: true, note: "example 3 – right to left" },
      { args: "\"a\"", note: "one operand" },
      { args: "\"(a+b)*c\"", note: "brackets first" },
      { args: "\"a+b*c\"", note: "* before +" },
      { args: "\"((a))\"", note: "extra brackets" },
      { args: "\"a/b*c\"", note: "equal precedence" },
      { args: "\"2*(3+4)^5\"", note: "digits" },
      { gen: "t = _rand_tree(10**4)\nargs = (_infix(t),)", large: true, note: "a random 10,000-operand expression" },
      { gen: "args = (_infix(_deep_tree(3000, '-', left=False)),)", large: true, note: "3,000 levels of brackets" },
    ],
  },
  hints: [
    "Operands keep their order. Only the operators move. When can an operator be written out?",
    "Use a stack for operators. Before pushing a new operator, pop every operator on top that binds at least as tightly (strictly tighter when both are `^`). `(` is pushed; `)` pops back to the matching `(`.",
    "for ch in s:\n    operand: output\n    '(': push\n    ')': pop to output until '('\n    operator: pop while top binds tighter (or equal and not ^), then push\npop the rest",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Build an expression tree first (recursive descent parsing), then print it in postorder."],
      code: `def infix_to_postfix(s: str) -> str:
    import sys
    sys.setrecursionlimit(1000000)
    pos = 0

    def atom():
        nonlocal pos
        if s[pos] == "(":
            pos += 1
            t = expr()
            pos += 1  # ")"
            return t
        pos += 1
        return s[pos - 1]

    def power():  # right to left
        nonlocal pos
        base = atom()
        if pos < len(s) and s[pos] == "^":
            pos += 1
            return base + power() + "^"
        return base

    def term():
        nonlocal pos
        t = power()
        while pos < len(s) and s[pos] in "*/":
            op = s[pos]
            pos += 1
            t = t + power() + op
        return t

    def expr():
        nonlocal pos
        t = term()
        while pos < len(s) and s[pos] in "+-":
            op = s[pos]
            pos += 1
            t = t + term() + op
        return t

    return expr()
`,
      time: "O(n²) string joins",
      space: "O(n)",
      why: "One function per precedence level. Clear, but deep brackets mean deep recursion.",
    },
    {
      name: "Optimal",
      idea: ["**Operator stack (shunting-yard).** Operands go straight to the output; operators wait on a stack until an operator of lower precedence (or a closing bracket) arrives."],
      code: `PREC = {"+": 1, "-": 1, "*": 2, "/": 2, "^": 3}


def infix_to_postfix(s: str) -> str:
    out = []
    stack = []
    for ch in s:
        if ch.isalnum():
            out.append(ch)
        elif ch == "(":
            stack.append(ch)
        elif ch == ")":
            while stack[-1] != "(":
                out.append(stack.pop())
            stack.pop()  # drop the "("
        else:
            # pop operators that must be applied first: higher precedence, or equal and left-to-right
            while stack and stack[-1] != "(" and (PREC[stack[-1]] > PREC[ch] or (PREC[stack[-1]] == PREC[ch] and ch != "^")):
                out.append(stack.pop())
            stack.append(ch)
    while stack:
        out.append(stack.pop())
    return "".join(out)
`,
      time: "O(n)",
      space: "O(n)",
      why: "Each operator is pushed and popped once.",
    },
  ],
  vizInput: "\"a+b*c\"",
};

export default content;
