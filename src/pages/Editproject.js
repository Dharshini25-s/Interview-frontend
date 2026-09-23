import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import {
    FaArrowLeft, FaFolderOpen, FaGithub, FaTrash, FaSave,
    FaCode, FaServer, FaDatabase, FaFlag,
    FaCheckCircle, FaExclamationTriangle, FaLightbulb, FaRocket
} from 'react-icons/fa';

function EditProject() {
    const { id } = useParams();
    const [loaded, setLoaded] = useState(false);
    const [projectId, setProjectId] = useState(null);
    const [projectName, setProjectName] = useState('');
    const [frontendTech, setFrontendTech] = useState('');
    const [backendTech, setBackendTech] = useState('');
    const [databaseName, setDatabaseName] = useState('');
    const [status, setStatus] = useState('');
    const [githubLink, setGithubLink] = useState('');

    // Progress journal fields
    const [progress, setProgress] = useState('');
    const [whereLagged, setWhereLagged] = useState('');
    const [howOvercome, setHowOvercome] = useState('');
    const [nextSteps, setNextSteps] = useState('');

    useEffect(() => {
        axios.get('http://localhost:8080/viewproject')
            .then(response => {
                const match = response.data.find(p => String(p.projectId) === String(id));
                if (match) {
                    setProjectId(match.projectId);
                    setProjectName(match.projectName || '');
                    setFrontendTech(match.frontendTech || '');
                    setBackendTech(match.backendTech || '');
                    setDatabaseName(match.databaseName || '');
                    setStatus(match.status || '');
                    setGithubLink(match.githubLink || '');
                    setProgress(match.progress || '');
                    setWhereLagged(match.whereLagged || '');
                    setHowOvercome(match.howOvercome || '');
                    setNextSteps(match.nextSteps || '');
                } else {
                    alert('Project not found.');
                    window.location.href = '/projects';
                }
                setLoaded(true);
            })
            .catch(error => {
                console.error('Error loading project:', error);
                alert('Failed to load project.');
            });
    }, [id]);

    const handleUpdate = () => {
        if (!projectName) { alert('Project Name is required!'); return; }
        axios.post('http://localhost:8080/updateproject', {
            projectId: projectId,
            projectName: projectName,
            frontendTech: frontendTech,
            backendTech: backendTech,
            databaseName: databaseName,
            status: status,
            githubLink: githubLink,
            progress: progress,
            whereLagged: whereLagged,
            howOvercome: howOvercome,
            nextSteps: nextSteps
        })
        .then(() => {
            window.location.href = '/projects';
        })
        .catch(error => {
            console.error('Error updating project:', error);
            alert('Failed to update project. Please try again.');
        });
    };

    const handleDelete = () => {
        if (!window.confirm('Delete this project? This cannot be undone.')) return;
        axios.delete(`http://localhost:8080/deleteproject/${projectId}`)
            .then(() => {
                window.location.href = '/projects';
            })
            .catch(error => {
                console.error('Error deleting project:', error);
                alert('Failed to delete project. Please try again.');
            });
    };

    const labelClass = "block text-[13px] font-semibold text-slate-700 mb-1.5";
    const inputWrap = "flex items-center gap-3 bg-white border border-slate-200 rounded-xl px-4 py-3 focus-within:border-emerald-400 focus-within:ring-2 focus-within:ring-emerald-100 transition-all";
    const inputBare = "w-full bg-transparent border-0 text-[14px] font-medium text-slate-800 placeholder-slate-400 focus:outline-none";
    const journalLabel = "flex items-center gap-2 text-[13px] font-semibold text-slate-700 mb-1.5";
    const journalTextarea = "w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-[14px] leading-relaxed text-slate-800 placeholder-slate-400 focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 transition-all resize-none";

    if (!loaded) {
        return (
            <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#F4F6FA' }}>
                <p className="text-slate-400 text-sm font-medium">Loading...</p>
            </div>
        );
    }

    return (
        <div
            className="min-h-screen"
            style={{
                backgroundColor: '#F4F6FA',
                backgroundImage:
                    'linear-gradient(rgba(15,23,42,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.035) 1px, transparent 1px)',
                backgroundSize: '22px 22px',
                fontFamily: 'Inter, sans-serif',
            }}
        >
            <div className="px-4 sm:px-6 py-6 max-w-2xl mx-auto">

                {/* Header */}
                <div className="flex items-center gap-4 bg-white rounded-2xl shadow-sm border border-slate-100 px-5 py-4 mb-6">
                    <button onClick={() => window.location.href = '/projects'}
                        className="flex items-center gap-2 text-emerald-600 text-sm font-semibold px-4 py-2 rounded-full bg-emerald-50 hover:bg-emerald-100 transition shrink-0">
                        <FaArrowLeft size={12} /> Back
                    </button>
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
                        <FaFolderOpen className="text-emerald-500" size={17} />
                    </div>
                    <div className="flex-1 min-w-0">
                        <h1 className="text-slate-800 text-lg font-bold tracking-tight leading-tight">Edit Project</h1>
                        <p className="text-slate-400 text-xs font-medium truncate">{projectName || 'Update project details'}</p>
                    </div>
                </div>

                {/* Project Details */}
                <div className="relative bg-white rounded-2xl shadow-sm border border-slate-100 p-6 mb-6 overflow-hidden">

                    <div aria-hidden="true" className="absolute -top-8 -right-8 w-40 h-40 rounded-full bg-emerald-50 blur-2xl" />

                    <div className="relative flex items-center gap-3 mb-6">
                        <div className="w-11 h-11 rounded-full bg-gradient-to-br from-emerald-400 to-teal-400 flex items-center justify-center shadow-md shadow-emerald-200 shrink-0">
                            <FaSave className="text-white" size={15} />
                        </div>
                        <div>
                            <h2 className="text-slate-800 text-lg font-bold tracking-tight">Project Details</h2>
                            <p className="text-slate-400 text-xs font-medium">Update the information for this project.</p>
                        </div>
                    </div>

                    <div className="relative mb-4">
                        <label className={labelClass}>Project Name</label>
                        <div className={inputWrap}>
                            <FaFolderOpen className="text-emerald-400 shrink-0" size={14} />
                            <input placeholder="e.g. Portfolio Site"
                                value={projectName}
                                onChange={e => setProjectName(e.target.value)}
                                className={inputBare} />
                        </div>
                    </div>

                    <div className="relative grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div>
                            <label className={labelClass}>Frontend Tech</label>
                            <div className={inputWrap}>
                                <FaCode className="text-blue-400 shrink-0" size={14} />
                                <input placeholder="React"
                                    value={frontendTech}
                                    onChange={e => setFrontendTech(e.target.value)}
                                    className={inputBare} />
                            </div>
                        </div>
                        <div>
                            <label className={labelClass}>Backend Tech</label>
                            <div className={inputWrap}>
                                <FaServer className="text-violet-400 shrink-0" size={14} />
                                <input placeholder="Spring Boot"
                                    value={backendTech}
                                    onChange={e => setBackendTech(e.target.value)}
                                    className={inputBare} />
                            </div>
                        </div>
                    </div>

                    <div className="relative grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div>
                            <label className={labelClass}>Database</label>
                            <div className={inputWrap}>
                                <FaDatabase className="text-amber-400 shrink-0" size={14} />
                                <input placeholder="MySQL"
                                    value={databaseName}
                                    onChange={e => setDatabaseName(e.target.value)}
                                    className={inputBare} />
                            </div>
                        </div>
                        <div>
                            <label className={labelClass}>Select Status</label>
                            <div className={inputWrap}>
                                <FaFlag className="text-amber-400 shrink-0" size={14} />
                                <select value={status} onChange={e => setStatus(e.target.value)}
                                    className={`${inputBare} ${status ? '' : 'text-slate-400'} cursor-pointer`}>
                                    <option value="">Choose status</option>
                                    <option value="Planning">Planning</option>
                                    <option value="Building">Building</option>
                                    <option value="Completed">Completed</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className="relative mb-6">
                        <label className={labelClass}>GitHub Link</label>
                        <div className={inputWrap}>
                            <FaGithub className="text-slate-500 shrink-0" size={14} />
                            <input placeholder="https://github.com/..."
                                value={githubLink}
                                onChange={e => setGithubLink(e.target.value)}
                                className={inputBare} />
                        </div>
                    </div>

                    <div className="relative flex justify-between items-center">
                        <button onClick={handleDelete}
                            className="flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold text-red-600 bg-red-50 hover:bg-red-100 transition">
                            <FaTrash size={12} /> Delete
                        </button>
                        <button onClick={handleUpdate}
                            className="flex items-center gap-2 px-7 py-3 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-500 hover:to-teal-500 shadow-lg shadow-emerald-200 transition">
                            <FaSave size={12} /> Save Changes
                        </button>
                    </div>
                </div>

                {/* Progress Journal */}
                <div className="flex items-center gap-2 mb-3">
                    <FaLightbulb className="text-emerald-500" size={16} />
                    <h2 className="text-slate-800 text-base font-bold tracking-tight">Progress Journal</h2>
                </div>

                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">

                    <div className="mb-4">
                        <label className={journalLabel}>
                            <FaCheckCircle className="text-emerald-500" size={13} />
                            Progress — what's done so far
                        </label>
                        <textarea rows={3} placeholder="e.g. Set up CRUD for projects, connected React to Spring Boot..."
                            value={progress}
                            onChange={e => setProgress(e.target.value)}
                            className={journalTextarea} />
                    </div>

                    <div className="mb-4">
                        <label className={journalLabel}>
                            <FaExclamationTriangle className="text-amber-500" size={13} />
                            Where I lagged
                        </label>
                        <textarea rows={3} placeholder="e.g. Got stuck on CORS errors between frontend and backend..."
                            value={whereLagged}
                            onChange={e => setWhereLagged(e.target.value)}
                            className={journalTextarea} />
                    </div>

                    <div className="mb-4">
                        <label className={journalLabel}>
                            <FaLightbulb className="text-blue-500" size={13} />
                            How I overcame it
                        </label>
                        <textarea rows={3} placeholder="e.g. Added @CrossOrigin annotation, read Spring docs on CORS config..."
                            value={howOvercome}
                            onChange={e => setHowOvercome(e.target.value)}
                            className={journalTextarea} />
                    </div>

                    <div>
                        <label className={journalLabel}>
                            <FaRocket className="text-violet-500" size={13} />
                            Next steps — where to pick up
                        </label>
                        <textarea rows={3} placeholder="e.g. Build the edit page, add validation on the form..."
                            value={nextSteps}
                            onChange={e => setNextSteps(e.target.value)}
                            className={journalTextarea} />
                    </div>

                </div>
            </div>
        </div>
    );
}

export default EditProject;