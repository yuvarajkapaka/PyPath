import type { ConceptContent } from "../content-types.ts";

const content: ConceptContent = {
  id: "primer-s07",
  kind: "concept",
  story: { title: "Exploring a maze with chalk", text: ["In a maze, you reach a fork. You chalk your choice on the wall, go down the left path, and explore it fully. At a dead end you walk back to the fork, rub out the chalk, and try the right path.", "That's **backtracking**: make a choice, explore everything that follows from it, then undo the choice and try the next one. It lists every subset, every arrangement and every valid board, one branch at a time."] },
  idea: [
    "Picture the work as a **tree of choices**. Each level of the tree is one decision (take this item or not; which digit goes in this cell?). A leaf is a finished answer. A recursive function walks the tree: at each call it makes one decision, recurses, and then **undoes** that decision so the next branch starts clean.",
    "Two shapes cover nearly every problem. **Pick / not pick**: for item i, recurse once including it and once excluding it. That gives all 2ⁿ subsets or subsequences. **Loop over choices**: at each level, try every option that's still allowed (each remaining candidate, each digit 1–9, each direction). To avoid duplicate answers when the input has repeats, **sort** and skip an option equal to the previous one *at the same level*.",
    "**Pruning** keeps it fast: stop a branch as soon as it can't succeed (the sum already exceeds the target, the queen is attacked, the letter doesn't match). The worst case is still exponential, but pruning cuts away most of the tree. For pure counting questions where the same state repeats, a memo or DP is better. That's Step 17.",
  ],
  visual: {
    "kind": "scene",
    "title": "Pick / not pick on [1, 2, 3]: building the subsets",
    "frames": [
      {
        "caption": "Start with an empty subset at the root. Each level decides one item: pick it (`+`) or not (`−`).",
        "panels": [
          {
            "kind": "tree",
            "id": "t",
            "nodes": [
              "{}",
              "+1",
              "−1"
            ],
            "title": "choices",
            "hi": [
              0
            ]
          }
        ]
      },
      {
        "caption": "Pick 1 and recurse: the subset is [1]. Now decide about 2.",
        "panels": [
          {
            "kind": "tree",
            "id": "t",
            "nodes": [
              "{}",
              "+1",
              "−1",
              "+2",
              "−2",
              "+2",
              "−2"
            ],
            "title": "choices",
            "hi": [
              1,
              3
            ],
            "dim": [
              2
            ]
          }
        ]
      },
      {
        "caption": "Keep picking: [1, 2, 3] is a leaf. Record it, then go back up.",
        "panels": [
          {
            "kind": "tree",
            "id": "t",
            "nodes": [
              "{}",
              "+1",
              "−1",
              "+2",
              "−2",
              "+2",
              "−2",
              "+3",
              "−3",
              "+3",
              "−3",
              "+3",
              "−3",
              "+3",
              "−3"
            ],
            "title": "choices",
            "ok": [
              7
            ],
            "hi": [
              0,
              1,
              3
            ],
            "dim": [
              2,
              4,
              5,
              6,
              8,
              9,
              10,
              11,
              12,
              13,
              14
            ],
            "labels": {
              "7": "[1,2,3]"
            }
          }
        ]
      },
      {
        "caption": "Undo 3 (pop it) and take the 'not pick' branch: [1, 2]. This undo step is the backtracking.",
        "panels": [
          {
            "kind": "tree",
            "id": "t",
            "nodes": [
              "{}",
              "+1",
              "−1",
              "+2",
              "−2",
              "+2",
              "−2",
              "+3",
              "−3",
              "+3",
              "−3",
              "+3",
              "−3",
              "+3",
              "−3"
            ],
            "title": "choices",
            "ok": [
              7,
              8
            ],
            "hi": [
              0,
              1,
              3
            ],
            "dim": [
              2,
              5,
              6,
              9,
              10,
              11,
              12,
              13,
              14
            ],
            "labels": {
              "7": "[1,2,3]",
              "8": "[1,2]"
            }
          }
        ]
      },
      {
        "caption": "Exploring every branch gives 2 choices × 3 items = 2³ = 8 leaves, one per subset.",
        "panels": [
          {
            "kind": "tree",
            "id": "t",
            "nodes": [
              "{}",
              "+1",
              "−1",
              "+2",
              "−2",
              "+2",
              "−2",
              "+3",
              "−3",
              "+3",
              "−3",
              "+3",
              "−3",
              "+3",
              "−3"
            ],
            "title": "choices",
            "ok": [
              7,
              8,
              9,
              10,
              11,
              12,
              13,
              14
            ],
            "labels": {
              "7": "[1,2,3]",
              "8": "[1,2]",
              "9": "[1,3]",
              "10": "[1]",
              "11": "[2,3]",
              "12": "[2]",
              "13": "[3]",
              "14": "[]"
            }
          }
        ]
      }
    ]
  },
  keyPoints: [
    "Every backtracking function has: a **base case** (record a finished answer), a loop or pick/not-pick over **choices**, and an **undo** after each recursive call.",
    "Pick / not pick → subsets and subsequences (2ⁿ leaves). Loop over remaining options → combinations, permutations, boards.",
    "Repeated values: sort, then `if j > start and c[j] == c[j-1]: continue` skips duplicate branches at the same level.",
    "Prune early: return as soon as the partial answer breaks a rule or overshoots the target.",
    "Append a **copy** (`path[:]`) of the current path when recording it, because the list keeps changing.",
  ],
  mistakes: [
    { title: "Forgetting to undo", text: "If you `append` before recursing, you must `pop` after. Missing it leaks choices into the next branch and gives wrong answers." },
    { title: "Recording the live list", text: "`out.append(path)` stores a reference that later changes. Use `out.append(path[:])`." },
    { title: "Skipping duplicates at the wrong level", text: "Skip `c[j] == c[j-1]` only when `j > start`: equal values **may** both be used in one combination, just not as alternative choices for the same position." },
    { title: "Recursion too deep", text: "Python's default limit is about 1000 calls. Backtracking depth equals the answer length, which is fine here, but a recursion that goes one level per item of a long list will crash." },
  ],
  template: {
    title: "choose, explore, un-choose",
    code: `def combinations_summing_to(cands, target):
    cands.sort()
    out, path = [], []

    def go(start, remaining):
        if remaining == 0:
            out.append(path[:])            # record a copy
            return
        for j in range(start, len(cands)):
            if j > start and cands[j] == cands[j - 1]:
                continue                   # same value, same level: skip
            if cands[j] > remaining:
                break                      # sorted, so nothing later fits either
            path.append(cands[j])          # choose
            go(j + 1, remaining - cands[j])  # explore (j + 1: each item once)
            path.pop()                     # un-choose

    go(0, target)
    return out
`,
    note: "To allow reuse of an item (Combination Sum), recurse with `j` instead of `j + 1`.",
  },
  quiz: [
    {
      question: "What does this print?",
      code: `out, path = [], []
def go(i):
    if i == 2:
        out.append(''.join(path))
        return
    for ch in 'ab':
        path.append(ch)
        go(i + 1)
        path.pop()
go(0)
print(out)
`,
      options: ["['aa', 'ab', 'ba', 'bb']", "['ab', 'ba']", "['a', 'b']", "['aa', 'bb']"],
      answer: 0,
      explanation: "Two levels, two choices each: 2 × 2 = 4 strings, in the order the loop tries them.",
    },
    {
      question: "How many subsets does a list of 10 distinct items have?",
      options: ["10", "100", "1024", "3628800"],
      answer: 2,
      explanation: "Each item is either in or out: 2¹⁰ = 1024. (3,628,800 is 10!, the number of orderings.)",
    },
    {
      question: "Combination Sum II has duplicates in the input. Why sort it first?",
      options: ["So the answers come out sorted", "So equal values sit next to each other and a repeated branch can be skipped with one comparison", "Sorting makes recursion faster", "It isn't needed"],
      answer: 1,
      explanation: "After sorting, `cands[j] == cands[j-1]` detects a branch that would rebuild an answer already found. Sorting also lets you `break` once a value exceeds what's left.",
    },
  ],
  guide: {
    intro: "Ask two questions: what is one **decision**, and when is an answer **finished**? The rest is the template.",
    groups: [
      { technique: "Plain recursion", problems: [
        { id: "s07-pow-x-n", tip: "Fast power: x^n = (x^(n/2))² when n is even, times one more x when odd. For negative n, compute 1 / x^(−n). O(log n) steps." },
        { id: "s07-count-good-numbers", tip: "The answer is 5^(even positions) · 4^(odd positions); compute each power by halving the exponent, as in Pow(x, n)." },
        { id: "s07-reverse-a-stack", tip: "Pop the top, reverse the rest, then push the old top to the bottom with a second recursion." },
      ] },
      { technique: "Pick / not pick", problems: [
        { id: "s07-power-set", tip: "For each item, branch on taking it or not; record the path at the end (2ⁿ subsets)." },
        { id: "s07-subsets-i", tip: "Same tree, but carry the running **sum** instead of the path; sort the 2ⁿ sums at the end." },
        { id: "s07-check-if-there-exists-a-subsequence-with-sum-k", tip: "Pick / not pick with the remaining target; return True as soon as it hits 0, and stop a branch once it goes negative (all items are positive)." },
        { id: "s07-count-all-subsequences-with-sum-k", tip: "Return 1 when the remaining target hits 0 and add up both branches. For big inputs, count with a DP over sums instead (ways[s] += ways[s − x])." },
        { id: "s07-generate-binary-strings-without-consecutive-1s", tip: "Always try '0'; try '1' only when the last character isn't '1'. Trying 0 first keeps the output sorted." },
      ] },
      { technique: "Loop over choices (combinations)", problems: [
        { id: "s07-combination-sum", tip: "Template with reuse: recurse with `j`, not `j + 1`, so a candidate can repeat." },
        { id: "s07-combination-sum-ii", tip: "The template exactly: sort, skip equal values at the same level, recurse with `j + 1`." },
        { id: "s07-combination-sum-iii", tip: "Choose from digits 1–9 with `j + 1`; stop when the path has k digits and check that the sum is n." },
        { id: "s07-subsets-ii", tip: "Record the path at **every** call (not just at leaves), loop from `start`, skip repeats at the same level." },
        { id: "s07-letter-combinations-of-a-phone-number", tip: "One level per digit; loop over that digit's letters." },
        { id: "s07-generate-parentheses", tip: "Add '(' while fewer than n are open; add ')' while there are more opens than closes. Every leaf of length 2n is valid." },
        { id: "s07-palindrome-partitioning", tip: "At index i, try every end j where `s[i:j+1]` is a palindrome, recurse from j + 1, then pop." },
        { id: "s07-expression-add-operators", tip: "Loop over where the next number ends; carry the value and the last term so × can undo and redo it." },
      ] },
      { technique: "Boards and grids", problems: [
        { id: "s07-word-search", tip: "From each cell matching word[0], walk to neighbours matching the next letter. Mark the cell used while it's on the path and unmark it on the way back." },
        { id: "s07-rat-in-a-maze", tip: "Try D, L, R, U from each open cell, marking it visited on the way in and unmarking on the way out. Record the move string at (n−1, n−1)." },
        { id: "s07-n-queen", tip: "One row per level; try each column not already attacked. Keep sets for columns, `r − c` and `r + c` diagonals." },
        { id: "s07-m-coloring-problem", tip: "Colour nodes in order; try each of m colours not used by an already-coloured neighbour; undo on failure." },
        { id: "s07-sudoku-solver", tip: "Find an empty cell, try digits allowed by its row, column and box sets, recurse, and undo on failure. Filling the most constrained cell first is much faster." },
      ] },
    ],
  },
};

export default content;
