import React, { useState } from 'react';
import axios from 'axios';

function Register() {
     const [name, setname] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');

    const handleRegister= () => {
        axios.post('http://localhost:8080/register', {
            name:name,
            email: email,
            password: password
        })
        .then(response => {
            if(response.data) {
                localStorage.setItem('userId', response.data.id);
localStorage.setItem('userName', response.data.name);
window.location.href = '/onboarding';
                setMessage('Registeration Success!! Welcome ' + response.data.name);
            } else {
                setMessage('Email already registered!!');
            }
        })
        .catch(error => {
            setMessage('Login failed!!');
        });
    }
return (
    <div className="min-h-screen bg-green-50 flex items-center justify-center">
        <div className="bg-white p-8 rounded-2xl shadow-lg w-96">
            <h2 className="text-3xl font-bold text-green-600 mb-6 text-center">
                Create Account 🌱
            </h2>
            <input
                type="text"
                placeholder="Enter Name"
                value={name}
                onChange={e => setname(e.target.value)}
                className="w-full border border-green-300 rounded-lg p-3 mb-4 focus:outline-none focus:border-green-500"
            />
            <input
                type="email"
                placeholder="Enter Email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full border border-green-300 rounded-lg p-3 mb-4 focus:outline-none focus:border-green-500"
            />
            <input
                type="password"
                placeholder="Enter Password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full border border-green-300 rounded-lg p-3 mb-4 focus:outline-none focus:border-green-500"
            />
            <button
                onClick={handleRegister}
                className="w-full bg-green-500 text-white p-3 rounded-lg font-bold hover:bg-green-600">
                Register
            </button>
            <p className="text-center mt-4 text-gray-500">{message}</p>
            <p className="text-center mt-2">
                Already have account?
                <a href="/" className="text-green-500 font-bold ml-1">
                    Login
                </a>
            </p>
        </div>
    </div>
);
    
}

export default Register;