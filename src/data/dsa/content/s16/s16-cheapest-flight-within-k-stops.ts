import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s16-cheapest-flight-within-k-stops",
  story: "Booking the cheapest flights from your city to a destination, but you refuse to make more than k stopovers.",
  task: [
    "`flights[i] = [from, to, price]` (one-way). Return the cheapest price from `src` to `dst` using **at most `k` stops** (so at most k + 1 flights), or `-1` if there's no such route.",
  ],
  examples: [
    { input: "n = 4, flights = [[0, 1, 100], [1, 2, 100], [2, 0, 100], [1, 3, 600], [2, 3, 200]], src = 0, dst = 3, k = 1", output: "700", why: "0 → 1 → 3 costs 700 (0 → 1 → 2 → 3 is cheaper but has 2 stops)." },
    { input: "n = 3, flights = [[0, 1, 100], [1, 2, 100], [0, 2, 500]], src = 0, dst = 2, k = 1", output: "200", why: "200." },
    { input: "n = 3, flights = [[0, 1, 100], [1, 2, 100], [0, 2, 500]], src = 0, dst = 2, k = 0", output: "500", why: "Only the direct flight: 500." },
  ],
  constraints: ["1 ≤ n ≤ 100", "0 ≤ flights ≤ n · (n − 1) / 2", "0 ≤ k < n"],
  starter: `def cheapest_price(n: int, flights: list[list[int]], src: int, dst: int, k: int) -> int:
    # Return the cheapest price with at most k stops, or -1.
    pass
`,
  judge: {
    mode: "exact",
    fn: "cheapest_price",
    complexity: "O(k · flights)",
    reference: `def cheapest_price(n: int, flights: list[list[int]], src: int, dst: int, k: int) -> int:
    INF = float("inf")
    cost = [INF] * n
    cost[src] = 0
    for _ in range(k + 1):  # round i allows routes of up to i flights
        nxt = cost[:]
        for u, v, p in flights:
            if cost[u] + p < nxt[v]:
                nxt[v] = cost[u] + p
        cost = nxt
    return cost[dst] if cost[dst] < INF else -1
`,
    tests: [
      { args: "4, [[0, 1, 100], [1, 2, 100], [2, 0, 100], [1, 3, 600], [2, 3, 200]], 0, 3, 1", visible: true, note: "example 1" },
      { args: "3, [[0, 1, 100], [1, 2, 100], [0, 2, 500]], 0, 2, 1", visible: true, note: "example 2" },
      { args: "3, [[0, 1, 100], [1, 2, 100], [0, 2, 500]], 0, 2, 0", visible: true, note: "example 3 – direct only" },
      { args: "2, [], 0, 1, 1", note: "no flights" },
      { args: "3, [[0, 1, 1], [1, 2, 1]], 0, 2, 0", note: "needs a stop" },
      { args: "4, [[0, 1, 1], [0, 2, 5], [1, 2, 1], [2, 3, 1]], 0, 3, 1", note: "the cheap way has too many stops" },
      { args: "2, [[0, 1, 5]], 1, 0, 3", note: "one-way only" },
      { gen: "n = 100\nseen = set()\nedges = []\nwhile len(edges) < 3000:\n    u, v = random.randrange(n), random.randrange(n)\n    if u == v or (u, v) in seen:\n        continue\n    seen.add((u, v))\n    edges.append([u, v, random.randint(1, 10000)])\nargs = (n, edges, 0, n - 1, 5)", large: true, note: "100 cities, 3,000 flights, k = 5" },
      { gen: "n = 100\nseen = set()\nedges = []\nwhile len(edges) < 4000:\n    u, v = random.randrange(n), random.randrange(n)\n    if u == v or (u, v) in seen:\n        continue\n    seen.add((u, v))\n    edges.append([u, v, random.randint(1, 10000)])\nargs = (n, edges, 3, 7, 99)", large: true, note: "100 cities, k = 99" },
    ],
  },
  hints: [
    "Plain Dijkstra keeps only the cheapest cost per city, but a pricier route with fewer stops might be the one that leads to the answer.",
    "Count flights instead: in round i, compute the cheapest cost to each city using at most i flights, building only on the previous round's costs (copy the array first). Do k + 1 rounds.",
    "cost[src] = 0\nrepeat k + 1 times:\n    nxt = cost copy\n    for u, v, p: nxt[v] = min(nxt[v], cost[u] + p)\n    cost = nxt",
  ],
  approaches: [
    {
      name: "Better",
      idea: ["BFS by number of stops with a queue of (city, cost), keeping the best cost per city."],
      code: `def cheapest_price(n: int, flights: list[list[int]], src: int, dst: int, k: int) -> int:
    from collections import deque

    adj = [[] for _ in range(n)]
    for u, v, p in flights:
        adj[u].append((v, p))
    best = [float("inf")] * n
    best[src] = 0
    queue = deque([(src, 0)])
    stops = 0
    while queue and stops <= k:
        for _ in range(len(queue)):
            u, c = queue.popleft()
            for v, p in adj[u]:
                if c + p < best[v]:
                    best[v] = c + p
                    queue.append((v, c + p))
        stops += 1
    return best[dst] if best[dst] < float("inf") else -1
`,
      time: "O(k · flights)",
      space: "O(n + flights)",
      why: "The sheet's approach: levels of the BFS are stop counts.",
    },
    {
      name: "Optimal",
      idea: ["**Bellman–Ford limited to k + 1 rounds.** Using the previous round's array (not the one being updated) guarantees round i only uses i flights."],
      code: `def cheapest_price(n: int, flights: list[list[int]], src: int, dst: int, k: int) -> int:
    INF = float("inf")
    cost = [INF] * n
    cost[src] = 0
    for _ in range(k + 1):  # round i allows routes of up to i flights
        nxt = cost[:]
        for u, v, p in flights:
            if cost[u] + p < nxt[v]:
                nxt[v] = cost[u] + p
        cost = nxt
    return cost[dst] if cost[dst] < INF else -1
`,
      time: "O(k · flights)",
      space: "O(n)",
      why: "Short and exact.",
    },
  ],
  vizInput: "4, [[0, 1, 100], [1, 2, 100], [2, 0, 100], [1, 3, 600], [2, 3, 200]], 0, 3, 1",
};

export default content;
