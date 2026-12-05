import type { DsaStepData } from "./types";

// Step 1 of Striver's A2Z DSA Sheet. Titles and order: scripts/a2z-appendix.md (checked by npm run check:roadmap).
// Links, difficulty and tier: github.com/geckguy/striver-a2z-sheet (MIT), from takeuforward's sheet data.
const step: DsaStepData = {
  n: 1,
  slug: "beginner-problems",
  title: "Beginner Problems",
  blurb: "Patterns, basic maths, arrays, hashing, strings and recursion: the warm-up for everything after.",
  topics: [
    {
      title: "Fundamentals of Programming",
      items: [
        { id: "s01-breaking-the-myth", title: "Breaking The Myth", kind: "concept", difficulty: null, tier: null, links: {}, status: "ready" },
        { id: "s01-programming-and-what-are-computers", title: "Programming and What Are Computers?", kind: "concept", difficulty: null, tier: null, links: {}, status: "ready" },
        { id: "s01-how-to-think-like-a-programmer", title: "How to Think Like a Programmer", kind: "concept", difficulty: null, tier: null, links: {}, status: "ready" },
        { id: "s01-flowcharts-and-pseudocode", title: "Flowcharts and Pseudocode", kind: "concept", difficulty: null, tier: null, links: {}, status: "ready" },
        { id: "s01-flowchart-problem-solving", title: "Flowchart Problem-Solving", kind: "concept", difficulty: null, tier: null, links: {}, status: "ready" },
        { id: "s01-dry-runs-edge-cases-and-debugging", title: "Dry Runs, Edge Cases and Debugging", kind: "concept", difficulty: null, tier: null, links: {}, status: "ready" },
        { id: "s01-programming-languages-and-choosing-a-path", title: "Programming Languages and Choosing a Path", kind: "concept", difficulty: null, tier: null, links: {}, status: "ready" },
      ],
    },
    {
      title: "Language Basics",
      items: [
        { id: "s01-learn-c", title: "Learn C++", kind: "concept", difficulty: null, tier: null, links: {}, status: "coming-soon", optional: {"note":"Not needed for Python","seeAlso":{"label":"Learn Python instead","to":"/learn"}} },
        { id: "s01-learn-java", title: "Learn Java", kind: "concept", difficulty: null, tier: null, links: {}, status: "coming-soon", optional: {"note":"Not needed for Python","seeAlso":{"label":"Learn Python instead","to":"/learn"}} },
        { id: "s01-learn-python", title: "Learn Python", kind: "concept", difficulty: null, tier: null, links: {}, status: "coming-soon", redirect: {"label":"Open the Python track","to":"/learn"} },
      ],
    },
    {
      title: "Logic Building (Patterns)",
      items: [
        { id: "s01-easy-and-medium", title: "Easy and Medium", kind: "concept", difficulty: null, tier: null, links: {}, status: "ready" },
        { id: "s01-hard", title: "Hard", kind: "concept", difficulty: null, tier: null, links: {}, status: "ready" },
      ],
    },
    {
      title: "Patterns",
      items: [
        { id: "s01-pattern-1", title: "Pattern 1", kind: "problem", difficulty: null, tier: "Basic", links: {"tuf":"https://takeuforward.org/practice/dsa/pattern-1?category=patterns&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s01-pattern-2", title: "Pattern 2", kind: "problem", difficulty: null, tier: "Basic", links: {"tuf":"https://takeuforward.org/practice/dsa/pattern-2?category=patterns&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s01-pattern-3", title: "Pattern 3", kind: "problem", difficulty: null, tier: "Basic", links: {"tuf":"https://takeuforward.org/practice/dsa/pattern-3?category=patterns&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s01-pattern-4", title: "Pattern 4", kind: "problem", difficulty: null, tier: "Basic", links: {"tuf":"https://takeuforward.org/practice/dsa/pattern-4?category=patterns&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s01-pattern-5", title: "Pattern 5", kind: "problem", difficulty: null, tier: "Basic", links: {"tuf":"https://takeuforward.org/practice/dsa/pattern-5?category=patterns&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s01-pattern-6", title: "Pattern 6", kind: "problem", difficulty: null, tier: "Basic", links: {"tuf":"https://takeuforward.org/practice/dsa/pattern-6?category=patterns&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s01-pattern-7", title: "Pattern 7", kind: "problem", difficulty: null, tier: "Basic", links: {"tuf":"https://takeuforward.org/practice/dsa/pattern-7?category=patterns&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s01-pattern-8", title: "Pattern 8", kind: "problem", difficulty: null, tier: "Basic", links: {"tuf":"https://takeuforward.org/practice/dsa/pattern-8?category=patterns&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s01-pattern-9", title: "Pattern 9", kind: "problem", difficulty: null, tier: "Basic", links: {"tuf":"https://takeuforward.org/practice/dsa/pattern-9?category=patterns&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s01-pattern-10", title: "Pattern 10", kind: "problem", difficulty: null, tier: "Basic", links: {"tuf":"https://takeuforward.org/practice/dsa/pattern-10?category=patterns&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s01-pattern-11", title: "Pattern 11", kind: "problem", difficulty: null, tier: "Basic", links: {"tuf":"https://takeuforward.org/practice/dsa/pattern-11?category=patterns&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s01-pattern-12", title: "Pattern 12", kind: "problem", difficulty: null, tier: "Basic", links: {"tuf":"https://takeuforward.org/practice/dsa/pattern-12?category=patterns&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s01-pattern-13", title: "Pattern 13", kind: "problem", difficulty: null, tier: "Basic", links: {"tuf":"https://takeuforward.org/practice/dsa/pattern-13?category=patterns&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s01-pattern-14", title: "Pattern 14", kind: "problem", difficulty: null, tier: "Basic", links: {"tuf":"https://takeuforward.org/practice/dsa/pattern-14?category=patterns&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s01-pattern-15", title: "Pattern 15", kind: "problem", difficulty: null, tier: "Basic", links: {"tuf":"https://takeuforward.org/practice/dsa/pattern-15?category=patterns&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s01-pattern-16", title: "Pattern 16", kind: "problem", difficulty: null, tier: "Basic", links: {"tuf":"https://takeuforward.org/practice/dsa/pattern-16?category=patterns&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s01-pattern-17", title: "Pattern 17", kind: "problem", difficulty: null, tier: "Basic", links: {"tuf":"https://takeuforward.org/practice/dsa/pattern-17?category=patterns&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s01-pattern-18", title: "Pattern 18", kind: "problem", difficulty: null, tier: "Basic", links: {"tuf":"https://takeuforward.org/practice/dsa/pattern-18?category=patterns&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s01-pattern-19", title: "Pattern 19", kind: "problem", difficulty: null, tier: "Basic", links: {"tuf":"https://takeuforward.org/practice/dsa/pattern-19?category=patterns&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s01-pattern-20", title: "Pattern 20", kind: "problem", difficulty: null, tier: "Core", links: {"tuf":"https://takeuforward.org/practice/dsa/pattern-20?category=patterns&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s01-pattern-21", title: "Pattern 21", kind: "problem", difficulty: null, tier: "Core", links: {"tuf":"https://takeuforward.org/practice/dsa/pattern-21?category=patterns&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s01-pattern-22", title: "Pattern 22", kind: "problem", difficulty: null, tier: "Core", links: {"tuf":"https://takeuforward.org/practice/dsa/pattern-22?category=patterns&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
    {
      title: "Time Complexity",
      items: [
        { id: "s01-theory-with-examples", title: "Theory with examples", kind: "concept", difficulty: null, tier: null, links: {}, status: "ready" },
      ],
    },
    {
      title: "Standard Libraries & Collections",
      items: [
        { id: "s01-stl", title: "STL", kind: "concept", difficulty: null, tier: null, links: {}, status: "coming-soon", optional: {"note":"Not needed for Python","seeAlso":{"label":"Python Libraries Part 1","to":"/dsa/p/s01-python-libraries-part-1"}} },
        { id: "s01-java-collections", title: "Java Collections", kind: "concept", difficulty: null, tier: null, links: {}, status: "coming-soon", optional: {"note":"Not needed for Python","seeAlso":{"label":"Python Libraries Part 2","to":"/dsa/p/s01-python-libraries-part-2"}} },
        { id: "s01-python-libraries-part-1", title: "Python Libraries Part 1", kind: "concept", difficulty: null, tier: null, links: {}, status: "ready" },
        { id: "s01-python-libraries-part-2", title: "Python Libraries Part 2", kind: "concept", difficulty: null, tier: null, links: {}, status: "ready" },
      ],
    },
    {
      title: "Concept Basics",
      items: [
        { id: "s01-basic-maths", title: "Basic Maths", kind: "concept", difficulty: null, tier: null, links: {}, status: "ready" },
        { id: "s01-basic-arrays", title: "Basic Arrays", kind: "concept", difficulty: null, tier: null, links: {}, status: "ready" },
        { id: "s01-basic-hashing", title: "Basic Hashing", kind: "concept", difficulty: null, tier: null, links: {}, status: "ready" },
        { id: "s01-basic-string", title: "Basic String", kind: "concept", difficulty: null, tier: null, links: {}, status: "ready" },
      ],
    },
    {
      title: "Basic Maths",
      items: [
        { id: "s01-count-all-digits-of-a-number", title: "Count all Digits of a Number", kind: "problem", difficulty: "Easy", tier: "Basic", links: {"gfg":"https://www.geeksforgeeks.org/problems/count-total-digits-in-a-number/1","tuf":"https://takeuforward.org/practice/dsa/count-all-digits-of-a-number?category=basic-maths&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s01-count-number-of-odd-digits-in-a-number", title: "Count number of odd digits in a number", kind: "problem", difficulty: null, tier: "Basic", links: {"tuf":"https://takeuforward.org/practice/dsa/count-number-of-odd-digits-in-a-number?category=basic-maths&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s01-reverse-a-number", title: "Reverse a number", kind: "problem", difficulty: "Medium", tier: "Basic", links: {"leetcode":"https://leetcode.com/problems/reverse-integer/","tuf":"https://takeuforward.org/practice/dsa/reverse-a-number?category=basic-maths&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s01-palindrome-number", title: "Palindrome Number", kind: "problem", difficulty: "Easy", tier: "Basic", links: {"leetcode":"https://leetcode.com/problems/palindrome-number/","tuf":"https://takeuforward.org/practice/dsa/palindrome-number?category=basic-maths&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s01-return-the-largest-digit-in-a-number", title: "Return the Largest Digit in a Number", kind: "problem", difficulty: null, tier: "Basic", links: {"tuf":"https://takeuforward.org/practice/dsa/return-the-largest-digit-in-a-number?category=basic-maths&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s01-factorial-of-a-given-number", title: "Factorial of a given number", kind: "problem", difficulty: null, tier: "Basic", links: {"tuf":"https://takeuforward.org/practice/dsa/factorial-of-a-given-number-i?category=basic-maths&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s01-check-if-the-number-is-armstrong", title: "Check if the Number is Armstrong", kind: "problem", difficulty: "Easy", tier: "Basic", links: {"leetcode":"https://leetcode.com/problems/armstrong-number/","tuf":"https://takeuforward.org/practice/dsa/check-if-the-number-if-armstrong?category=basic-maths&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s01-check-for-perfect-number", title: "Check for Perfect Number", kind: "problem", difficulty: "Easy", tier: "Basic", links: {"gfg":"https://www.geeksforgeeks.org/problems/perfect-numbers3207/1","tuf":"https://takeuforward.org/practice/dsa/check-for-perfect-number?category=basic-maths&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s01-check-for-prime-number", title: "Check for Prime Number", kind: "problem", difficulty: "Easy", tier: "Basic", links: {"gfg":"https://www.geeksforgeeks.org/problems/prime-number2314/1","tuf":"https://takeuforward.org/practice/dsa/check-for-prime-number?category=basic-maths&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s01-count-of-prime-numbers-till-n", title: "Count of Prime Numbers till N", kind: "problem", difficulty: null, tier: "Basic", links: {"tuf":"https://takeuforward.org/practice/dsa/count-of-prime-numbers-till-n?category=basic-maths&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s01-gcd-of-two-numbers", title: "GCD of Two Numbers", kind: "problem", difficulty: null, tier: "Basic", links: {"gfg":"https://www.geeksforgeeks.org/problems/gcd-of-two-numbers3459/1","tuf":"https://takeuforward.org/practice/dsa/gcd-of-two-numbers?category=basic-maths&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s01-lcm-of-two-numbers", title: "LCM of two numbers", kind: "problem", difficulty: "Easy", tier: "Basic", links: {"gfg":"https://www.geeksforgeeks.org/problems/lcm-of-two-numbers/1","tuf":"https://takeuforward.org/practice/dsa/lcm-of-two-numbers?category=basic-maths&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s01-divisors-of-a-number", title: "Divisors of a Number", kind: "problem", difficulty: "Easy", tier: "Basic", links: {"gfg":"https://www.geeksforgeeks.org/problems/all-divisors-of-a-number/1","tuf":"https://takeuforward.org/practice/dsa/divisors-of-a-number?category=basic-maths&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
    {
      title: "Basic Arrays",
      items: [
        { id: "s01-sum-of-array-elements", title: "Sum of Array Elements", kind: "problem", difficulty: null, tier: "Basic", links: {"gfg":"https://www.geeksforgeeks.org/problems/sum-all-array-elements/1","tuf":"https://takeuforward.org/practice/dsa/sum-of-array-elements?category=basic-arrays&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s01-count-of-odd-numbers-in-array", title: "Count of odd numbers in Array", kind: "problem", difficulty: null, tier: "Basic", links: {"tuf":"https://takeuforward.org/practice/dsa/count-of-odd-numbers-in-array?category=basic-arrays&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s01-check-if-the-array-is-sorted-i", title: "Check if the Array is Sorted I", kind: "problem", difficulty: "Easy", tier: "Basic", links: {"gfg":"https://www.geeksforgeeks.org/problems/check-if-an-array-is-sorted0701/1","tuf":"https://takeuforward.org/practice/dsa/check-if-the-array-is-sorted-i?category=basic-arrays&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s01-reverse-an-array", title: "Reverse an array", kind: "problem", difficulty: "Easy", tier: "Basic", links: {"gfg":"https://www.geeksforgeeks.org/problems/reverse-an-array/1","tuf":"https://takeuforward.org/practice/dsa/reverse-an-array?category=basic-arrays&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
    {
      title: "Basic Hashing",
      items: [
        { id: "s01-highest-occurring-element-in-an-array", title: "Highest Occurring Element in an Array", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/frequency-of-the-most-frequent-element/","tuf":"https://takeuforward.org/practice/dsa/highest-occurring-element-in-an-array?category=basic-hashing&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s01-second-highest-occurring-element", title: "Second Highest Occurring Element", kind: "problem", difficulty: null, tier: "Basic", links: {"tuf":"https://takeuforward.org/practice/dsa/second-highest-occurring-element?category=basic-hashing&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s01-sum-of-highest-and-lowest-frequency", title: "Sum of Highest and Lowest Frequency", kind: "problem", difficulty: null, tier: "Basic", links: {"tuf":"https://takeuforward.org/practice/dsa/sum-of-highest-and-lowest-frequency?category=basic-hashing&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
    {
      title: "Basic Strings",
      items: [
        { id: "s01-reverse-a-string-ii", title: "Reverse a String II", kind: "problem", difficulty: null, tier: "Basic", links: {"gfg":"https://www.geeksforgeeks.org/problems/reverse-a-string/1","tuf":"https://takeuforward.org/practice/dsa/reverse-a-string-ii?category=basic-strings&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s01-palindrome-check", title: "Palindrome Check", kind: "problem", difficulty: null, tier: "Core", links: {"gfg":"https://www.geeksforgeeks.org/problems/check-palindrome--141628/1","tuf":"https://takeuforward.org/practice/dsa/palindrome-check?category=basic-strings&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s01-largest-odd-number-in-a-string", title: "Largest Odd Number in a String", kind: "problem", difficulty: "Easy", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/largest-odd-number-in-string/","tuf":"https://takeuforward.org/practice/dsa/largest-odd-number-in-a-string?category=basic-strings&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s01-longest-common-prefix", title: "Longest Common Prefix", kind: "problem", difficulty: "Easy", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/longest-common-prefix/","tuf":"https://takeuforward.org/practice/dsa/longest-common-prefix?category=basic-strings&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s01-isomorphic-strings", title: "Isomorphic Strings", kind: "problem", difficulty: "Easy", tier: "Basic", links: {"leetcode":"https://leetcode.com/problems/isomorphic-strings/","tuf":"https://takeuforward.org/practice/dsa/isomorphic-string?category=basic-strings&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s01-rotate-string", title: "Rotate String", kind: "problem", difficulty: "Easy", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/rotate-string/","tuf":"https://takeuforward.org/practice/dsa/rotate-string?category=basic-strings&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s01-valid-anagram", title: "Valid Anagram", kind: "problem", difficulty: "Easy", tier: "Basic", links: {"leetcode":"https://leetcode.com/problems/valid-anagram/","tuf":"https://takeuforward.org/practice/dsa/valid-anagram?category=basic-strings&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s01-sort-characters-by-frequency", title: "Sort Characters by Frequency", kind: "problem", difficulty: "Medium", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/sort-characters-by-frequency/","tuf":"https://takeuforward.org/practice/dsa/sort-characters-by-frequency?category=basic-strings&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
    {
      title: "Basic Recursion",
      items: [
        { id: "s01-recursion-theory", title: "Recursion Theory", kind: "concept", difficulty: null, tier: null, links: {}, status: "ready" },
        { id: "s01-recursion-concepts-with-parameters", title: "Recursion Concepts with Parameters", kind: "concept", difficulty: null, tier: null, links: {}, status: "ready" },
        { id: "s01-sum-of-first-n-numbers", title: "Sum of First N Numbers", kind: "problem", difficulty: "Easy", tier: "Basic", links: {"gfg":"https://www.geeksforgeeks.org/problems/recursively-sum-n-numbers/1","tuf":"https://takeuforward.org/practice/dsa/sum-of-first-n-numbers?category=basic-recursion&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s01-factorial-of-a-given-number-basic-recursion", title: "Factorial of a Given Number", kind: "problem", difficulty: null, tier: "Basic", links: {"tuf":"https://takeuforward.org/practice/dsa/factorial-of-a-given-number-ii?category=basic-recursion&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s01-sum-of-array-elements-ii", title: "Sum of Array Elements II", kind: "problem", difficulty: null, tier: "Basic", links: {"tuf":"https://takeuforward.org/practice/dsa/sum-of-array-elements-ii?category=basic-recursion&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s01-reverse-a-string-i", title: "Reverse a String I", kind: "problem", difficulty: null, tier: "Basic", links: {"tuf":"https://takeuforward.org/practice/dsa/reverse-a-string-i?category=basic-recursion&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s01-check-if-string-is-palindrome-or-not", title: "Check if String is Palindrome or Not", kind: "problem", difficulty: "Easy", tier: "Basic", links: {"leetcode":"https://leetcode.com/problems/valid-palindrome/","tuf":"https://takeuforward.org/practice/dsa/check-if-string-is-palindrome-or-not-?category=basic-recursion&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s01-check-if-a-number-is-prime-or-not", title: "Check if a Number is Prime or Not", kind: "problem", difficulty: null, tier: "Basic", links: {"tuf":"https://takeuforward.org/practice/dsa/check-if-a-number-is-prime-or-not?category=basic-recursion&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s01-reverse-an-array-2", title: "Reverse an array 2", kind: "problem", difficulty: null, tier: "Core", links: {"tuf":"https://takeuforward.org/practice/dsa/reverse-an-array-ii?category=basic-recursion&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s01-check-if-the-array-is-sorted-ii", title: "Check if the Array is Sorted II", kind: "problem", difficulty: "Easy", tier: "Basic", links: {"leetcode":"https://leetcode.com/problems/check-if-array-is-sorted-and-rotated/","tuf":"https://takeuforward.org/practice/dsa/check-if-the-array-is-sorted-ii?category=basic-recursion&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s01-sum-of-digits-in-a-given-number", title: "Sum of Digits in a Given Number", kind: "problem", difficulty: "Easy", tier: "Basic", links: {"gfg":"https://www.geeksforgeeks.org/problems/sum-of-digits1742/1","tuf":"https://takeuforward.org/practice/dsa/sum-of-digits-in-a-given-number?category=basic-recursion&source=strivers-a2z-dsa-sheet"}, status: "ready" },
        { id: "s01-fibonacci-number", title: "Fibonacci Number", kind: "problem", difficulty: "Easy", tier: "Core", links: {"leetcode":"https://leetcode.com/problems/fibonacci-number/","tuf":"https://takeuforward.org/practice/dsa/fibonacci-number?category=basic-recursion&source=strivers-a2z-dsa-sheet"}, status: "ready" },
      ],
    },
  ],
};

export default step;
