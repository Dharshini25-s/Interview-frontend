import React, { useState } from 'react';
import {
  ArrowLeft, Check, X, ChevronRight, Play, Trophy, Terminal,
  Layers, Type, Link2, Hash, ListChecks, Search, TrendingUp,
  Target, GitBranch, Sigma, ArrowUpDown, SearchCode, Share2, Code2
} from 'lucide-react';

const questions = {
    Arrays: {
        Easy: [
            { q: "What is the time complexity of accessing an element in an array?", options: ["O(1)", "O(n)", "O(log n)", "O(n²)"], answer: "A" },
            { q: "Which index does an array start from in Java?", options: ["0", "1", "2", "-1"], answer: "A" },
            { q: "What is the size of an array once declared in Java?", options: ["Fixed", "Dynamic", "Depends on JVM", "Can be changed"], answer: "A" },
            { q: "Which method adds element at end of ArrayList?", options: ["add()", "push()", "insert()", "append()"], answer: "A" },
            { q: "What is time complexity of linear search?", options: ["O(n)", "O(1)", "O(log n)", "O(n²)"], answer: "A" },
        ],
        Medium: [
            { q: "What is the time complexity of inserting at beginning of array?", options: ["O(n)", "O(1)", "O(log n)", "O(n²)"], answer: "A" },
            { q: "Two Sum problem uses which approach?", options: ["HashMap", "Sorting", "Stack", "Queue"], answer: "A" },
            { q: "What is a subarray?", options: ["Contiguous part of array", "Reversed array", "Sorted array", "2D array"], answer: "A" },
            { q: "Which algorithm finds maximum subarray sum?", options: ["Kadane's Algorithm", "Binary Search", "Merge Sort", "BFS"], answer: "A" },
            { q: "What is time complexity of bubble sort?", options: ["O(n²)", "O(n)", "O(log n)", "O(n log n)"], answer: "A" },
        ],
        Hard: [
            { q: "What is time complexity of merge sort?", options: ["O(n log n)", "O(n²)", "O(n)", "O(log n)"], answer: "A" },
            { q: "Trapping rain water problem uses which approach?", options: ["Two Pointers", "Binary Search", "Stack only", "Queue only"], answer: "A" },
            { q: "What is Dutch National Flag algorithm used for?", options: ["Sort 0s 1s 2s", "Find duplicates", "Reverse array", "Find maximum"], answer: "A" },
            { q: "What is time complexity of quick sort worst case?", options: ["O(n²)", "O(n log n)", "O(n)", "O(log n)"], answer: "A" },
            { q: "Which technique is used in sliding window problems?", options: ["Two Pointers", "Recursion", "Stack", "Queue"], answer: "A" },
        ]
    },
    Strings: {
    Easy: [
        { q: "Which method returns the length of a String in Java?", options: ["length()", "size()", "count()", "len()"], answer: "A" },
        { q: "Strings in Java are?", options: ["Immutable", "Mutable", "Resizable", "Dynamic"], answer: "A" },
        { q: "Which method compares two strings?", options: ["equals()", "compare()", "===", "match()"], answer: "A" },
        { q: "Which method converts a string to lowercase?", options: ["toLowerCase()", "lower()", "toSmall()", "convertLower()"], answer: "A" },
        { q: "Which method checks whether a string contains another string?", options: ["contains()", "find()", "search()", "exists()"], answer: "A" }
    ],
    Medium: [
        { q: "Which algorithm is commonly used for pattern matching?", options: ["KMP Algorithm", "Bubble Sort", "DFS", "Heap Sort"], answer: "A" },
        { q: "What is the time complexity of reversing a string?", options: ["O(n)", "O(1)", "O(log n)", "O(n²)"], answer: "A" },
        { q: "Which technique is commonly used to check if a string is a palindrome?", options: ["Two Pointers", "Binary Search", "Heap", "Queue"], answer: "A" },
        { q: "What does StringBuilder improve?", options: ["Efficient string modification", "Sorting", "Searching", "Hashing"], answer: "A" },
        { q: "Longest Common Prefix is commonly solved using?", options: ["String Traversal", "BFS", "DFS", "Heap"], answer: "A" }
    ],
    Hard: [
        { q: "Which algorithm solves multiple pattern matching efficiently?", options: ["Aho-Corasick", "Merge Sort", "Dijkstra", "Quick Sort"], answer: "A" },
        { q: "Rabin-Karp algorithm uses?", options: ["Hashing", "Stack", "Queue", "Recursion"], answer: "A" },
        { q: "KMP algorithm improves searching by using?", options: ["LPS Array", "Heap", "Queue", "Trie"], answer: "A" },
        { q: "Minimum Window Substring is commonly solved using?", options: ["Sliding Window", "Binary Search", "Greedy", "Stack"], answer: "A" },
        { q: "Longest Palindromic Substring can be solved using?", options: ["Expand Around Center", "Heap", "DFS", "Selection Sort"], answer: "A" }
    ]
},
"Linked List": {
    Easy: [
        { q: "A linked list is a collection of?", options: ["Nodes", "Arrays", "Stacks", "Queues"], answer: "A" },
        { q: "The first node of a linked list is called?", options: ["Head", "Tail", "Root", "Leaf"], answer: "A" },
        { q: "The last node of a singly linked list points to?", options: ["null", "Head", "Previous node", "Itself"], answer: "A" },
        { q: "Insertion at the beginning of a linked list takes?", options: ["O(1)", "O(n)", "O(log n)", "O(n²)"], answer: "A" },
        { q: "Searching in an unsorted linked list takes?", options: ["O(n)", "O(1)", "O(log n)", "O(n²)"], answer: "A" }
    ],
    Medium: [
        { q: "Which technique is used to detect a cycle in a linked list?", options: ["Slow and Fast Pointer", "Binary Search", "Heap", "Queue"], answer: "A" },
        { q: "Finding the middle node of a linked list uses?", options: ["Slow and Fast Pointer", "Stack", "Queue", "HashMap"], answer: "A" },
        { q: "Reversing a linked list has time complexity?", options: ["O(n)", "O(log n)", "O(1)", "O(n²)"], answer: "A" },
        { q: "Merging two sorted linked lists takes?", options: ["O(m+n)", "O(m*n)", "O(n²)", "O(log n)"], answer: "A" },
        { q: "A doubly linked list contains?", options: ["Next and Previous pointers", "Only Next pointer", "Only Previous pointer", "No pointers"], answer: "A" }
    ],
    Hard: [
        { q: "Copy Linked List with Random Pointer commonly uses?", options: ["HashMap", "Queue", "Stack", "Binary Search"], answer: "A" },
        { q: "Intersection of two linked lists is commonly solved using?", options: ["Two Pointers", "Heap", "Queue", "DFS"], answer: "A" },
        { q: "Flattening a multilevel linked list commonly uses?", options: ["DFS / Stack", "Binary Search", "Heap", "Greedy"], answer: "A" },
        { q: "LRU Cache is implemented using?", options: ["HashMap + Doubly Linked List", "Stack", "Queue", "Array"], answer: "A" },
        { q: "Skip List average search complexity is?", options: ["O(log n)", "O(n)", "O(1)", "O(n²)"], answer: "A" }
    ]
},
Hashing: {
    Easy: [
        { q: "Which data structure provides average O(1) lookup?", options: ["HashMap", "Stack", "Queue", "Linked List"], answer: "A" },
        { q: "A HashMap stores data as?", options: ["Key-Value pairs", "Only Keys", "Only Values", "Arrays"], answer: "A" },
        { q: "Which method checks if a key exists in Java HashMap?", options: ["containsKey()", "contains()", "exists()", "findKey()"], answer: "A" },
        { q: "HashSet is mainly used to?", options: ["Store unique elements", "Store duplicate elements", "Sort elements", "Reverse elements"], answer: "A" },
        { q: "Average insertion time in HashMap is?", options: ["O(1)", "O(n)", "O(log n)", "O(n²)"], answer: "A" }
    ],
    Medium: [
        { q: "Two Sum problem is commonly solved using?", options: ["HashMap", "Heap", "Stack", "Queue"], answer: "A" },
        { q: "Finding duplicates efficiently uses?", options: ["HashSet", "Queue", "Stack", "Binary Search"], answer: "A" },
        { q: "Longest Consecutive Sequence is commonly solved using?", options: ["HashSet", "Heap", "Trie", "DFS"], answer: "A" },
        { q: "Group Anagrams problem mainly uses?", options: ["HashMap", "Stack", "Queue", "Linked List"], answer: "A" },
        { q: "Frequency counting is best implemented using?", options: ["HashMap", "Heap", "Graph", "Trie"], answer: "A" }
    ],
    Hard: [
        { q: "LRU Cache combines HashMap with?", options: ["Doubly Linked List", "Queue", "Stack", "Tree"], answer: "A" },
        { q: "Rabin-Karp algorithm uses?", options: ["Hashing", "DFS", "Heap", "Greedy"], answer: "A" },
        { q: "Rolling Hash is mainly used for?", options: ["String Matching", "Sorting", "Searching Arrays", "Graphs"], answer: "A" },
        { q: "Subarray Sum Equals K is efficiently solved using?", options: ["Prefix Sum + HashMap", "Heap", "Binary Search", "DFS"], answer: "A" },
        { q: "Longest Substring Without Repeating Characters uses?", options: ["Sliding Window + HashMap", "Heap", "Queue", "Greedy"], answer: "A" }
    ]
},
"Stack and Queue": {
    Easy: [
        { q: "Stack follows which principle?", options: ["LIFO", "FIFO", "LILO", "FILO"], answer: "A" },
        { q: "Queue follows which principle?", options: ["FIFO", "LIFO", "LILO", "FILO"], answer: "A" },
        { q: "Which operation adds to stack?", options: ["push()", "enqueue()", "add()", "insert()"], answer: "A" },
        { q: "Which operation removes from queue?", options: ["dequeue()", "pop()", "remove()", "delete()"], answer: "A" },
        { q: "Stack overflow occurs when?", options: ["Stack is full", "Stack is empty", "Queue is full", "Queue is empty"], answer: "A" }
    ],
    Medium: [
        { q: "Balanced parentheses problem uses?", options: ["Stack", "Queue", "Array", "Linked List"], answer: "A" },
        { q: "Which data structure is used for function calls?", options: ["Stack", "Queue", "Heap", "Array"], answer: "A" },
        { q: "Circular queue solves?", options: ["Memory wastage in queue", "Stack overflow", "Tree traversal", "Graph problem"], answer: "A" },
        { q: "Priority queue is implemented using?", options: ["Heap", "Stack", "Array only", "Linked List only"], answer: "A" },
        { q: "Deque supports insertion from?", options: ["Both ends", "Front only", "Rear only", "Middle only"], answer: "A" }
    ],
    Hard: [
        { q: "LRU cache uses which data structures?", options: ["HashMap + LinkedList", "Stack only", "Queue only", "Array only"], answer: "A" },
        { q: "Monotonic stack is used for?", options: ["Next greater element", "Sorting", "BFS", "DFS"], answer: "A" },
        { q: "Min stack supports getMin() in?", options: ["O(1)", "O(n)", "O(log n)", "O(n²)"], answer: "A" },
        { q: "Stock span problem uses?", options: ["Stack", "Queue", "Array only", "DP only"], answer: "A" },
        { q: "Sliding window maximum uses?", options: ["Deque", "Stack", "Queue", "Array"], answer: "A" }
    ]
},
"Binary Search": {
    Easy: [
        { q: "Binary Search works only on?", options: ["Sorted Array", "Unsorted Array", "Linked List", "Tree"], answer: "A" },
        { q: "Average time complexity of Binary Search is?", options: ["O(log n)", "O(n)", "O(1)", "O(n²)"], answer: "A" },
        { q: "Binary Search repeatedly divides the search space into?", options: ["Two halves", "Three parts", "Four parts", "Equal blocks"], answer: "A" },
        { q: "Worst-case time complexity of Binary Search is?", options: ["O(log n)", "O(n)", "O(n log n)", "O(1)"], answer: "A" },
        { q: "Middle index is commonly calculated as?", options: ["low + (high - low) / 2", "(low + high) * 2", "high / low", "(high - low) * 2"], answer: "A" }
    ],
    Medium: [
        { q: "Search in Rotated Sorted Array uses?", options: ["Modified Binary Search", "DFS", "Heap", "Stack"], answer: "A" },
        { q: "Find First and Last Position of Element uses?", options: ["Binary Search", "Bubble Sort", "DFS", "Queue"], answer: "A" },
        { q: "Finding Peak Element is commonly solved using?", options: ["Binary Search", "Heap", "Trie", "HashMap"], answer: "A" },
        { q: "Square Root of a number efficiently uses?", options: ["Binary Search", "BFS", "Recursion", "Stack"], answer: "A" },
        { q: "Binary Search on Answer is useful when?", options: ["Searching the optimal value", "Sorting arrays", "Traversing graphs", "Reversing strings"], answer: "A" }
    ],
    Hard: [
        { q: "Allocate Minimum Pages problem uses?", options: ["Binary Search on Answer", "Greedy Only", "DFS", "Heap"], answer: "A" },
        { q: "Aggressive Cows problem is solved using?", options: ["Binary Search on Answer", "Stack", "Queue", "Graph"], answer: "A" },
        { q: "Median of Two Sorted Arrays has optimal complexity?", options: ["O(log(min(n,m)))", "O(n)", "O(n log n)", "O(n²)"], answer: "A" },
        { q: "Koko Eating Bananas uses?", options: ["Binary Search on Answer", "DP", "Greedy", "Trie"], answer: "A" },
        { q: "Capacity To Ship Packages Within D Days uses?", options: ["Binary Search on Answer", "Stack", "Heap", "Graph"], answer: "A" }
    ]
},
Heap: {
    Easy: [
        { q: "A Heap is a?", options: ["Complete Binary Tree", "Balanced BST", "Graph", "Linked List"], answer: "A" },
        { q: "In a Max Heap, the root node contains?", options: ["Largest element", "Smallest element", "Middle element", "Random element"], answer: "A" },
        { q: "In a Min Heap, the root node contains?", options: ["Smallest element", "Largest element", "Middle element", "Last element"], answer: "A" },
        { q: "Priority Queue is commonly implemented using?", options: ["Heap", "Stack", "Queue", "Linked List"], answer: "A" },
        { q: "Insertion into a Heap takes?", options: ["O(log n)", "O(n)", "O(1)", "O(n²)"], answer: "A" }
    ],
    Medium: [
        { q: "Deleting the root from a Heap takes?", options: ["O(log n)", "O(1)", "O(n)", "O(n²)"], answer: "A" },
        { q: "Heap Sort time complexity is?", options: ["O(n log n)", "O(n²)", "O(log n)", "O(n)"], answer: "A" },
        { q: "Finding the Kth Largest Element efficiently uses?", options: ["Min Heap", "Queue", "Stack", "Trie"], answer: "A" },
        { q: "Merge K Sorted Lists is commonly solved using?", options: ["Min Heap", "Binary Search", "DFS", "HashMap"], answer: "A" },
        { q: "Top K Frequent Elements uses?", options: ["Heap", "Queue", "Linked List", "Graph"], answer: "A" }
    ],
    Hard: [
        { q: "Median Finder data structure commonly uses?", options: ["Two Heaps", "Stack", "Trie", "DFS"], answer: "A" },
        { q: "Nearly Sorted Array can be sorted using?", options: ["Min Heap", "Bubble Sort", "Selection Sort", "DFS"], answer: "A" },
        { q: "Connect N Ropes with Minimum Cost uses?", options: ["Min Heap", "Queue", "Stack", "Binary Search"], answer: "A" },
        { q: "Build Heap from an array takes?", options: ["O(n)", "O(n log n)", "O(log n)", "O(n²)"], answer: "A" },
        { q: "Which traversal guarantees sorted order in a Heap?", options: ["None of the above", "Inorder", "Preorder", "Postorder"], answer: "A" }
    ]
},
Greedy: {
    Easy: [
        { q: "A Greedy algorithm makes decisions based on?", options: ["Locally optimal choice", "Recursion", "Dynamic Programming", "Backtracking"], answer: "A" },
        { q: "Which problem is solved optimally using Greedy?", options: ["Activity Selection", "Longest Common Subsequence", "Matrix Chain Multiplication", "Edit Distance"], answer: "A" },
        { q: "Fractional Knapsack uses?", options: ["Greedy", "DFS", "BFS", "Binary Search"], answer: "A" },
        { q: "Greedy algorithms always guarantee?", options: ["Optimal solution for specific problems", "Optimal solution for every problem", "Worst-case solution", "Random solution"], answer: "A" },
        { q: "Which of these is NOT generally solved using Greedy?", options: ["0/1 Knapsack", "Activity Selection", "Huffman Coding", "Fractional Knapsack"], answer: "A" }
    ],
    Medium: [
        { q: "Huffman Coding is based on?", options: ["Greedy", "Dynamic Programming", "Recursion", "Backtracking"], answer: "A" },
        { q: "Job Sequencing with Deadlines uses?", options: ["Greedy", "Binary Search", "Trie", "Stack"], answer: "A" },
        { q: "Minimum Number of Platforms problem commonly uses?", options: ["Sorting + Greedy", "DFS", "Heap Only", "Graph"], answer: "A" },
        { q: "Gas Station problem is commonly solved using?", options: ["Greedy", "DP", "Heap", "Queue"], answer: "A" },
        { q: "Candy Distribution problem uses?", options: ["Greedy", "Trie", "Backtracking", "Graph"], answer: "A" }
    ],
    Hard: [
        { q: "Minimum Cost to Connect Ropes is solved using?", options: ["Greedy + Min Heap", "DFS", "Binary Search", "Stack"], answer: "A" },
        { q: "Jump Game II is optimally solved using?", options: ["Greedy", "Backtracking", "Trie", "Queue"], answer: "A" },
        { q: "Partition Labels problem uses?", options: ["Greedy", "Heap", "Graph", "Binary Search"], answer: "A" },
        { q: "Remove K Digits problem mainly uses?", options: ["Greedy + Monotonic Stack", "DP", "Trie", "Recursion"], answer: "A" },
        { q: "Maximum Units on a Truck problem uses?", options: ["Greedy", "DFS", "Heap", "Union Find"], answer: "A" }
    ]
},
    Trees: {
        Easy: [
            { q: "What is the root of a tree?", options: ["Topmost node", "Bottom node", "Leaf node", "Middle node"], answer: "A" },
            { q: "What is a leaf node?", options: ["Node with no children", "Node with two children", "Root node", "Parent node"], answer: "A" },
            { q: "What is height of a single node tree?", options: ["0", "1", "2", "-1"], answer: "A" },
            { q: "Which traversal visits root first?", options: ["Preorder", "Inorder", "Postorder", "Level order"], answer: "A" },
            { q: "What is a Binary Tree?", options: ["Each node has max 2 children", "Each node has exactly 2 children", "Sorted tree", "Balanced tree"], answer: "A" }
        ],
        Medium: [
            { q: "Inorder traversal of BST gives?", options: ["Sorted output", "Reverse sorted", "Random order", "Level order"], answer: "A" },
            { q: "What is time complexity of BST search?", options: ["O(log n)", "O(n)", "O(1)", "O(n²)"], answer: "A" },
            { q: "Which data structure is used for BFS?", options: ["Queue", "Stack", "Array", "Linked List"], answer: "A" },
            { q: "Which data structure is used for DFS?", options: ["Stack", "Queue", "Array", "Heap"], answer: "A" },
            { q: "What is a complete binary tree?", options: ["All levels filled except last", "All nodes have 2 children", "Sorted tree", "Balanced tree"], answer: "A" }
        ],
        Hard: [
            { q: "What is time complexity of finding LCA in BST?", options: ["O(log n)", "O(n)", "O(1)", "O(n²)"], answer: "A" },
            { q: "AVL tree maintains what property?", options: ["Balance factor -1 0 1", "All nodes equal", "Sorted order", "Complete tree"], answer: "A" },
            { q: "What is a Red-Black tree?", options: ["Self balancing BST", "Complete binary tree", "Heap tree", "Trie"], answer: "A" },
            { q: "Morris traversal uses?", options: ["O(1) space", "O(n) space", "O(log n) space", "Stack"], answer: "A" },
            { q: "Diameter of tree means?", options: ["Longest path between nodes", "Height of tree", "Number of nodes", "Number of leaves"], answer: "A" }
        ]
    },
    "Dynamic Programming": {
        Easy: [
            { q: "What is memoization?", options: ["Storing results of subproblems", "Sorting array", "Searching element", "Tree traversal"], answer: "A" },
            { q: "Fibonacci using DP has time complexity?", options: ["O(n)", "O(n²)", "O(2^n)", "O(log n)"], answer: "A" },
            { q: "What is tabulation in DP?", options: ["Bottom up approach", "Top down approach", "Recursion", "Greedy"], answer: "A" },
            { q: "DP is used when problem has?", options: ["Overlapping subproblems", "Unique subproblems", "No subproblems", "Simple solution"], answer: "A" },
            { q: "Longest Common Subsequence is a?", options: ["DP problem", "Greedy problem", "Graph problem", "Tree problem"], answer: "A" }
        ],
        Medium: [
            { q: "0/1 Knapsack problem time complexity?", options: ["O(nW)", "O(n²)", "O(n)", "O(2^n)"], answer: "A" },
            { q: "Coin change problem uses?", options: ["DP", "Greedy always", "BFS", "DFS"], answer: "A" },
            { q: "LCS of 'ABC' and 'AC' is?", options: ["2", "1", "3", "0"], answer: "A" },
            { q: "Edit distance problem finds?", options: ["Min operations to convert string", "Max common chars", "Longest substring", "Shortest path"], answer: "A" },
            { q: "Matrix chain multiplication is?", options: ["DP problem", "Greedy problem", "Graph problem", "Sorting problem"], answer: "A" }
        ],
        Hard: [
            { q: "Longest Increasing Subsequence time complexity?", options: ["O(n log n)", "O(n²)", "O(n)", "O(2^n)"], answer: "A" },
            { q: "Egg drop problem is solved using?", options: ["DP", "Binary Search only", "Greedy", "BFS"], answer: "A" },
            { q: "Palindrome partitioning uses?", options: ["DP", "Two pointers only", "Stack", "Queue"], answer: "A" },
            { q: "Word break problem uses?", options: ["DP with HashMap", "Greedy", "BFS only", "DFS only"], answer: "A" },
            { q: "Burst balloons problem time complexity?", options: ["O(n³)", "O(n²)", "O(n)", "O(2^n)"], answer: "A" }
        ]
    },
    Sorting: {
        Easy: [
            { q: "Which sort is stable?", options: ["Merge Sort", "Quick Sort", "Heap Sort", "Selection Sort"], answer: "A" },
            { q: "Best case of bubble sort?", options: ["O(n)", "O(n²)", "O(log n)", "O(n log n)"], answer: "A" },
            { q: "Selection sort time complexity?", options: ["O(n²)", "O(n)", "O(log n)", "O(n log n)"], answer: "A" },
            { q: "Which sort uses divide and conquer?", options: ["Merge Sort", "Bubble Sort", "Selection Sort", "Insertion Sort"], answer: "A" },
            { q: "Insertion sort is best for?", options: ["Nearly sorted array", "Random array", "Reverse sorted", "Large arrays"], answer: "A" }
        ],
        Medium: [
            { q: "Quick sort average time complexity?", options: ["O(n log n)", "O(n²)", "O(n)", "O(log n)"], answer: "A" },
            { q: "Heap sort space complexity?", options: ["O(1)", "O(n)", "O(log n)", "O(n²)"], answer: "A" },
            { q: "Counting sort works best when?", options: ["Range of elements is small", "Elements are large", "Array is sorted", "Array is random"], answer: "A" },
            { q: "Which sort is not comparison based?", options: ["Radix Sort", "Quick Sort", "Merge Sort", "Heap Sort"], answer: "A" },
            { q: "Merge sort space complexity?", options: ["O(n)", "O(1)", "O(log n)", "O(n²)"], answer: "A" }
        ],
        Hard: [
            { q: "Introsort combines which algorithms?", options: ["Quick+Heap+Insertion", "Merge+Quick", "Bubble+Merge", "Heap+Merge"], answer: "A" },
            { q: "Tim sort is used in?", options: ["Python and Java", "C only", "JavaScript only", "C++ only"], answer: "A" },
            { q: "External sorting is used when?", options: ["Data doesn't fit in memory", "Data is sorted", "Data is small", "Data is random"], answer: "A" },
            { q: "Shell sort is improvement of?", options: ["Insertion Sort", "Bubble Sort", "Selection Sort", "Merge Sort"], answer: "A" },
            { q: "Radix sort time complexity?", options: ["O(nk)", "O(n²)", "O(n log n)", "O(n)"], answer: "A" }
        ]
    },
    Searching: {
        Easy: [
            { q: "Linear search time complexity?", options: ["O(n)", "O(1)", "O(log n)", "O(n²)"], answer: "A" },
            { q: "Binary search requires array to be?", options: ["Sorted", "Unsorted", "Random", "Reversed"], answer: "A" },
            { q: "Binary search time complexity?", options: ["O(log n)", "O(n)", "O(1)", "O(n²)"], answer: "A" },
            { q: "Which search is better for unsorted array?", options: ["Linear Search", "Binary Search", "Jump Search", "Exponential Search"], answer: "A" },
            { q: "Best case of linear search?", options: ["O(1)", "O(n)", "O(log n)", "O(n²)"], answer: "A" }
        ],
        Medium: [
            { q: "Jump search time complexity?", options: ["O(√n)", "O(n)", "O(log n)", "O(n²)"], answer: "A" },
            { q: "Interpolation search works best for?", options: ["Uniformly distributed data", "Random data", "Sorted data only", "Large data"], answer: "A" },
            { q: "Exponential search time complexity?", options: ["O(log n)", "O(n)", "O(√n)", "O(n²)"], answer: "A" },
            { q: "Ternary search divides array into?", options: ["3 parts", "2 parts", "4 parts", "n parts"], answer: "A" },
            { q: "Binary search can be applied on?", options: ["Sorted array", "Any array", "Linked list only", "Tree only"], answer: "A" }
        ],
        Hard: [
            { q: "Fibonacci search time complexity?", options: ["O(log n)", "O(n)", "O(√n)", "O(n²)"], answer: "A" },
            { q: "Which search is used in databases?", options: ["B-tree search", "Linear search", "Binary search", "Jump search"], answer: "A" },
            { q: "Sublinear search achieves?", options: ["Less than O(n)", "O(n)", "O(n²)", "O(log n)"], answer: "A" },
            { q: "Search in rotated sorted array uses?", options: ["Modified Binary Search", "Linear Search", "Jump Search", "DFS"], answer: "A" },
            { q: "Finding peak element uses?", options: ["Binary Search", "Linear Search", "DFS", "BFS"], answer: "A" }
        ]
    },
    Graphs: {
        Easy: [
            { q: "BFS uses which data structure?", options: ["Queue", "Stack", "Array", "Heap"], answer: "A" },
            { q: "DFS uses which data structure?", options: ["Stack", "Queue", "Array", "Heap"], answer: "A" },
            { q: "What is an undirected graph?", options: ["Edges have no direction", "Edges have direction", "Weighted graph", "Tree graph"], answer: "A" },
            { q: "What is adjacency matrix?", options: ["2D array representing graph", "List of edges", "Tree structure", "Queue of nodes"], answer: "A" },
            { q: "What is a connected graph?", options: ["Path exists between all nodes", "No edges", "Tree only", "Directed only"], answer: "A" }
        ],
        Medium: [
            { q: "Dijkstra's algorithm finds?", options: ["Shortest path", "Minimum spanning tree", "Topological order", "Connected components"], answer: "A" },
            { q: "Topological sort applies to?", options: ["Directed Acyclic Graph", "Undirected graph", "Weighted graph", "Complete graph"], answer: "A" },
            { q: "Kruskal's algorithm finds?", options: ["Minimum spanning tree", "Shortest path", "Topological order", "BFS order"], answer: "A" },
            { q: "Cycle detection in directed graph uses?", options: ["DFS with visited array", "BFS only", "Dijkstra", "Floyd Warshall"], answer: "A" },
            { q: "BFS time complexity?", options: ["O(V+E)", "O(V²)", "O(E²)", "O(V log V)"], answer: "A" }
        ],
        Hard: [
            { q: "Bellman Ford detects?", options: ["Negative cycles", "Positive cycles", "MST", "Topological order"], answer: "A" },
            { q: "Floyd Warshall finds?", options: ["All pairs shortest path", "Single source shortest path", "MST", "Topological order"], answer: "A" },
            { q: "Tarjan's algorithm finds?", options: ["Strongly connected components", "MST", "Shortest path", "Topological order"], answer: "A" },
            { q: "A* algorithm uses?", options: ["Heuristic function", "No heuristic", "Random selection", "Greedy only"], answer: "A" },
            { q: "Network flow problem uses?", options: ["Ford-Fulkerson", "Dijkstra", "BFS only", "DFS only"], answer: "A" }
        ]
    }
};

