import type { DsaStepData } from "./types";

// Step 8 of Striver's A2Z DSA Sheet. Titles and order: scripts/a2z-appendix.md (checked by npm run check:roadmap).
// Links, difficulty and tier: github.com/geckguy/striver-a2z-sheet (MIT), from takeuforward's sheet data.
const step: DsaStepData = {
  n: 8,
  slug: "linked-list",
  title: "Linked-List",
  blurb: "Nodes joined by pointers: insert, delete, reverse, detect loops and merge.",
  topics: [
    {
      title: "Fundamentals (Single LL)",
      items: [
        { id: "s08-introduction-to-singly-linkedlist", title: "Introduction to Singly LinkedList", kind: "concept", difficulty: null, tier: null, links: {}, status: "ready" },
        { id: "s08-traversal-in-linked-list", title: "Traversal in Linked List", kind: "problem", difficulty: null, tier: "Basic", links: {"gfg":"https://www.geeksforgeeks.org/problems/linkedlist-traversal/1","tuf":"https://takeuforward.org/practice/dsa/traversal-in-linked-list?category=fundamentals-single-ll&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s08-deletion-in-linked-list", title: "Deletion in Linked List", kind: "concept", difficulty: null, tier: null, links: {}, status: "ready" },
        { id: "s08-insertion-in-linked-list", title: "Insertion in Linked List", kind: "concept", difficulty: null, tier: null, links: {}, status: "ready" },
        { id: "s08-deletion-of-the-head-of-ll", title: "Deletion of the head of LL", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/delete-node-in-a-linked-list/","tuf":"https://takeuforward.org/practice/dsa/deletion-of-the-head-of-ll?category=fundamentals-single-ll&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s08-deletion-of-the-tail-of-linked-list", title: "Deletion of the tail of Linked List", kind: "problem", difficulty: "Easy", tier: "Core", links: {"gfg":"https://www.geeksforgeeks.org/problems/deletion-at-the-end-of-a-linked-list/1","tuf":"https://takeuforward.org/practice/dsa/deletion-of-the-tail-of-ll?category=fundamentals-single-ll&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s08-deletion-of-the-kth-element-of-linked-list", title: "Deletion of the Kth element of Linked List", kind: "problem", difficulty: null, tier: "Core", links: {"tuf":"https://takeuforward.org/practice/dsa/deletion-of-the-kth-element-of-ll?category=fundamentals-single-ll&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s08-delete-the-element-with-value-x", title: "Delete the element with value X", kind: "problem", difficulty: null, tier: "Basic", links: {"tuf":"https://takeuforward.org/practice/dsa/delete-the-element-with-value-x?category=fundamentals-single-ll&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s08-insertion-at-the-head-of-linked-list", title: "Insertion at the head of Linked List", kind: "problem", difficulty: null, tier: "Basic", links: {"tuf":"https://takeuforward.org/practice/dsa/insertion-at-the-head-of-ll?category=fundamentals-single-ll&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s08-insertion-at-the-tail-of-linked-list", title: "Insertion at the tail of Linked List", kind: "problem", difficulty: null, tier: "Core", links: {"gfg":"https://www.geeksforgeeks.org/problems/linked-list-insertion-1587115620/1","tuf":"https://takeuforward.org/practice/dsa/insertion-at-the-tail-of-ll?category=fundamentals-single-ll&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s08-insertion-at-the-kth-position-of-linked-list", title: "Insertion at the Kth position of Linked List", kind: "problem", difficulty: null, tier: "Core", links: {"tuf":"https://takeuforward.org/practice/dsa/insertion-at-the-kth-position-of-ll?category=fundamentals-single-ll&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s08-insertion-before-the-value-x-in-linked-list", title: "Insertion before the value X in Linked List", kind: "problem", difficulty: null, tier: "Core", links: {"tuf":"https://takeuforward.org/practice/dsa/insertion-before-the-value-x-in-ll?category=fundamentals-single-ll&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s08-find-the-length-of-the-linked-list", title: "Find the length of the Linked List", kind: "problem", difficulty: "Easy", tier: null, links: {"tuf":"https://takeuforward.org/practice/dsa/find-the-length-of-the-linked-list?category=fundamentals-single-ll&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s08-search-in-linked-list", title: "Search in Linked List", kind: "problem", difficulty: "Easy", tier: null, links: {"tuf":"https://takeuforward.org/practice/dsa/search-in-linked-list?category=fundamentals-single-ll&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
    {
      title: "Fundamentals (Doubly LL)",
      items: [
        { id: "s08-introduction-to-doubly-ll", title: "Introduction to Doubly LL", kind: "concept", difficulty: null, tier: null, links: {}, status: "ready" },
        { id: "s08-deletion-in-doubly-ll", title: "Deletion in Doubly LL", kind: "concept", difficulty: null, tier: null, links: {}, status: "ready" },
        { id: "s08-insertion-in-dll", title: "Insertion in DLL", kind: "concept", difficulty: null, tier: null, links: {}, status: "ready" },
        { id: "s08-convert-array-to-doubly-linked-list", title: "Convert Array to Doubly Linked List", kind: "problem", difficulty: "Easy", tier: "Core", links: {"gfg":"https://www.geeksforgeeks.org/problems/create-a-doubly-linked-list-from-a-given-array/1","tuf":"https://takeuforward.org/practice/dsa/convert-array-to-dll?category=fundamentals-doubly-ll&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s08-delete-tail-of-doubly-linked-list", title: "Delete Tail of Doubly Linked List", kind: "problem", difficulty: null, tier: "Core", links: {"tuf":"https://takeuforward.org/practice/dsa/delete-tail-of-dll?category=fundamentals-doubly-ll&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s08-delete-kth-element-of-doubly-linked-list", title: "Delete Kth Element of Doubly Linked List", kind: "problem", difficulty: null, tier: "Core", links: {"tuf":"https://takeuforward.org/practice/dsa/delete-kth-element-of-dll?category=fundamentals-doubly-ll&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s08-removing-given-node-in-doubly-linked-list", title: "Removing given node in Doubly Linked List", kind: "problem", difficulty: null, tier: "Core", links: {"tuf":"https://takeuforward.org/practice/dsa/removing-given-node-in-dll?category=fundamentals-doubly-ll&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s08-insert-node-before-head-in-doubly-linked-list", title: "Insert node before head in Doubly Linked List", kind: "problem", difficulty: null, tier: "Basic", links: {"tuf":"https://takeuforward.org/practice/dsa/insert-node-before-head-in-dll?category=fundamentals-doubly-ll&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s08-insert-node-before-tail-in-doubly-linked-list", title: "Insert node before tail in Doubly Linked List", kind: "problem", difficulty: null, tier: "Core", links: {"tuf":"https://takeuforward.org/practice/dsa/insert-node-before-tail-in-dll?category=fundamentals-doubly-ll&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s08-insert-node-before-kth-node-in-doubly-linked-list", title: "Insert node before (kth node) in Doubly Linked List", kind: "problem", difficulty: null, tier: "Core", links: {"tuf":"https://takeuforward.org/practice/dsa/insert-node-before-kth-node-in-dll?category=fundamentals-doubly-ll&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s08-insert-before-given-node-in-doubly-linked-list", title: "Insert before given node in Doubly Linked List", kind: "problem", difficulty: null, tier: "Core", links: {"tuf":"https://takeuforward.org/practice/dsa/insert-before-given-node-in-dll?category=fundamentals-doubly-ll&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s08-delete-head-of-doubly-linked-list", title: "Delete head of Doubly Linked List", kind: "problem", difficulty: "Easy", tier: null, links: {"tuf":"https://takeuforward.org/practice/dsa/delete-head-of-dll?category=fundamentals-doubly-ll&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s08-reverse-a-doubly-linked-list", title: "Reverse a Doubly Linked List", kind: "problem", difficulty: "Easy", tier: null, links: {"tuf":"https://takeuforward.org/practice/dsa/reverse-a-doubly-linked-list?category=fundamentals-doubly-ll&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
    {
      title: "Logic Building",
      items: [
        { id: "s08-add-two-numbers-in-linked-list", title: "Add two numbers in Linked List", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/add-two-numbers/","tuf":"https://takeuforward.org/practice/dsa/add-two-numbers-in-ll?category=logic-building&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s08-segregate-odd-and-even-nodes-in-linked-list", title: "Segregate odd and even nodes in Linked List", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/odd-even-linked-list/","tuf":"https://takeuforward.org/practice/dsa/segregate-odd-and-even-nodes-in-ll?category=logic-building&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s08-sort-a-linked-list-of-0s-1s-and-2s", title: "Sort a Linked List of 0's 1's and 2's", kind: "problem", difficulty: "Medium", tier: "Core", links: {"gfg":"https://www.geeksforgeeks.org/problems/given-a-linked-list-of-0s-1s-and-2s-sort-it/1","tuf":"https://takeuforward.org/practice/dsa/sort-a-ll-of-0's-1's-and-2's?category=logic-building&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s08-remove-nth-node-from-the-back-of-the-ll", title: "Remove Nth node from the back of the LL", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/remove-nth-node-from-end-of-list/","tuf":"https://takeuforward.org/practice/dsa/remove-nth-node-from-the-back-of-the-ll?category=logic-building&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s08-reverse-a-ll", title: "Reverse a LL", kind: "problem", difficulty: "Easy", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/reverse-linked-list/","tuf":"https://takeuforward.org/practice/dsa/reverse-a-ll?category=logic-building&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
    {
      title: "FAQs (Medium)",
      items: [
        { id: "s08-add-one-to-a-number-represented-by-ll", title: "Add one to a number represented by LL", kind: "problem", difficulty: null, tier: "Core", links: {"tuf":"https://takeuforward.org/practice/dsa/add-one-to-a-number-represented-by-ll?category=faqs--medium&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s08-find-middle-of-linked-list", title: "Find Middle of Linked List", kind: "problem", difficulty: "Easy", tier: "Basic", links: {"leetcode":"https://leetcode.com/problems/middle-of-the-linked-list/","tuf":"https://takeuforward.org/practice/dsa/find-middle-of-linked-list?category=faqs--medium&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s08-delete-the-middle-node-in-ll", title: "Delete the middle node in LL", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/delete-the-middle-node-of-a-linked-list/","tuf":"https://takeuforward.org/practice/dsa/delete-the-middle-node-in-ll?category=faqs--medium&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s08-check-if-ll-is-palindrome-or-not", title: "Check if LL is palindrome or not", kind: "problem", difficulty: "Easy", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/palindrome-linked-list/","tuf":"https://takeuforward.org/practice/dsa/check-if-ll-is-palindrome-or-not?category=faqs--medium&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s08-find-the-intersection-point-of-y-ll", title: "Find the intersection point of Y LL", kind: "problem", difficulty: "Easy", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/intersection-of-two-linked-lists/","tuf":"https://takeuforward.org/practice/dsa/find-the-intersection-point-of-y-ll?category=faqs--medium&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s08-detect-a-loop-in-ll", title: "Detect a loop in LL", kind: "problem", difficulty: "Easy", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/linked-list-cycle/","tuf":"https://takeuforward.org/practice/dsa/detect-a-loop-in-ll?category=faqs--medium&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s08-find-the-starting-point-in-ll", title: "Find the starting point in LL", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/linked-list-cycle-ii/","tuf":"https://takeuforward.org/practice/dsa/find-the-starting-point-in-ll?category=faqs--medium&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s08-length-of-loop-in-ll", title: "Length of loop in LL", kind: "problem", difficulty: "Medium", tier: "Core", links: {"tuf":"https://takeuforward.org/practice/dsa/length-of-loop-in-ll?category=faqs--medium&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
    {
      title: "FAQs (Hard)",
      items: [
        { id: "s08-reverse-ll-in-group-of-given-size-k", title: "Reverse LL in group of given size K", kind: "problem", difficulty: "Hard", tier: "Pro", links: {"leetcode":"https://leetcode.com/problems/reverse-nodes-in-k-group/","tuf":"https://takeuforward.org/practice/dsa/reverse-ll-in-group-of-given-size-k?category=faqs--hard&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s08-rotate-a-ll", title: "Rotate a LL", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/rotate-list/","tuf":"https://takeuforward.org/practice/dsa/rotate-a-ll?category=faqs--hard&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s08-merge-two-sorted-lists", title: "Merge two Sorted Lists", kind: "problem", difficulty: "Easy", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/merge-two-sorted-lists/","tuf":"https://takeuforward.org/practice/dsa/merge-sorted-lists-?category=faqs--hard&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s08-flattening-of-ll", title: "Flattening of LL", kind: "problem", difficulty: "Medium", tier: "Core", links: {"gfg":"https://www.geeksforgeeks.org/problems/flattening-a-linked-list/1","tuf":"https://takeuforward.org/practice/dsa/flattening-of-ll?category=faqs--hard&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s08-sort-ll", title: "Sort LL", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/sort-list/","tuf":"https://takeuforward.org/practice/dsa/sort-ll?category=faqs--hard&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s08-clone-a-ll-with-random-and-next-pointer", title: "Clone a LL with random and next pointer", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/copy-list-with-random-pointer/","tuf":"https://takeuforward.org/practice/dsa/clone-a-ll-with-random-and-next-pointer?category=faqs--hard&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
    {
      title: "FAQS (DLL)",
      items: [
        { id: "s08-delete-all-occurrences-of-a-key-in-dll", title: "Delete all occurrences of a key in DLL", kind: "problem", difficulty: "Medium", tier: "Core", links: {"gfg":"https://www.geeksforgeeks.org/problems/delete-all-occurrences-of-a-given-key-in-a-doubly-linked-list/1","tuf":"https://takeuforward.org/practice/dsa/delete-all-occurrences-of-a-key-in-dll?category=faqs--dll&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s08-remove-duplicates-from-sorted-dll", title: "Remove duplicates from sorted DLL", kind: "problem", difficulty: "Easy", tier: "Core", links: {"gfg":"https://www.geeksforgeeks.org/problems/remove-duplicates-from-a-sorted-doubly-linked-list/1","tuf":"https://takeuforward.org/practice/dsa/remove-duplicated-from-sorted-dll?category=faqs--dll&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s08-find-pairs-with-given-sum-in-doubly-linked-list", title: "Find Pairs with Given Sum in Doubly Linked List", kind: "problem", difficulty: "Easy", tier: "Core", links: {"gfg":"https://www.geeksforgeeks.org/problems/find-pairs-with-given-sum-in-doubly-linked-list/1","tuf":"https://takeuforward.org/practice/dsa/find-pairs-with-given-sum-in-doubly-linked-list?category=faqs--dll&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
  ],
};

export default step;
