import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s11-minimum-window-subsequence",
  story: "Finding the shortest stretch of a long playlist that plays your favourite songs in order (other songs in between are fine).",
  task: [
    "Return the shortest substring of `s1` that contains `s2` as a **subsequence** (the letters of s2 appear in order, not necessarily next to each other).",
    "If there are several of the same length, return the leftmost one. If none exists, return the empty string.",
  ],
  examples: [
    { input: "s1 = \"abcdebdde\", s2 = \"bde\"", output: "'bcde'", why: "\"bcde\" and \"bdde\" are both length 4; \"bcde\" comes first." },
    { input: "s1 = \"jmeqksfrsdcmsiwvaovztaqenprpvnbstl\", s2 = \"u\"", output: "''", why: "There's no u in s1." },
    { input: "s1 = \"abcd\", s2 = \"ad\"", output: "'abcd'", why: "The whole string is needed." },
  ],
  constraints: ["1 ≤ len(s1) ≤ 2 · 10⁴", "1 ≤ len(s2) ≤ 100"],
  starter: `def min_window(s1: str, s2: str) -> str:
    # Return the shortest window of s1 that has s2 as a subsequence.
    pass
`,
  judge: {
    mode: "exact",
    fn: "min_window",
    complexity: "O(n · m)",
    reference: `def min_window(s1: str, s2: str) -> str:
    n, m = len(s1), len(s2)
    best_start, best_len = -1, n + 1
    i = 0
    while i < n:
        # forward: find the earliest end where s2 is matched starting the search at i
        j = 0
        while i < n:
            if s1[i] == s2[j]:
                j += 1
                if j == m:
                    break
            i += 1
        if i == n:
            break
        end = i
        # backward: from that end, match s2 in reverse to find the latest start
        j = m - 1
        while j >= 0:
            if s1[i] == s2[j]:
                j -= 1
            i -= 1
        start = i + 1
        if end - start + 1 < best_len:
            best_start, best_len = start, end - start + 1
        i = start + 1  # try windows that start later
    return "" if best_start < 0 else s1[best_start:best_start + best_len]
`,
    tests: [
      { args: "\"abcdebdde\", \"bde\"", visible: true, note: "example 1" },
      { args: "\"jmeqksfrsdcmsiwvaovztaqenprpvnbstl\", \"u\"", visible: true, note: "example 2 – none" },
      { args: "\"abcd\", \"ad\"", visible: true, note: "example 3" },
      { args: "\"a\", \"a\"", note: "one letter" },
      { args: "\"ab\", \"ba\"", note: "wrong order" },
      { args: "\"aaaa\", \"aa\"", note: "repeated letters" },
      { args: "\"cnhczmccqouqadqtmjjzl\", \"mm\"", note: "two m's far apart" },
      { args: "\"fgrqsqsnodwmxzkzxwqegkndaa\", \"kzed\"", note: "a long gap" },
      { args: "\"abcbcd\", \"abcd\"", note: "letters repeat inside" },
      { gen: "args = (\"\".join(random.choice(\"ab\") for _ in range(2 * 10**4)), \"ab\" * 50)", large: true, note: "20,000 letters, a 100-letter pattern" },
      { gen: "args = (\"a\" * (2 * 10**4 - 1) + \"b\", \"a\" * 99 + \"b\")", large: true, note: "20,000 letters, the match at the very end" },
    ],
  },
  hints: [
    "Once you know where a match ends, how can you make it as short as possible?",
    "Scan forward until all of s2 is matched (that fixes an end). Then walk **backwards** from that end matching s2 in reverse: that gives the latest possible start for this end. Record the window, then restart the forward scan just after that start.",
    "i = 0\nwhile i < n:\n    move i forward until s2 is fully matched (end = i)\n    move i backward matching s2 in reverse (start)\n    keep the shorter window\n    i = start + 1",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Try every start; from it, match s2 greedily forwards and record where the match ends."],
      code: `def min_window(s1: str, s2: str) -> str:
    best = ""
    for start in range(len(s1)):
        if s1[start] != s2[0]:
            continue
        j = 0
        for end in range(start, len(s1)):
            if s1[end] == s2[j]:
                j += 1
                if j == len(s2):
                    if not best or end - start + 1 < len(best):
                        best = s1[start:end + 1]
                    break
    return best
`,
      time: "O(n²)",
      space: "O(1)",
      why: "Restarts a long forward scan from every position.",
      mustTLE: true,
    },
    {
      name: "Better",
      idea: ["**DP over (i, j).** `start[i][j]` is the latest start of a window ending at i that matches s2[:j + 1]."],
      code: `def min_window(s1: str, s2: str) -> str:
    n, m = len(s1), len(s2)
    # start[j]: latest start index for a window ending at the current i that matches s2[:j + 1]
    start = [-1] * m
    best_start, best_len = -1, n + 1
    for i, ch in enumerate(s1):
        for j in range(m - 1, -1, -1):  # backwards so each letter is used once per i
            if ch == s2[j]:
                start[j] = i if j == 0 else start[j - 1]
        if start[m - 1] >= 0 and i - start[m - 1] + 1 < best_len:
            best_start, best_len = start[m - 1], i - start[m - 1] + 1
    return "" if best_start < 0 else s1[best_start:best_start + best_len]
`,
      time: "O(n · m)",
      space: "O(m)",
      why: "Steady O(n · m) whatever the input looks like.",
    },
    {
      name: "Optimal",
      idea: ["**Forward then backward.** The forward scan finds an end; the backward scan shrinks the start as far as it can."],
      code: `def min_window(s1: str, s2: str) -> str:
    n, m = len(s1), len(s2)
    best_start, best_len = -1, n + 1
    i = 0
    while i < n:
        # forward: find the earliest end where s2 is matched starting the search at i
        j = 0
        while i < n:
            if s1[i] == s2[j]:
                j += 1
                if j == m:
                    break
            i += 1
        if i == n:
            break
        end = i
        # backward: from that end, match s2 in reverse to find the latest start
        j = m - 1
        while j >= 0:
            if s1[i] == s2[j]:
                j -= 1
            i -= 1
        start = i + 1
        if end - start + 1 < best_len:
            best_start, best_len = start, end - start + 1
        i = start + 1  # try windows that start later
    return "" if best_start < 0 else s1[best_start:best_start + best_len]
`,
      time: "O(n · m)",
      space: "O(1)",
      why: "The backward pass is what makes each window as short as possible.",
    },
  ],
  vizInput: "\"abcdebdde\", \"bde\"",
};

export default content;
