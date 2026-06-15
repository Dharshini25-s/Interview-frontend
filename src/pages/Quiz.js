import React, { useState } from 'react';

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
    Trees: {
        Easy: [
            { q: "What is the root of a tree?", options: ["Topmost node", "Bottom node", "Leaf node", "Middle node"], answer: "A" },
            { q: "What is a leaf node?", options: ["Node with no children", "Node with two children", "Root node", "Parent node"], answer: "A" },
            { q: "What is height of a single node tree?", options: ["0", "1", "2", "-1"], answer: "A" },
            { q: "Which traversal visits root first?", options: ["Preorder", "Inorder", "Postorder", "Level order"], answer: "A" },
            { q: "What is a Binary Tree?", options: ["Each node has max 2 children", "Each node has exactly 2 children", "Sorted tree", "Balanced tree"], answer: "A" },
        ],
        Medium: [
            { q: "Inorder traversal of BST gives?", options: ["Sorted output", "Reverse sorted", "Random order", "Level order"], answer: "A" },
            { q: "What is time complexity of BST search?", options: ["O(log n)", "O(n)", "O(1)", "O(n²)"], answer: "A" },
            { q: "Which data structure is used for BFS?", options: ["Queue", "Stack", "Array", "Linked List"], answer: "A" },
            { q: "Which data structure is used for DFS?", options: ["Stack", "Queue", "Array", "Heap"], answer: "A" },
            { q: "What is a complete binary tree?", options: ["All levels filled except last", "All nodes have 2 children", "Sorted tree", "Balanced tree"], answer: "A" },
        ],
        Hard: [
            { q: "What is time complexity of finding LCA in BST?", options: ["O(log n)", "O(n)", "O(1)", "O(n²)"], answer: "A" },
            { q: "AVL tree maintains what property?", options: ["Balance factor -1 0 1", "All nodes equal", "Sorted order", "Complete tree"], answer: "A" },
            { q: "What is a Red-Black tree?", options: ["Self balancing BST", "Complete binary tree", "Heap tree", "Trie"], answer: "A" },
            { q: "Morris traversal uses?", options: ["O(1) space", "O(n) space", "O(log n) space", "Stack"], answer: "A" },
            { q: "Diameter of tree means?", options: ["Longest path between nodes", "Height of tree", "Number of nodes", "Number of leaves"], answer: "A" },
        ]
    },
    "Dynamic Programming": {
        Easy: [
            { q: "What is memoization?", options: ["Storing results of subproblems", "Sorting array", "Searching element", "Tree traversal"], answer: "A" },
            { q: "Fibonacci using DP has time complexity?", options: ["O(n)", "O(n²)", "O(2^n)", "O(log n)"], answer: "A" },
            { q: "What is tabulation in DP?", options: ["Bottom up approach", "Top down approach", "Recursion", "Greedy"], answer: "A" },
            { q: "DP is used when problem has?", options: ["Overlapping subproblems", "Unique subproblems", "No subproblems", "Simple solution"], answer: "A" },
            { q: "Longest Common Subsequence is a?", options: ["DP problem", "Greedy problem", "Graph problem", "Tree problem"], answer: "A" },
        ],
        Medium: [
            { q: "0/1 Knapsack problem time complexity?", options: ["O(nW)", "O(n²)", "O(n)", "O(2^n)"], answer: "A" },
            { q: "Coin change problem uses?", options: ["DP", "Greedy always", "BFS", "DFS"], answer: "A" },
            { q: "LCS of 'ABC' and 'AC' is?", options: ["2", "1", "3", "0"], answer: "A" },
            { q: "Edit distance problem finds?", options: ["Min operations to convert string", "Max common chars", "Longest substring", "Shortest path"], answer: "A" },
            { q: "Matrix chain multiplication is?", options: ["DP problem", "Greedy problem", "Graph problem", "Sorting problem"], answer: "A" },
        ],
        Hard: [
            { q: "Longest Increasing Subsequence time complexity?", options: ["O(n log n)", "O(n²)", "O(n)", "O(2^n)"], answer: "A" },
            { q: "Egg drop problem is solved using?", options: ["DP", "Binary Search only", "Greedy", "BFS"], answer: "A" },
            { q: "Palindrome partitioning uses?", options: ["DP", "Two pointers only", "Stack", "Queue"], answer: "A" },
            { q: "Word break problem uses?", options: ["DP with HashMap", "Greedy", "BFS only", "DFS only"], answer: "A" },
            { q: "Burst balloons problem time complexity?", options: ["O(n³)", "O(n²)", "O(n)", "O(2^n)"], answer: "A" },
        ]
    },
    Sorting: {
        Easy: [
            { q: "Which sort is stable?", options: ["Merge Sort", "Quick Sort", "Heap Sort", "Selection Sort"], answer: "A" },
            { q: "Best case of bubble sort?", options: ["O(n)", "O(n²)", "O(log n)", "O(n log n)"], answer: "A" },
            { q: "Selection sort time complexity?", options: ["O(n²)", "O(n)", "O(log n)", "O(n log n)"], answer: "A" },
            { q: "Which sort uses divide and conquer?", options: ["Merge Sort", "Bubble Sort", "Selection Sort", "Insertion Sort"], answer: "A" },
            { q: "Insertion sort is best for?", options: ["Nearly sorted array", "Random array", "Reverse sorted", "Large arrays"], answer: "A" },
        ],
        Medium: [
            { q: "Quick sort average time complexity?", options: ["O(n log n)", "O(n²)", "O(n)", "O(log n)"], answer: "A" },
            { q: "Heap sort space complexity?", options: ["O(1)", "O(n)", "O(log n)", "O(n²)"], answer: "A" },
            { q: "Counting sort works best when?", options: ["Range of elements is small", "Elements are large", "Array is sorted", "Array is random"], answer: "A" },
            { q: "Which sort is not comparison based?", options: ["Radix Sort", "Quick Sort", "Merge Sort", "Heap Sort"], answer: "A" },
            { q: "Merge sort space complexity?", options: ["O(n)", "O(1)", "O(log n)", "O(n²)"], answer: "A" },
        ],
        Hard: [
            { q: "Introsort combines which algorithms?", options: ["Quick+Heap+Insertion", "Merge+Quick", "Bubble+Merge", "Heap+Merge"], answer: "A" },
            { q: "Tim sort is used in?", options: ["Python and Java", "C only", "JavaScript only", "C++ only"], answer: "A" },
            { q: "External sorting is used when?", options: ["Data doesn't fit in memory", "Data is sorted", "Data is small", "Data is random"], answer: "A" },
            { q: "Shell sort is improvement of?", options: ["Insertion Sort", "Bubble Sort", "Selection Sort", "Merge Sort"], answer: "A" },
            { q: "Radix sort time complexity?", options: ["O(nk)", "O(n²)", "O(n log n)", "O(n)"], answer: "A" },
        ]
    },
    Searching: {
        Easy: [
            { q: "Linear search time complexity?", options: ["O(n)", "O(1)", "O(log n)", "O(n²)"], answer: "A" },
            { q: "Binary search requires array to be?", options: ["Sorted", "Unsorted", "Random", "Reversed"], answer: "A" },
            { q: "Binary search time complexity?", options: ["O(log n)", "O(n)", "O(1)", "O(n²)"], answer: "A" },
            { q: "Which search is better for unsorted array?", options: ["Linear Search", "Binary Search", "Jump Search", "Exponential Search"], answer: "A" },
            { q: "Best case of linear search?", options: ["O(1)", "O(n)", "O(log n)", "O(n²)"], answer: "A" },
        ],
        Medium: [
            { q: "Jump search time complexity?", options: ["O(√n)", "O(n)", "O(log n)", "O(n²)"], answer: "A" },
            { q: "Interpolation search works best for?", options: ["Uniformly distributed data", "Random data", "Sorted data only", "Large data"], answer: "A" },
            { q: "Exponential search time complexity?", options: ["O(log n)", "O(n)", "O(√n)", "O(n²)"], answer: "A" },
            { q: "Ternary search divides array into?", options: ["3 parts", "2 parts", "4 parts", "n parts"], answer: "A" },
            { q: "Binary search can be applied on?", options: ["Sorted array", "Any array", "Linked list only", "Tree only"], answer: "A" },
        ],
        Hard: [
            { q: "Fibonacci search time complexity?", options: ["O(log n)", "O(n)", "O(√n)", "O(n²)"], answer: "A" },
            { q: "Which search is used in databases?", options: ["B-tree search", "Linear search", "Binary search", "Jump search"], answer: "A" },
            { q: "Sublinear search achieves?", options: ["Less than O(n)", "O(n)", "O(n²)", "O(log n)"], answer: "A" },
            { q: "Search in rotated sorted array uses?", options: ["Modified Binary Search", "Linear Search", "Jump Search", "DFS"], answer: "A" },
            { q: "Finding peak element uses?", options: ["Binary Search", "Linear Search", "DFS", "BFS"], answer: "A" },
        ]
    },
    "Stack and Queue": {
        Easy: [
            { q: "Stack follows which principle?", options: ["LIFO", "FIFO", "LILO", "FILO"], answer: "A" },
            { q: "Queue follows which principle?", options: ["FIFO", "LIFO", "LILO", "FILO"], answer: "A" },
            { q: "Which operation adds to stack?", options: ["push()", "enqueue()", "add()", "insert()"], answer: "A" },
            { q: "Which operation removes from queue?", options: ["dequeue()", "pop()", "remove()", "delete()"], answer: "A" },
            { q: "Stack overflow occurs when?", options: ["Stack is full", "Stack is empty", "Queue is full", "Queue is empty"], answer: "A" },
        ],
        Medium: [
            { q: "Balanced parentheses problem uses?", options: ["Stack", "Queue", "Array", "Linked List"], answer: "A" },
            { q: "Which data structure is used for function calls?", options: ["Stack", "Queue", "Heap", "Array"], answer: "A" },
            { q: "Circular queue solves?", options: ["Memory wastage in queue", "Stack overflow", "Tree traversal", "Graph problem"], answer: "A" },
            { q: "Priority queue is implemented using?", options: ["Heap", "Stack", "Array only", "Linked List only"], answer: "A" },
            { q: "Deque supports insertion from?", options: ["Both ends", "Front only", "Rear only", "Middle only"], answer: "A" },
        ],
        Hard: [
            { q: "LRU cache uses which data structures?", options: ["HashMap + LinkedList", "Stack only", "Queue only", "Array only"], answer: "A" },
            { q: "Monotonic stack is used for?", options: ["Next greater element", "Sorting", "BFS", "DFS"], answer: "A" },
            { q: "Min stack supports getMin() in?", options: ["O(1)", "O(n)", "O(log n)", "O(n²)"], answer: "A" },
            { q: "Stock span problem uses?", options: ["Stack", "Queue", "Array only", "DP only"], answer: "A" },
            { q: "Sliding window maximum uses?", options: ["Deque", "Stack", "Queue", "Array"], answer: "A" },
        ]
    },
    Graphs: {
        Easy: [
            { q: "BFS uses which data structure?", options: ["Queue", "Stack", "Array", "Heap"], answer: "A" },
            { q: "DFS uses which data structure?", options: ["Stack", "Queue", "Array", "Heap"], answer: "A" },
            { q: "What is an undirected graph?", options: ["Edges have no direction", "Edges have direction", "Weighted graph", "Tree graph"], answer: "A" },
            { q: "What is adjacency matrix?", options: ["2D array representing graph", "List of edges", "Tree structure", "Queue of nodes"], answer: "A" },
            { q: "What is a connected graph?", options: ["Path exists between all nodes", "No edges", "Tree only", "Directed only"], answer: "A" },
        ],
        Medium: [
            { q: "Dijkstra's algorithm finds?", options: ["Shortest path", "Minimum spanning tree", "Topological order", "Connected components"], answer: "A" },
            { q: "Topological sort applies to?", options: ["Directed Acyclic Graph", "Undirected graph", "Weighted graph", "Complete graph"], answer: "A" },
            { q: "Kruskal's algorithm finds?", options: ["Minimum spanning tree", "Shortest path", "Topological order", "BFS order"], answer: "A" },
            { q: "Cycle detection in directed graph uses?", options: ["DFS with visited array", "BFS only", "Dijkstra", "Floyd Warshall"], answer: "A" },
            { q: "BFS time complexity?", options: ["O(V+E)", "O(V²)", "O(E²)", "O(V log V)"], answer: "A" },
        ],
        Hard: [
            { q: "Bellman Ford detects?", options: ["Negative cycles", "Positive cycles", "MST", "Topological order"], answer: "A" },
            { q: "Floyd Warshall finds?", options: ["All pairs shortest path", "Single source shortest path", "MST", "Topological order"], answer: "A" },
            { q: "Tarjan's algorithm finds?", options: ["Strongly connected components", "MST", "Shortest path", "Topological order"], answer: "A" },
            { q: "A* algorithm uses?", options: ["Heuristic function", "No heuristic", "Random selection", "Greedy only"], answer: "A" },
            { q: "Network flow problem uses?", options: ["Ford-Fulkerson", "Dijkstra", "BFS only", "DFS only"], answer: "A" },
        ]
    },
    "Linked List": {
        Easy: [
            { q: "Linked list node contains?", options: ["Data and pointer", "Only data", "Only pointer", "Key and value"], answer: "A" },
            { q: "First node of linked list is called?", options: ["Head", "Tail", "Root", "Start"], answer: "A" },
            { q: "Last node pointer points to?", options: ["null", "Head", "itself", "Previous node"], answer: "A" },
            { q: "Insertion at beginning is?", options: ["O(1)", "O(n)", "O(log n)", "O(n²)"], answer: "A" },
            { q: "Searching in linked list is?", options: ["O(n)", "O(1)", "O(log n)", "O(n²)"], answer: "A" },
        ],
        Medium: [
            { q: "Floyd's cycle detection uses?", options: ["Two pointers", "Stack", "Queue", "HashMap"], answer: "A" },
            { q: "Reversing linked list is?", options: ["O(n)", "O(1)", "O(log n)", "O(n²)"], answer: "A" },
            { q: "Finding middle of linked list uses?", options: ["Slow and fast pointer", "Two passes", "Stack", "Queue"], answer: "A" },
            { q: "Merge two sorted lists is?", options: ["O(m+n)", "O(m*n)", "O(m)", "O(n)"], answer: "A" },
            { q: "Doubly linked list has?", options: ["Two pointers per node", "One pointer per node", "No pointer", "Three pointers"], answer: "A" },
        ],
        Hard: [
            { q: "LRU cache deletion is?", options: ["O(1) with HashMap", "O(n)", "O(log n)", "O(n²)"], answer: "A" },
            { q: "Flattening multilevel linked list uses?", options: ["DFS/Stack", "BFS only", "Queue only", "Two pointers"], answer: "A" },
            { q: "Copy list with random pointer uses?", options: ["HashMap", "Stack", "Queue", "Two pass only"], answer: "A" },
            { q: "Intersection of two linked lists uses?", options: ["Two pointers", "Stack", "Queue", "HashMap only"], answer: "A" },
            { q: "Skip list search complexity?", options: ["O(log n)", "O(n)", "O(1)", "O(n²)"], answer: "A" },
        ]
    }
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
        loadQuestion('Easy');
    }

    const loadQuestion = (diff) => {
        setUserAnswer('');
        setResult('');
        const q = getRandomQuestion(diff);
        setCurrentQuestion(q);
        setQuestionCount(prev => prev + 1);
    }

    const handleAnswer = (selected, index) => {
        if(userAnswer) return;
        setUserAnswer(selected);
        const letter = ['A', 'B', 'C', 'D'][index];

        if(letter === currentQuestion.answer) {
            setResult('✅ CORRECT!! Well done!!');
            setScore(prev => prev + 1);
            if(difficulty === 'Easy') setDifficulty('Medium');
            else if(difficulty === 'Medium') setDifficulty('Hard');
        } else {
            setResult(`❌ WRONG!! Correct answer: ${currentQuestion.answer}`);
            if(difficulty === 'Hard') setDifficulty('Medium');
            else if(difficulty === 'Medium') setDifficulty('Easy');
        }
    }

    const nextQuestion = () => {
        const newDiff = difficulty;
        loadQuestion(newDiff);
    }

    return (
        <div className="min-h-screen bg-green-50">
            <div className="bg-green-600 p-4 text-white flex items-center justify-between">
                <div className="flex items-center">
                    <button onClick={() => window.location.href='/dashboard'}
                        className="mr-4 font-bold">← Back</button>
                    <h1 className="text-2xl font-bold">Smart Quiz 🧠</h1>
                </div>
                {started && (
                    <div className="bg-white text-green-600 px-4 py-2 rounded-lg font-bold">
                        Score: {score}/{questionCount}
                    </div>
                )}
            </div>

            <div className="p-6 max-w-2xl mx-auto">
                {!started ? (
                    <div className="bg-white rounded-2xl shadow p-6">
                        <h3 className="text-xl font-bold text-green-600 mb-4">
                            Choose Topic!! 🎯
                        </h3>
                        <select value={topic} onChange={e => setTopic(e.target.value)}
                            className="w-full border border-green-300 rounded-lg p-3 mb-4">
                            <option value="">Select Topic</option>
                            {Object.keys(questions).map(t => (
                                <option key={t} value={t}>{t}</option>
                            ))}
                        </select>
                        <button onClick={startQuiz}
                            disabled={!topic}
                            className="w-full bg-green-500 text-white p-3 rounded-lg font-bold hover:bg-green-600 disabled:bg-gray-300">
                            Start Quiz!! 🚀
                        </button>
                    </div>
                ) : (
                    <div>
                        <div className="flex justify-between items-center mb-4">
                            <span className={`px-3 py-1 rounded-full text-sm font-bold
                                ${difficulty === 'Easy' ? 'bg-green-100 text-green-600' :
                                  difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-600' :
                                  'bg-red-100 text-red-600'}`}>
                                {difficulty} Level
                            </span>
                            <span className="text-gray-500 font-bold">Topic: {topic}</span>
                        </div>

                        <div className="bg-white rounded-2xl shadow p-6 mb-4">
                            <p className="text-lg font-bold text-gray-800">
                                {currentQuestion?.q}
                            </p>
                        </div>

                        {currentQuestion?.options.map((opt, index) => (
                            <button key={index}
                                onClick={() => handleAnswer(opt, index)}
                                className={`w-full text-left p-4 rounded-xl mb-3 font-medium border-2
                                    ${userAnswer === opt
                                        ? ['A','B','C','D'][index] === currentQuestion.answer
                                            ? 'bg-green-100 border-green-500 text-green-700'
                                            : 'bg-red-100 border-red-500 text-red-700'
                                        : 'bg-white border-gray-200 hover:border-green-400'}`}>
                                {['A','B','C','D'][index]}. {opt}
                            </button>
                        ))}

                        {result && (
                            <div className={`p-4 rounded-xl mb-4 text-center font-bold text-lg
                                ${result.includes('CORRECT') ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                                {result}
                            </div>
                        )}

                        {userAnswer && (
                            <button onClick={nextQuestion}
                                className="w-full bg-green-500 text-white p-3 rounded-lg font-bold hover:bg-green-600">
                                Next Question →
                            </button>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

export default Quiz;