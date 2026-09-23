import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Problems() {
    const [problems, setProblems] = useState([]);
    const [problemName, setProblemName] = useState('');
    const [level, setLevel] = useState('');
    const [algorithm, setAlgorithm] = useState('');
    const [time, setTime] = useState('');
    const [itInterview, setItInterview] = useState(false);
    const [sortFilter, setSortFilter] = useState('all');
    const [videoUrl, setVideoUrl] = useState('');
    const [channelName, setChannelName] = useState('');
    const [codeContent, setCodeContent] = useState('');

    useEffect(() => { loadProblems(); }, []);

    const loadProblems = () => {
        axios.get('http://localhost:8080/viewproblem')
            .then(response => setProblems(response.data));
    };

    const handleAdd = () => {
        if (!problemName || !level) { alert('Please fill Problem Name and Level!'); return; }
        axios.post('http://localhost:8080/addproblem', { problemName, level, algorithm, time, itInterview, videoUrl, channelName })
            .then(() => {
                loadProblems();
                setProblemName(''); setLevel(''); setAlgorithm(''); setTime(''); setItInterview(false);
                 setVideoUrl(''); setChannelName('');
            });
    };

    const filteredProblems = sortFilter === 'all' ? problems : problems.filter(p => p.level === sortFilter);

    const levelColor = { Easy: '#22c55e', Medium: '#f59e0b', Hard: '#ef4444' };
    const levelBg = { Easy: 'rgba(34,197,94,0.15)', Medium: 'rgba(245,158,11,0.15)', Hard: 'rgba(239,68,68,0.15)' };

    const getLevelIcon = (level) => {
        if (level === 'Easy') return (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2.5">
                <circle cx="12" cy="12" r="10"/><path d="M8 12l3 3 5-5"/>
            </svg>
        );
        if (level === 'Medium') return (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2.5">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
            </svg>
        );
        return (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2.5">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
        );
    };

    const inputStyle = {
        width: '100%',
        boxSizing: 'border-box',
        border: '1px solid rgba(255,255,255,0.5)',
        borderRadius: '10px',
        padding: '11px 14px',
        fontSize: '14px',
        color: '#0c4a6e',
        outline: 'none',
        fontFamily: 'Inter, sans-serif',
        background: 'rgba(255,255,255,0.5)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        transition: 'border 0.2s, box-shadow 0.2s',
    };

    const labelStyle = {
        display: 'block',
        color: '#0369a1',
        fontSize: '12px',
        fontWeight: 600,
        marginBottom: '6px',
        letterSpacing: '0.5px',
        textTransform: 'uppercase',
    };

    return (
        <div style={{
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 25%, #e0e7ff 55%, #f0f9ff 100%)',
            fontFamily: 'Inter, sans-serif',
            position: 'relative',
            overflow: 'hidden',
        }}>
            {/* Floating blobs */}
            <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none', overflow: 'hidden' }}>
                <div className="blob-a" style={{ position: 'absolute', top: '5%', left: '5%', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, #93c5fd, #60a5fa)', opacity: 0.45, filter: 'blur(70px)' }} />
                <div className="blob-b" style={{ position: 'absolute', top: '35%', right: '5%', width: 350, height: 350, borderRadius: '50%', background: 'radial-gradient(circle, #c4b5fd, #a78bfa)', opacity: 0.4, filter: 'blur(80px)' }} />
                <div className="blob-c" style={{ position: 'absolute', bottom: '5%', left: '30%', width: 450, height: 450, borderRadius: '50%', background: 'radial-gradient(circle, #67e8f9, #22d3ee)', opacity: 0.35, filter: 'blur(90px)' }} />
            </div>

            {/* Navbar */}
            <div style={{
                position: 'sticky', top: 0, zIndex: 100,
                display: 'flex', alignItems: 'center', gap: '14px',
                padding: '14px 28px',
                background: 'rgba(255,255,255,0.35)',
                backdropFilter: 'blur(20px) saturate(180%)',
                WebkitBackdropFilter: 'blur(20px) saturate(180%)',
                borderBottom: '1px solid rgba(255,255,255,0.5)',
                boxShadow: '0 4px 20px rgba(96,165,250,0.1)',
            }}>
                <button
                    onClick={() => window.location.href = '/dashboard'}
                    style={{
                        background: 'rgba(255,255,255,0.5)',
                        border: '1px solid rgba(255,255,255,0.7)',
                        color: '#0369a1', borderRadius: '8px',
                        padding: '6px 14px', cursor: 'pointer',
                        fontSize: '13px', fontWeight: 600,
                        display: 'flex', alignItems: 'center', gap: '6px',
                        backdropFilter: 'blur(8px)',
                        transition: 'background 0.2s',
                    }}
                >
                    ← Back
                </button>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ width: 28, height: 28, borderRadius: 8, background: 'linear-gradient(135deg, #3b82f6, #6366f1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5">
                            <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
                        </svg>
                    </div>
                    <span style={{ color: '#0c4a6e', fontSize: '16px', fontWeight: 700, letterSpacing: '-0.3px' }}>
                        DSA Problem Tracker
                    </span>
                </div>
            </div>

            {/* Main content */}
            <div style={{ position: 'relative', zIndex: 1, padding: '32px 20px', maxWidth: '720px', margin: '0 auto' }}>

                {/* Form heading */}
                <div style={{ textAlign: 'center', marginBottom: '24px' }}>
                    <div style={{ fontSize: '12px', fontWeight: 700, color: '#3b82f6', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '6px' }}>Track Your Progress</div>
                    <h2 style={{ color: '#0c4a6e', fontSize: '24px', fontWeight: 700, margin: 0, letterSpacing: '-0.5px' }}>Add New Problem</h2>
                </div>

                {/* Glass form card */}
                <div style={{
                    background: 'rgba(255,255,255,0.3)',
                    backdropFilter: 'blur(24px) saturate(180%)',
                    WebkitBackdropFilter: 'blur(24px) saturate(180%)',
                    borderRadius: '20px',
                    padding: '28px',
                    marginBottom: '32px',
                    boxShadow: '0 8px 32px rgba(96,165,250,0.15), inset 0 1px 0 rgba(255,255,255,0.6)',
                    border: '1px solid rgba(255,255,255,0.55)',
                }}>
                    {/* Problem Name */}
                    <div style={{ marginBottom: '18px' }}>
                        <label style={labelStyle}>Problem Name</label>
                        <input
                            placeholder="e.g. Two Sum"
                            value={problemName}
                            onChange={e => setProblemName(e.target.value)}
                            style={inputStyle}
                        />
                    </div>

                    {/* Algorithm + Time */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '18px' }}>
                        <div>
                            <label style={labelStyle}>Algorithm</label>
                            <input
                                placeholder="e.g. Hash Map"
                                value={algorithm}
                                onChange={e => setAlgorithm(e.target.value)}
                                style={inputStyle}
                            />
                        </div>
                        <div>
                            <label style={labelStyle}>Time (minutes)</label>
                            <input
                                placeholder="e.g. 15"
                                type="number"
                                value={time}
                                onChange={e => setTime(e.target.value)}
                                style={inputStyle}
                            />
                        </div>
                    </div>

                    {/* Level */}
                    <div style={{ marginBottom: '18px' }}>
                        <label style={labelStyle}>Difficulty Level</label>
                        <select
                            value={level}
                            onChange={e => setLevel(e.target.value)}
                            style={{ ...inputStyle, cursor: 'pointer', color: level ? '#0c4a6e' : '#64748b' }}
                        >
                            <option value="">Select Level</option>
                            <option value="Easy">🟢 Easy</option>
                            <option value="Medium">🟡 Medium</option>
                            <option value="Hard">🔴 Hard</option>
                        </select>
                    </div>

                    {/* Interview toggle */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '22px', padding: '12px 16px', background: 'rgba(255,255,255,0.4)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.5)' }}>
                        <div>
                            <div style={{ color: '#0c4a6e', fontSize: '14px', fontWeight: 600 }}>Asked in Interview?</div>
                            <div style={{ color: '#64748b', fontSize: '12px', marginTop: '2px' }}>Mark if this was asked in a real interview</div>
                        </div>
                        <div onClick={() => setItInterview(!itInterview)} style={{ width: '48px', height: '26px', borderRadius: '999px', cursor: 'pointer', background: itInterview ? '#3b82f6' : 'rgba(148,163,184,0.4)', position: 'relative', transition: 'background 0.25s', flexShrink: 0, border: '1px solid rgba(255,255,255,0.5)' }}>
                            <div style={{ position: 'absolute', top: '3px', left: itInterview ? '25px' : '3px', width: '20px', height: '20px', background: '#fff', borderRadius: '50%', transition: 'left 0.25s', boxShadow: '0 2px 6px rgba(0,0,0,0.15)' }} />
                        </div>
                    </div>
                    {/* Video Suggestion */}
                    <div style={{ marginBottom: '22px' }}>
                        <label style={labelStyle}>Video Suggestion</label>
                        <input
                            placeholder="Paste a reference video link (optional)"
                            value={videoUrl}
                            onChange={e => setVideoUrl(e.target.value)}
                            style={{ ...inputStyle, marginBottom: '10px' }}
                        />
                        <input
                            placeholder="Channel name (optional)"
                            value={channelName}
                            onChange={e => setChannelName(e.target.value)}
                            style={inputStyle}
                        />
                    </div>

                    {/* Add button */}
                    <button
                        onClick={handleAdd}
                        style={{
                            width: '100%',
                            background: 'linear-gradient(135deg, #3b82f6, #6366f1)',
                            border: 'none', borderRadius: '12px',
                            padding: '14px', color: '#fff',
                            fontSize: '15px', fontWeight: 700,
                            cursor: 'pointer',
                            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                            fontFamily: 'Inter, sans-serif',
                            boxShadow: '0 8px 24px rgba(99,102,241,0.35)',
                            letterSpacing: '0.2px',
                            transition: 'transform 0.2s, box-shadow 0.2s',
                        }}
                        onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 12px 28px rgba(99,102,241,0.45)'; }}
                        onMouseOut={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(99,102,241,0.35)'; }}
                    >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5">
                            <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/>
                        </svg>
                        Add Problem
                    </button>
                </div>

                {/* All Problems header */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                    <div>
                        <div style={{ color: '#0c4a6e', fontSize: '20px', fontWeight: 700, letterSpacing: '-0.3px' }}>All Problems</div>
                        <div style={{ color: '#64748b', fontSize: '13px', marginTop: '2px' }}>{filteredProblems.length} problem{filteredProblems.length !== 1 ? 's' : ''}</div>
                    </div>
                    <div style={{ display: 'flex', gap: '6px' }}>
                        {['all', 'Easy', 'Medium', 'Hard'].map(f => (
                            <button key={f} onClick={() => setSortFilter(f)} style={{
                                background: sortFilter === f ? 'linear-gradient(135deg, #3b82f6, #6366f1)' : 'rgba(255,255,255,0.4)',
                                border: '1px solid rgba(255,255,255,0.6)',
                                color: sortFilter === f ? '#fff' : '#0369a1',
                                borderRadius: '8px', padding: '5px 14px',
                                fontSize: '12px', cursor: 'pointer',
                                fontFamily: 'Inter, sans-serif',
                                fontWeight: sortFilter === f ? 700 : 500,
                                backdropFilter: 'blur(8px)',
                                transition: 'all 0.2s',
                                boxShadow: sortFilter === f ? '0 4px 12px rgba(99,102,241,0.3)' : 'none',
                            }}>
                                {f === 'all' ? 'All' : f}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Problem cards */}
                {filteredProblems.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '48px 0' }}>
                        <div style={{ fontSize: '40px', marginBottom: '12px' }}>📭</div>
                        <div style={{ color: '#0369a1', fontSize: '16px', fontWeight: 600 }}>No problems yet</div>
                        <div style={{ color: '#64748b', fontSize: '13px', marginTop: '4px' }}>Add your first problem above!</div>
                    </div>
                ) : (
                    filteredProblems.map((p, idx) => (
                        <div key={p.problemno}
                         onClick={() => window.location.href = `/problem/${p.problemno}`}
                         style={{
                            background: 'rgba(255,255,255,0.35)',
                            backdropFilter: 'blur(16px) saturate(180%)',
                            WebkitBackdropFilter: 'blur(16px) saturate(180%)',
                            border: '1px solid rgba(255,255,255,0.55)',
                            borderRadius: '14px',
                            padding: '16px 18px',
                            display: 'flex', alignItems: 'center', gap: '14px',
                            marginBottom: '10px',
                            cursor: 'pointer',
                            boxShadow: '0 4px 16px rgba(96,165,250,0.1)',
                            transition: 'transform 0.2s, box-shadow 0.2s',
                            animation: `slideIn 0.4s ease ${idx * 0.05}s both`,
                        }}
                            onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(96,165,250,0.2)'; }}
                            onMouseOut={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(96,165,250,0.1)'; }}
                        >
                            {/* Icon */}
                            <div style={{ width: '44px', height: '44px', borderRadius: '12px', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: levelBg[p.level] || 'rgba(99,102,241,0.1)', border: `1px solid ${levelColor[p.level]}30` }}>
                                {getLevelIcon(p.level)}
                            </div>

                            {/* Info */}
                            <div style={{ flex: 1, minWidth: 0 }}>
                                <div style={{ color: '#0c4a6e', fontSize: '14px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px' }}>
                                    {p.problemName}
                                    {p.itInterview && (
                                        <span style={{ background: 'rgba(59,130,246,0.15)', color: '#3b82f6', fontSize: '10px', fontWeight: 700, padding: '2px 7px', borderRadius: '999px', border: '1px solid rgba(59,130,246,0.3)' }}>
                                            Interview
                                        </span>
                                    )}
                                </div>
                                <div style={{ color: '#64748b', fontSize: '12px', marginTop: '3px' }}>
                                    {p.algorithm}{p.time ? ` · ${p.time} mins` : ''}
                                </div>
                            </div>

                            {/* Level badge */}
                            <span style={{
                                borderRadius: '8px', padding: '4px 12px',
                                fontSize: '12px', fontWeight: 700, flexShrink: 0,
                                background: levelBg[p.level],
                                color: levelColor[p.level],
                                border: `1px solid ${levelColor[p.level]}40`,
                            }}>
                                {p.level}
                            </span>

                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2">
                                <polyline points="9 18 15 12 9 6"/>
                            </svg>
                        </div>
                    ))
                )}
            </div>

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
                * { box-sizing: border-box; margin: 0; padding: 0; }
                input::placeholder { color: #94a3b8; }
                input:focus { border-color: rgba(99,102,241,0.5) !important; box-shadow: 0 0 0 3px rgba(99,102,241,0.15) !important; }
                select option { background: #fff; color: #0c4a6e; }
                @keyframes blobDriftA { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(30px,-25px) scale(1.05); } }
                @keyframes blobDriftB { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(-20px,20px) scale(0.95); } }
                @keyframes blobDriftC { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(15px,-15px) scale(1.03); } }
                .blob-a { animation: blobDriftA 20s ease-in-out infinite; }
                .blob-b { animation: blobDriftB 24s ease-in-out infinite; }
                .blob-c { animation: blobDriftC 18s ease-in-out infinite; }
                @keyframes slideIn { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
                @media (max-width: 600px) {
                    div[style*="gridTemplateColumns"] { grid-template-columns: 1fr !important; }
                }
            `}</style>
        </div>
    );
}

export default Problems;