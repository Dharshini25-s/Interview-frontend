import React, { useState } from 'react';
import Groq from 'groq-sdk';

const groq = new Groq({ 
    apiKey: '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',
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
            model:'llama-3.3-70b-versatile',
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
             model:'llama-3.3-70b-versatile',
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
        <div className="min-h-screen bg-green-50">
            <div className="bg-green-600 p-4 text-white flex items-center justify-between">
                <div className="flex items-center">
                    <button onClick={() => window.location.href='/dashboard'}
                        className="mr-4 font-bold">← Back</button>
                    <h1 className="text-2xl font-bold">Mock Interview 🎯</h1>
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
                            Setup Your Mock Interview!! 🚀
                        </h3>

                        <label className="text-gray-600 font-bold mb-2 block">Select Role:</label>
                        <select value={role} onChange={e => setRole(e.target.value)}
                            className="w-full border border-green-300 rounded-lg p-3 mb-4">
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
                            className="w-full bg-green-500 text-white p-3 rounded-lg font-bold hover:bg-green-600 disabled:bg-gray-300">
                            Start Mock Interview!! 🎯
                        </button>
                    </div>
                ) : (
                    <div>
                        {/* Difficulty Badge */}
                        <div className="flex justify-between items-center mb-4">
                            <span className={`px-3 py-1 rounded-full text-sm font-bold
                                ${difficulty === 'Easy' ? 'bg-green-100 text-green-600' :
                                  difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-600' :
                                  'bg-red-100 text-red-600'}`}>
                                {difficulty} Level
                            </span>
                            <span className="text-gray-500">{role} — {company}</span>
                        </div>

                        {/* Question */}
                        <div className="bg-white rounded-2xl shadow p-6 mb-4">
                            <h3 className="text-green-600 font-bold mb-2">Question:</h3>
                            {loading && !question ? (
                                <p className="text-gray-500">Generating question... 🤔</p>
                            ) : (
                                <p className="text-gray-800 font-medium">{question}</p>
                            )}
                        </div>

                        {/* Answer Box */}
                        {question && !feedback && (
                            <div className="bg-white rounded-2xl shadow p-6 mb-4">
                                <h3 className="text-green-600 font-bold mb-2">Your Answer:</h3>
                                <textarea
                                    value={userAnswer}
                                    onChange={e => setUserAnswer(e.target.value)}
                                    placeholder="Type your answer here..."
                                    rows={5}
                                    className="w-full border border-green-300 rounded-lg p-3 focus:outline-none focus:border-green-500"
                                />
                                <button onClick={evaluateAnswer}
                                    disabled={loading || !userAnswer.trim()}
                                    className="w-full bg-green-500 text-white p-3 rounded-lg font-bold hover:bg-green-600 mt-3 disabled:bg-gray-300">
                                    {loading ? 'Evaluating...' : 'Submit Answer!!'}
                                </button>
                            </div>
                        )}

                        {/* Feedback */}
                        {feedback && (
                            <div className="bg-white rounded-2xl shadow p-6 mb-4">
                                <h3 className="text-green-600 font-bold mb-2">AI Feedback:</h3>
                                <p className="text-gray-700 whitespace-pre-line">{feedback}</p>
                            </div>
                        )}

                        {/* Next Question */}
                        {feedback && (
                            <button onClick={generateQuestion}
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

export default MockInterview;