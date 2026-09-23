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
import GrowthGame from './pages/GrowthGame';
import Roadmap from './pages/Roadmap';
import ProtectedRoute from './routes/ProtectedRoute';
import ProblemDetail from './pages/ProblemDetail';
import EditProject from './pages/Editproject';
function App() {
    

    return (
        <Router>
            <Routes>
                {/* Auth Pages (No Sidebar) */}
                <Route path="/" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/onboarding" element={<Onboarding />} />

                {/* App Pages (With Sidebar) */}
                <Route
    path="/dashboard"
    element={
        <ProtectedRoute>
            <Dashboard />
        </ProtectedRoute>
    }
/>
                <Route path="/problems" element={<Problems />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/interviews" element={<Interviews />} />
                <Route path="/quiz" element={<Quiz />} />
                <Route path="/mockinterview" element={<MockInterview />} />
                <Route path="/growthgame" element={<GrowthGame />} />
               
                <Route path="/roadmap" element={<Roadmap />} />
                <Route path="/problem/:id" element={<ProblemDetail />} />
                <Route path="/project/edit/:id" element={<EditProject />} />

                {/* Future Pages */}
                {/* <Route path="/profile" element={<Profile />} /> */}
                {/* <Route path="/settings" element={<Settings />} /> */}
                {/* <Route path="/progress" element={<Progress />} /> */}
            </Routes>
        </Router>
    );
}

export default App;