import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Onboarding from './pages/Onboarding';
import Dashboard from './pages/Dashboard';
import Problems from './pages/Problems';
import Projects from './pages/Projects';
import Interviews from './pages/Interviews';
import Quiz from './pages/Quiz';
import MockInterview from './pages/MockInterview';

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/onboarding" element={<Onboarding />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/problems" element={<Problems />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/interviews" element={<Interviews />} />
                <Route path="/quiz" element={<Quiz />} />
                <Route path="/mockinterview" element={<MockInterview />} />
            </Routes>
        </Router>
    );
}

export default App;