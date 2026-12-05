import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s16-word-ladder-ii",
  story: "The same word game, but now list every shortest ladder, not just how long they are.",
  task: [
    "Return **all** shortest transformation sequences from `begin` to `end` (one letter changed per step, every word after `begin` from `word_list`), in any order. Return `[]` if there are none.",
  ],
  examples: [
    { input: "begin = 'hit', end = 'cog', word_list = ['hot', 'dot', 'dog', 'lot', 'log', 'cog']", output: "[['hit', 'hot', 'dot', 'dog', 'cog'], ['hit', 'hot', 'lot', 'log', 'cog']]", why: "Two ladders of 5 words." },
    { input: "begin = 'hit', end = 'cog', word_list = ['hot', 'dot', 'dog', 'lot', 'log']", output: "[]", why: "\"cog\" missing: []." },
    { input: "begin = 'a', end = 'c', word_list = ['a', 'b', 'c']", output: "[['a', 'c']]", why: "One step: [[\"a\", \"c\"]]." },
  ],
  constraints: ["1 ≤ word length ≤ 5", "1 ≤ words ≤ 1000", "the answer is not huge"],
  starter: `def find_ladders(begin: str, end: str, word_list: list[str]) -> list[list[str]]:
    # Return every shortest ladder.
    pass
`,
  judge: {
    mode: "unordered",
    fn: "find_ladders",
    complexity: "O(words · length · 26 + output)",
    reference: `def find_ladders(begin: str, end: str, word_list: list[str]) -> list[list[str]]:
    from collections import defaultdict

    words = set(word_list)
    if end not in words:
        return []
    parents = defaultdict(set)
    layer = {begin}
    words.discard(begin)
    found = False
    while layer and not found:
        words -= layer  # words in this layer can't appear later
        nxt = set()
        for w in layer:
            for i in range(len(w)):
                for ch in "abcdefghijklmnopqrstuvwxyz":
                    cand = w[:i] + ch + w[i + 1:]
                    if cand in words:
                        nxt.add(cand)
                        parents[cand].add(w)
                        if cand == end:
                            found = True
        layer = nxt
    if not found:
        return []
    paths = [[end]]
    while paths[0][0] != begin:  # walk the parent links back to begin
        paths = [[p] + path for path in paths for p in sorted(parents[path[0]])]
    return paths
`,
    tests: [
      { args: "\"hit\", \"cog\", [\"hot\", \"dot\", \"dog\", \"lot\", \"log\", \"cog\"]", visible: true, note: "example 1" },
      { args: "\"hit\", \"cog\", [\"hot\", \"dot\", \"dog\", \"lot\", \"log\"]", visible: true, note: "example 2 – none" },
      { args: "\"a\", \"c\", [\"a\", \"b\", \"c\"]", visible: true, note: "example 3" },
      { args: "\"red\", \"tax\", [\"ted\", \"tex\", \"red\", \"tax\", \"tad\", \"den\", \"rex\", \"pee\"]", note: "three ladders" },
      { args: "\"hot\", \"dog\", [\"hot\", \"dog\"]", note: "no bridge" },
      { args: "\"ab\", \"cd\", [\"ad\", \"cb\", \"cd\"]", note: "two routes" },
      { args: "\"aaa\", \"bbb\", [\"aab\", \"aba\", \"baa\", \"abb\", \"bab\", \"bba\", \"bbb\"]", note: "six ladders" },
      { gen: "L = 4\nalpha = 'abcdefghijklmnopqrstuvwxyz'\nw = ''.join(random.choice(alpha) for _ in range(L))\nbegin = w\npath = [w]\nfor _ in range(8):\n    i = random.randrange(L)\n    w = w[:i] + random.choice(alpha) + w[i + 1:]\n    path.append(w)\nwords = set(path[1:])\nwhile len(words) < 1000:\n    words.add(''.join(random.choice(alpha) for _ in range(L)))\nwords.discard(begin)\nargs = (begin, path[-1], sorted(words))", large: true, note: "1,000 four-letter words with a hidden ladder" },
      { gen: "L = 3\nalpha = 'abcdefghijklmnopqrstuvwxyz'\nw = ''.join(random.choice(alpha) for _ in range(L))\nbegin = w\npath = [w]\nfor _ in range(6):\n    i = random.randrange(L)\n    w = w[:i] + random.choice(alpha) + w[i + 1:]\n    path.append(w)\nwords = set(path[1:])\nwhile len(words) < 1000:\n    words.add(''.join(random.choice(alpha) for _ in range(L)))\nwords.discard(begin)\nargs = (begin, path[-1], sorted(words))", large: true, note: "1,000 three-letter words with a hidden ladder" },
    ],
  },
  hints: [
    "First find the shortest distance with BFS, as in Word Ladder I. The trouble is keeping every shortest route without storing every path.",
    "BFS layer by layer, recording for each newly reached word **all** the words in the previous layer that lead to it (its parents). Only remove a layer's words after the whole layer is processed. Then rebuild paths backwards from `end`.",
    "BFS by layers; parents[cand].add(w) for every edge into the next layer\nstop after the layer that reaches end\nexpand paths backwards from end through parents",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["**Layered BFS with parent sets, then backtrack.** Storing parents instead of whole paths keeps the BFS cheap; full paths are built only once, at the end.", "Removing a layer's words before exploring the next ensures every recorded route is a shortest one."],
      code: `def find_ladders(begin: str, end: str, word_list: list[str]) -> list[list[str]]:
    from collections import defaultdict

    words = set(word_list)
    if end not in words:
        return []
    parents = defaultdict(set)
    layer = {begin}
    words.discard(begin)
    found = False
    while layer and not found:
        words -= layer  # words in this layer can't appear later
        nxt = set()
        for w in layer:
            for i in range(len(w)):
                for ch in "abcdefghijklmnopqrstuvwxyz":
                    cand = w[:i] + ch + w[i + 1:]
                    if cand in words:
                        nxt.add(cand)
                        parents[cand].add(w)
                        if cand == end:
                            found = True
        layer = nxt
    if not found:
        return []
    paths = [[end]]
    while paths[0][0] != begin:  # walk the parent links back to begin
        paths = [[p] + path for path in paths for p in sorted(parents[path[0]])]
    return paths
`,
      time: "O(words · length · 26 + output)",
      space: "O(words + output)",
      why: "A hard problem made manageable by separating 'find distances' from 'list paths'.",
    },
  ],
  vizInput: "\"hit\", \"cog\", [\"hot\", \"dot\", \"dog\", \"lot\", \"log\", \"cog\"]",
};

export default content;
