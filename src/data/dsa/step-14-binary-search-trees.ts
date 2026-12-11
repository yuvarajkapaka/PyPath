import type { DsaStepData } from "./types";

// Step 14 of Striver's A2Z DSA Sheet. Titles and order: scripts/a2z-appendix.md (checked by npm run check:roadmap).
// Links, difficulty and tier: github.com/geckguy/striver-a2z-sheet (MIT), from takeuforward's sheet data.
const step: DsaStepData = {
  n: 14,
  slug: "binary-search-trees",
  title: "Binary Search Trees",
  blurb: "Trees that stay sorted: search, insert, delete and validate.",
  topics: [
    {
      title: "Theory and Basics",
      items: [
        { id: "s14-introduction-to-bst", title: "Introduction to BST", kind: "concept", difficulty: null, tier: null, links: {}, status: "ready" },
        { id: "s14-search-in-bst", title: "Search in BST", kind: "problem", difficulty: "Easy", tier: "Basic", links: {"leetcode":"https://leetcode.com/problems/search-in-a-binary-search-tree/","tuf":"https://takeuforward.org/practice/dsa/search-in-bst?category=theory-and-basics&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s14-floor-and-ceil-in-a-bst", title: "Floor and Ceil in a BST", kind: "problem", difficulty: null, tier: "Basic", links: {"tuf":"https://takeuforward.org/practice/dsa/floor-and-ceil-in-a-bst?category=theory-and-basics&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s14-minimum-and-maximum-in-bst", title: "Minimum and Maximum in BST", kind: "problem", difficulty: "Easy", tier: null, links: {"tuf":"https://takeuforward.org/practice/dsa/minimum-and-maximum-in-bst?category=theory-and-basics&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
    {
      title: "Medium",
      items: [
        { id: "s14-insert-a-given-node-in-bst", title: "Insert a given node in BST", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/insert-into-a-binary-search-tree/","tuf":"https://takeuforward.org/practice/dsa/insert-a-given-node-in-bst?category=medium&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s14-delete-a-node-in-bst", title: "Delete a node in BST", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/delete-node-in-a-bst/","tuf":"https://takeuforward.org/practice/dsa/delete-a-node-in-bst?category=medium&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s14-kth-smallest-and-largest-element-in-bst", title: "Kth Smallest and Largest element in BST", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/kth-smallest-element-in-a-bst/","tuf":"https://takeuforward.org/practice/dsa/kth-smallest-and-largest-element-in-bst?category=medium&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s14-check-if-a-tree-is-a-bst-or-not", title: "Check if a tree is a BST or not", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/validate-binary-search-tree/","tuf":"https://takeuforward.org/practice/dsa/check-if-a-tree-is-a-bst-or-not?category=medium&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s14-lca-in-bst", title: "LCA in BST", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/","tuf":"https://takeuforward.org/practice/dsa/lca-in-bst?category=medium&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s14-construct-a-bst-from-a-preorder-traversal", title: "Construct a BST from a preorder traversal", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/construct-binary-search-tree-from-preorder-traversal/","tuf":"https://takeuforward.org/practice/dsa/construct-a-bst-from-a-preorder-traversal?category=medium&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s14-inorder-successor-and-predecessor-in-bst", title: "Inorder successor and predecessor in BST", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/inorder-successor-in-bst/","tuf":"https://takeuforward.org/practice/dsa/inorder-successor-and-predecessor-in-bst?category=medium&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
    {
      title: "FAQs",
      items: [
        { id: "s14-bst-iterator", title: "BST iterator", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/binary-search-tree-iterator/","tuf":"https://takeuforward.org/practice/dsa/bst-iterator?category=faqs&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s14-two-sum-in-bst", title: "Two sum in BST", kind: "problem", difficulty: "Easy", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/two-sum-iv-input-is-a-bst/","tuf":"https://takeuforward.org/practice/dsa/two-sum-in-bst?category=faqs&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s14-correct-bst-with-two-nodes-swapped", title: "Correct BST with two nodes swapped", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/recover-binary-search-tree/","tuf":"https://takeuforward.org/practice/dsa/correct-bst-with-two-nodes-swapped?category=faqs&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s14-largest-bst-in-binary-tree", title: "Largest BST in Binary Tree", kind: "problem", difficulty: "Hard", tier: "Pro", links: {"leetcode":"https://leetcode.com/problems/maximum-sum-bst-in-binary-tree/","tuf":"https://takeuforward.org/practice/dsa/largest-bst-in-binary-tree?category=faqs&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
  ],
};

export default step;
