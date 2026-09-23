import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

function ProblemDetail() {
    const { id } = useParams();
    const [problem, setProblem] = useState(null);
    const [videoMode, setVideoMode] = useState(null); // 'own' or 'suggested'
    const [suggestedVideos, setSuggestedVideos] = useState(null);
    const [loadingSuggestions, setLoadingSuggestions] = useState(false);

    // Language picker shown before fetching suggested videos
    const [suggestCodeLang, setSuggestCodeLang] = useState('C');
    const [suggestNoteLang, setSuggestNoteLang] = useState('ENGLISH');
    const [suggestionsRequested, setSuggestionsRequested] = useState(false);

    // "Own" video — looked up from the channel name via YouTube
    const [ownVideo, setOwnVideo] = useState(null);
    const [loadingOwnVideo, setLoadingOwnVideo] = useState(false);
    const [ownVideoError, setOwnVideoError] = useState(false);

    const fetchOwnVideo = () => {
        if (!problem.channelName) {
            setOwnVideoError(true);
            return;
        }
        setLoadingOwnVideo(true);
        setOwnVideoError(false);
        axios.get(`http://localhost:8080/api/videos/channel/search`, {
            params: { channelName: problem.channelName }
        })
            .then(channelResponse => {
                const channelId = channelResponse.data.channelId;
                return axios.get(`http://localhost:8080/api/videos/channel/videos`, {
                    params: { channelId, problemName: problem.problemName }
                });
            })
            .then(videosResponse => {
                const videos = videosResponse.data;
                if (videos && videos.length > 0) {
                    setOwnVideo(videos[0]);
                } else {
                    setOwnVideoError(true);
                }
                setLoadingOwnVideo(false);
            })
            .catch(() => {
                setLoadingOwnVideo(false);
                setOwnVideoError(true);
            });
    };

    useEffect(() => {
        axios.get(`http://localhost:8080/viewproblem/${id}`)
            .then(response => setProblem(response.data))
            .catch(() => alert('Could not load this problem. Backend endpoint /viewproblem/{id} needs to be added.'));
    }, [id]);

    const fetchSuggestions = () => {
        setLoadingSuggestions(true);
        setSuggestionsRequested(true);
        axios.get(`http://localhost:8080/api/videos/suggest`, {
            params: {
                problemName: problem.problemName,
                codeLang: suggestCodeLang,
                noteLang: suggestNoteLang
            }
        })
            .then(response => {
                setSuggestedVideos(response.data);
                setLoadingSuggestions(false);
            })
            .catch(() => {
                setLoadingSuggestions(false);
                alert('Could not load video suggestions.');
            });
    };

    const resetSuggestions = () => {
        setSuggestedVideos(null);
        setSuggestionsRequested(false);
    };

    const inputStyle = {
        width: '100%', boxSizing: 'border-box',
        border: '1px solid rgba(255,255,255,0.5)', borderRadius: '10px',
        padding: '11px 14px', fontSize: '14px', color: '#0c4a6e',
        outline: 'none', fontFamily: 'Inter, sans-serif',
        background: 'rgba(255,255,255,0.5)', backdropFilter: 'blur(8px)',
    };

    const tabStyle = (active) => ({
        background: active ? 'linear-gradient(135deg, #3b82f6, #6366f1)' : 'rgba(255,255,255,0.4)',
        color: active ? '#fff' : '#0369a1',
        border: '1px solid rgba(255,255,255,0.6)',
        borderRadius: '8px', padding: '8px 18px',
        fontSize: '13px', fontWeight: 700, cursor: 'pointer',
    });

    const pillStyle = (active) => ({
        background: active ? 'linear-gradient(135deg, #3b82f6, #6366f1)' : 'rgba(255,255,255,0.5)',
        color: active ? '#fff' : '#0369a1',
        border: '1px solid rgba(255,255,255,0.6)',
        borderRadius: '999px', padding: '6px 16px',
        fontSize: '12px', fontWeight: 700, cursor: 'pointer',
    });

    if (!problem) {
        return <div style={{ padding: '40px', textAlign: 'center', color: '#0369a1' }}>Loading...</div>;
    }

    return (
        <div style={{
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 25%, #e0e7ff 55%, #f0f9ff 100%)',
            fontFamily: 'Inter, sans-serif',
            padding: '32px 20px',
        }}>
            <div style={{ maxWidth: '720px', margin: '0 auto' }}>

                <button
                    onClick={() => window.location.href = '/problems'}
                    style={{ background: 'rgba(255,255,255,0.5)', border: '1px solid rgba(255,255,255,0.7)', color: '#0369a1', borderRadius: '8px', padding: '6px 14px', cursor: 'pointer', fontSize: '13px', fontWeight: 600, marginBottom: '20px' }}
                >
                    ← Back to Problems
                </button>

                <h2 style={{ color: '#0c4a6e', fontSize: '24px', fontWeight: 700, marginBottom: '20px' }}>
                    {problem.problemName}
                </h2>

                {/* STEP 1: Video mode */}
                <div style={{ background: 'rgba(255,255,255,0.3)', borderRadius: '16px', padding: '20px', marginBottom: '18px' }}>
                    <div style={{ color: '#0369a1', fontWeight: 700, marginBottom: '10px' }}>Reference Video</div>
                    <div style={{ display: 'flex', gap: '10px', marginBottom: '14px' }}>
                        <button style={tabStyle(videoMode === 'own')} onClick={() => {
                            setVideoMode('own');
                            if (!ownVideo && !loadingOwnVideo) fetchOwnVideo();
                        }}>My Own Video</button>
                        <button style={tabStyle(videoMode === 'suggested')} onClick={() => {
                            setVideoMode('suggested');
                            resetSuggestions();
                        }}>Suggest a Video</button>
                    </div>

                    {videoMode === 'own' && (
                        loadingOwnVideo ? (
                            <p style={{ color: '#64748b', fontSize: '13px' }}>
                                Looking up the latest video from {problem.channelName}...
                            </p>
                        ) : ownVideo ? (
                            <div>
                                <p style={{ color: '#64748b', fontSize: '13px', marginBottom: '10px' }}>
                                    Channel: {problem.channelName}
                                </p>
                                <div style={{ position: 'relative', width: '100%', paddingTop: '56.25%' }}>
                                    <iframe
                                        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', borderRadius: '12px' }}
                                        src={`https://www.youtube.com/embed/${ownVideo.videoId}`}
                                        title="Reference video"
                                        frameBorder="0"
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                        allowFullScreen
                                    />
                                </div>
                            </div>
                        ) : (
                            <p style={{ color: '#64748b', fontSize: '13px' }}>
                                {problem.channelName
                                    ? `Couldn't find a matching video from ${problem.channelName}.`
                                    : 'No channel was saved for this problem yet.'}
                            </p>
                        )
                    )}

                    {videoMode === 'suggested' && (
                        !suggestionsRequested ? (
                            <div>
                                <p style={{ color: '#64748b', fontSize: '13px', marginBottom: '12px' }}>
                                    Tell us your preferences and we'll find the top 3 videos for this problem.
                                </p>

                                <div style={{ marginBottom: '12px' }}>
                                    <div style={{ color: '#0369a1', fontSize: '12px', fontWeight: 600, marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                                        Code Language
                                    </div>
                                    <div style={{ display: 'flex', gap: '8px' }}>
                                        {['C', 'JAVA', 'C++'].map(lang => (
                                            <button key={lang} style={pillStyle(suggestCodeLang === lang)} onClick={() => setSuggestCodeLang(lang)}>
                                                {lang}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div style={{ marginBottom: '16px' }}>
                                    <div style={{ color: '#0369a1', fontSize: '12px', fontWeight: 600, marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                                        Explanation Language
                                    </div>
                                    <div style={{ display: 'flex', gap: '8px' }}>
                                        {['ENGLISH', 'TAMIL'].map(lang => (
                                            <button key={lang} style={pillStyle(suggestNoteLang === lang)} onClick={() => setSuggestNoteLang(lang)}>
                                                {lang === 'ENGLISH' ? 'English' : 'Tamil'}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <button
                                    onClick={fetchSuggestions}
                                    style={{
                                        background: 'linear-gradient(135deg, #3b82f6, #6366f1)',
                                        border: 'none', borderRadius: '10px',
                                        padding: '10px 20px', color: '#fff',
                                        fontSize: '13px', fontWeight: 700, cursor: 'pointer',
                                    }}
                                >
                                    Get Top 3 Videos
                                </button>
                            </div>
                        ) : loadingSuggestions ? (
                            <p style={{ color: '#64748b', fontSize: '13px' }}>
                                Searching YouTube and asking AI for the best picks...
                            </p>
                        ) : suggestedVideos && suggestedVideos.length > 0 ? (
                            <div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                                    <span style={{ color: '#64748b', fontSize: '12px' }}>
                                        {suggestCodeLang} · {suggestNoteLang === 'ENGLISH' ? 'English' : 'Tamil'}
                                    </span>
                                    <button onClick={resetSuggestions} style={{ background: 'none', border: 'none', color: '#3b82f6', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}>
                                        Change preferences
                                    </button>
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                    {suggestedVideos.map((video, index) => (
                                        <div key={index} style={{
                                            background: 'rgba(255,255,255,0.5)',
                                            borderRadius: '10px',
                                            padding: '12px 14px'
                                        }}>
                                            <div style={{ fontWeight: 700, color: '#0c4a6e', fontSize: '14px', marginBottom: '4px' }}>
                                                {video.channelTitle}
                                            </div>
                                            <a href={`https://youtube.com/watch?v=${video.videoId}`} target="_blank" rel="noreferrer"
                                                style={{ color: '#3b82f6', fontWeight: 600, fontSize: '13px', display: 'block', marginBottom: '4px' }}>
                                                ▶ {video.title}
                                            </a>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ) : (
                            <div>
                                <p style={{ color: '#f6f7fa', fontSize: '13px', marginBottom: '8px' }}>
                                    No suggestions found. Try again.
                                </p>
                                <button onClick={resetSuggestions} style={{ background: 'none', border: 'none', color: '#3b82f6', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}>
                                    Change preferences
                                </button>
                            </div>
                        )
                    )}
                </div>

            </div>
        </div>
    );
}

export default ProblemDetail;