import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s16-find-the-city-with-the-smallest-number-of-neighbors",
  story: "Choosing a quiet town to live in: the one with the fewest other towns within a short drive.",
  task: [
    "An undirected weighted graph has `n` cities. For each city, count the cities reachable with a shortest distance **≤ `threshold`**. Return the city with the **smallest** count; on a tie, the city with the **largest** number.",
  ],
  examples: [
    { input: "n = 4, edges = [[0, 1, 3], [1, 2, 1], [1, 3, 4], [2, 3, 1]], threshold = 4", output: "3", why: "Cities 0 and 3 each reach 2 others; 3 is larger." },
    { input: "n = 5, edges = [[0, 1, 2], [0, 4, 8], [1, 2, 3], [1, 4, 2], [2, 3, 1], [3, 4, 1]], threshold = 2", output: "0", why: "City 0 reaches only 1." },
    { input: "n = 2, edges = [], threshold = 5", output: "1", why: "Both reach 0 cities: 1." },
  ],
  constraints: ["2 ≤ n ≤ 100", "1 ≤ w, threshold ≤ 10⁴"],
  starter: `def find_the_city(n: int, edges: list[list[int]], threshold: int) -> int:
    # Return the city with the fewest neighbours within threshold.
    pass
`,
  judge: {
    mode: "exact",
    fn: "find_the_city",
    complexity: "O(n³)",
    reference: `def find_the_city(n: int, edges: list[list[int]], threshold: int) -> int:
    INF = float("inf")
    d = [[0 if i == j else INF for j in range(n)] for i in range(n)]
    for u, v, w in edges:
        d[u][v] = d[v][u] = min(d[u][v], w)
    for k in range(n):
        for i in range(n):
            for j in range(n):
                if d[i][k] + d[k][j] < d[i][j]:
                    d[i][j] = d[i][k] + d[k][j]
    best_city, best_count = -1, INF
    for i in range(n):
        count = sum(1 for j in range(n) if j != i and d[i][j] <= threshold)
        if count <= best_count:  # <= so a later city wins ties
            best_city, best_count = i, count
    return best_city
`,
    tests: [
      { args: "4, [[0, 1, 3], [1, 2, 1], [1, 3, 4], [2, 3, 1]], 4", visible: true, note: "example 1" },
      { args: "5, [[0, 1, 2], [0, 4, 8], [1, 2, 3], [1, 4, 2], [2, 3, 1], [3, 4, 1]], 2", visible: true, note: "example 2" },
      { args: "2, [], 5", visible: true, note: "example 3" },
      { args: "3, [[0, 1, 1], [1, 2, 1]], 1", note: "the ends tie" },
      { args: "3, [[0, 1, 1], [1, 2, 1]], 2", note: "everyone reaches everyone" },
      { args: "4, [[0, 1, 5]], 4", note: "roads too long" },
      { args: "3, [[0, 1, 2], [0, 1, 1]], 1", note: "parallel roads" },
      { gen: "n = 100\nseen = set()\nedges = []\nwhile len(edges) < 600:\n    u, v = random.randrange(n), random.randrange(n)\n    if u == v:\n        continue\n    u, v = min(u, v), max(u, v)\n    if (u, v) in seen:\n        continue\n    seen.add((u, v))\n    edges.append([u, v, random.randint(1, 100)])\nrandom.shuffle(edges)\nargs = (n, edges, 60)", large: true, note: "100 cities, 600 roads" },
    ],
  },
  hints: [
    "You need shortest distances between every pair of cities.",
    "Run Floyd–Warshall (or Dijkstra from every city), then count, for each city, how many others are within the threshold. Scan cities in order and use `<=` so the largest wins ties.",
    "all-pairs shortest paths\nfor i: count = #{j != i : d[i][j] <= threshold}\nkeep the city with the smallest count (ties → larger index)",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["**Floyd–Warshall, then count.** With n ≤ 100, O(n³) is about a million steps."],
      code: `def find_the_city(n: int, edges: list[list[int]], threshold: int) -> int:
    INF = float("inf")
    d = [[0 if i == j else INF for j in range(n)] for i in range(n)]
    for u, v, w in edges:
        d[u][v] = d[v][u] = min(d[u][v], w)
    for k in range(n):
        for i in range(n):
            for j in range(n):
                if d[i][k] + d[k][j] < d[i][j]:
                    d[i][j] = d[i][k] + d[k][j]
    best_city, best_count = -1, INF
    for i in range(n):
        count = sum(1 for j in range(n) if j != i and d[i][j] <= threshold)
        if count <= best_count:  # <= so a later city wins ties
            best_city, best_count = i, count
    return best_city
`,
      time: "O(n³)",
      space: "O(n²)",
      why: "All-pairs distances make the counting trivial.",
    },
  ],
  vizInput: "4, [[0, 1, 3], [1, 2, 1], [1, 3, 4], [2, 3, 1]], 4",
};

export default content;
