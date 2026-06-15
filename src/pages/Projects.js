import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Projects() {

    const [projects, setProjects] = useState([]);
    const [projectName, setProjectName] = useState('');
    const [frontendTech, setFrontendTech] = useState('');
    const [backendTech, setBackendTech] = useState('');
    const [databaseName, setDatabaseName] = useState('');
    const [status, setStatus] = useState('');
    const [githubLink, setGithubLink] = useState('');

    useEffect(() => {
        loadProjects();
    }, []);

    const loadProjects = () => {
        axios.get('http://localhost:8080/viewproject')
        .then(response => {
            setProjects(response.data);
        });
    }

    const handleAdd = () => {
        axios.post('http://localhost:8080/addproject', {
            projectName: projectName,
            frontendTech: frontendTech,
            backendTech: backendTech,
            databaseName: databaseName,
            status: status,
            githubLink: githubLink
        })
        .then(response => {
            alert('Project Added!!');
            loadProjects();
        });
    }

    return (
    <div className="min-h-screen bg-green-50">
        {/* Header */}
        <div className="bg-green-600 p-4 text-white flex items-center">
            <button onClick={() => window.location.href='/dashboard'}
                className="mr-4 text-white font-bold">← Back</button>
            <h1 className="text-2xl font-bold">Project Tracker 💼</h1>
        </div>

        <div className="p-6">
            {/* Add Project Form */}
            <div className="bg-white rounded-2xl shadow p-6 mb-6">
                <h3 className="text-xl font-bold text-green-600 mb-4">Add New Project</h3>
                <input placeholder="Project Name"
                    value={projectName}
                    onChange={e => setProjectName(e.target.value)}
                    className="w-full border border-green-300 rounded-lg p-3 mb-3 focus:outline-none focus:border-green-500" />
                <input placeholder="Frontend Tech (React, HTML)"
                    value={frontendTech}
                    onChange={e => setFrontendTech(e.target.value)}
                    className="w-full border border-green-300 rounded-lg p-3 mb-3 focus:outline-none focus:border-green-500" />
                <input placeholder="Backend Tech (Spring Boot)"
                    value={backendTech}
                    onChange={e => setBackendTech(e.target.value)}
                    className="w-full border border-green-300 rounded-lg p-3 mb-3 focus:outline-none focus:border-green-500" />
                <input placeholder="Database (MySQL)"
                    value={databaseName}
                    onChange={e => setDatabaseName(e.target.value)}
                    className="w-full border border-green-300 rounded-lg p-3 mb-3 focus:outline-none focus:border-green-500" />
                <select value={status} onChange={e => setStatus(e.target.value)}
                    className="w-full border border-green-300 rounded-lg p-3 mb-3">
                    <option value="">Select Status</option>
                    <option value="Planning">Planning</option>
                    <option value="Building">Building</option>
                    <option value="Completed">Completed</option>
                </select>
                <input placeholder="GitHub Link"
                    value={githubLink}
                    onChange={e => setGithubLink(e.target.value)}
                    className="w-full border border-green-300 rounded-lg p-3 mb-3 focus:outline-none focus:border-green-500" />
                <button onClick={handleAdd}
                    className="w-full bg-green-500 text-white p-3 rounded-lg font-bold hover:bg-green-600">
                    Add Project
                </button>
            </div>

            {/* Projects List */}
            <h3 className="text-xl font-bold text-green-600 mb-4">All Projects</h3>
            {projects.map(p => (
                <div key={p.projectId}
                    className="bg-white rounded-2xl shadow p-4 mb-3">
                    <div className="flex justify-between items-center">
                        <div>
                            <p className="font-bold text-gray-800">{p.projectName}</p>
                            <p className="text-gray-500 text-sm">
                                {p.frontendTech} + {p.backendTech}
                            </p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-sm font-bold
                            ${p.status === 'Completed' ? 'bg-green-100 text-green-600' :
                              p.status === 'Building' ? 'bg-yellow-100 text-yellow-600' :
                              'bg-blue-100 text-blue-600'}`}>
                            {p.status}
                        </span>
                    </div>
                </div>
            ))}
        </div>
    </div>
);
}

export default Projects;