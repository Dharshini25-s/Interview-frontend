import React, { useState } from 'react';
import Groq from 'groq-sdk';

const groq = new Groq({ 
    apiKey: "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",
    dangerouslyAllowBrowser: true 
});

function MockInterview() {
    const [role, setRole] = useState('');
    const [company, setCompany] = useState('');
    const [difficulty, setDifficulty] = useState('Easy');
    const [question, setQuestion] = useState('');
    const [userAnswer, setUserAnswer] = useState('');
    const [feedback, setFeedback] = useState('');
    const [loading, setLoading] = useState(false);
    const [started, setStarted] = useState(false);
    const [score, setScore] = useState(0);
    const [questionCount, setQuestionCount] = useState(0);

    const generateQuestion = async () => {
        setLoading(true);
        setFeedback('');
        setUserAnswer('');

        const response = await groq.chat.completions.create({
            messages: [{
                role: 'user',
                content: `Generate ONE ${difficulty} level technical interview question for a ${role} position at a ${company} type company. 
                Just give the question directly, no extra text.`
            }],
            model:'openai/gpt-oss-120b',
        });

        setQuestion(response.choices[0].message.content);
        setQuestionCount(prev => prev + 1);
        setLoading(false);
    }

    const evaluateAnswer = async () => {
        if(!userAnswer.trim()) return;
        setLoading(true);

        const response = await groq.chat.completions.create({
            messages: [{
                role: 'user',
                content: `Interview Question: ${question}
                
                Candidate Answer: ${userAnswer}
                
                Evaluate this answer and give:
                1. Score out of 10
                2. What was good
                3. What was missing
                4. Model answer in 2-3 lines
                
                Be encouraging but honest!!`
            }],
             model:'openai/gpt-oss-120b',
        });

        const feedbackText = response.choices[0].message.content;
        setFeedback(feedbackText);
        
        // Extract score and update
        const scoreMatch = feedbackText.match(/(\d+)\/10/);
        if(scoreMatch && parseInt(scoreMatch[1]) >= 7) {
            setScore(prev => prev + 1);
            if(difficulty === 'Easy') setDifficulty('Medium');
            else if(difficulty === 'Medium') setDifficulty('Hard');
        } else {
            if(difficulty === 'Hard') setDifficulty('Medium');
            else if(difficulty === 'Medium') setDifficulty('Easy');
        }
        
        setLoading(false);
    }

    const startInterview = () => {
        setStarted(true);
        setScore(0);
        setQuestionCount(0);
        generateQuestion();
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#eef4ff] via-[#f8f5ff] to-[#fff4f8] relative overflow-hidden">
               <div className="mx-4 mt-4 px-6 py-4 rounded-3xl
    bg-white/80 backdrop-blur-xl
    border border-white/70
    shadow-[0_15px_45px_rgba(70,60,140,0.12)]
    flex items-center justify-between">
                <div className="flex items-center">
                    <button
    onClick={() => window.location.href='/dashboard'}
    className="mr-5 w-12 h-12 rounded-2xl
        bg-white/80 border border-gray-200
        text-2xl text-gray-700
        hover:bg-white hover:scale-105
        transition-all duration-200">
    ←
</button>
<div>
    

    <h1 className="text-[30px]font-bold text-gray-900 tracking-tight">
        Mock Interview 🎯
    </h1>
</div>
                </div>
                {started && (
                    <div className="
    px-5 py-3 rounded-2xl
    bg-gradient-to-r from-indigo-50 to-pink-50
    border border-indigo-100
    text-indigo-700
    font-bold text-lg
    shadow-sm
">
    🏆 Score: {score}/{questionCount}
</div>
                )}
            </div>
<div className="px-6 py-5 max-w-[1280px] mx-auto">
                {!started ? (
                    <div className="
    bg-white/75
    backdrop-blur-xl
    border border-white/80
    rounded-[28px]
    shadow-[0_20px_60px_rgba(70,60,140,0.12)]
    p-8
">
                       <h3 className="text-2xl font-bold text-gray-900 mb-2">
    Setup Your Mock Interview 🚀
</h3>

<div className="w-10 h-1 rounded-full bg-gradient-to-r from-indigo-500 to-pink-500 mb-6"></div>

<p className="text-gray-500 mb-7">
    Tell us your preferences to get started.
</p>

                        <label className="text-gray-600 font-bold mb-2 block">Select Role:</label>
                        <select value={role} onChange={e => setRole(e.target.value)}
                            className="
    w-full
    bg-white/80
    border border-gray-200
    rounded-xl
    p-3.5
    mb-5
    text-gray-800
    shadow-sm
    focus:outline-none
    focus:ring-2
    focus:ring-indigo-300
    transition-all
">
                            <option value="">Select Role</option>
                            <option value="Frontend Developer">Frontend Developer</option>
                            <option value="Backend Developer">Backend Developer</option>
                            <option value="Full Stack Developer">Full Stack Developer</option>
                            <option value="Java Developer">Java Developer</option>
                            <option value="React Developer">React Developer</option>
                        </select>

                        <label className="text-gray-600 font-bold mb-2 block">Company Type:</label>
                        <select value={company} onChange={e => setCompany(e.target.value)}
                            className="w-full border border-green-300 rounded-lg p-3 mb-4">
                            <option value="">Select Company Type</option>
                            <option value="Product Based">Product Based (Google, Amazon)</option>
                            <option value="Service Based">Service Based (TCS, Infosys)</option>
                            <option value="Startup">Startup</option>
                            <option value="MNC">MNC</option>
                        </select>

                        <label className="text-gray-600 font-bold mb-2 block">Difficulty:</label>
                        <select value={difficulty} onChange={e => setDifficulty(e.target.value)}
                            className="w-full border border-green-300 rounded-lg p-3 mb-4">
                            <option value="Easy">Easy (Fresher)</option>
                            <option value="Medium">Medium (1-2 years)</option>
                            <option value="Hard">Hard (3+ years)</option>
                        </select>

                        <button onClick={startInterview}
                            disabled={!role || !company}
                            className="
    w-full
    bg-gradient-to-r
    from-blue-600
    via-indigo-600
    to-pink-500
    text-white
    p-3.5
    rounded-xl
    font-bold
    shadow-lg
    shadow-indigo-200
    hover:scale-[1.01]
    hover:shadow-xl
    transition-all duration-200
    disabled:from-gray-300
    disabled:via-gray-300
    disabled:to-gray-300
">
                            Start Mock Interview!! 🎯
                        </button>
                    </div>
                ) : (
                    <div>
                        {/* Difficulty Badge */}
                        <div className="
    bg-white/75
    backdrop-blur-xl
    border border-white/80
    rounded-2xl
   shadow-[0_10px_30px_rgba(70,60,140,0.08)]
    px-5 py-4
    mb-4
    flex justify-between items-center
">
                            <span className={`px-3 py-1 rounded-full text-sm font-bold
                                ${difficulty === 'Easy' ? 'bg-green-100 text-green-600' : 
  difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-600' : 
  'bg-red-100 text-red-600'}`}>
                                {difficulty} Level
                            </span>
                            <span className="text-gray-500">{role} — {company}</span>
                        </div>

                        {/* Question */}
                        <div className="
    bg-white/80
    backdrop-blur-xl
    border border-white/80
    rounded-[26px]
    shadow-[0_15px_45px_rgba(70,60,140,0.10)]
    p-7 py-6
    mb-4
">
<h3 className="text-indigo-600 font-bold mb-3 text-lg">
    💬 Question
</h3>
                            {loading && !question ? (
                                <p className="text-gray-500">Generating question... 🤔</p>
                            ) : (

<p className="text-gray-900 text-[19px] font-semibold leading-relaxed">
    {question}
</p>)}
                        </div>

                        {/* Answer Box */}
                        {question && !feedback && (
                            <div className="
    bg-white/80
    backdrop-blur-xl
    border border-white/80
    rounded-[26px]
    shadow-[0_15px_45px_rgba(70,60,140,0.10)]
    p-7 py-6
    mb-4
">
<h3 className="text-indigo-600 font-bold mb-3 text-lg">
    ✎ Your Answer
</h3>
                                <textarea
                                    value={userAnswer}
                                    onChange={e => setUserAnswer(e.target.value)}
                                    placeholder="Type your answer here...Explain your approach clearly."
                                    rows={4}
className="
    w-full
    min-h-[135px]
    bg-white/70
    border border-gray-200
    rounded-2xl
    p-4
    text-gray-800
    resize-none
    focus:outline-none
    focus:ring-2
    focus:ring-indigo-300
    transition-all
"                                />
                                <button onClick={evaluateAnswer}
                                    disabled={loading || !userAnswer.trim()}
                                    className="
    w-full
    bg-gradient-to-r
    from-blue-600
    via-indigo-600
    to-pink-500
    text-white
    py-3.5
    rounded-xl
    font-semibold
    mt-4
    shadow-lg
    shadow-indigo-200/50
    hover:shadow-xl
    hover:-translate-y-0.5
    transition-all
    duration-200
    disabled:from-gray-300
    disabled:via-gray-300
    disabled:to-gray-300
    disabled:shadow-none
    disabled:transform-none">
                                    {loading ? 'Evaluating...' : 'Submit Answer->'}
                                </button>
                            </div>
                        )}

                        {/* Feedback */}
                        {feedback && (
                            <div className="
    bg-white/80
    backdrop-blur-xl
    border border-white/80
    rounded-[26px]
    shadow-[0_15px_45px_rgba(70,60,140,0.10)]
    p-7
    mb-5
">
<h3 className="text-indigo-600 font-bold mb-4 text-lg">
    ✨ AI Feedback
</h3>
                                <p className="text-gray-700 whitespace-pre-line">{feedback}</p>
                            </div>
                        )}

                        {/* Next Question */}
                        {feedback && (
                            <button onClick={generateQuestion}
                                className="
    w-full
    bg-gradient-to-r
    from-blue-600
    via-indigo-600
    to-pink-500
    text-white
    p-3.5
    rounded-xl
    font-bold
    shadow-lg
    hover:scale-[1.01]
    transition-all
">
                                Next Question →
                            </button>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

export default MockInterview;