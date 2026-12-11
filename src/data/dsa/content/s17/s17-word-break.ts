import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s17-word-break",
  story: "A text message lost its spaces. Can it be split back into words from the dictionary?",
  task: [
    "Return True if `s` can be split into a sequence of one or more words from `word_dict` (words can be reused), otherwise False.",
  ],
  examples: [
    { input: "s = \"leetcode\", word_dict = [\"leet\", \"code\"]", output: "True", why: "\"leet\" + \"code\"." },
    { input: "s = \"applepenapple\", word_dict = [\"apple\", \"pen\"]", output: "True", why: "\"apple\" is used twice." },
    { input: "s = \"catsandog\", word_dict = [\"cats\", \"dog\", \"sand\", \"and\", \"cat\"]", output: "False", why: "Every split leaves \"og\" or \"sandog\" unmatched." },
  ],
  constraints: ["1 ≤ len(s) ≤ 2000", "1 ≤ len(word_dict) ≤ 1000", "1 ≤ word length ≤ 20"],
  starter: `def word_break(s: str, word_dict: list[str]) -> bool:
    # Return True if s splits into dictionary words.
    pass
`,
  judge: {
    mode: "exact",
    fn: "word_break",
    complexity: "O(n · L)",
    reference: `def word_break(s: str, word_dict: list[str]) -> bool:
    words = set(word_dict)
    longest = max(map(len, words))
    ok = [False] * (len(s) + 1)  # ok[i]: s[:i] can be split
    ok[0] = True
    for i in range(1, len(s) + 1):
        for j in range(max(0, i - longest), i):  # the last word is s[j:i]
            if ok[j] and s[j:i] in words:
                ok[i] = True
                break
    return ok[len(s)]
`,
    tests: [
      { args: "\"leetcode\", [\"leet\", \"code\"]", visible: true, note: "example 1" },
      { args: "\"applepenapple\", [\"apple\", \"pen\"]", visible: true, note: "example 2" },
      { args: "\"catsandog\", [\"cats\", \"dog\", \"sand\", \"and\", \"cat\"]", visible: true, note: "example 3" },
      { args: "\"a\", [\"a\"]", note: "one letter" },
      { args: "\"a\", [\"b\"]", note: "no match" },
      { args: "\"aaaaaaa\", [\"aaaa\", \"aaa\"]", note: "3 + 4" },
      { args: "\"cars\", [\"car\", \"ca\", \"rs\"]", note: "the obvious first word is wrong" },
      { args: "\"bb\", [\"a\", \"b\", \"bbb\", \"bbbb\"]", note: "reuse a short word" },
      { args: "\"goalspecial\", [\"go\", \"goal\", \"goals\", \"special\"]", note: "several prefixes match" },
      { gen: "args = (\"a\" * 2000 + \"b\", [\"a\" * i for i in range(1, 21)])", large: true, note: "2,000 a's then a b: no split" },
      { gen: "args = (\"ab\" * 1000, [\"a\", \"b\", \"ab\", \"ba\", \"aba\"])", large: true, note: "2,000 letters that do split" },
      { gen: "args = (\"a\" * 500 + \"b\", [\"a\" * i for i in range(1, 21)])", large: true, note: "500 a's then a b" },
    ],
  },
  hints: [
    "Think about prefixes. If you know which prefixes of s can be split, can you tell for a longer one?",
    "Let ok[i] mean 's[:i] can be split'. ok[0] is True. ok[i] is True if some ok[j] is True and `s[j:i]` is a word. Only j within the longest word length of i need checking.",
    "ok = [True] + [False] * n\nfor i in 1..n:\n    for j in max(0, i - longest) .. i - 1:\n        if ok[j] and s[j:i] in words: ok[i] = True; break\nreturn ok[n]",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Recursion: try every word that starts the string, then split the rest."],
      code: `def word_break(s: str, word_dict: list[str]) -> bool:
    def can(start: int) -> bool:
        if start == len(s):
            return True
        for w in word_dict:
            if s.startswith(w, start) and can(start + len(w)):
                return True
        return False

    return can(0)
`,
      time: "exponential",
      space: "O(n)",
      why: "The same suffix is tried again and again on inputs like 'aaaa…ab'.",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**DP over prefixes.** Each prefix is decided once, looking back at most one word length."],
      code: `def word_break(s: str, word_dict: list[str]) -> bool:
    words = set(word_dict)
    longest = max(map(len, words))
    ok = [False] * (len(s) + 1)  # ok[i]: s[:i] can be split
    ok[0] = True
    for i in range(1, len(s) + 1):
        for j in range(max(0, i - longest), i):  # the last word is s[j:i]
            if ok[j] and s[j:i] in words:
                ok[i] = True
                break
    return ok[len(s)]
`,
      time: "O(n · L) set lookups",
      space: "O(n)",
      why: "Memoising the recursion on `start` gives the same result.",
    },
  ],
  vizInput: "\"applepenapple\", [\"apple\", \"pen\"]",
};

export default content;
