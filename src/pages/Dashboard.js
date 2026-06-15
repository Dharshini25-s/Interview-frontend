import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Dashboard() {
    const userName = localStorage.getItem('userName');
    const [problemCount, setProblemCount] = useState(0);
    const [projectCount, setProjectCount] = useState(0);
    const [interviewCount, setInterviewCount] = useState(0);

    useEffect(() => {
        axios.get('http://localhost:8080/viewproblem')
            .then(res => setProblemCount(res.data.length));
        
        axios.get('http://localhost:8080/viewproject')
            .then(res => setProjectCount(res.data.length));
        
        axios.get('http://localhost:8080/viewinterview')
            .then(res => setInterviewCount(res.data.length));
    }, []);

    return (
        <div className="min-h-screen bg-green-50">
            
            {/* Header */}
            <div className="bg-green-600 p-4 text-white flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold">PrepFlow 🚀</h1>
                    <p className="text-green-100">Welcome back, {userName}!!</p>
                </div>
                <button
                    onClick={() => {
                        localStorage.clear();
                        window.location.href='/';
                    }}
                    className="bg-white text-green-600 px-4 py-2 rounded-lg font-bold hover:bg-green-50">
                    Logout
                </button>
            </div>

            <div className="p-6">
                <h2 className="text-2xl font-bold text-green-700 mb-6">
                    Your Dashboard
                </h2>

                {/* Statistics */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="bg-white rounded-2xl shadow p-4 text-center">
                        <p className="text-3xl font-bold text-green-600">{problemCount}</p>
                        <p className="text-gray-500 text-sm">Problems Solved</p>
                    </div>
                    <div className="bg-white rounded-2xl shadow p-4 text-center">
                        <p className="text-3xl font-bold text-green-600">{projectCount}</p>
                        <p className="text-gray-500 text-sm">Projects Built</p>
                    </div>
                    <div className="bg-white rounded-2xl shadow p-4 text-center">
                        <p className="text-3xl font-bold text-green-600">{interviewCount}</p>
                        <p className="text-gray-500 text-sm">Interviews Done</p>
                    </div>
                </div>

                {/* Quick Action Cards */}
                <div className="grid grid-cols-3 gap-4">
                    <div className="bg-white rounded-2xl shadow p-6 text-center">
                        <p className="text-4xl mb-2">📝</p>
                        <h3 className="text-lg font-bold text-green-600">Problems</h3>
                        <p className="text-gray-500 text-sm mb-4">Track DSA problems</p>
                        <button
                            onClick={() => window.location.href='/problems'}
                            className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 w-full">
                            Add Problem
                        </button>
                    </div>

                    <div className="bg-white rounded-2xl shadow p-6 text-center">
                        <p className="text-4xl mb-2">💼</p>
                        <h3 className="text-lg font-bold text-green-600">Projects</h3>
                        <p className="text-gray-500 text-sm mb-4">Track your projects</p>
                        <button
                            onClick={() => window.location.href='/projects'}
                            className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 w-full">
                            Add Project
                        </button>
                    </div>

                    <div className="bg-white rounded-2xl shadow p-6 text-center">
                        <p className="text-4xl mb-2">🎯</p>
                        <h3 className="text-lg font-bold text-green-600">Interviews</h3>
                        <p className="text-gray-500 text-sm mb-4">Track interviews</p>
                        <button
                            onClick={() => window.location.href='/interviews'}
                            className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 w-full">
                            Add Interview
                        </button>
                    </div>
                    <div className="bg-white rounded-2xl shadow p-6 text-center">
    <p className="text-4xl mb-2">🧠</p>
    <h3 className="text-lg font-bold text-green-600">Smart Quiz</h3>
    <p className="text-gray-500 text-sm mb-4">Adaptive learning!!</p>
    <button
        onClick={() => window.location.href='/quiz'}
        className="bg-green-500 text-white px=4 py-2 rounded-lg hover:bg-green-600 w-full">
        Start Quiz
    </button>
</div>
                </div>
            </div>
        </div>
    );
}

export default Dashboard;