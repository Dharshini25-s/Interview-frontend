import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Interviews() {

    const [interviews, setInterviews] = useState([]);
    const [companyName, setCompanyName] = useState('');
    const [role, setRole] = useState('');
    const [interviewDate, setInterviewDate] = useState('');
    const [difficulty, setDifficulty] = useState('');
    const [result, setResult] = useState('');
    const [status, setStatus] = useState('');
    const [questionsAsked, setQuestionsAsked] = useState('');

    useEffect(() => {
        loadInterviews();
    }, []);

    const loadInterviews = () => {
        axios.get('http://localhost:8080/viewinterview')
        .then(response => {
            setInterviews(response.data);
        });
    }

    const handleAdd = () => {
        axios.post('http://localhost:8080/addinterview', {
            companyName: companyName,
            role: role,
            interviewDate: interviewDate,
            difficulty: difficulty,
            result: result,
            status: status,
            questionsAsked: questionsAsked
        })
        .then(response => {
            alert('Interview Added!!');
            loadInterviews();
        });
    }

    return (
        <div className="min-h-screen bg-green-50">
            <div className="bg-green-600 p-4 text-white flex items-center">
                <button onClick={() => window.location.href='/dashboard'}
                    className="mr-4 text-white font-bold">← Back</button>
                <h1 className="text-2xl font-bold">Interview Tracker 🎯</h1>
            </div>

            <div className="p-6">
                <div className="bg-white rounded-2xl shadow p-6 mb-6">
                    <h3 className="text-xl font-bold text-green-600 mb-4">Add New Interview</h3>
                    <input placeholder="Company Name"
                        value={companyName}
                        onChange={e => setCompanyName(e.target.value)}
                        className="w-full border border-green-300 rounded-lg p-3 mb-3" />
                    <input placeholder="Role"
                        value={role}
                        onChange={e => setRole(e.target.value)}
                        className="w-full border border-green-300 rounded-lg p-3 mb-3" />
                    <input type="date"
                        value={interviewDate}
                        onChange={e => setInterviewDate(e.target.value)}
                        className="w-full border border-green-300 rounded-lg p-3 mb-3" />
                    <select value={difficulty} onChange={e => setDifficulty(e.target.value)}
                        className="w-full border border-green-300 rounded-lg p-3 mb-3">
                        <option value="">Select Difficulty</option>
                        <option value="Easy">Easy</option>
                        <option value="Medium">Medium</option>
                        <option value="Hard">Hard</option>
                    </select>
                    <select value={status} onChange={e => setStatus(e.target.value)}
                        className="w-full border border-green-300 rounded-lg p-3 mb-3">
                        <option value="">Select Status</option>
                        <option value="UPCOMING">Upcoming</option>
                        <option value="COMPLETED">Completed</option>
                    </select>
                    <select value={result} onChange={e => setResult(e.target.value)}
                        className="w-full border border-green-300 rounded-lg p-3 mb-3">
                        <option value="">Select Result</option>
                        <option value="Selected">Selected</option>
                        <option value="Rejected">Rejected</option>
                        <option value="Pending">Pending</option>
                    </select>
                    <input placeholder="Questions Asked"
                        value={questionsAsked}
                        onChange={e => setQuestionsAsked(e.target.value)}
                        className="w-full border border-green-300 rounded-lg p-3 mb-3" />
                    <button onClick={handleAdd}
                        className="w-full bg-green-500 text-white p-3 rounded-lg font-bold hover:bg-green-600">
                        Add Interview
                    </button>
                </div>

                <h3 className="text-xl font-bold text-green-600 mb-4">All Interviews</h3>
                {interviews.map(i => (
                    <div key={i.interviewId}
                        className="bg-white rounded-2xl shadow p-4 mb-3">
                        <div className="flex justify-between items-center">
                            <div>
                                <p className="font-bold text-gray-800">{i.companyName}</p>
                                <p className="text-gray-500 text-sm">{i.role} — {i.interviewDate}</p>
                            </div>
                            <span className={`px-3 py-1 rounded-full text-sm font-bold
                                ${i.status === 'COMPLETED' ? 'bg-green-100 text-green-600' :
                                  'bg-yellow-100 text-yellow-600'}`}>
                                {i.status}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Interviews;