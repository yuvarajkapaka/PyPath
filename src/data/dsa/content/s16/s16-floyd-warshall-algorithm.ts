import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s16-floyd-warshall-algorithm",
  story: "An airline wants a full table of cheapest fares between every pair of airports.",
  task: [
    "`matrix[i][j]` is the weight of the directed edge i → j, or `-1` if there is none (`matrix[i][i]` is 0). Fill in the shortest distance between **every pair**, keeping `-1` for unreachable pairs, and return the matrix. Weights are non-negative.",
  ],
  examples: [
    { input: "matrix = [[0, 1, 43], [1, 0, 6], [-1, -1, 0]]", output: "[[0, 1, 7], [1, 0, 6], [-1, -1, 0]]", why: "0 → 2 via 1 costs 7, not 43." },
    { input: "matrix = [[0, 25], [-1, 0]]", output: "[[0, 25], [-1, 0]]", why: "1 can't reach 0." },
    { input: "matrix = [[0]]", output: "[[0]]", why: "One node: [[0]]." },
  ],
  constraints: ["1 ≤ n ≤ 100", "0 ≤ weights ≤ 1000"],
  starter: `def floyd_warshall(matrix: list[list[int]]) -> list[list[int]]:
    # Return all-pairs shortest distances (-1 if unreachable).
    pass
`,
  judge: {
    mode: "exact",
    fn: "floyd_warshall",
    complexity: "O(n³)",
    reference: `def floyd_warshall(matrix: list[list[int]]) -> list[list[int]]:
    n = len(matrix)
    INF = float("inf")
    d = [[INF if x == -1 else x for x in row] for row in matrix]
    for k in range(n):  # allow k as an intermediate stop
        dk = d[k]
        for i in range(n):
            dik = d[i][k]
            if dik == INF:
                continue
            di = d[i]
            for j in range(n):
                if dik + dk[j] < di[j]:
                    di[j] = dik + dk[j]
    return [[-1 if x == INF else x for x in row] for row in d]
`,
    tests: [
      { args: "[[0, 1, 43], [1, 0, 6], [-1, -1, 0]]", visible: true, note: "example 1" },
      { args: "[[0, 25], [-1, 0]]", visible: true, note: "example 2" },
      { args: "[[0]]", visible: true, note: "example 3" },
      { args: "[[0, -1], [-1, 0]]", note: "no edges" },
      { args: "[[0, 5, -1], [-1, 0, 5], [5, -1, 0]]", note: "a directed triangle" },
      { args: "[[0, 10, 1], [10, 0, -1], [-1, 1, 0]]", note: "a cheaper two-hop" },
      { args: "[[0, 0, 0], [0, 0, 0], [0, 0, 0]]", note: "all zero" },
      { gen: "n = 100\nargs = ([[0 if i == j else (random.randint(0, 1000) if random.random() < 0.3 else -1) for j in range(n)] for i in range(n)],)", large: true, note: "100 nodes, 30% of edges" },
    ],
  },
  hints: [
    "Shortest path between i and j either avoids node k or goes through it.",
    "For k = 0 … n − 1, improve every pair with `d[i][j] = min(d[i][j], d[i][k] + d[k][j])`. After processing k, distances use only nodes 0 … k as stops. Treat −1 as infinity while computing.",
    "replace -1 with inf\nfor k: for i: for j: d[i][j] = min(d[i][j], d[i][k] + d[k][j])\nturn inf back into -1",
  ],
  approaches: [
    {
      name: "Better",
      idea: ["Run Dijkstra from every node."],
      code: `def floyd_warshall(matrix: list[list[int]]) -> list[list[int]]:
    import heapq

    n = len(matrix)
    out = []
    for s in range(n):
        dist = [float("inf")] * n
        dist[s] = 0
        heap = [(0, s)]
        while heap:
            d, u = heapq.heappop(heap)
            if d > dist[u]:
                continue
            for v in range(n):
                w = matrix[u][v]
                if w != -1 and d + w < dist[v]:
                    dist[v] = d + w
                    heapq.heappush(heap, (dist[v], v))
        out.append([-1 if x == float("inf") else x for x in dist])
    return out
`,
      time: "O(n · (n²) log n) on a matrix",
      space: "O(n²)",
      why: "Fine with non-negative weights; Floyd–Warshall also handles negative edges.",
    },
    {
      name: "Optimal",
      idea: ["**Floyd–Warshall.** Three nested loops, k outermost. It's simple, works with negative edges, and a negative `d[i][i]` at the end reveals a negative cycle."],
      code: `def floyd_warshall(matrix: list[list[int]]) -> list[list[int]]:
    n = len(matrix)
    INF = float("inf")
    d = [[INF if x == -1 else x for x in row] for row in matrix]
    for k in range(n):  # allow k as an intermediate stop
        dk = d[k]
        for i in range(n):
            dik = d[i][k]
            if dik == INF:
                continue
            di = d[i]
            for j in range(n):
                if dik + dk[j] < di[j]:
                    di[j] = dik + dk[j]
    return [[-1 if x == INF else x for x in row] for row in d]
`,
      time: "O(n³)",
      space: "O(n²)",
      why: "All pairs in a few lines.",
    },
  ],
  vizInput: "[[0, 1, 43], [1, 0, 6], [-1, -1, 0]]",
};

export default content;
