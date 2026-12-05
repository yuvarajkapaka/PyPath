import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s17-different-ways-to-evaluate-a-boolean-expression",
  story: "A logic puzzle: add brackets to a chain of T/F values and operators in every possible way. How many bracketings make the whole thing true?",
  task: [
    "`expr` alternates symbols `T`/`F` with operators `&`, `|`, `^`. Return the number of ways to fully parenthesise it so it evaluates to **True**, modulo 10⁹ + 7.",
  ],
  examples: [
    { input: "expr = 'T|T&F^T'", output: "4", why: "4 bracketings give True." },
    { input: "expr = 'T^F|F'", output: "2", why: "3 symbols: 2." },
    { input: "expr = 'F'", output: "0", why: "A single F: 0." },
  ],
  constraints: ["1 ≤ |expr| ≤ 199", "|expr| is odd"],
  starter: `def count_true_ways(expr: str) -> int:
    # Count bracketings that evaluate to True (mod 1e9 + 7).
    pass
`,
  judge: {
    mode: "exact",
    fn: "count_true_ways",
    complexity: "O(n³)",
    reference: `def count_true_ways(expr: str) -> int:
    MOD = 10**9 + 7
    vals = expr[0::2]
    ops = expr[1::2]
    n = len(vals)
    t = [[0] * n for _ in range(n)]  # t[i][j] / f[i][j]: ways symbols i..j give True / False
    f = [[0] * n for _ in range(n)]
    for i in range(n):
        t[i][i] = vals[i] == "T"
        f[i][i] = vals[i] == "F"
    for length in range(2, n + 1):
        for i in range(n - length + 1):
            j = i + length - 1
            tt = ff = 0
            for k in range(i, j):  # the last operator applied is ops[k]
                lt, lf, rt, rf = t[i][k], f[i][k], t[k + 1][j], f[k + 1][j]
                op = ops[k]
                if op == "&":
                    tt += lt * rt
                    ff += lt * rf + lf * rt + lf * rf
                elif op == "|":
                    tt += lt * rt + lt * rf + lf * rt
                    ff += lf * rf
                else:
                    tt += lt * rf + lf * rt
                    ff += lt * rt + lf * rf
            t[i][j], f[i][j] = tt % MOD, ff % MOD
    return t[0][n - 1] % MOD
`,
    tests: [
      { args: "\"T|T&F^T\"", visible: true, note: "example 1" },
      { args: "\"T^F|F\"", visible: true, note: "example 2" },
      { args: "\"F\"", visible: true, note: "example 3" },
      { args: "\"T\"", note: "a single T" },
      { args: "\"T&F\"", note: "and" },
      { args: "\"F|F\"", note: "or of falses" },
      { args: "\"T^T^T\"", note: "xor chain" },
      { args: "\"T|F&T^F|T\"", note: "five symbols" },
      { gen: "n_ops = 99\ns = random.choice('TF')\nfor _ in range(n_ops):\n    s += random.choice('&|^') + random.choice('TF')\nargs = (s,)", large: true, note: "100 symbols" },
      { gen: "n_ops = 13\ns = random.choice('TF')\nfor _ in range(n_ops):\n    s += random.choice('&|^') + random.choice('TF')\nargs = (s,)", large: true, note: "14 symbols (too many bracketings)" },
    ],
  },
  hints: [
    "Pick the operator applied **last**. Its left part and right part are independent subproblems, but you need both their True counts and their False counts.",
    "For every interval keep (ways True, ways False). Combine using the operator's truth table: for `&`, True = lT · rT; for `|`, True = all combinations except lF · rF; for `^`, True = lT · rF + lF · rT.",
    "for length 2..n: for i: for split k:\n    combine t/f of the two sides by ops[k]\nreturn t[0][n-1] % MOD",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Recursively try every split, returning (true ways, false ways)."],
      code: `def count_true_ways(expr: str) -> int:
    def ways(i: int, j: int) -> tuple[int, int]:
        if i == j:
            return (1, 0) if expr[i] == "T" else (0, 1)
        tt = ff = 0
        for k in range(i + 1, j, 2):
            lt, lf = ways(i, k - 1)
            rt, rf = ways(k + 1, j)
            op = expr[k]
            if op == "&":
                tt += lt * rt
                ff += lt * rf + lf * rt + lf * rf
            elif op == "|":
                tt += lt * rt + lt * rf + lf * rt
                ff += lf * rf
            else:
                tt += lt * rf + lf * rt
                ff += lt * rt + lf * rf
        return tt, ff

    return ways(0, len(expr) - 1)[0] % (10**9 + 7)
`,
      time: "exponential (Catalan numbers)",
      space: "O(n)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Interval DP carrying both True and False counts.** Each operator's truth table says how the counts combine."],
      code: `def count_true_ways(expr: str) -> int:
    MOD = 10**9 + 7
    vals = expr[0::2]
    ops = expr[1::2]
    n = len(vals)
    t = [[0] * n for _ in range(n)]  # t[i][j] / f[i][j]: ways symbols i..j give True / False
    f = [[0] * n for _ in range(n)]
    for i in range(n):
        t[i][i] = vals[i] == "T"
        f[i][i] = vals[i] == "F"
    for length in range(2, n + 1):
        for i in range(n - length + 1):
            j = i + length - 1
            tt = ff = 0
            for k in range(i, j):  # the last operator applied is ops[k]
                lt, lf, rt, rf = t[i][k], f[i][k], t[k + 1][j], f[k + 1][j]
                op = ops[k]
                if op == "&":
                    tt += lt * rt
                    ff += lt * rf + lf * rt + lf * rf
                elif op == "|":
                    tt += lt * rt + lt * rf + lf * rt
                    ff += lf * rf
                else:
                    tt += lt * rf + lf * rt
                    ff += lt * rt + lf * rf
            t[i][j], f[i][j] = tt % MOD, ff % MOD
    return t[0][n - 1] % MOD
`,
      time: "O(n³)",
      space: "O(n²)",
      why: "Sometimes a DP must carry more than the answer it's asked for.",
    },
  ],
  vizInput: "\"T|T&F^T\"",
};

export default content;
