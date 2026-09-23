import React, { useState, useRef, useEffect } from 'react';
import "../styles/GrowthGame.css";
import { motion } from "framer-motion";

const refreshQuestions = [
    { q: "What does LIFO stand for?", options: ["Last In First Out", "Last In Final Out", "Linear In First Out", "List In First Out"], answer: "A" },
    { q: "Time complexity of Binary Search?", options: ["O(log n)", "O(n)", "O(1)", "O(n²)"], answer: "A" },
    { q: "Which data structure uses FIFO?", options: ["Queue", "Stack", "Tree", "Graph"], answer: "A" },
    { q: "What is the base case in recursion?", options: ["Condition that stops recursion", "First call of function", "Last line of code", "Loop counter"], answer: "A" },
    { q: "Which sorting algorithm is fastest on average?", options: ["Quick Sort", "Bubble Sort", "Selection Sort", "Insertion Sort"], answer: "A" },
    { q: "What does BFS stand for?", options: ["Breadth First Search", "Best First Search", "Binary First Search", "Back First Search"], answer: "A" },
    { q: "HashMap provides which average time complexity for lookup?", options: ["O(1)", "O(n)", "O(log n)", "O(n²)"], answer: "A" },
    { q: "What is a palindrome?", options: ["Reads same forward and backward", "Always a number", "Sorted string", "Reversed array"], answer: "A" },
    { q: "Stack overflow happens due to?", options: ["Too many recursive calls", "Too few function calls", "Empty array", "Sorted data"], answer: "A" },
    { q: "Which keyword is used to inherit a class in Java?", options: ["extends", "implements", "inherits", "super"], answer: "A" },
];

const stages = [
    {
        name: "Struggling",
        bg: "#444441",
        bodyColor: "#888780",
        accessory: null,
        message: "Just getting started — keep going!"
    },
    {
        name: "First Steps",
        bg: "#1D9E75",
        bodyColor: "#5DCAA5",
        accessory: "book",
        message: "Got your first book! Knowledge begins."
    },
    {
        name: "Student",
        bg: "#378ADD",
        bodyColor: "#85B7EB",
        accessory: "graduate",
        message: "Now learning hard — school days!"
    },
    {
        name: "Professional",
        bg: "#BA7517",
        bodyColor: "#EF9F27",
        accessory: "laptop",
        message: "Landed a job! Building a career."
    },
    {
        name: "Successful",
        bg: "#639922",
        bodyColor: "#97C459",
        accessory: "house",
        message: "Reached success! You did it!"
    }
];

function CharacterSVG({ stageIndex }) {
    const stage = stages[stageIndex];

    return (
        <svg width="100%" viewBox="0 0 300 240" role="img" style={{ maxWidth: 240, display: 'block', margin: '0 auto' }}>
            <title>{stage.name} stage character</title>
            <desc>{stage.message}</desc>
            <rect x="0" y="0" width="300" height="240" rx="12" fill={stage.bg} opacity="0.08" />

            {stageIndex >= 4 && (
                <g>
                    <rect x="60" y="150" width="180" height="60" rx="4" fill={stage.bg} opacity="0.25" />
                    <polygon points="60,150 150,110 240,150" fill={stage.bg} opacity="0.35" />
                </g>
            )}

            <circle cx="150" cy="90" r="34" fill={stage.bodyColor} />
            <rect x="118" y="120" width="64" height="80" rx="10" fill={stage.bodyColor} />

            {stage.accessory === "book" && (
                <rect x="100" y="140" width="36" height="26" rx="2" fill="#0F6E56" />
            )}
            {stage.accessory === "graduate" && (
                <g>
                    <polygon points="120,72 150,60 180,72 150,84" fill="#185FA5" />
                    <rect x="146" y="72" width="8" height="20" fill="#185FA5" />
                </g>
            )}
            {stage.accessory === "laptop" && (
                <g>
                    <rect x="108" y="155" width="50" height="32" rx="2" fill="#854F0B" />
                    <rect x="112" y="159" width="42" height="22" fill="#FAEEDA" />
                </g>
            )}
            {stage.accessory === "house" && (
                <g>
                    <rect x="190" y="170" width="60" height="50" rx="2" fill="#27500A" opacity="0.3" />
                    <polygon points="190,170 220,148 250,170" fill="#27500A" opacity="0.4" />
                </g>
            )}

            <text x="150" y="226" textAnchor="middle" fontSize="14" fontWeight="500" fill={stage.bodyColor}>
                {stage.name}
            </text>
        </svg>
    );
}

