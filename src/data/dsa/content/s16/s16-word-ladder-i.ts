import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s16-word-ladder-i",
  story: "A word game: change one letter at a time, always making a real word, to turn COLD into WARM. What's the shortest ladder?",
  task: [
    "Transform `begin` into `end` by changing **one letter at a time**; every intermediate word (and `end`) must be in `word_list`. Return the number of words in the shortest sequence (including both ends), or `0` if impossible.",
  ],
  examples: [
    { input: "begin = 'hit', end = 'cog', word_list = ['hot', 'dot', 'dog', 'lot', 'log', 'cog']", output: "5", why: "hit → hot → dot → dog → cog: 5 words." },
    { input: "begin = 'hit', end = 'cog', word_list = ['hot', 'dot', 'dog', 'lot', 'log']", output: "0", why: "\"cog\" missing: 0." },
    { input: "begin = 'a', end = 'c', word_list = ['a', 'b', 'c']", output: "2", why: "a → c: 2." },
  ],
  constraints: ["1 ≤ word length ≤ 10", "1 ≤ words ≤ 5000", "lowercase, all the same length"],
  starter: `def ladder_length(begin: str, end: str, word_list: list[str]) -> int:
    # Return the length of the shortest ladder, or 0.
    pass
`,
  judge: {
    mode: "exact",
    fn: "ladder_length",
    complexity: "O(words · length · 26)",
    reference: `def ladder_length(begin: str, end: str, word_list: list[str]) -> int:
    from collections import deque

    words = set(word_list)
    if end not in words:
        return 0
    queue = deque([(begin, 1)])
    words.discard(begin)
    while queue:
        w, steps = queue.popleft()
        if w == end:
            return steps
        for i in range(len(w)):
            for ch in "abcdefghijklmnopqrstuvwxyz":
                cand = w[:i] + ch + w[i + 1:]
                if cand in words:
                    words.remove(cand)  # remove on discovery: a word is never queued twice
                    queue.append((cand, steps + 1))
    return 0
`,
    tests: [
      { args: "\"hit\", \"cog\", [\"hot\", \"dot\", \"dog\", \"lot\", \"log\", \"cog\"]", visible: true, note: "example 1" },
      { args: "\"hit\", \"cog\", [\"hot\", \"dot\", \"dog\", \"lot\", \"log\"]", visible: true, note: "example 2 – end missing" },
      { args: "\"a\", \"c\", [\"a\", \"b\", \"c\"]", visible: true, note: "example 3" },
      { args: "\"hot\", \"dog\", [\"hot\", \"dog\"]", note: "no bridge" },
      { args: "\"lost\", \"cost\", [\"most\", \"fist\", \"lost\", \"cost\", \"fish\"]", note: "one step" },
      { args: "\"cold\", \"warm\", [\"cord\", \"card\", \"ward\", \"warm\", \"word\", \"wore\", \"core\"]", note: "four changes" },
      { args: "\"abc\", \"abc\", [\"abc\"]", note: "already there" },
      { gen: "w = list('abcdefghij')\nchain = [''.join(w)]\nseen = set(chain)\nwhile len(chain) < 5000:\n    k = len(chain) % 10\n    w[k] = random.choice([c for c in 'abcdefghijklmnopqrstuvwxyz' if c != w[k]])\n    if ''.join(w) not in seen:\n        chain.append(''.join(w))\n        seen.add(chain[-1])\nbegin, end = chain[0], chain[-1]\nwords = chain[1:]\nrandom.shuffle(words)\nargs = (begin, end, words)", large: true, note: "5,000 ten-letter words in one long chain" },
      { gen: "alpha = 'abcdefghij'\nwords = set()\nwhile len(words) < 5000:\n    words.add(''.join(random.choice(alpha) for _ in range(4)))\nwords = sorted(words)\nbegin, end = random.sample(words, 2)\nwords.remove(begin)\nargs = (begin, end, words)", large: true, note: "5,000 random four-letter words" },
      { gen: "words = set()\nwhile len(words) < 4999:\n    words.add(''.join(random.choice('abcdefghij') for _ in range(4)))\nwords = sorted(words)\nbegin = words.pop(0)\nargs = (begin, 'zzzz', words + ['zzzz'])", large: true, note: "5,000 words, the end word is unreachable" },
      { gen: "near = set()\nwhile len(near) < 2500:\n    near.add(''.join(random.choice('abc') for _ in range(8)))\nfar = set()\nwhile len(far) < 2500:\n    far.add(''.join(random.choice('xyz') for _ in range(8)))\nnear, far = sorted(near), sorted(far)\nbegin = near.pop(random.randrange(len(near)))\nend = random.choice(far)\nwords = near + far\nrandom.shuffle(words)\nargs = (begin, end, words)", large: true, note: "5,000 words, half of them far from every word the start can reach" },
    ],
  },
  hints: [
    "Each word is a node; words one letter apart are joined. Which traversal gives the fewest steps?",
    "BFS from `begin`. To find neighbours fast, try changing each position to each of 26 letters and check a set, instead of comparing with every word. Remove words from the set when you queue them.",
    "queue = [(begin, 1)]\npop (w, steps): if w == end: return steps\nfor every one-letter change cand in the word set: remove it, queue (cand, steps + 1)\nreturn 0",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["BFS where neighbours are found by comparing the word with every word in the list."],
      code: `def ladder_length(begin: str, end: str, word_list: list[str]) -> int:
    from collections import deque

    if end not in word_list:
        return 0
    left = [w for w in word_list if w != begin]
    queue = deque([(begin, 1)])
    while queue:
        w, steps = queue.popleft()
        if w == end:
            return steps
        keep = []
        for cand in left:
            if sum(a != b for a, b in zip(w, cand)) == 1:
                queue.append((cand, steps + 1))
            else:
                keep.append(cand)
        left = keep
    return 0
`,
      time: "O(words² · length)",
      space: "O(words)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**BFS with generated neighbours.** Trying 26 letters at each position is much cheaper than comparing with thousands of words."],
      code: `def ladder_length(begin: str, end: str, word_list: list[str]) -> int:
    from collections import deque

    words = set(word_list)
    if end not in words:
        return 0
    queue = deque([(begin, 1)])
    words.discard(begin)
    while queue:
        w, steps = queue.popleft()
        if w == end:
            return steps
        for i in range(len(w)):
            for ch in "abcdefghijklmnopqrstuvwxyz":
                cand = w[:i] + ch + w[i + 1:]
                if cand in words:
                    words.remove(cand)  # remove on discovery: a word is never queued twice
                    queue.append((cand, steps + 1))
    return 0
`,
      time: "O(words · length · 26)",
      space: "O(words)",
      why: "Generate neighbours instead of searching for them.",
    },
  ],
  vizInput: "\"hit\", \"cog\", [\"hot\", \"dot\", \"dog\", \"lot\", \"log\", \"cog\"]",
};

export default content;
