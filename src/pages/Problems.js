import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Problems() {

    const [problems, setProblems] = useState([]);
    const [problemName, setProblemName] = useState('');
    const [level, setLevel] = useState('');
    const [algorithm, setAlgorithm] = useState('');
    const [time, setTime] = useState('');
    const [itInterview, setItInterview] = useState(false);

    useEffect(() => {
        loadProblems();
    }, []);

    const loadProblems = () => {
        axios.get('http://localhost:8080/viewproblem')
        .then(response => {
            setProblems(response.data);
        });
    }

    const handleAdd = () => {
        axios.post('http://localhost:8080/addproblem', {
            problemName: problemName,
            level: level,
            algorithm: algorithm,
            time: time,
            itInterview: itInterview
        })
        .then(response => {
            alert('Problem Added!!');
            loadProblems();
        });
    }
return (
    <div className="min-h-screen bg-green-50">
        {/* Header */}
        <div className="bg-green-600 p-4 text-white flex items-center">
            <button onClick={() => window.location.href='/dashboard'}
                className="mr-4 text-white font-bold">← Back</button>
            <h1 className="text-2xl font-bold">DSA Problem Tracker 📝</h1>
        </div>

        <div className="p-6">
            {/* Add Problem Form */}
            <div className="bg-white rounded-2xl shadow p-6 mb-6">
                <h3 className="text-xl font-bold text-green-600 mb-4">Add New Problem</h3>
                <input placeholder="Problem Name"
                    value={problemName}
                    onChange={e => setProblemName(e.target.value)}
                    className="w-full border border-green-300 rounded-lg p-3 mb-3 focus:outline-none focus:border-green-500" />
                <select value={level} onChange={e => setLevel(e.target.value)}
                    className="w-full border border-green-300 rounded-lg p-3 mb-3">
                    <option value="">Select Level</option>
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                </select>
                <input placeholder="Algorithm"
                    value={algorithm}
                    onChange={e => setAlgorithm(e.target.value)}
                    className="w-full border border-green-300 rounded-lg p-3 mb-3 focus:outline-none focus:border-green-500" />
                <input placeholder="Time (minutes)" type="number"
                    value={time}
                    onChange={e => setTime(e.target.value)}
                    className="w-full border border-green-300 rounded-lg p-3 mb-3 focus:outline-none focus:border-green-500" />
                <label className="flex items-center mb-4">
                    <input type="checkbox"
                        checked={itInterview}
                        onChange={e => setItInterview(e.target.checked)}
                        className="mr-2" />
                    <span className="text-gray-600">Asked in Interview?</span>
                </label>
                <button onClick={handleAdd}
                    className="w-full bg-green-500 text-white p-3 rounded-lg font-bold hover:bg-green-600">
                    Add Problem
                </button>
            </div>

            {/* Problems List */}
            <h3 className="text-xl font-bold text-green-600 mb-4">All Problems</h3>
            {problems.map(p => (
                <div key={p.problemno}
                    className="bg-white rounded-2xl shadow p-4 mb-3 flex justify-between items-center">
                    <div>
                        <p className="font-bold text-gray-800">{p.problemName}</p>
                        <p className="text-gray-500 text-sm">{p.algorithm}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-bold
                        ${p.level === 'Easy' ? 'bg-green-100 text-green-600' : 
                          p.level === 'Medium' ? 'bg-yellow-100 text-yellow-600' : 
                          'bg-red-100 text-red-600'}`}>
                        {p.level}
                    </span>
                </div>
            ))}
        </div>
    </div>
);
    
}

export default Problems;