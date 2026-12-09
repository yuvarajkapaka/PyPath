import type { ConceptContent } from "../../content-types.ts";

const content: ConceptContent = {
  id: "s01-breaking-the-myth",
  kind: "concept",
  story: { title: "the gym on day one", text: ["Nobody walks into a gym and lifts the heaviest weight on day one. They start with the bar, then add a little each week. A year later the 'impossible' weight is a warm-up.", "Data structures and algorithms work the same way. The people who solve hard problems in interviews aren't born with it. They did the reps: easy problems first, then slightly harder ones, again and again."] },
  idea: [
    "The myth: *'DSA is for geniuses, and you need to be great at maths.'* The truth: DSA is a set of **patterns** you learn one at a time. Most problems reuse fewer than twenty core ideas: two pointers, hashing, binary search, recursion and so on.",
    "This track is ordered so that each step only needs the steps before it. If a problem feels impossible, that's usually a sign to go back one step, not a sign that you can't do it.",
    "What actually predicts success is **consistency**: an hour a day beats a ten-hour weekend once a month.",
  ],
  visual: {
    "kind": "scene",
    "title": "How skill grows with practice",
    "frames": [
      {
        "caption": "Week 1: patterns and basic maths. Everything is new, and that's normal.",
        "panels": [
          {
            "kind": "flow",
            "id": "w",
            "steps": [
              {
                "label": "Week 1",
                "tone": "hi"
              },
              {
                "label": "Week 2",
                "tone": "dim"
              },
              {
                "label": "Week 3",
                "tone": "dim"
              },
              {
                "label": "Week 4",
                "tone": "dim"
              }
            ]
          },
          {
            "kind": "table",
            "id": "t",
            "rows": [
              {
                "k": "patterns",
                "v": "new",
                "tone": "hi"
              },
              {
                "k": "basic maths",
                "v": "new",
                "tone": "hi"
              }
            ],
            "title": "how it feels",
            "head": [
              "topic",
              "feels"
            ]
          }
        ]
      },
      {
        "caption": "Week 2: the basics have become automatic. Arrays feel familiar.",
        "panels": [
          {
            "kind": "flow",
            "id": "w",
            "steps": [
              {
                "label": "Week 1",
                "tone": "ok"
              },
              {
                "label": "Week 2",
                "tone": "hi"
              },
              {
                "label": "Week 3",
                "tone": "dim"
              },
              {
                "label": "Week 4",
                "tone": "dim"
              }
            ]
          },
          {
            "kind": "table",
            "id": "t",
            "rows": [
              {
                "k": "patterns",
                "v": "automatic",
                "tone": "ok"
              },
              {
                "k": "basic maths",
                "v": "automatic",
                "tone": "ok"
              },
              {
                "k": "arrays",
                "v": "familiar",
                "tone": "hi"
              }
            ],
            "title": "how it feels",
            "head": [
              "topic",
              "feels"
            ]
          }
        ]
      },
      {
        "caption": "Week 3: you read a problem and think 'two pointers' before writing any code.",
        "panels": [
          {
            "kind": "flow",
            "id": "w",
            "steps": [
              {
                "label": "Week 1",
                "tone": "ok"
              },
              {
                "label": "Week 2",
                "tone": "ok"
              },
              {
                "label": "Week 3",
                "tone": "hi"
              },
              {
                "label": "Week 4",
                "tone": "dim"
              }
            ]
          },
          {
            "kind": "table",
            "id": "t",
            "rows": [
              {
                "k": "patterns",
                "v": "automatic",
                "tone": "ok"
              },
              {
                "k": "basic maths",
                "v": "automatic",
                "tone": "ok"
              },
              {
                "k": "arrays",
                "v": "automatic",
                "tone": "ok"
              },
              {
                "k": "two pointers",
                "v": "spotted early",
                "tone": "hi"
              }
            ],
            "title": "how it feels",
            "head": [
              "topic",
              "feels"
            ]
          }
        ]
      },
      {
        "caption": "Week 4: last month's hard problems are this month's warm-ups. Skill comes from practice, not talent.",
        "panels": [
          {
            "kind": "flow",
            "id": "w",
            "steps": [
              {
                "label": "Week 1",
                "tone": "ok"
              },
              {
                "label": "Week 2",
                "tone": "ok"
              },
              {
                "label": "Week 3",
                "tone": "ok"
              },
              {
                "label": "Week 4",
                "tone": "hi"
              }
            ]
          },
          {
            "kind": "table",
            "id": "t",
            "rows": [
              {
                "k": "patterns",
                "v": "warm-up",
                "tone": "ok"
              },
              {
                "k": "basic maths",
                "v": "warm-up",
                "tone": "ok"
              },
              {
                "k": "arrays",
                "v": "automatic",
                "tone": "ok"
              },
              {
                "k": "two pointers",
                "v": "automatic",
                "tone": "ok"
              }
            ],
            "title": "how it feels",
            "head": [
              "topic",
              "feels"
            ]
          },
          {
            "kind": "note",
            "id": "n",
            "text": "Small daily practice beats rare long sessions.",
            "tone": "ok"
          }
        ]
      }
    ]
  },
  keyPoints: [
    "DSA is a learnable skill built from a small set of **reusable patterns**.",
    "School-level maths is enough for almost every problem here. Where more is needed, the lesson teaches it.",
    "Struggling for 20–30 minutes before opening a hint is how the learning happens. Then *do* open the hint.",
    "Revisit solved problems after a few days. Remembering the idea later is what builds skill.",
  ],
  mistakes: [
    { title: "Jumping to hard problems", text: "Skipping the basics feels fast, but it makes every later step harder. Follow the order." },
    { title: "Reading solutions without trying", text: "Reading feels productive but fades fast. Write code first, even if it's wrong." },
    { title: "Comparing yourself to others", text: "Someone with two years of practice will be quicker. Compare yourself with last month's you." },
  ],
  template: {
    title: "a study loop that works",
    code: `for problem in todays_problems:
    try_it_yourself(minutes=25)
    if stuck:
        open_next_hint()
    submit()
    write_one_line_note()   # what was the trick?
revisit(solved_3_days_ago)
`,
    note: "The Notes tab and the revision star on every problem are there for exactly this loop.",
  },
  quiz: [
    {
      question: "What matters most when learning DSA?",
      options: ["Being naturally gifted at maths", "Regular, consistent practice", "Memorising every solution", "Starting with the hardest problems"],
      answer: 1,
      explanation: "Skill comes from many small reps over time, like training a muscle.",
    },
    {
      question: "You've been stuck on a problem for 25 minutes. What's a good next move?",
      options: ["Give up on DSA", "Copy the full solution right away", "Open the next hint and try again", "Skip to a harder problem"],
      answer: 2,
      explanation: "Hints give you just enough to keep thinking for yourself, which is where the learning happens.",
    },
    {
      question: "Why does this track follow a fixed order of steps?",
      options: ["Each step builds on the ones before it", "It's alphabetical", "Harder steps are first", "The order doesn't matter"],
      answer: 0,
      explanation: "Later steps reuse earlier ideas: recursion leads to trees, hashing leads to sliding windows, and so on.",
    },
  ],
};

export default content;
