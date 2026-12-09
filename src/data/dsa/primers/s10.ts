import type { ConceptContent } from "../content-types.ts";

const content: ConceptContent = {
  id: "primer-s10",
  kind: "concept",
  story: { title: "Giving change at a till", text: ["To give 80 in change with notes of 50, 20 and 10, a cashier hands over the biggest note that fits, then the next: 50, 20, 10. They never plan ahead, yet they always use the fewest notes.", "That's a **greedy** algorithm: at every step take the choice that looks best right now, and never go back. When it works it's simple and fast. The skill is knowing *when* it works, and which 'best' to be greedy about."] },
  idea: [
    "A greedy algorithm builds the answer one step at a time, each time taking the locally best option. Usually that means **sorting by the right key** first: by end time for meetings, by value per weight for the knapsack, by size for cookies.",
    "Greedy is only correct when a locally best choice can never hurt later ones. The usual argument is an **exchange**: take any optimal answer that differs from the greedy one, swap in the greedy choice, and show it's no worse. For meetings: the one that ends earliest leaves the most room for the rest, so taking it can't be a mistake.",
    "When greedy fails, you need DP (Step 17). The classic example is coins of 1, 3 and 4 making 6: greedy picks 4 + 1 + 1, but 3 + 3 is better. Interval problems are the biggest family here: **sort by start** to merge or insert, and **sort by end** to choose as many non-overlapping intervals as possible.",
  ],
  visual: {
    "kind": "scene",
    "title": "N meetings in one room: sort by end, take what fits",
    "frames": [
      {
        "caption": "Meetings sorted by end time. Rule: take a meeting if it starts after the last one you took has ended.",
        "panels": [
          {
            "kind": "grid",
            "id": "g",
            "cells": [
              [
                "",
                "",
                "■",
                "",
                "",
                ""
              ],
              [
                "■",
                "",
                "■",
                "",
                "",
                ""
              ],
              [
                "",
                "",
                "■",
                "",
                "",
                ""
              ],
              [
                "",
                "■",
                "■",
                "",
                "",
                ""
              ],
              [
                "",
                "",
                "■",
                "",
                "",
                ""
              ],
              [
                "",
                "",
                "■",
                "■",
                "",
                "■"
              ],
              [
                "",
                "",
                "",
                "■",
                "",
                "■"
              ],
              [
                "",
                "",
                "",
                "",
                "",
                "■"
              ],
              [
                "",
                "",
                "",
                "",
                "■",
                "■"
              ]
            ],
            "title": "meetings (sorted by end) over time",
            "rowLabels": [
              "0:00",
              "1:00",
              "2:00",
              "3:00",
              "4:00",
              "5:00",
              "6:00",
              "7:00",
              "8:00"
            ],
            "colLabels": [
              "1–2",
              "3–4",
              "0–6",
              "5–7",
              "8–9",
              "5–9"
            ],
            "ok": [],
            "bad": [],
            "hi": []
          },
          {
            "kind": "vars",
            "id": "v",
            "title": "Variables",
            "items": [
              {
                "name": "last end",
                "value": "—"
              },
              {
                "name": "taken",
                "value": 0
              }
            ]
          }
        ]
      },
      {
        "caption": "Take 1–2: it ends earliest, which leaves the most time free for the rest. last end = 2.",
        "panels": [
          {
            "kind": "grid",
            "id": "g",
            "cells": [
              [
                "",
                "",
                "■",
                "",
                "",
                ""
              ],
              [
                "■",
                "",
                "■",
                "",
                "",
                ""
              ],
              [
                "",
                "",
                "■",
                "",
                "",
                ""
              ],
              [
                "",
                "■",
                "■",
                "",
                "",
                ""
              ],
              [
                "",
                "",
                "■",
                "",
                "",
                ""
              ],
              [
                "",
                "",
                "■",
                "■",
                "",
                "■"
              ],
              [
                "",
                "",
                "",
                "■",
                "",
                "■"
              ],
              [
                "",
                "",
                "",
                "",
                "",
                "■"
              ],
              [
                "",
                "",
                "",
                "",
                "■",
                "■"
              ]
            ],
            "title": "meetings (sorted by end) over time",
            "rowLabels": [
              "0:00",
              "1:00",
              "2:00",
              "3:00",
              "4:00",
              "5:00",
              "6:00",
              "7:00",
              "8:00"
            ],
            "colLabels": [
              "1–2",
              "3–4",
              "0–6",
              "5–7",
              "8–9",
              "5–9"
            ],
            "ok": [
              [
                1,
                0
              ]
            ],
            "bad": [],
            "hi": []
          },
          {
            "kind": "vars",
            "id": "v",
            "title": "Variables",
            "items": [
              {
                "name": "last end",
                "value": 2,
                "tone": "hi"
              },
              {
                "name": "taken",
                "value": 1,
                "tone": "hi"
              }
            ]
          }
        ]
      },
      {
        "caption": "3–4 starts at 3, after 2: take it. last end = 4.",
        "panels": [
          {
            "kind": "grid",
            "id": "g",
            "cells": [
              [
                "",
                "",
                "■",
                "",
                "",
                ""
              ],
              [
                "■",
                "",
                "■",
                "",
                "",
                ""
              ],
              [
                "",
                "",
                "■",
                "",
                "",
                ""
              ],
              [
                "",
                "■",
                "■",
                "",
                "",
                ""
              ],
              [
                "",
                "",
                "■",
                "",
                "",
                ""
              ],
              [
                "",
                "",
                "■",
                "■",
                "",
                "■"
              ],
              [
                "",
                "",
                "",
                "■",
                "",
                "■"
              ],
              [
                "",
                "",
                "",
                "",
                "",
                "■"
              ],
              [
                "",
                "",
                "",
                "",
                "■",
                "■"
              ]
            ],
            "title": "meetings (sorted by end) over time",
            "rowLabels": [
              "0:00",
              "1:00",
              "2:00",
              "3:00",
              "4:00",
              "5:00",
              "6:00",
              "7:00",
              "8:00"
            ],
            "colLabels": [
              "1–2",
              "3–4",
              "0–6",
              "5–7",
              "8–9",
              "5–9"
            ],
            "ok": [
              [
                1,
                0
              ],
              [
                3,
                1
              ]
            ],
            "bad": [],
            "hi": []
          },
          {
            "kind": "vars",
            "id": "v",
            "title": "Variables",
            "items": [
              {
                "name": "last end",
                "value": 4,
                "tone": "hi"
              },
              {
                "name": "taken",
                "value": 2,
                "tone": "hi"
              }
            ]
          }
        ]
      },
      {
        "caption": "0–6 starts too early: skip it. 5–7 fits: take it. last end = 7.",
        "panels": [
          {
            "kind": "grid",
            "id": "g",
            "cells": [
              [
                "",
                "",
                "■",
                "",
                "",
                ""
              ],
              [
                "■",
                "",
                "■",
                "",
                "",
                ""
              ],
              [
                "",
                "",
                "■",
                "",
                "",
                ""
              ],
              [
                "",
                "■",
                "■",
                "",
                "",
                ""
              ],
              [
                "",
                "",
                "■",
                "",
                "",
                ""
              ],
              [
                "",
                "",
                "■",
                "■",
                "",
                "■"
              ],
              [
                "",
                "",
                "",
                "■",
                "",
                "■"
              ],
              [
                "",
                "",
                "",
                "",
                "",
                "■"
              ],
              [
                "",
                "",
                "",
                "",
                "■",
                "■"
              ]
            ],
            "title": "meetings (sorted by end) over time",
            "rowLabels": [
              "0:00",
              "1:00",
              "2:00",
              "3:00",
              "4:00",
              "5:00",
              "6:00",
              "7:00",
              "8:00"
            ],
            "colLabels": [
              "1–2",
              "3–4",
              "0–6",
              "5–7",
              "8–9",
              "5–9"
            ],
            "ok": [
              [
                1,
                0
              ],
              [
                3,
                1
              ],
              [
                5,
                3
              ],
              [
                6,
                3
              ]
            ],
            "bad": [
              [
                0,
                2
              ],
              [
                1,
                2
              ],
              [
                2,
                2
              ],
              [
                3,
                2
              ],
              [
                4,
                2
              ],
              [
                5,
                2
              ]
            ],
            "hi": []
          },
          {
            "kind": "vars",
            "id": "v",
            "title": "Variables",
            "items": [
              {
                "name": "last end",
                "value": 7,
                "tone": "hi"
              },
              {
                "name": "taken",
                "value": 3,
                "tone": "hi"
              }
            ]
          }
        ]
      },
      {
        "caption": "8–9 fits, 5–9 doesn't. 4 meetings, the most possible. Sorting costs O(n log n), the scan O(n).",
        "panels": [
          {
            "kind": "grid",
            "id": "g",
            "cells": [
              [
                "",
                "",
                "■",
                "",
                "",
                ""
              ],
              [
                "■",
                "",
                "■",
                "",
                "",
                ""
              ],
              [
                "",
                "",
                "■",
                "",
                "",
                ""
              ],
              [
                "",
                "■",
                "■",
                "",
                "",
                ""
              ],
              [
                "",
                "",
                "■",
                "",
                "",
                ""
              ],
              [
                "",
                "",
                "■",
                "■",
                "",
                "■"
              ],
              [
                "",
                "",
                "",
                "■",
                "",
                "■"
              ],
              [
                "",
                "",
                "",
                "",
                "",
                "■"
              ],
              [
                "",
                "",
                "",
                "",
                "■",
                "■"
              ]
            ],
            "title": "meetings (sorted by end) over time",
            "rowLabels": [
              "0:00",
              "1:00",
              "2:00",
              "3:00",
              "4:00",
              "5:00",
              "6:00",
              "7:00",
              "8:00"
            ],
            "colLabels": [
              "1–2",
              "3–4",
              "0–6",
              "5–7",
              "8–9",
              "5–9"
            ],
            "ok": [
              [
                1,
                0
              ],
              [
                3,
                1
              ],
              [
                5,
                3
              ],
              [
                6,
                3
              ],
              [
                8,
                4
              ]
            ],
            "bad": [
              [
                0,
                2
              ],
              [
                1,
                2
              ],
              [
                2,
                2
              ],
              [
                3,
                2
              ],
              [
                4,
                2
              ],
              [
                5,
                2
              ],
              [
                5,
                5
              ],
              [
                6,
                5
              ],
              [
                7,
                5
              ],
              [
                8,
                5
              ]
            ],
            "hi": []
          },
          {
            "kind": "vars",
            "id": "v",
            "title": "Variables",
            "items": [
              {
                "name": "last end",
                "value": 9
              },
              {
                "name": "taken",
                "value": 4,
                "tone": "ok"
              }
            ]
          }
        ]
      }
    ]
  },
  keyPoints: [
    "Greedy = sort by the right key, then one pass making the locally best choice. Usually O(n log n).",
    "Convince yourself with an **exchange argument**, or a small counterexample if it fails. If greedy fails, think DP.",
    "Intervals: sort by **start** to merge or insert; sort by **end** to keep the most non-overlapping ones.",
    "Counting overlaps at once (platforms): sort arrivals and departures separately and sweep through them like events.",
    "Some greedy answers come from two passes (left to right, then right to left), as in Candy.",
  ],
  mistakes: [
    { title: "Sorting by the wrong key", text: "For the most meetings, sorting by start or by length gives wrong answers. Sort by end." },
    { title: "Greedy where it doesn't apply", text: "0/1 knapsack (whole items only) and coin change with arbitrary coins need DP. Fractional knapsack is greedy only because items can be split." },
    { title: "Touching vs overlapping", text: "Read each problem's rule. Here [1, 4] and [4, 5] **merge** in Merge Intervals but **don't overlap** in Non-overlapping Intervals, and a meeting must start *strictly after* the last one ends." },
    { title: "Forgetting the last group", text: "When merging intervals in one pass, add the interval you're building after the loop ends too." },
  ],
  template: {
    title: "merge intervals (sort by start, extend or start new)",
    code: `def merge(intervals):
    intervals.sort(key=lambda iv: iv[0])
    out = []
    for s, e in intervals:
        if out and s <= out[-1][1]:          # overlaps (or touches) the last one
            out[-1][1] = max(out[-1][1], e)
        else:
            out.append([s, e])
    return out
`,
    note: "To keep the most non-overlapping intervals instead, sort by end and keep a running 'last end'.",
  },
  quiz: [
    {
      question: "What does this print?",
      code: `greed = [1, 2, 3]
sizes = [3, 1]
greed.sort(); sizes.sort()
i = 0
for s in sizes:
    if i < len(greed) and s >= greed[i]:
        i += 1
print(i)
`,
      options: ["2", "1", "3", "0"],
      answer: 0,
      explanation: "Smallest cookie 1 satisfies the least greedy child (1); cookie 3 satisfies the next (2). Two children are content.",
    },
    {
      question: "Coins are 1, 3 and 4. What does the greedy 'largest coin first' rule use to make 6, and is it optimal?",
      options: ["4 + 1 + 1, and it is optimal", "4 + 1 + 1, but 3 + 3 uses fewer coins", "3 + 3, optimal", "6 is impossible"],
      answer: 1,
      explanation: "Greedy is not always correct. Coin change with arbitrary coins needs DP.",
    },
    {
      question: "Jump Game I: what single value do you keep while scanning left to right?",
      options: ["The number of jumps", "The farthest index reachable so far", "The largest nums[i]", "The last index"],
      answer: 1,
      explanation: "If you ever reach an index beyond the farthest reachable one, you're stuck. Otherwise extend `far = max(far, i + nums[i])`.",
    },
  ],
  guide: {
    intro: "For each problem, name the greedy choice and the order you visit things in.",
    groups: [
      { technique: "Sort, then match or take", problems: [
        { id: "s10-assign-cookies", tip: "Sort both lists; give each cookie, smallest first, to the least greedy child it can satisfy (the quiz code)." },
        { id: "s10-fractional-knapsack", tip: "Sort by value / weight, highest first. Take whole items while they fit, then a fraction of the next one." },
        { id: "s10-shortest-job-first", tip: "Sort the bursts; each job waits for the total of the jobs before it. Average the waits and round down." },
        { id: "s10-job-sequencing-problem", tip: "Sort by profit, highest first. Put each job on the latest free day ≤ its deadline (a 'free day' array, or a heap over deadlines)." },
      ] },
      { technique: "One pass with a running state", problems: [
        { id: "s10-lemonade-change", tip: "Count your 5s and 10s. For a 20, give 10 + 5 if you can (it saves 5s for later), otherwise 5 + 5 + 5." },
        { id: "s10-jump-game-i", tip: "Track the farthest reachable index; fail if i ever passes it." },
        { id: "s10-jump-game-ii", tip: "BFS by levels: keep the end of the current jump's range and the farthest reach within it. When i reaches the range end, take a jump." },
        { id: "s10-valid-paranthesis-checker", tip: "Track the range [lo, hi] of possible open counts: '(' raises both, ')' lowers both, '*' lowers lo and raises hi. Fail if hi < 0; clamp lo at 0; at the end lo must be 0." },
        { id: "s10-candy", tip: "Give everyone 1. Left to right: if rating rises, candy = left neighbour + 1. Right to left: if rating rises from the right, take the max with right neighbour + 1." },
      ] },
      { technique: "Intervals", problems: [
        { id: "s10-n-meetings-in-one-room", tip: "Sort by end; take a meeting if it starts strictly after the last taken one ends (the visual above)." },
        { id: "s10-non-overlapping-intervals", tip: "Sort by end and count how many you can keep (touching is fine); the answer is n − kept." },
        { id: "s10-merge-intervals", tip: "Sort by start; extend the last interval or start a new one (the template)." },
        { id: "s10-insert-interval", tip: "Copy intervals ending before `new`, merge every interval that overlaps `new` into it, then copy the rest." },
        { id: "s10-minimum-number-of-platforms-required-for-a-railway", tip: "Sort arrivals and departures separately and sweep: an arrival ≤ the next departure needs a platform, otherwise one frees up. Track the maximum in use." },
      ] },
    ],
  },
};

export default content;
