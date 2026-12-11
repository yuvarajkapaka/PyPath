import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s16-network-delay-time",
  story: "A message is sent from one server and passed along cables with different delays. When has every server heard it?",
  task: [
    "There are `n` nodes numbered 1 to n. `times[i] = [u, v, w]` is a **directed** edge: a signal from u reaches v after w units.",
    "A signal starts at node `k`. Return how long it takes until **every** node has received it, or −1 if some node never does.",
  ],
  examples: [
    { input: "times = [[2, 1, 1], [2, 3, 1], [3, 4, 1]], n = 4, k = 2", output: "2", why: "Node 4 is last, at time 2." },
    { input: "times = [[1, 2, 1]], n = 2, k = 1", output: "1", why: "Node 2 hears it at time 1." },
    { input: "times = [[1, 2, 1]], n = 2, k = 2", output: "-1", why: "The edge points the other way: node 1 never hears it." },
  ],
  constraints: ["1 ≤ n ≤ 10⁴", "0 ≤ len(times) ≤ 5 · 10⁴", "0 ≤ w ≤ 100"],
  starter: `def network_delay_time(times: list[list[int]], n: int, k: int) -> int:
    # Return when the last node hears the signal, or -1.
    pass
`,
  judge: {
    mode: "exact",
    fn: "network_delay_time",
    complexity: "O(E log V)",
    reference: `def network_delay_time(times: list[list[int]], n: int, k: int) -> int:
    graph = defaultdict(list)
    for u, v, w in times:
        graph[u].append((v, w))
    dist = {}
    heap = [(0, k)]
    while heap:  # Dijkstra: settle nodes in order of arrival time
        d, u = heapq.heappop(heap)
        if u in dist:
            continue
        dist[u] = d
        for v, w in graph[u]:
            if v not in dist:
                heapq.heappush(heap, (d + w, v))
    return max(dist.values()) if len(dist) == n else -1
`,
    tests: [
      { args: "[[2, 1, 1], [2, 3, 1], [3, 4, 1]], 4, 2", visible: true, note: "example 1" },
      { args: "[[1, 2, 1]], 2, 1", visible: true, note: "example 2" },
      { args: "[[1, 2, 1]], 2, 2", visible: true, note: "example 3 – unreachable" },
      { args: "[], 1, 1", note: "one node, no edges" },
      { args: "[[1, 2, 5], [1, 3, 1], [3, 2, 1]], 3, 1", note: "a detour is faster" },
      { args: "[[1, 2, 0], [2, 3, 0]], 3, 1", note: "zero delays" },
      { args: "[[1, 2, 1], [2, 1, 1]], 3, 1", note: "a node with no edges" },
      { args: "[[1, 2, 2], [1, 2, 1], [2, 3, 3]], 3, 1", note: "parallel edges" },
      { args: "[[3, 1, 4], [3, 2, 2], [2, 1, 1]], 3, 3", note: "start in the middle" },
      { gen: "n = 10**4\nedges = [[i, i + 1, random.randint(0, 100)] for i in range(1, n)]\nedges += [[random.randint(1, n), random.randint(1, n), random.randint(0, 100)] for _ in range(4 * 10**4)]\nargs = (edges, n, 1)", large: true, note: "10,000 nodes, 50,000 edges" },
      { gen: "n = 10**4\nedges = [[i, i + 1, 1] for i in range(n - 1, 0, -1)] + [[u, random.randint(1, u), 100] for u in (random.randint(1, n) for _ in range(4 * 10**4))]\nargs = (edges, n, 1)", large: true, note: "a 10,000-node chain listed backwards, plus edges that only lead back" },
    ],
  },
  hints: [
    "This is a shortest-path question. What's the answer in terms of the shortest times from k?",
    "Find the shortest arrival time from k to every node with **Dijkstra** (weights are non-negative). The answer is the largest of those times, or −1 if a node was never reached.",
    "graph = adjacency list\nheap = [(0, k)]; dist = {}\nwhile heap:\n    d, u = pop\n    if u settled: continue\n    dist[u] = d; push (d + w, v) for each edge\nreturn max(dist) if all n settled else -1",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["**Bellman-Ford.** Relax every edge, n − 1 times."],
      code: `def network_delay_time(times: list[list[int]], n: int, k: int) -> int:
    INF = float("inf")
    dist = [INF] * (n + 1)
    dist[k] = 0
    for _ in range(n - 1):
        changed = False
        for u, v, w in times:
            if dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
                changed = True
        if not changed:
            break
    best = max(dist[1:])
    return -1 if best == INF else best
`,
      time: "O(V · E)",
      space: "O(V)",
      why: "Also handles negative weights, which this problem doesn't need.",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Dijkstra with a min-heap.** The answer is the time the last node is settled."],
      code: `def network_delay_time(times: list[list[int]], n: int, k: int) -> int:
    graph = defaultdict(list)
    for u, v, w in times:
        graph[u].append((v, w))
    dist = {}
    heap = [(0, k)]
    while heap:  # Dijkstra: settle nodes in order of arrival time
        d, u = heapq.heappop(heap)
        if u in dist:
            continue
        dist[u] = d
        for v, w in graph[u]:
            if v not in dist:
                heapq.heappush(heap, (d + w, v))
    return max(dist.values()) if len(dist) == n else -1
`,
      time: "O(E log V)",
      space: "O(V + E)",
      why: "A direct use of single-source shortest paths.",
    },
  ],
  vizInput: "[[2, 1, 1], [2, 3, 1], [3, 4, 1]], 4, 2",
};

export default content;