const TOPIC_ICONS = {
  "Arrays": Layers,
  "Strings": Type,
  "Linked List": Link2,
  "Hashing": Hash,
  "Stack and Queue": ListChecks,
  "Binary Search": Search,
  "Heap": TrendingUp,
  "Greedy": Target,
  "Trees": GitBranch,
  "Dynamic Programming": Sigma,
  "Sorting": ArrowUpDown,
  "Searching": SearchCode,
  "Graphs": Share2,
};

const LEVELS = ["Easy", "Medium", "Hard"];
const LEVEL_META = {
  Easy:   { color: "#34aed3", glow: "rgba(52,211,153,0.45)",  label: "EASY" },
  Medium: { color: "#73bee4", glow: "rgba(251,191,36,0.45)",  label: "MED"  },
  Hard:   { color: "#71edfb9a", glow: "rgba(37, 124, 153, 0.45)", label: "HARD" },
};

function Quiz() {
    const [topic, setTopic] = useState('');
    const [difficulty, setDifficulty] = useState('Easy');
    const [currentQuestion, setCurrentQuestion] = useState(null);
    const [usedIndexes, setUsedIndexes] = useState([]);
    const [userAnswer, setUserAnswer] = useState('');
    const [result, setResult] = useState('');
    const [score, setScore] = useState(0);
    const [questionCount, setQuestionCount] = useState(0);
    const [started, setStarted] = useState(false);
    const [quizFinished, setQuizFinished] = useState(false);
    const [levelChange, setLevelChange] = useState(null); // 'up' | 'down' | null

    const getRandomQuestion = (diff) => {
        const topicQuestions = questions[topic][diff];
        const available = topicQuestions
            .map((q, i) => i)
            .filter(i => !usedIndexes.includes(`${diff}-${i}`));

        if(available.length === 0) {
            setUsedIndexes([]);
            return topicQuestions[0];
        }

        const randomIndex = available[Math.floor(Math.random() * available.length)];
        setUsedIndexes(prev => [...prev, `${diff}-${randomIndex}`]);
        return topicQuestions[randomIndex];
    }

    const startQuiz = () => {
    setStarted(true);
    setScore(0);
    setQuestionCount(0);
    setUsedIndexes([]);
    setDifficulty("Easy");
    setLevelChange(null);

    // Load first question immediately
    const firstQuestion = questions[topic]["Easy"][0];

    setCurrentQuestion(firstQuestion);
    setUsedIndexes(["Easy-0"]);
    setQuestionCount(1);
    setUserAnswer("");
    setResult("");
}
    const loadQuestion = (diff) => {
        setUserAnswer('');
        setResult('');
        const q = getRandomQuestion(diff);
        setCurrentQuestion(q);
        setQuestionCount(prev => prev + 1);
    }

    const handleAnswer = (selected, index) => {
    if (userAnswer) return;

    setUserAnswer(selected);

    const letter = ["A", "B", "C", "D"][index];

    if (letter === currentQuestion.answer) {
        setResult("correct");
        setScore(prev => prev + 1);

        if (difficulty === "Easy") {
            setLevelChange("up");
        } else if (difficulty === "Medium") {
            setLevelChange("up");
        } else {
            setLevelChange(null);
        }

    } else {

        setResult("wrong");

        if (difficulty === "Hard") {
            setLevelChange("down");
        } else if (difficulty === "Medium") {
            setLevelChange("down");
        } else {
            setLevelChange(null);
        }

    }
}

    const nextQuestion = () => {
        if (questionCount >= 10) {
    setQuizFinished(true);
    return;
}
    setLevelChange(null);

    let nextDifficulty = difficulty;

    if (result === "correct") {
        if (difficulty === "Easy") nextDifficulty = "Medium";
        else if (difficulty === "Medium") nextDifficulty = "Hard";
    } else {
        if (difficulty === "Hard") nextDifficulty = "Medium";
        else if (difficulty === "Medium") nextDifficulty = "Easy";
    }

    setDifficulty(nextDifficulty);

    const topicQuestions = questions[topic][nextDifficulty];

    const available = topicQuestions
        .map((_, i) => i)
        .filter(i => !usedIndexes.includes(`${nextDifficulty}-${i}`));

    let randomIndex;

    if (available.length === 0) {
        randomIndex = 0;
        setUsedIndexes([`${nextDifficulty}-0`]);
    } else {
        randomIndex = available[Math.floor(Math.random() * available.length)];
        setUsedIndexes(prev => [...prev, `${nextDifficulty}-${randomIndex}`]);
    }

    setCurrentQuestion(topicQuestions[randomIndex]);
    setQuestionCount(prev => prev + 1);
    setUserAnswer("");
    setResult("");
}
const restartQuiz = () => {
    setQuizFinished(false);
    setStarted(false);
    setTopic("");
    setDifficulty("Easy");
    setScore(0);
    setQuestionCount(0);
    setUsedIndexes([]);
    setCurrentQuestion(null);
    setUserAnswer("");
    setResult("");
};

    const TopicIcon = topic ? (TOPIC_ICONS[topic] || Code2) : Code2;
    const meta = LEVEL_META[difficulty];
    const qNum = Math.min(questionCount, 10);

    return (
        <div className="qz-root">
            <style>{`
              @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600;700&display=swap');

* { box-sizing: border-box; }

.qz-root {
    --void: #eaf1fb;
    --panel: rgba(219, 234, 254, 0.5);
    --panel-alt: rgba(219, 234, 254, 0.32);
    --border: rgba(255, 255, 255, 0.75);
    --border-light: rgba(147, 197, 253, 0.7);
    --text-hi: #16233d;
    --text-mid: #52678a;
    --text-low: #8ba0c2;
    --accent: #4f8fee;
    --accent-soft: rgba(79, 143, 238, 0.16);
    --accent-glow: rgba(79, 143, 238, 0.45);
    --green: #22b57e;
    --amber: #e0a415;
    --rose: #ef5a72;

    position: relative;
    min-height: 100vh;
    width: 100%;
    background: var(--void);
    color: var(--text-hi);
    font-family: 'Inter', sans-serif;
    overflow-x: hidden;
    isolation: isolate;
}

/* ---------- Background layer ---------- */
.qz-root::before {
    content: '';
    position: fixed;
    inset: 0;
    z-index: -2;
    background:
        radial-gradient(ellipse 900px 600px at 8% -8%, rgba(147,197,253,0.55), transparent 60%),
        radial-gradient(ellipse 800px 600px at 100% 0%, rgba(191,219,254,0.45), transparent 60%),
        radial-gradient(ellipse 900px 700px at 85% 100%, rgba(219,234,254,0.5), transparent 60%),
        linear-gradient(160deg, #e7f0ff, #d6e6fd 55%, #eaf1fb);
}
.qz-root::after {
    content: '';
    position: fixed;
    inset: 0;
    z-index: -1;
    opacity: 0.6;
    background-image:
        linear-gradient(rgba(79,143,238,0.05) 1px, transparent 1px),
        linear-gradient(90deg, rgba(79,143,238,0.05) 1px, transparent 1px);
    background-size: 42px 42px;
    mask-image: radial-gradient(ellipse 100% 80% at 50% 0%, black 40%, transparent 90%);
}
.qz-nodefield {
    position: fixed;
    inset: 0;
    z-index: -1;
    pointer-events: none;
    opacity: 0.35;
}

.qz-mono { font-family: 'JetBrains Mono', monospace; }

/* ---------- Title bar ---------- */
.qz-titlebar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px 28px;
    position: sticky;
    top: 0;
    z-index: 20;
    border: none;
    border-bottom: 1px solid var(--border);
}
.qz-titlebar-left { display: flex; align-items: center; gap: 18px; }
.qz-chromedots { display: flex; gap: 6px; margin-right: 4px; }
.qz-chromedots span { width: 9px; height: 9px; border-radius: 50%; display: inline-block; }
.qz-chromedots span:nth-child(1) { background: #FB7185; }
.qz-chromedots span:nth-child(2) { background: #FBBF24; }
.qz-chromedots span:nth-child(3) { background: #34D399; }

.qz-back {
    display: flex;
    align-items: center;
    gap: 6px;
    background: transparent;
    border: 1px solid var(--border);
    color: var(--text-mid);
    padding: 7px 13px;
    border-radius: 7px;
    font-family: 'Inter', sans-serif;
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.15s ease;
}
.qz-back:hover { border-color: var(--border-light); color: var(--text-hi); background: rgba(255,255,255,0.5); }

.qz-title { display: flex; align-items: center; gap: 8px; color: var(--text-mid); }
.qz-title-text { font-size: 13px; letter-spacing: 0.06em; color: var(--text-mid); }
.qz-title-text b { color: var(--accent); font-weight: 600; }

.qz-score {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 13px;
    color: var(--text-hi);
    padding: 7px 14px;
    border-radius: 20px;
    letter-spacing: 0.02em;
}
.qz-score svg { color: var(--amber); }
.qz-score b { color: var(--text-hi); font-weight: 700; }
.qz-score .qz-score-dim { color: var(--text-low); }

/* ---------- Main ---------- */
.qz-main {
    max-width: 900px;
    margin: 0 auto;
    padding: 64px 24px 100px;
    position: relative;
    z-index: 1;
}

/* ---------- Hero ---------- */
.qz-hero { text-align: center; margin-bottom: 48px; animation: qzFadeUp 0.6s ease both; }
.qz-hero-eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 11.5px;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: var(--accent);
    background: var(--accent-soft);
    border: 1px solid rgba(79,143,238,0.3);
    padding: 6px 14px;
    border-radius: 20px;
    margin-bottom: 22px;
}
.qz-hero-eyebrow::before {
    content: '';
    width: 6px; height: 6px;
    border-radius: 50%;
    background: var(--accent);
    box-shadow: 0 0 8px var(--accent-glow);
    animation: qzPulse 1.8s ease-in-out infinite;
}
.qz-hero h1 {
    font-family: 'Sora', sans-serif;
    font-weight: 700;
    font-size: clamp(34px, 5vw, 52px);
    line-height: 1.12;
    letter-spacing: -0.02em;
    color: var(--text-hi);
    margin: 0 0 14px;
}
.qz-hero h1 span {
    font-family: 'JetBrains Mono', monospace;
    background: linear-gradient(120deg, var(--accent), #8fc4ff 60%, var(--green));
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
}
.qz-hero p {
    font-size: 15.5px;
    color: var(--text-mid);
    max-width: 480px;
    margin: 0 auto;
    line-height: 1.6;
}

/* ---------- Glass surfaces ---------- */
.qz-panel, .qz-card, .qz-titlebar, .qz-score {
    background: linear-gradient(180deg, rgba(255,255,255,0.55), var(--panel));
    backdrop-filter: blur(24px) saturate(180%);
    -webkit-backdrop-filter: blur(24px) saturate(180%);
    border: 1px solid var(--border);
    box-shadow:
        0 12px 40px -12px rgba(59,110,189,0.28),
        inset 0 1px 0 rgba(255,255,255,0.9);
}
.qz-titlebar {
    border: none;
    border-bottom: 1px solid var(--border);
}

.qz-panel {
    border-radius: 16px;
    padding: 32px;
    animation: qzFadeUp 0.6s ease 0.1s both;
}
.qz-panel-label {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 12px;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--text-low);
    margin-bottom: 18px;
    padding-bottom: 14px;
}

.qz-topic-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
    gap: 10px;
    margin-bottom: 26px;
}
.qz-topic-card, .qz-option, .qz-panel-label, .qz-card-head {
    background: rgba(255,255,255,0.42);
    backdrop-filter: blur(16px) saturate(160%);
    -webkit-backdrop-filter: blur(16px) saturate(160%);
    border: 1px solid var(--border);
}
.qz-panel-label, .qz-card-head {
    border: none;
    border-bottom: 1px solid var(--border);
    border-radius: 0;
}
.qz-topic-card {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
    border-radius: 11px;
    padding: 14px;
    cursor: pointer;
    text-align: left;
    font-family: 'Inter', sans-serif;
    font-size: 13.5px;
    font-weight: 500;
    color: var(--text-mid);
    transition: transform 0.15s ease, border-color 0.15s ease, background 0.15s ease, color 0.15s ease;
}
.qz-topic-card:hover {
    border-color: var(--border-light);
    color: var(--text-hi);
    transform: translateY(-2px);
}
.qz-topic-card.active {
    border-color: var(--accent);
    background: rgba(147,197,253,0.4);
    color: var(--text-hi);
    box-shadow: 0 0 0 1px var(--accent), 0 8px 24px -8px var(--accent-glow);
}
.qz-topic-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 32px; height: 32px;
    border-radius: 8px;
    background: rgba(79,143,238,0.1);
    color: var(--text-mid);
}
.qz-topic-card.active .qz-topic-icon { background: var(--accent); color: #ffffff; }

.qz-start-btn {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 9px;
    background: var(--accent);
    color: #ffffff;
    border: none;
    border-radius: 10px;
    padding: 15px;
    font-family: 'Sora', sans-serif;
    font-size: 15px;
    font-weight: 700;
    cursor: pointer;
    transition: filter 0.15s ease, transform 0.1s ease;
    box-shadow: 0 10px 30px -10px var(--accent-glow);
}
.qz-start-btn:hover:not(:disabled) { filter: brightness(1.08); transform: translateY(-1px); }
.qz-start-btn:disabled { background: rgba(79,143,238,0.15); color: var(--text-low); box-shadow: none; cursor: not-allowed; }

/* ---------- Ladder ---------- */
.qz-ladder-wrap { margin-bottom: 26px; animation: qzFadeUp 0.5s ease both; }
.qz-ladder-toprow {
    display: flex; justify-content: space-between; align-items: baseline;
    margin-bottom: 10px; font-family: 'JetBrains Mono', monospace;
}
.qz-ladder-toprow .qz-q-of { font-size: 12px; color: var(--text-low); }
.qz-ladder { display: flex; gap: 6px; }
.qz-ladder-seg {
    flex: 1;
    height: 7px;
    border-radius: 4px;
    background: rgba(255,255,255,0.4);
    border: 1px solid var(--border);
    position: relative;
    transition: background 0.3s ease;
}
.qz-ladder-seg.lit { border-color: transparent; box-shadow: 0 0 14px var(--seg-glow, transparent); }
.qz-ladder-dot {
    position: absolute;
    top: -26px;
    right: 0;
    font-size: 10.5px;
    letter-spacing: 0.08em;
    color: var(--seg-glow-solid, var(--text-hi));
    font-weight: 700;
}

/* ---------- Question Card ---------- */
.qz-card {
    border-radius: 16px;
    overflow: hidden;
    animation: qzCardIn 0.35s cubic-bezier(0.16,1,0.3,1) both;
}
.qz-card-head {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 13px 20px;
}
.qz-card-head .qz-chromedots { margin-right: 6px; }
.qz-card-head-label {
    font-family: 'JetBrains Mono', monospace;
    font-size: 11.5px;
    color: var(--text-low);
    letter-spacing: 0.05em;
}

.qz-question { display: flex; gap: 14px; padding: 28px 26px 22px; }
.qz-q-gutter {
    font-family: 'JetBrains Mono', monospace;
    font-size: 12.5px;
    color: var(--text-low);
    padding-top: 3px;
    user-select: none;
    min-width: 26px;
}
.qz-question p { margin: 0; font-size: 19px; line-height: 1.5; font-weight: 500; color: var(--text-hi); }
.qz-question p::after {
    content: '▏';
    color: var(--accent);
    animation: qzBlink 1s step-end infinite;
    font-weight: 400;
    margin-left: 2px;
}

.qz-options { display: flex; flex-direction: column; gap: 9px; padding: 0 22px 22px; }
.qz-option {
    display: flex;
    align-items: center;
    gap: 13px;
    width: 100%;
    text-align: left;
    border-radius: 10px;
    padding: 13px 16px;
    font-family: 'Inter', sans-serif;
    font-size: 14.5px;
    color: var(--text-hi);
    cursor: pointer;
    transition: border-color 0.15s ease, background 0.15s ease, transform 0.1s ease;
    position: relative;
}
.qz-option:hover:not(:disabled) { border-color: var(--border-light); background: rgba(255,255,255,0.65); transform: translateX(2px); }
.qz-option:disabled { cursor: default; }
.qz-letter {
    font-family: 'JetBrains Mono', monospace;
    font-size: 12px;
    font-weight: 600;
    color: var(--text-mid);
    background: rgba(79,143,238,0.1);
    border-radius: 5px;
    min-width: 24px;
    height: 24px;
    display: flex;
    align-items: center;
    justify-content: center;
}
.qz-option.correct { border-color: var(--green); background: rgba(34,181,126,0.12); }
.qz-option.correct .qz-letter { background: var(--green); color: #ffffff; }
.qz-option.wrong { border-color: var(--rose); background: rgba(239,90,114,0.12); }
.qz-option.wrong .qz-letter { background: var(--rose); color: #ffffff; }
.qz-icon { margin-left: auto; }

.qz-feedback {
    margin: 4px 22px 4px;
    display: flex;
    align-items: center;
    gap: 9px;
    font-family: 'JetBrains Mono', monospace;
    font-size: 13px;
    padding: 12px 16px;
    border-radius: 8px;
    border-left: 3px solid transparent;
    animation: qzFadeUp 0.25s ease both;
}
.qz-feedback.correct { background: rgba(34,181,126,0.12); border-color: var(--green); color: #0f7a53; }
.qz-feedback.wrong { background: rgba(239,90,114,0.12); border-color: var(--rose); color: #c23350; }

.qz-next-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    width: calc(100% - 44px);
    margin: 6px 22px 22px;
    background: var(--accent);
    color: #ffffff;
    border: none;
    border-radius: 10px;
    padding: 14px;
    font-family: 'Sora', sans-serif;
    font-weight: 700;
    font-size: 14.5px;
    cursor: pointer;
    transition: filter 0.15s ease, transform 0.1s ease;
}
.qz-next-btn:hover { filter: brightness(1.08); transform: translateY(-1px); }

/* ---------- Finish screen ---------- */
.qz-finish { text-align: center; padding: 56px 32px; animation: qzFadeUp 0.5s ease both; }
.qz-finish-icon {
    width: 76px; height: 76px;
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    margin: 0 auto 22px;
    background: radial-gradient(circle, rgba(224,164,21,0.18), transparent 70%);
    border: 1px solid rgba(224,164,21,0.3);
}
.qz-finish-eyebrow {
    font-family: 'JetBrains Mono', monospace;
    font-size: 12px;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--text-low);
    margin-bottom: 10px;
}
.qz-finish h1 {
    font-family: 'Sora', sans-serif;
    font-size: 56px;
    font-weight: 800;
    margin: 0 0 6px;
    background: linear-gradient(120deg, var(--amber), #ffd77a);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
}
.qz-finish-sub { color: var(--text-mid); font-size: 15px; margin: 0 0 30px; }
.qz-finish-bars { display: flex; gap: 6px; justify-content: center; margin: 0 0 30px; max-width: 320px; margin-left: auto; margin-right: auto; }
.qz-finish-bars span { flex: 1; height: 8px; border-radius: 4px; background: rgba(255,255,255,0.4); border: 1px solid var(--border); }
.qz-finish-bars span.hit { background: var(--green); border-color: var(--green); box-shadow: 0 0 10px rgba(34,181,126,0.5); }

/* ---------- Animations ---------- */
@keyframes qzFadeUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
@keyframes qzCardIn { from { opacity: 0; transform: translateY(14px) scale(0.99); } to { opacity: 1; transform: translateY(0) scale(1); } }
@keyframes qzPulse { 0%, 100% { opacity: 1; box-shadow: 0 0 6px var(--accent-glow); } 50% { opacity: 0.5; box-shadow: 0 0 2px var(--accent-glow); } }
@keyframes qzBlink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }

@media (prefers-reduced-motion: reduce) {
    .qz-hero, .qz-panel, .qz-card, .qz-feedback, .qz-finish, .qz-ladder-wrap { animation: none !important; }
    .qz-hero-eyebrow::before, .qz-question p::after { animation: none !important; }
}

@media (max-width: 560px) {
    .qz-main { padding: 40px 16px 80px; }
    .qz-titlebar { padding: 14px 16px; }
    .qz-title-text { display: none; }
    .qz-panel { padding: 22px; }
    .qz-question { padding: 22px 18px 16px; }
    .qz-question p { font-size: 17px; }
    .qz-options { padding: 0 16px 16px; }
    .qz-feedback, .qz-next-btn { margin-left: 16px; margin-right: 16px; }
    .qz-next-btn { width: calc(100% - 32px); }
    .qz-finish h1 { font-size: 42px; }
}
            `}</style>

            <svg className="qz-nodefield" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
                <g stroke="#5b9dff" strokeOpacity="0.12" strokeWidth="1">
                    <line x1="80" y1="120" x2="240" y2="60" />
                    <line x1="240" y1="60" x2="360" y2="160" />
                    <line x1="360" y1="160" x2="240" y2="60" />
                    <line x1="1000" y1="700" x2="1120" y2="620" />
                    <line x1="1120" y1="620" x2="1080" y2="500" />
                    <line x1="900" y1="600" x2="1000" y2="700" />
                    <line x1="60" y1="650" x2="180" y2="700" />
                    <line x1="180" y1="700" x2="140" y2="580" />
                </g>
                <g fill="#91b8f1" fillOpacity="0.35">
                    <circle cx="80" cy="120" r="3.5" />
                    <circle cx="240" cy="60" r="3.5" />
                    <circle cx="360" cy="160" r="3.5" />
                    <circle cx="1000" cy="700" r="3.5" />
                    <circle cx="1120" cy="620" r="3.5" />
                    <circle cx="1080" cy="500" r="3.5" />
                    <circle cx="900" cy="600" r="3.5" />
                    <circle cx="60" cy="650" r="3.5" />
                    <circle cx="180" cy="700" r="3.5" />
                    <circle cx="140" cy="580" r="3.5" />
                </g>
            </svg>

            <div className="qz-titlebar">
                <div className="qz-titlebar-left">
        
                    <button className="qz-back" onClick={() => window.location.href='/dashboard'}>
                        <ArrowLeft size={14} /> Back
                    </button>

                    <div className="qz-title">
                        <Terminal size={1} />
                        <span className="qz-title-text qz-mono">
                            Smart Quizz{topic ? <>.<b>{topic.replace(/\s+/g,'_').toUpperCase()}</b></> : ''}
                        </span>
                    </div>
                </div>
                {started && !quizFinished && (
                    <div className="qz-score qz-mono">
                        <Trophy size={14} />
                        <span><b>{score}</b><span className="qz-score-dim">/{qNum} correct</span></span>
                    </div>
                )}
            </div>

            <div className="qz-main">
                {!started ? (
                    <>
                        <div className="qz-hero">
                            <div className="qz-hero-eyebrow qz-mono">adaptive difficulty engine</div>
                            <h1>Master Your <span>{'<DSA/>'}</span> Journey</h1>
                            <p>Pick a data structure or algorithm below. Questions get harder when you're right, easier when you're not — ten rounds to prove it out.</p>
                        </div>

                        <div className="qz-panel">
                            
                            <div className="qz-topic-grid">
                                {Object.keys(questions).map(t => {
                                    const Icon = TOPIC_ICONS[t] || Code2;
                                    const active = topic === t;
                                    return (
                                        <button
                                            key={t}
                                            className={`qz-topic-card${active ? ' active' : ''}`}
                                            onClick={() => setTopic(t)}
                                        >
                                            <span className="qz-topic-icon"><Icon size={17} /></span>
                                            <span>{t}</span>
                                        </button>
                                    );
                                })}
                            </div>
                            <button className="qz-start-btn" onClick={startQuiz} disabled={!topic}>
                                <Play size={16} fill="currentColor" /> {topic ? `Start ${topic} Quiz` : 'Choose a topic to begin'}
                            </button>
                        </div>
                    </>
                ) : quizFinished ? (
                    <div className="qz-panel">
                        <div className="qz-finish">
                            <div className="qz-finish-icon">
                                <Trophy size={34} color="#FBBF24" />
                            </div>
                            <div className="qz-finish-eyebrow qz-mono">run complete</div>
                            <h1>{score}/10</h1>
                            <p className="qz-finish-sub">You answered {score} out of 10 questions correctly on {topic}.</p>
                            <div className="qz-finish-bars">
                                {Array.from({ length: 10 }).map((_, i) => (
                                    <span key={i} className={i < score ? 'hit' : ''}></span>
                                ))}
                            </div>
                            <button className="qz-start-btn" style={{ maxWidth: 260, margin: '0 auto' }} onClick={restartQuiz}>
                                <Play size={16} fill="currentColor" /> Play Again
                            </button>
                        </div>
                    </div>
                ) : (
                    <>
                        <div className="qz-ladder-wrap">
                            <div className="qz-ladder-toprow">
                                <span className="qz-q-of">Question {qNum} of 10</span>
                                <span className="qz-q-of">topic: {topic}</span>
                            </div>
                            <div className="qz-ladder">
                                {LEVELS.map((lvl, i) => {
                                    const idx = LEVELS.indexOf(difficulty);
                                    const lit = i <= idx;
                                    const lm = LEVEL_META[lvl];
                                    return (
                                        <div
                                            key={lvl}
                                            className={`qz-ladder-seg${lit ? ' lit' : ''}`}
                                            style={{
                                                background: lit ? lm.color : undefined,
                                                '--seg-glow': lm.glow,
                                                '--seg-glow-solid': lm.color,
                                            }}
                                        >
                                            {lvl === difficulty && <span className="qz-ladder-dot qz-mono">{lm.label}</span>}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="qz-card" key={currentQuestion?.q}>
                            <div className="qz-card-head">
                                <span className="qz-chromedots"><span></span><span></span><span></span></span>
                                <span className="qz-card-head-label qz-mono">Question_{String(qNum).padStart(2,'0')}.{difficulty.toLowerCase()}</span>
                            </div>

                            <div className="qz-question">
                                <span className="qz-q-gutter qz-mono">{String(qNum).padStart(2,'0')}</span>
                                <p>{currentQuestion?.q}</p>
                            </div>

                            <div className="qz-options">
                                {currentQuestion?.options.map((opt, index) => {
                                    const letter = ['A','B','C','D'][index];
                                    const answered = !!userAnswer;
                                    const isCorrectOpt = letter === currentQuestion.answer;
                                    const isPicked = userAnswer === opt;
                                    let cls = 'qz-option';
                                    if (answered && isCorrectOpt) cls += ' correct';
                                    else if (answered && isPicked && !isCorrectOpt) cls += ' wrong';

                                    return (
                                        <button
                                            key={index}
                                            className={cls}
                                            disabled={answered}
                                            onClick={() => handleAnswer(opt, index)}
                                        >
                                            <span className="qz-letter">{letter}</span>
                                            {opt}
                                            {answered && isCorrectOpt && <Check size={17} className="qz-icon" color="#34D399" />}
                                            {answered && isPicked && !isCorrectOpt && <X size={17} className="qz-icon" color="#FB7185" />}
                                        </button>
                                    );
                                })}
                            </div>

                            {result && (
                                <div className={`qz-feedback ${result}`}>
                                    {result === 'correct'
                                        ? <><Check size={15} /> + correct — climbing to the next tier</>
                                        : <><X size={15} /> - incorrect — correct answer was {currentQuestion.answer}</>}
                                </div>
                            )}

                            {userAnswer && (
                                <button className="qz-next-btn" onClick={nextQuestion}>
                                    {qNum >= 10 ? 'See results' : 'Next Question'} <ChevronRight size={16} />
                                </button>
                            )}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}

export default Quiz;