import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s16-alien-dictionary",
  story: "An archaeologist finds a dictionary in an unknown script. The words are in alphabetical order. What's the order of the letters?",
  task: [
    "`words` is sorted by an unknown alphabet over lowercase letters. Return a string with **every letter that appears**, in an order consistent with the sorting. Any consistent order is accepted.",
    "If no order is consistent (contradictory pairs, or a word listed before its own prefix, like \"abc\" before \"ab\"), return `\"\"`.",
  ],
  examples: [
    { input: "words = ['wrt', 'wrf', 'er', 'ett', 'rftt']", output: "'wertf'", why: "t < f, w < e, r < t, e < r: \"wertf\"." },
    { input: "words = ['z', 'x']", output: "'zx'", why: "Two words: \"zx\"." },
    { input: "words = ['z', 'x', 'z']", output: "''", why: "Impossible: \"\"." },
  ],
  constraints: ["1 ≤ words ≤ 2000", "1 ≤ length ≤ 10"],
  starter: `def alien_order(words: list[str]) -> str:
    # Return an alphabet consistent with the sorted words, or "".
    pass
`,
  judge: {
    mode: "custom",
    fn: "alien_order",
    complexity: "O(total letters)",
    checker: `def check(args, result, expected):
    words = args[0]
    if expected == "":
        return result == "" or "No consistent order exists for these words, so return an empty string."
    letters = set("".join(words))
    if not isinstance(result, str) or sorted(result) != sorted(letters):
        return "Return every letter used in the words exactly once."
    pos = {ch: i for i, ch in enumerate(result)}
    for a, b in zip(words, words[1:]):
        for x, y in zip(a, b):
            if x != y:
                if pos[x] > pos[y]:
                    return f"'{x}' must come before '{y}' (from {a!r} and {b!r})."
                break
    return True
`,
    reference: `def alien_order(words: list[str]) -> str:
    letters = sorted(set("".join(words)))
    adj = {ch: set() for ch in letters}
    indeg = {ch: 0 for ch in letters}
    for a, b in zip(words, words[1:]):
        for x, y in zip(a, b):
            if x != y:
                if y not in adj[x]:
                    adj[x].add(y)
                    indeg[y] += 1
                break
        else:
            if len(a) > len(b):  # a longer word before its own prefix
                return ""
    queue = [ch for ch in letters if indeg[ch] == 0]
    order = []
    while queue:
        ch = queue.pop()
        order.append(ch)
        for nxt in adj[ch]:
            indeg[nxt] -= 1
            if indeg[nxt] == 0:
                queue.append(nxt)
    return "".join(order) if len(order) == len(letters) else ""
`,
    tests: [
      { args: "[\"wrt\", \"wrf\", \"er\", \"ett\", \"rftt\"]", visible: true, note: "example 1" },
      { args: "[\"z\", \"x\"]", visible: true, note: "example 2" },
      { args: "[\"z\", \"x\", \"z\"]", visible: true, note: "example 3 – contradiction" },
      { args: "[\"abc\", \"ab\"]", note: "a prefix listed after" },
      { args: "[\"z\", \"z\"]", note: "one letter" },
      { args: "[\"ab\", \"adc\"]", note: "letters with no known order" },
      { args: "[\"ba\", \"bc\", \"ac\", \"cab\"]", note: "a full order" },
      { gen: "letters = random.sample('abcdefghijklmnopqrstuvwxyz', 26)\nrank = {ch: i for i, ch in enumerate(letters)}\nwords = set()\nwhile len(words) < 2000:\n    words.add(''.join(random.choice(letters) for _ in range(random.randint(1, 8))))\nwords = sorted(words, key=lambda w: [rank[ch] for ch in w])\nargs = (words,)", large: true, note: "2,000 words, 26 letters" },
      { gen: "letters = random.sample('abcdefghijklmnopqrstuvwxyz', 10)\nrank = {ch: i for i, ch in enumerate(letters)}\nwords = set()\nwhile len(words) < 1500:\n    words.add(''.join(random.choice(letters) for _ in range(random.randint(1, 8))))\nwords = sorted(words, key=lambda w: [rank[ch] for ch in w])\nargs = (words,)\nargs = (args[0] + [args[0][0]],)", large: true, note: "2,000 words with a contradiction at the end" },
    ],
  },
  hints: [
    "Compare **neighbouring** words. The first position where they differ tells you one letter comes before another; nothing after that position tells you anything.",
    "Each such pair is a directed edge. Topologically sort the letters (Kahn's algorithm). A cycle, or a word that comes before its own prefix, means no valid order.",
    "for each adjacent pair: first differing letters x, y → edge x → y\n(no difference and the first is longer → return '')\nKahn over all letters; return the order if it includes every letter, else ''",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["**Edges from adjacent pairs + topological sort.** Only adjacent words need comparing: sortedness is transitive."],
      code: `def alien_order(words: list[str]) -> str:
    letters = sorted(set("".join(words)))
    adj = {ch: set() for ch in letters}
    indeg = {ch: 0 for ch in letters}
    for a, b in zip(words, words[1:]):
        for x, y in zip(a, b):
            if x != y:
                if y not in adj[x]:
                    adj[x].add(y)
                    indeg[y] += 1
                break
        else:
            if len(a) > len(b):  # a longer word before its own prefix
                return ""
    queue = [ch for ch in letters if indeg[ch] == 0]
    order = []
    while queue:
        ch = queue.pop()
        order.append(ch)
        for nxt in adj[ch]:
            indeg[nxt] -= 1
            if indeg[nxt] == 0:
                queue.append(nxt)
    return "".join(order) if len(order) == len(letters) else ""
`,
      time: "O(total letters + alphabet²)",
      space: "O(alphabet²)",
      why: "A topological sort hidden in a puzzle.",
    },
  ],
  vizInput: "[\"wrt\", \"wrf\", \"er\", \"ett\", \"rftt\"]",
};

export default content;
