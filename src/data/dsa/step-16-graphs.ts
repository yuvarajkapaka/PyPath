import type { DsaStepData } from "./types";

// Step 16 of Striver's A2Z DSA Sheet. Titles and order: scripts/a2z-appendix.md (checked by npm run check:roadmap).
// Links, difficulty and tier: github.com/geckguy/striver-a2z-sheet (MIT), from takeuforward's sheet data.
const step: DsaStepData = {
  n: 16,
  slug: "graphs",
  title: "Graphs",
  blurb: "Networks of nodes: BFS, DFS, cycles, topological sort, shortest paths and MST.",
  topics: [
    {
      title: "Theory and traversals",
      items: [
        { id: "s16-introduction-to-graph", title: "Introduction to Graph", kind: "concept", difficulty: null, tier: null, links: {}, status: "ready" },
        { id: "s16-traversal-techniques", title: "Traversal Techniques", kind: "problem", difficulty: null, tier: "Core", links: {"tuf":"https://takeuforward.org/practice/dsa/traversal-techniques?category=theory-and-traversals&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s16-connected-components", title: "Connected Components", kind: "problem", difficulty: "Medium", tier: "Core", links: {"gfg":"https://www.geeksforgeeks.org/problems/number-of-provinces/1","tuf":"https://takeuforward.org/practice/dsa/connected-components?category=theory-and-traversals&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
    {
      title: "Traversal Problems",
      items: [
        { id: "s16-number-of-provinces", title: "Number of provinces", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/number-of-provinces/","tuf":"https://takeuforward.org/practice/dsa/number-of-provinces?category=traversal-problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s16-number-of-islands", title: "Number of islands", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/number-of-islands/","tuf":"https://takeuforward.org/practice/dsa/number-of-islands?category=traversal-problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s16-flood-fill-algorithm", title: "Flood fill algorithm", kind: "problem", difficulty: "Easy", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/flood-fill/","tuf":"https://takeuforward.org/practice/dsa/flood-fill-algorithm?category=traversal-problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s16-number-of-enclaves", title: "Number of enclaves", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/number-of-enclaves/","tuf":"https://takeuforward.org/practice/dsa/number-of-enclaves?category=traversal-problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s16-rotten-oranges", title: "Rotten Oranges", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/rotting-oranges/","tuf":"https://takeuforward.org/practice/dsa/rotten-oranges?category=traversal-problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s16-distance-of-nearest-cell-having-one", title: "Distance of nearest cell having one", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/01-matrix/","tuf":"https://takeuforward.org/practice/dsa/distance-of-nearest-cell-having-one?category=traversal-problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s16-surrounded-regions", title: "Surrounded Regions", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/surrounded-regions/","tuf":"https://takeuforward.org/practice/dsa/surrounded-regions?category=traversal-problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s16-number-of-distinct-islands", title: "Number of distinct islands", kind: "problem", difficulty: "Medium", tier: "Core", links: {"gfg":"https://www.geeksforgeeks.org/problems/number-of-distinct-islands/1","tuf":"https://takeuforward.org/practice/dsa/number-of-distinct-islands?category=traversal-problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
    {
      title: "Cycles",
      items: [
        { id: "s16-detect-a-cycle-in-an-undirected-graph", title: "Detect a cycle in an undirected graph", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/course-schedule/","tuf":"https://takeuforward.org/practice/dsa/detect-a-cycle-in-an-undirected-graph?category=cycles&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s16-bipartite-graph", title: "Bipartite graph", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/is-graph-bipartite/","tuf":"https://takeuforward.org/practice/dsa/bipartite-graph?category=cycles&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s16-topological-sort-or-kahns-algorithm", title: "Topological sort or Kahn's algorithm", kind: "problem", difficulty: "Medium", tier: "Core", links: {"gfg":"https://www.geeksforgeeks.org/problems/topological-sort/1","tuf":"https://takeuforward.org/practice/dsa/topological-sort-or-kahns-algorithm?category=cycles&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s16-detect-a-cycle-in-a-directed-graph", title: "Detect a cycle in a directed graph", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/course-schedule/","tuf":"https://takeuforward.org/practice/dsa/detect-a-cycle-in-a-directed-graph?category=cycles&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
    {
      title: "Hard Problems",
      items: [
        { id: "s16-find-eventual-safe-states", title: "Find eventual safe states", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/find-eventual-safe-states/","tuf":"https://takeuforward.org/practice/dsa/find-eventual-safe-states?category=hard-problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s16-course-schedule-i", title: "Course Schedule I", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/course-schedule/","tuf":"https://takeuforward.org/practice/dsa/course-schedule-i?category=hard-problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s16-course-schedule-ii", title: "Course Schedule II", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/course-schedule-ii/","tuf":"https://takeuforward.org/practice/dsa/course-schedule-ii?category=hard-problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s16-alien-dictionary", title: "Alien Dictionary", kind: "problem", difficulty: "Hard", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/alien-dictionary/","tuf":"https://takeuforward.org/practice/dsa/alient-dictionary?category=hard-problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s16-shortest-path-in-dag", title: "Shortest path in DAG", kind: "problem", difficulty: "Medium", tier: "Core", links: {"gfg":"https://www.geeksforgeeks.org/problems/shortest-path-in-directed-acyclic-graph/1","tuf":"https://takeuforward.org/practice/dsa/shortest-path-in-dag?category=hard-problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s16-shortest-path-in-undirected-graph-with-unit-weights", title: "Shortest path in undirected graph with unit weights", kind: "problem", difficulty: null, tier: "Core", links: {"tuf":"https://takeuforward.org/practice/dsa/shortest-path-in-undirected-graph-with-unit-weights?category=hard-problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s16-word-ladder-i", title: "Word ladder I", kind: "problem", difficulty: "Hard", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/word-ladder/","tuf":"https://takeuforward.org/practice/dsa/word-ladder-i?category=hard-problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s16-word-ladder-ii", title: "Word ladder II", kind: "problem", difficulty: "Hard", tier: "Pro", links: {"leetcode":"https://leetcode.com/problems/word-ladder-ii/","tuf":"https://takeuforward.org/practice/dsa/word-ladder-ii?category=hard-problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
    {
      title: "Shortest Path Algorithms",
      items: [
        { id: "s16-dijkstras-algorithm", title: "Dijkstra's algorithm", kind: "problem", difficulty: "Medium", tier: "Core", links: {"gfg":"https://www.geeksforgeeks.org/problems/implementing-dijkstra-set-1-adjacency-matrix/1","tuf":"https://takeuforward.org/practice/dsa/dijkstra's-algorithm?category=shortest-path-algorithms&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s16-print-shortest-path", title: "Print Shortest Path", kind: "problem", difficulty: "Medium", tier: "Core", links: {"gfg":"https://www.geeksforgeeks.org/problems/shortest-path-in-undirected-graph-having-unit-distance/1","tuf":"https://takeuforward.org/practice/dsa/print-shortest-path-?category=shortest-path-algorithms&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s16-shortest-distance-in-a-binary-maze", title: "Shortest Distance in a Binary Maze", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/shortest-path-in-binary-matrix/","tuf":"https://takeuforward.org/practice/dsa/shortest-path-with-minimum-effort?category=shortest-path-algorithms&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s16-path-with-minimum-effort", title: "Path with minimum effort", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/path-with-minimum-effort/","tuf":"https://takeuforward.org/practice/dsa/path-with-minimum-effort?category=shortest-path-algorithms&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s16-cheapest-flight-within-k-stops", title: "Cheapest flight within K stops", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/cheapest-flights-within-k-stops/","tuf":"https://takeuforward.org/practice/dsa/cheapest-flight-within-k-stops?category=shortest-path-algorithms&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s16-minimum-multiplications-to-reach-end", title: "Minimum multiplications to reach end", kind: "problem", difficulty: "Medium", tier: "Core", links: {"gfg":"https://www.geeksforgeeks.org/problems/minimum-multiplications-to-reach-end/1","tuf":"https://takeuforward.org/practice/dsa/minimum-multiplications-to-reach-end?category=shortest-path-algorithms&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s16-number-of-ways-to-arrive-at-destination", title: "Number of ways to arrive at destination", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/number-of-ways-to-arrive-at-destination/","tuf":"https://takeuforward.org/practice/dsa/number-of-ways-to-arrive-at-destination?category=shortest-path-algorithms&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s16-bellman-ford-algorithm", title: "Bellman ford algorithm", kind: "problem", difficulty: "Medium", tier: "Core", links: {"gfg":"https://www.geeksforgeeks.org/problems/distance-from-the-source-bellman-ford-algorithm/1","tuf":"https://takeuforward.org/practice/dsa/bellman-ford-algorithm?category=shortest-path-algorithms&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s16-floyd-warshall-algorithm", title: "Floyd warshall algorithm", kind: "problem", difficulty: "Medium", tier: "Pro", links: {"gfg":"https://www.geeksforgeeks.org/problems/implementing-floyd-warshall2042/1","tuf":"https://takeuforward.org/practice/dsa/floyd-warshall-algorithm?category=shortest-path-algorithms&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s16-find-the-city-with-the-smallest-number-of-neighbors", title: "Find the city with the smallest number of neighbors", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/","tuf":"https://takeuforward.org/practice/dsa/find-the-city-with-the-smallest-number-of-neighbors?category=shortest-path-algorithms&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s16-network-delay-time", title: "Network Delay Time", kind: "problem", difficulty: "Medium", tier: null, links: {"leetcode":"https://leetcode.com/problems/network-delay-time/","tuf":"https://takeuforward.org/practice/dsa/network-delay-time?category=shortest-path-algorithms&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s16-swim-in-rising-water", title: "Swim in Rising Water", kind: "problem", difficulty: "Hard", tier: null, links: {"leetcode":"https://leetcode.com/problems/swim-in-rising-water/","tuf":"https://takeuforward.org/practice/dsa/swim-in-rising-water?category=shortest-path-algorithms&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
    {
      title: "Minimum Spanning Tree",
      items: [
        { id: "s16-mst-theory", title: "MST theory", kind: "concept", difficulty: null, tier: null, links: {}, status: "ready" },
        { id: "s16-disjoint-set", title: "Disjoint Set", kind: "problem", difficulty: "Medium", tier: "Core", links: {"gfg":"https://www.geeksforgeeks.org/problems/disjoint-set-union-find/1","tuf":"https://takeuforward.org/practice/dsa/disjoint-set-?category=minimum-spanning-tree&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s16-find-the-mst-weight", title: "Find the MST weight", kind: "problem", difficulty: null, tier: "Core", links: {"tuf":"https://takeuforward.org/practice/dsa/find-the-mst-weight?category=minimum-spanning-tree&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
    {
      title: "Hard Problems II",
      items: [
        { id: "s16-number-of-operations-to-make-network-connected", title: "Number of operations to make network connected", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/number-of-operations-to-make-network-connected/","tuf":"https://takeuforward.org/practice/dsa/number-of-operations-to-make-network-connected?category=hard-problems-ii&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s16-accounts-merge", title: "Accounts merge", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/accounts-merge/","tuf":"https://takeuforward.org/practice/dsa/accounts-merge?category=hard-problems-ii&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s16-number-of-islands-ii", title: "Number of islands II", kind: "problem", difficulty: "Hard", tier: "Pro", links: {"leetcode":"https://leetcode.com/problems/number-of-islands-ii/","tuf":"https://takeuforward.org/practice/dsa/number-of-islands-ii?category=hard-problems-ii&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s16-making-a-large-island", title: "Making a large island", kind: "problem", difficulty: "Hard", tier: "Pro", links: {"leetcode":"https://leetcode.com/problems/making-a-large-island/","tuf":"https://takeuforward.org/practice/dsa/making-a-large-island?category=hard-problems-ii&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s16-most-stones-removed-with-same-row-or-column", title: "Most stones removed with same row or column", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/most-stones-removed-with-same-row-or-column/","tuf":"https://takeuforward.org/practice/dsa/most-stones-removed-with-same-row-or-column?category=hard-problems-ii&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
    {
      title: "Additional Algorithms",
      items: [
        { id: "s16-kosarajus-algorithm", title: "Kosaraju's algorithm", kind: "problem", difficulty: "Hard", tier: "Pro", links: {"leetcode":"https://leetcode.com/problems/maximum-number-of-non-overlapping-substrings/","tuf":"https://takeuforward.org/practice/dsa/kosaraju's-algorithm?category=additional-algorithms&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s16-bridges-in-graph", title: "Bridges in graph", kind: "problem", difficulty: "Hard", tier: "Pro", links: {"leetcode":"https://leetcode.com/problems/critical-connections-in-a-network/","tuf":"https://takeuforward.org/practice/dsa/bridges-in-graph?category=additional-algorithms&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s16-articulation-point-in-graph", title: "Articulation point in graph", kind: "problem", difficulty: "Hard", tier: "Pro", links: {"gfg":"https://www.geeksforgeeks.org/problems/articulation-point2616/1","tuf":"https://takeuforward.org/practice/dsa/articulation-point-in-graph?category=additional-algorithms&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
  ],
};

export default step;
