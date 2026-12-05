import type { ConceptContent } from "../../content-types.ts";

const content: ConceptContent = {
  id: "s16-introduction-to-graph",
  kind: "concept",
  story: { title: "a map of cities and roads", text: ["A road map is a set of towns joined by roads. Some roads are one-way, some have tolls, some towns can't be reached from others at all.", "A **graph** captures exactly that: things (**nodes** or vertices) and connections between them (**edges**). Friendships, flight routes, web links and task dependencies are all graphs."] },
  idea: [
    "A graph has **nodes** (here numbered 0 … n − 1) and **edges**. Edges are **undirected** (a two-way road) or **directed** (one-way), and may carry a **weight** (a distance or cost).",
    "The usual way to store a graph is an **adjacency list**: `adj[u]` lists the neighbours of u. It uses O(n + m) memory for m edges. An **adjacency matrix** (`M[u][v]`) uses O(n²) but answers 'is there an edge?' in O(1).",
    "**BFS** (breadth-first) explores in rings of increasing distance using a queue: it finds shortest paths when every edge costs 1. **DFS** (depth-first) goes as deep as possible before backtracking, using recursion or a stack.",
    "Always keep a `visited` set: unlike trees, graphs can have cycles, and without it a traversal loops forever.",
    "A grid is a graph too: each cell is a node, joined to its 4 (or 8) neighbours.",
  ],
  visual: {
    kind: "frames",
    title: "BFS from node 0 on edges 0-1, 0-2, 1-3, 2-3, 3-4",
    frames: [
      { cells: [0, 1, 2, 3, 4], highlight: [0], caption: "Start at 0 (distance 0)." },
      { cells: [0, 1, 2, 3, 4], highlight: [1, 2], caption: "Its neighbours 1 and 2 are at distance 1." },
      { cells: [0, 1, 2, 3, 4], highlight: [3], caption: "3 is reached from 1 (and from 2, but it's already visited): distance 2." },
      { cells: [0, 1, 2, 3, 4], highlight: [4], caption: "4 is next to 3: distance 3. Every node was queued exactly once." },
    ],
  },
  keyPoints: [
    "Nodes + edges; edges can be directed and/or weighted.",
    "Adjacency list: `adj[u]` = neighbours; O(n + m) memory.",
    "BFS = queue, explores by distance; DFS = stack/recursion, explores by depth.",
    "Mark nodes visited when you first discover them, or they get queued many times.",
    "Traversals run in O(n + m).",
  ],
  mistakes: [
    { title: "No visited set", text: "A cycle like 0 → 1 → 0 makes an unguarded traversal run forever." },
    { title: "Marking visited too late in BFS", text: "Mark a node when you push it, not when you pop it, or it can enter the queue several times." },
    { title: "Forgetting disconnected parts", text: "One traversal from node 0 only reaches its own component. Loop over every node to cover the whole graph." },
  ],
  template: {
    title: "building an adjacency list and running BFS",
    code: `from collections import deque

def bfs(n, edges, start):
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)        # leave out for a directed graph
    dist = [-1] * n
    dist[start] = 0
    queue = deque([start])
    while queue:
        u = queue.popleft()
        for v in adj[u]:
            if dist[v] == -1:
                dist[v] = dist[u] + 1
                queue.append(v)
    return dist
`,
    note: "`dist[v] == -1` doubles as the visited check.",
  },
  quiz: [
    {
      question: "What does this print?",
      code: `edges = [[0, 1], [0, 2], [1, 3]]
adj = [[] for _ in range(4)]
for u, v in edges:
    adj[u].append(v)
    adj[v].append(u)
print(adj[0], len(adj[3]))
`,
      options: ["[1, 2] 1", "[1, 2] 2", "[1] 1", "[0, 1, 2] 1"],
      answer: 0,
      explanation: "Node 0 touches 1 and 2; node 3 only touches 1.",
    },
    {
      question: "Which traversal finds the fewest-edges path from a start node?",
      options: ["BFS", "DFS", "Either, always", "Neither"],
      answer: 0,
      explanation: "BFS reaches every node at distance d before any node at distance d + 1.",
    },
    {
      question: "How much memory does an adjacency list need for n nodes and m edges?",
      options: ["O(n + m)", "O(n²)", "O(m²)", "O(n · m)"],
      answer: 0,
      explanation: "One list per node, plus one entry per edge end.",
    },
  ],
};

export default content;
