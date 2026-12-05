import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s17-longest-string-chain",
  story: "A word game where each move adds one letter anywhere in the word: 'a' → 'ba' → 'bda' → 'bdca'. How long can a chain get using only words from a list?",
  task: [
    "Word a is a **predecessor** of b if inserting exactly one letter into a gives b. Return the length of the longest chain of words from `words` in which each word is a predecessor of the next.",
  ],
  examples: [
    { input: "words = ['a', 'b', 'ba', 'bca', 'bda', 'bdca']", output: "4", why: "a → ba → bda → bdca: 4." },
    { input: "words = ['xbc', 'pcxbcf', 'xb', 'cxbc', 'pcxbc']", output: "5", why: "xb → xbc → cxbc → pcxbc → pcxbcf: 5." },
    { input: "words = ['abcd', 'dbqca']", output: "1", why: "2 words: 1." },
  ],
  constraints: ["1 ≤ words ≤ 1000", "1 ≤ length ≤ 16", "distinct lowercase words"],
  starter: `def longest_str_chain(words: list[str]) -> int:
    # Return the length of the longest word chain.
    pass
`,
  judge: {
    mode: "exact",
    fn: "longest_str_chain",
    complexity: "O(n · L²)",
    reference: `def longest_str_chain(words: list[str]) -> int:
    best = {}
    for w in sorted(words, key=len):  # shorter words first
        best[w] = max((best.get(w[:i] + w[i + 1:], 0) + 1 for i in range(len(w))), default=1)  # try deleting each letter
    return max(best.values())
`,
    tests: [
      { args: "[\"a\", \"b\", \"ba\", \"bca\", \"bda\", \"bdca\"]", visible: true, note: "example 1" },
      { args: "[\"xbc\", \"pcxbcf\", \"xb\", \"cxbc\", \"pcxbc\"]", visible: true, note: "example 2" },
      { args: "[\"abcd\", \"dbqca\"]", visible: true, note: "example 3" },
      { args: "[\"z\"]", note: "one word" },
      { args: "[\"a\", \"ab\", \"abc\", \"abcd\", \"abcde\"]", note: "a perfect chain" },
      { args: "[\"ab\", \"abcd\"]", note: "a gap of two letters" },
      { args: "[\"ba\", \"a\", \"ab\"]", note: "two predecessors" },
      { gen: "w = ''.join(random.choice('ab') for _ in range(16))\nchain = [w[:i] for i in range(1, 17)]\nwords = set(chain)\nwhile len(words) < 1000:\n    words.add(''.join(random.choice('abc') for _ in range(random.randint(1, 16))))\nargs = (sorted(words),)", large: true, note: "1,000 words with a hidden 16-chain" },
      { gen: "words = set()\nwhile len(words) < 1000:\n    words.add(''.join(random.choice('ab') for _ in range(random.randint(1, 12))))\nargs = (sorted(words),)", large: true, note: "1,000 words from two letters" },
    ],
  },
  hints: [
    "Sort by length: a predecessor is always exactly one letter shorter.",
    "For each word, try deleting each letter; if the result is a known word, the chain can extend it. Store the best chain length ending at each word in a dictionary.",
    "for w in words by length: best[w] = 1 + max(best.get(w without letter i, 0))\nreturn max(best.values())",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["**LIS-style DP over words sorted by length, with predecessors found by deletion.** Generating the L candidates is much cheaper than comparing with every shorter word."],
      code: `def longest_str_chain(words: list[str]) -> int:
    best = {}
    for w in sorted(words, key=len):  # shorter words first
        best[w] = max((best.get(w[:i] + w[i + 1:], 0) + 1 for i in range(len(w))), default=1)  # try deleting each letter
    return max(best.values())
`,
      time: "O(n · L²)",
      space: "O(n · L)",
      why: "Generate neighbours instead of searching for them (as in Word Ladder).",
    },
  ],
  vizInput: "[\"a\", \"b\", \"ba\", \"bca\", \"bda\", \"bdca\"]",
};

export default content;
