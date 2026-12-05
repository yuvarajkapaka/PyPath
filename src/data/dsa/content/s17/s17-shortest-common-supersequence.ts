import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s17-shortest-common-supersequence",
  story: "Merging two playlists into the shortest single list in which both original playlists appear in order.",
  task: [
    "Return a shortest string that contains both `a` and `b` as **subsequences**. Any shortest one is accepted.",
  ],
  examples: [
    { input: "a = 'abac', b = 'cab'", output: "'cabac'", why: "For example \"cabac\"." },
    { input: "a = 'brute', b = 'groot'", output: "'gbrooute'", why: "For example \"bgruoote\" (length 8)." },
    { input: "a = 'aaa', b = 'aaa'", output: "'aaa'", why: "Identical: \"aaa\"." },
  ],
  constraints: ["1 ≤ |a|, |b| ≤ 1000"],
  starter: `def shortest_common_supersequence(a: str, b: str) -> str:
    # Return a shortest string containing a and b as subsequences.
    pass
`,
  judge: {
    mode: "custom",
    fn: "shortest_common_supersequence",
    complexity: "O(|a| · |b|)",
    checker: `def check(args, result, expected):
    a, b = args

    def sub(x, s):
        it = iter(s)
        return all(ch in it for ch in x)

    if not isinstance(result, str) or len(result) != len(expected):
        return f"The shortest common supersequence has length {len(expected)}."
    if not sub(a, result) or not sub(b, result):
        return "Both strings must appear in your answer as subsequences."
    return True
`,
    reference: `def shortest_common_supersequence(a: str, b: str) -> str:
    n, m = len(a), len(b)
    dp = [[0] * (m + 1) for _ in range(n + 1)]  # LCS table
    for i in range(1, n + 1):
        for j in range(1, m + 1):
            dp[i][j] = dp[i - 1][j - 1] + 1 if a[i - 1] == b[j - 1] else max(dp[i - 1][j], dp[i][j - 1])
    out = []
    i, j = n, m
    while i and j:  # walk back: shared letters once, others from whichever string we step back in
        if a[i - 1] == b[j - 1]:
            out.append(a[i - 1])
            i, j = i - 1, j - 1
        elif dp[i - 1][j] >= dp[i][j - 1]:
            out.append(a[i - 1])
            i -= 1
        else:
            out.append(b[j - 1])
            j -= 1
    out.extend(reversed(a[:i]))
    out.extend(reversed(b[:j]))
    return "".join(reversed(out))
`,
    tests: [
      { args: "\"abac\", \"cab\"", visible: true, note: "example 1" },
      { args: "\"brute\", \"groot\"", visible: true, note: "example 2" },
      { args: "\"aaa\", \"aaa\"", visible: true, note: "example 3" },
      { args: "\"a\", \"b\"", note: "one letter each" },
      { args: "\"abc\", \"def\"", note: "nothing shared" },
      { args: "\"geek\", \"eke\"", note: "geek and eke" },
      { args: "\"ab\", \"ba\"", note: "swapped" },
      { gen: "a = ''.join(random.choice('abc') for _ in range(800))\nb = ''.join(random.choice('abc') for _ in range(800))\nargs = (a, b)", large: true, note: "two 800-letter strings" },
      { gen: "a = ''.join(random.choice('ab') for _ in range(1000))\nb = ''.join(random.choice('ab') for _ in range(200))\nargs = (a, b)", large: true, note: "1000 vs 200 letters" },
    ],
  },
  hints: [
    "The shared part should appear once. How long is the answer?",
    "Its length is |a| + |b| − LCS. Build the LCS table, then walk back from the corner: a matching letter is written once; otherwise write the letter of the string you step back in.",
    "LCS table\nfrom (n, m): match → emit, go diagonal; else emit from the bigger neighbour's side\nemit leftovers; reverse",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["**LCS table plus a backward walk.** The walk emits each LCS letter once and every other letter exactly once."],
      code: `def shortest_common_supersequence(a: str, b: str) -> str:
    n, m = len(a), len(b)
    dp = [[0] * (m + 1) for _ in range(n + 1)]  # LCS table
    for i in range(1, n + 1):
        for j in range(1, m + 1):
            dp[i][j] = dp[i - 1][j - 1] + 1 if a[i - 1] == b[j - 1] else max(dp[i - 1][j], dp[i][j - 1])
    out = []
    i, j = n, m
    while i and j:  # walk back: shared letters once, others from whichever string we step back in
        if a[i - 1] == b[j - 1]:
            out.append(a[i - 1])
            i, j = i - 1, j - 1
        elif dp[i - 1][j] >= dp[i][j - 1]:
            out.append(a[i - 1])
            i -= 1
        else:
            out.append(b[j - 1])
            j -= 1
    out.extend(reversed(a[:i]))
    out.extend(reversed(b[:j]))
    return "".join(reversed(out))
`,
      time: "O(n · m)",
      space: "O(n · m)",
      why: "Reconstructing from a DP table is a skill of its own.",
    },
  ],
  vizInput: "\"abac\", \"cab\"",
};

export default content;
