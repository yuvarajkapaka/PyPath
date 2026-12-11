import type { DsaStepData } from "./types";

// Step 13 of Striver's A2Z DSA Sheet. Titles and order: scripts/a2z-appendix.md (checked by npm run check:roadmap).
// Links, difficulty and tier: github.com/geckguy/striver-a2z-sheet (MIT), from takeuforward's sheet data.
const step: DsaStepData = {
  n: 13,
  slug: "binary-trees",
  title: "Binary Trees",
  blurb: "Traversals, views, paths and building trees from their traversals.",
  topics: [
    {
      title: "Theory/Traversals",
      items: [
        { id: "s13-introduction", title: "Introduction", kind: "concept", difficulty: null, tier: null, links: {}, status: "ready" },
        { id: "s13-inorder-traversal", title: "Inorder Traversal", kind: "problem", difficulty: "Easy", tier: "Basic", links: {"leetcode":"https://leetcode.com/problems/binary-tree-inorder-traversal/","tuf":"https://takeuforward.org/practice/dsa/inorder-traversal?category=theory-and-traversals&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s13-preorder-traversal", title: "Preorder Traversal", kind: "problem", difficulty: "Easy", tier: "Basic", links: {"leetcode":"https://leetcode.com/problems/binary-tree-preorder-traversal/","tuf":"https://takeuforward.org/practice/dsa/preorder-traversal?category=theory-and-traversals&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s13-postorder-traversal", title: "Postorder Traversal", kind: "problem", difficulty: "Easy", tier: "Basic", links: {"leetcode":"https://leetcode.com/problems/binary-tree-postorder-traversal/","tuf":"https://takeuforward.org/practice/dsa/postorder-traversal?category=theory-and-traversals&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s13-level-order-traversal", title: "Level Order Traversal", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/binary-tree-level-order-traversal/","tuf":"https://takeuforward.org/practice/dsa/level-order-traversal?category=theory-and-traversals&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s13-pre-post-inorder-in-one-traversal", title: "Pre, Post, Inorder in one traversal", kind: "problem", difficulty: null, tier: "Core", links: {"tuf":"https://takeuforward.org/practice/dsa/pre,-post,-inorder-in-one-traversal"}, status: "ready" },
      ],
    },
    {
      title: "Medium Problems",
      items: [
        { id: "s13-maximum-depth-in-bt", title: "Maximum Depth in BT", kind: "problem", difficulty: "Easy", tier: "Basic", links: {"leetcode":"https://leetcode.com/problems/maximum-depth-of-binary-tree/","tuf":"https://takeuforward.org/practice/dsa/maximum-depth-in-bt?category=medium-problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s13-check-if-two-trees-are-identical-or-not", title: "Check if two trees are identical or not", kind: "problem", difficulty: "Easy", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/same-tree/","tuf":"https://takeuforward.org/practice/dsa/check-if-two-trees-are-identical-or-not?category=medium-problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s13-check-for-balanced-binary-tree", title: "Check for balanced binary tree", kind: "problem", difficulty: "Easy", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/balanced-binary-tree/","tuf":"https://takeuforward.org/practice/dsa/check-for-balanced-binary-tree?category=medium-problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s13-diameter-of-binary-tree", title: "Diameter of Binary Tree", kind: "problem", difficulty: "Easy", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/diameter-of-binary-tree/","tuf":"https://takeuforward.org/practice/dsa/diameter-of-binary-tree?category=medium-problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s13-maximum-path-sum", title: "Maximum path sum", kind: "problem", difficulty: "Hard", tier: "Pro", links: {"leetcode":"https://leetcode.com/problems/binary-tree-maximum-path-sum/","tuf":"https://takeuforward.org/practice/dsa/maximum-path-sum-?category=medium-problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s13-check-for-symmetrical-bts", title: "Check for symmetrical BTs", kind: "problem", difficulty: "Easy", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/symmetric-tree/","tuf":"https://takeuforward.org/practice/dsa/check-for-symmetrical-bts?category=medium-problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s13-children-sum-property-in-binary-tree", title: "Children Sum Property in Binary Tree", kind: "problem", difficulty: "Medium", tier: "Core", links: {"gfg":"https://www.geeksforgeeks.org/problems/children-sum-parent/1","tuf":"https://takeuforward.org/practice/dsa/children-sum-property-in-binary-tree?category=medium-problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
    {
      title: "FAQs",
      items: [
        { id: "s13-zig-zag-or-spiral-traversal", title: "Zig Zag or Spiral Traversal", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/","tuf":"https://takeuforward.org/practice/dsa/zig-zag-or-spiral-traversal?category=faqs&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s13-boundary-traversal", title: "Boundary Traversal", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/boundary-of-binary-tree/","tuf":"https://takeuforward.org/practice/dsa/boundary-traversal?category=faqs&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s13-vertical-order-traversal", title: "Vertical Order Traversal", kind: "problem", difficulty: "Hard", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/vertical-order-traversal-of-a-binary-tree/","tuf":"https://takeuforward.org/practice/dsa/vertical-order-traversal?category=faqs&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s13-top-view-of-bt", title: "Top View of BT", kind: "problem", difficulty: "Medium", tier: "Core", links: {"gfg":"https://www.geeksforgeeks.org/problems/top-view-of-binary-tree/1","tuf":"https://takeuforward.org/practice/dsa/top-view-of-bt?category=faqs&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s13-bottom-view-of-bt", title: "Bottom view of BT", kind: "problem", difficulty: "Medium", tier: "Core", links: {"gfg":"https://www.geeksforgeeks.org/problems/bottom-view-of-binary-tree/1","tuf":"https://takeuforward.org/practice/dsa/bottom-view-of-bt?category=faqs&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s13-right-left-view-of-bt", title: "Right/Left View of BT", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/binary-tree-right-side-view/","tuf":"https://takeuforward.org/practice/dsa/right-left-view-of-bt?category=faqs&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s13-print-root-to-leaf-path-in-bt", title: "Print root to leaf path in BT", kind: "problem", difficulty: "Medium", tier: "Core", links: {"gfg":"https://www.geeksforgeeks.org/problems/root-to-leaf-paths/1","tuf":"https://takeuforward.org/practice/dsa/print-root-to-leaf-path-in-bt?category=faqs&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s13-lca-in-bt", title: "Lowest Common Ancestor in BT", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/","tuf":"https://takeuforward.org/practice/dsa/lca-in-bt?category=faqs&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s13-maximum-width-of-bt", title: "Maximum Width of BT", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/maximum-width-of-binary-tree/","tuf":"https://takeuforward.org/practice/dsa/maximum-width-of-bt?category=faqs&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s13-print-all-nodes-at-a-distance-of-k-in-bt", title: "Print all nodes at a distance of K in BT", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/all-nodes-distance-k-in-binary-tree/","tuf":"https://takeuforward.org/practice/dsa/print-all-nodes-at-a-distance-of-k-in-bt?category=faqs&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s13-minimum-time-taken-to-burn-the-bt-from-a-given-node", title: "Minimum time taken to burn the BT from a given Node", kind: "problem", difficulty: null, tier: "Core", links: {"tuf":"https://takeuforward.org/practice/dsa/minimum-time-taken-to-burn-the-bt-from-a-given-node?category=faqs&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s13-count-total-nodes-in-a-complete-bt", title: "Count total nodes in a complete BT", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/count-complete-tree-nodes/","tuf":"https://takeuforward.org/practice/dsa/count-total-nodes-in-a-complete-bt?category=faqs&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s13-flatten-binary-tree-to-linked-list", title: "Flatten Binary Tree to Linked List", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/flatten-binary-tree-to-linked-list/","tuf":"https://takeuforward.org/practice/dsa/flatten-binary-tree-to-linked-list?category=faqs&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
    {
      title: "Construction Problems",
      items: [
        { id: "s13-requirements-needed-to-construct-a-unique-bt", title: "Requirements needed to construct a unique BT", kind: "problem", difficulty: null, tier: "Core", links: {"tuf":"https://takeuforward.org/practice/dsa/requirements-needed-to-construct-a-unique-bt?category=construction-problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s13-construct-a-bt-from-preorder-and-inorder", title: "Construct a BT from Preorder and Inorder", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/","tuf":"https://takeuforward.org/practice/dsa/construct-a-bt-from-preorder-and-inorder?category=construction-problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s13-construct-a-bt-from-postorder-and-inorder", title: "Construct a BT from Postorder and Inorder", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/construct-binary-tree-from-inorder-and-postorder-traversal/","tuf":"https://takeuforward.org/practice/dsa/construct-a-bt-from-postorder-and-inorder?category=construction-problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s13-serialize-and-de-serialize-bt", title: "Serialize and De-serialize BT", kind: "problem", difficulty: "Hard", tier: "Pro", links: {"leetcode":"https://leetcode.com/problems/serialize-and-deserialize-binary-tree/","tuf":"https://takeuforward.org/practice/dsa/serialize-and-de-serialize-bt?category=construction-problems&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
    {
      title: "Traversal in Constant Space",
      items: [
        { id: "s13-morris-inorder-traversal", title: "Morris Inorder Traversal", kind: "problem", difficulty: "Easy", tier: "Pro", links: {"leetcode":"https://leetcode.com/problems/binary-tree-inorder-traversal/","tuf":"https://takeuforward.org/practice/dsa/morris-inorder-traversal-?category=traversal-in-constant-space&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s13-morris-preorder-traversal", title: "Morris Preorder Traversal", kind: "problem", difficulty: "Easy", tier: "Pro", links: {"leetcode":"https://leetcode.com/problems/binary-tree-inorder-traversal/","tuf":"https://takeuforward.org/practice/dsa/morris-preorder-traversal-?category=traversal-in-constant-space&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
  ],
};

export default step;
