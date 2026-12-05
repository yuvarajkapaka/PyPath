import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s19-reverse-every-word-in-a-string",
  story: "A message came through with its words in the wrong order and messy spacing. Put the words back in reverse order, neatly spaced.",
  task: [
    "Return the words of `s` in **reverse order**, joined by single spaces. Words are separated by one or more spaces; ignore leading and trailing spaces.",
  ],
  examples: [
    { input: "s = 'the sky is blue'", output: "'blue is sky the'", why: "4 words: \"blue is sky the\"." },
    { input: "s = '  hello world  '", output: "'world hello'", why: "Extra spaces: \"world hello\"." },
    { input: "s = 'a good   example'", output: "'example good a'", why: "A double space: \"example good a\"." },
  ],
  constraints: ["1 ≤ |s| ≤ 10⁵", "at least one word"],
  starter: `def reverse_words(s: str) -> str:
    # Return the words in reverse order, single-spaced.
    pass
`,
  judge: {
    mode: "exact",
    fn: "reverse_words",
    complexity: "O(n)",
    reference: `def reverse_words(s: str) -> str:
    words = []
    i, n = 0, len(s)
    while i < n:
        while i < n and s[i] == " ":
            i += 1
        j = i
        while j < n and s[j] != " ":
            j += 1
        if i < j:
            words.append(s[i:j])
        i = j
    return " ".join(reversed(words))
`,
    tests: [
      { args: "\"the sky is blue\"", visible: true, note: "example 1" },
      { args: "\"  hello world  \"", visible: true, note: "example 2" },
      { args: "\"a good   example\"", visible: true, note: "example 3" },
      { args: "\"one\"", note: "one word" },
      { args: "\"   padded   \"", note: "one padded word" },
      { args: "\"a b c d\"", note: "single letters" },
      { args: "\"Hi, there! 123\"", note: "punctuation stays with its word" },
      { gen: "args = (' '.join(''.join(random.choice('abc') for _ in range(random.randint(1, 8))) + ' ' * random.randint(0, 2) for _ in range(15000)),)", large: true, note: "about 15,000 words" },
    ],
  },
  hints: [
    "First find the words, then output them backwards.",
    "`s.split()` (with no argument) splits on runs of spaces and drops empty pieces; join the reversed list with single spaces. To do it by hand, scan for maximal runs of non-space characters.",
    "words = s.split()\nreturn ' '.join(reversed(words))",
  ],
  approaches: [
    {
      name: "Better",
      idea: ["Built-in split and join."],
      code: `def reverse_words(s: str) -> str:
    return " ".join(reversed(s.split()))
`,
      time: "O(n)",
      space: "O(n)",
      why: "Idiomatic Python; interviewers may ask for the manual version.",
    },
    {
      name: "Optimal",
      idea: ["**Manual two-pointer scan for words.** The same O(n), showing exactly how word boundaries are found."],
      code: `def reverse_words(s: str) -> str:
    words = []
    i, n = 0, len(s)
    while i < n:
        while i < n and s[i] == " ":
            i += 1
        j = i
        while j < n and s[j] != " ":
            j += 1
        if i < j:
            words.append(s[i:j])
        i = j
    return " ".join(reversed(words))
`,
      time: "O(n)",
      space: "O(n)",
      why: "Know both the one-liner and what it does.",
    },
  ],
  vizInput: "\"  hello world  \"",
};

export default content;