function GrowthGame() {
    const [stageIndex, setStageIndex] = useState(0);
    const [questionIndex, setQuestionIndex] = useState(() => Math.floor(Math.random() * refreshQuestions.length));
    const [usedQuestions, setUsedQuestions] = useState([]);
    const [selected, setSelected] = useState('');
    const [result, setResult] = useState('');
    const [coins, setCoins] = useState(0);
    const [finished, setFinished] = useState(false);
    const [started, setStarted] = useState(false);

    const currentQuestion = refreshQuestions[questionIndex];
    const currentStage = stages[stageIndex];

    // Track the pending stage-advance timeout so it can be cancelled
    // (fixes: state updates firing after unmount / after a new question starts)
    const advanceTimeoutRef = useRef(null);

    useEffect(() => {
        return () => {
            if (advanceTimeoutRef.current) {
                clearTimeout(advanceTimeoutRef.current);
            }
        };
    }, []);

    // Fixes: once every question has been used, restart the pool instead of
    // letting usedQuestions grow forever and picking randomly outside the pool.
    const pickNextQuestion = (usedList) => {
        const available = refreshQuestions
            .map((_, i) => i)
            .filter(i => !usedList.includes(i));

        if (available.length === 0) {
            const all = refreshQuestions.map((_, i) => i);
            const idx = Math.floor(Math.random() * all.length);
            return { next: all[idx], resetUsed: true };
        }
        const idx = Math.floor(Math.random() * available.length);
        return { next: available[idx], resetUsed: false };
    };

    const startGame = () => {
        if (advanceTimeoutRef.current) {
            clearTimeout(advanceTimeoutRef.current);
            advanceTimeoutRef.current = null;
        }
        setStarted(true);
        setStageIndex(0);
        setCoins(0);
        setFinished(false);
        const firstQ = Math.floor(Math.random() * refreshQuestions.length);
        setQuestionIndex(firstQ);
        setUsedQuestions([firstQ]);
        setSelected('');
        setResult('');
    };

    const handleAnswer = (option, index) => {
        if (selected) return;
        setSelected(option);
        const letter = ['A', 'B', 'C', 'D'][index];

        if (letter === currentQuestion.answer) {
            setResult('correct');
            setCoins(prev => prev + 10);

            if (stageIndex < stages.length - 1) {
                advanceTimeoutRef.current = setTimeout(() => {
                    setStageIndex(prevStage => {
                        const newStage = prevStage + 1;
                        if (newStage === stages.length - 1) {
                            setFinished(true);
                        }
                        return newStage;
                    });
                    advanceTimeoutRef.current = null;
                }, 900);
            }
        } else {
            setResult('wrong');
        }
    };

    const nextQuestion = () => {
        const { next, resetUsed } = pickNextQuestion(usedQuestions);
        setUsedQuestions(resetUsed ? [next] : [...usedQuestions, next]);
        setQuestionIndex(next);
        setSelected('');
        setResult('');
    };

    // Fixes: look up the actual answer text (not just the letter) for display.
    const correctAnswerText = () => {
        const idx = ['A', 'B', 'C', 'D'].indexOf(currentQuestion.answer);
        return currentQuestion.options[idx];
    };

    return (
    <div className="growth-page">

        <div className="blob blob1"></div>
        <div className="blob blob2"></div>
        <div className="blob blob3"></div>

        <div className="container-glass">
           <div className="topbar">
    <button
        className="back-btn"
        onClick={() => window.location.href = "/dashboard"}
    >
        ← Dashboard
    </button>

    <h1 className="title">
        🌱 Growth Journey
    </h1>

    {started && (
        <div className="coin-box">
            🪙 {coins} Coins
        </div>
    )}

</div>

            <div className="p-6 max-w-xl mx-auto">
                {!started ? (
<div className="glass-card text-center">
    <h2 className="hero-title">
                            Quick mind refresh!
                        </h2>
                       <p className="hero-sub">
                            Answer 4 quick coding questions correctly to help this
                            character grow from struggling to successful!
                        </p>
                        <button onClick={startGame}
                        className="primary-btn">
                            Start Journey 🚀
                        </button>
                    </div>
                ) : (
                    <div>
                        <div className="glass-card">

    <h2
        style={{
            textAlign: "center",
            color: "#2196F3",
            fontSize: "30px",
            marginBottom: "20px"
        }}
    >
        🌱 Your Growth Journey
    </h2>

<motion.div
    key={stageIndex}
    initial={{ scale: 0.7, opacity: 0 }}
    animate={{
        scale: 1,
        opacity: 1,
        y: [0, -8, 0]
    }}
    transition={{
        duration: 0.8,
        repeat: Infinity,
        repeatType: "reverse"
    }}
>
    <CharacterSVG stageIndex={stageIndex} />
</motion.div>
    <h3
        style={{
            textAlign: "center",
            marginTop: "20px",
            fontSize: "24px",
            color: "#1E3A5F"
        }}
    >
        {currentStage.name}
    </h3>

    <p
        style={{
            textAlign: "center",
            color: "#666",
            marginTop: "10px",
            fontSize: "17px"
        }}
    >
        {currentStage.message}
    </p>

    <div className="timeline">

        <div className={stageIndex >= 0 ? "active" : ""}></div>

        <div className={stageIndex >= 1 ? "active" : ""}></div>

        <div className={stageIndex >= 2 ? "active" : ""}></div>

        <div className={stageIndex >= 3 ? "active" : ""}></div>

        <div className={stageIndex >= 4 ? "active" : ""}></div>

    </div>

</div>

                        {!finished ? (
                            <div className="glass-card">
                                <div style={{ marginBottom: "25px" }}>

    <span
        style={{
            background: "#E0F2FE",
            color: "#0284C7",
            padding: "8px 16px",
            borderRadius: "999px",
            fontWeight: 600
        }}
    >
        Question {stageIndex + 1} / 5
    </span>

    <h2
        style={{
            marginTop: "20px",
            fontSize: "28px",
            color: "#1E3A5F"
        }}
    >
        {currentQuestion.q}
    </h2>

</div>

                                {currentQuestion.options.map((opt, index) => {
                                    const letter = ['A', 'B', 'C', 'D'][index];
                                    const isCorrectOption = letter === currentQuestion.answer;
                                    const isSelectedOption = selected === opt;

                                    // Fix: highlight the correct answer in green even when the
                                    // user picked a different (wrong) option, so they can learn
                                    // from the mistake instead of only seeing their own pick in red.
                                    let optionClass = 'bg-white border-gray-200 hover:border-green-400';
                                    if (selected) {
                                        if (isCorrectOption) {
                                            optionClass = 'bg-green-100 border-green-500 text-green-700';
                                        } else if (isSelectedOption) {
                                            optionClass = 'bg-red-100 border-red-500 text-red-700';
                                        }
                                    }

                                    return (
                                        <button key={index}
                                            onClick={() => handleAnswer(opt, index)}
                                            className={`w-full text-left p-3 rounded-xl mb-2 font-medium border-2 ${optionClass}`}>
                                            {letter}. {opt}
                                        </button>
                                    );
                                })}

                                {result === 'correct' && (
                                    <div className="bg-green-100 text-green-600 p-3 rounded-lg text-center font-bold mt-2">
                                        ✅ Correct! +10 coins, growing to next stage!
                                    </div>
                                )}
                                {result === 'wrong' && (
                                    <div className="bg-red-100 text-red-600 p-3 rounded-lg text-center font-bold mt-2">
                                        ❌ Wrong! Correct answer: {currentQuestion.answer}. {correctAnswerText()}
                                    </div>
                                )}

                                {selected && (
                                    <button onClick={nextQuestion}
                                        className="w-full bg-green-500 text-white p-3 rounded-lg font-bold hover:bg-green-600 mt-3">
                                        Next Question →
                                    </button>
                                )}
                            </div>
                        ) : (
                            <div className="bg-white rounded-2xl shadow p-6 text-center">
                                <h3 className="text-2xl font-bold text-green-600 mb-2">
                                    🎉 Success Reached!
                                </h3>
                                <p className="text-gray-500 mb-4">
                                    You helped the character go from struggling to successful!
                                    Total coins earned: {coins}
                                </p>
                                <button onClick={startGame}
                                    className="w-full bg-green-500 text-white p-3 rounded-lg font-bold hover:bg-green-600">
                                    Play Again 🔄
                                </button>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    </div>
    );
}

export default GrowthGame;