import React, { useState } from 'react';
import axios from 'axios';

function Onboarding() {

    const [month, setMonth] = useState('');
    const [goal, setGoal] = useState('');
    const [companies, setCompanies] = useState('');
    const [experience, setExperience] = useState('');
    const [hours, setHours] = useState('');

    const handleSubmit = () => {
        const userId = localStorage.getItem('userId');
        
        axios.put('http://localhost:8080/updateuser/' + userId, {
            startMonth: month,
            goal: goal,
            targetCompanies: companies,
            experience: experience,
            hoursPerDay: hours
        })
        .then(response => {
            if(response.data) {
                window.location.href = '/dashboard';
            }
        })
        .catch(error => {
            console.log('Error:', error);
        });
    }
return (
    <div className="min-h-screen bg-green-50 flex items-center justify-center">
        <div className="bg-white p-8 rounded-2xl shadow-lg w-96">
            <h2 className="text-3xl font-bold text-green-600 mb-2 text-center">
                Let's Set Up!! 🌱
            </h2>
            <p className="text-gray-500 text-center mb-6">
                Tell us about your goals!!
            </p>

            <select value={month} onChange={e => setMonth(e.target.value)}
                className="w-full border border-green-300 rounded-lg p-3 mb-3">
                <option value="">Which month starting?</option>
                <option value="June">June</option>
                <option value="July">July</option>
                <option value="August">August</option>
                <option value="September">September</option>
            </select>

            <select value={goal} onChange={e => setGoal(e.target.value)}
                className="w-full border border-green-300 rounded-lg p-3 mb-3">
                <option value="">What is your goal?</option>
                <option value="Internship">Internship</option>
                <option value="FullTime">Full Time Job</option>
            </select>

            <select value={experience} onChange={e => setExperience(e.target.value)}
                className="w-full border border-green-300 rounded-lg p-3 mb-3">
                <option value="">Experience level?</option>
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
            </select>

            <select value={hours} onChange={e => setHours(e.target.value)}
                className="w-full border border-green-300 rounded-lg p-3 mb-3">
                <option value="">Hours per day?</option>
                <option value="1hr">1 Hour</option>
                <option value="2hrs">2 Hours</option>
                <option value="3hrs">3 Hours</option>
                <option value="4hrs+">4 Hours+</option>
            </select>

            <input
                type="text"
                placeholder="Target companies (Google, TCS...)"
                value={companies}
                onChange={e => setCompanies(e.target.value)}
                className="w-full border border-green-300 rounded-lg p-3 mb-4" />

            <button onClick={handleSubmit}
                className="w-full bg-green-500 text-white p-3 rounded-lg font-bold hover:bg-green-600">
                Let's Start!! 🚀
            </button>
        </div>
    </div>
);
    
}

export default Onboarding;