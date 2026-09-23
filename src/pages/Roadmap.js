import React, { useEffect, useMemo, useState } from 'react';
import { roadmaps } from "../data/roadmapData";
import {
  ArrowLeft,
  ArrowRight,
  Search,
  Code2,
  Palette,
  Server,
  Binary,
  Brain,
  BarChart3,
  Cloud,
  CheckCircle2,
  Circle,
  Flame,
  Star,
  BookOpen,
  Target,
  MapPin,
  Sparkles,
} from 'lucide-react';

const ROLE_ICONS = {
  "Full Stack Developer": Code2,
  "Frontend Developer": Palette,
  "Backend Developer": Server,
  "DSA": Binary,
  "Machine Learning": Brain,
  "Data Science": BarChart3,
  "Cloud Computing": Cloud,
};

// Each track gets its own accent so the grid reads at a glance instead of
// looking like one color repeated seven times.
const ROLE_COLORS = {
  "Full Stack Developer": "#3B5BFD",
  "Frontend Developer": "#7C3AED",
  "Backend Developer": "#0D9488",
  "DSA": "#D97706",
  "Machine Learning": "#C026D3",
  "Data Science": "#0284C7",
  "Cloud Computing": "#059669",
};
const DEFAULT_ACCENT = "#3B5BFD";

function hexToRgba(hex, alpha) {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.substring(0, 2), 16);
  const g = parseInt(clean.substring(2, 4), 16);
  const b = parseInt(clean.substring(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

const STORAGE_KEY = 'roadmap_progress_v1';
const STREAK_KEY = 'roadmap_streak_v1';

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

function Roadmap() {
  const [selectedRole, setSelectedRole] = useState('');
  const [completedTopics, setCompletedTopics] = useState([]);
  const [query, setQuery] = useState('');

  const toggleComplete = (topic) => {
    setCompletedTopics((prev) =>
      prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic]
    );
  };

  const getProgress = (role) => {
    if (!role) return 0;
    const total = roadmaps[role].length;
    const done = roadmaps[role].filter((item) => completedTopics.includes(item.topic)).length;
    return total ? Math.round((done / total) * 100) : 0;
  };

  const overallProgress = useMemo(() => {
    const all = Object.values(roadmaps).flat();
    const done = all.filter((item) => completedTopics.includes(item.topic)).length;
    return all.length ? Math.round((done / all.length) * 100) : 0;
  }, [completedTopics]);

  const xp = completedTopics.length * 15;

  const filteredRoles = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return Object.keys(roadmaps);
    return Object.keys(roadmaps).filter((role) => role.toLowerCase().includes(q));
  }, [query]);

  return (
    <div className="app-shell">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@500;600&display=swap');

        .app-shell {
          min-height: 100vh;
          position: relative;
          overflow-x: hidden;
          background: #F3F5FA;
          font-family: 'Inter', sans-serif;
          color: #1B2333;
        }
        .mono { font-family: 'JetBrains Mono', monospace; }
        .display { font-family: 'Sora', sans-serif; }

        .bg-blob {
          position: absolute;
          border-radius: 999px;
          filter: blur(90px);
          pointer-events: none;
          z-index: 0;
        }
        .blob-a { top: -140px; left: -120px; width: 420px; height: 420px; background: rgba(59,91,253,0.14); }
        .blob-b { top: 260px; right: -160px; width: 380px; height: 380px; background: rgba(18,183,106,0.12); }
        .blob-c { bottom: -160px; left: 30%; width: 360px; height: 360px; background: rgba(247,144,9,0.08); }

        .topbar {
          position: sticky;
          top: 0;
          z-index: 30;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 28px;
          background: rgba(255,255,255,0.55);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
          border-bottom: 1px solid rgba(255,255,255,0.7);
        }
        .brand {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 1.15rem;
          font-weight: 700;
          color: #1B2333;
        }
        .brand-badge {
          width: 34px; height: 34px;
          border-radius: 10px;
          background: linear-gradient(135deg, #3B5BFD, #12B76A);
          display: flex; align-items: center; justify-content: center;
          color: white;
        }
        .back-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 8px 16px;
          border-radius: 12px;
          background: rgba(59,91,253,0.08);
          color: #3B5BFD;
          font-weight: 600;
          font-size: 0.9rem;
          border: 1px solid rgba(59,91,253,0.15);
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .back-btn:hover { background: rgba(59,91,253,0.14); transform: translateX(-2px); }

        .content {
          position: relative;
          z-index: 1;
          max-width: 1080px;
          margin: 0 auto;
          padding: 48px 24px 80px;
        }

        .glass {
          background: rgba(255,255,255,0.62);
          backdrop-filter: blur(28px);
          -webkit-backdrop-filter: blur(28px);
          border: 1px solid rgba(255,255,255,0.85);
          box-shadow: 0 20px 60px rgba(30,41,59,0.07);
        }

        .hero-card {
          border-radius: 32px;
          padding: 44px;
          position: relative;
          overflow: hidden;
          margin-bottom: 28px;
        }
        .eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 14px;
          border-radius: 999px;
          background: rgba(59,91,253,0.1);
          color: #3B5BFD;
          font-weight: 600;
          font-size: 0.78rem;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          margin-bottom: 18px;
        }
        .hero-title {
          font-size: 2.6rem;
          line-height: 1.08;
          font-weight: 800;
          letter-spacing: -0.02em;
          color: #1B2333;
        }
        .hero-title .accent {
          background: linear-gradient(90deg, #3B5BFD, #12B76A);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }
        .hero-sub {
          margin-top: 14px;
          color: #667085;
          font-size: 1rem;
          max-width: 480px;
          line-height: 1.55;
        }

        .search-wrap {
          position: relative;
          width: 100%;
        }
        .search-icon {
          position: absolute;
          left: 16px;
          top: 50%;
          transform: translateY(-50%);
          color: #98A2B3;
        }
        .search-input {
          width: 100%;
          padding: 13px 16px 13px 44px;
          border-radius: 14px;
          background: rgba(255,255,255,0.9);
          border: 1px solid #E4E7EC;
          font-size: 0.92rem;
          font-family: 'Inter', sans-serif;
          color: #1B2333;
          outline: none;
          transition: all 0.2s ease;
          box-shadow: 0 1px 2px rgba(16,24,40,0.04);
        }
        .search-input:focus {
          border-color: #3B5BFD;
          box-shadow: 0 0 0 4px rgba(59,91,253,0.12);
        }

        .stats-row {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
          margin-top: 32px;
        }
        .stat-pill {
          border-radius: 20px;
          padding: 20px;
          background: rgba(255,255,255,0.72);
          border: 1px solid rgba(255,255,255,0.9);
          box-shadow: 0 8px 24px rgba(30,41,59,0.05);
        }
        .stat-icon {
          width: 38px; height: 38px;
          border-radius: 11px;
          display: flex; align-items: center; justify-content: center;
          margin-bottom: 12px;
        }
        .stat-value {
          font-size: 1.7rem;
          font-weight: 700;
          font-family: 'Sora', sans-serif;
          color: #1B2333;
        }
        .stat-label {
          color: #667085;
          font-size: 0.82rem;
          margin-top: 2px;
        }

        .role-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 18px;
        }
        .role-card {
          position: relative;
          text-align: left;
          border-radius: 24px;
          padding: 26px;
          background: rgba(255,255,255,0.68);
          border: 1px solid rgba(255,255,255,0.9);
          box-shadow: 0 10px 30px rgba(30,41,59,0.06);
          cursor: pointer;
          transition: transform 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease;
          overflow: hidden;
        }
        .role-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 22px 50px rgba(59,91,253,0.16);
          border-color: rgba(59,91,253,0.25);
        }
        .role-card:focus-visible {
          outline: 2px solid #3B5BFD;
          outline-offset: 3px;
        }
        .role-icon {
          width: 52px; height: 52px;
          border-radius: 16px;
          background: linear-gradient(135deg, #3B5BFD, #6E7BFF);
          display: flex; align-items: center; justify-content: center;
          color: white;
          box-shadow: 0 8px 18px rgba(59,91,253,0.3);
          flex-shrink: 0;
        }
        .role-name {
          font-family: 'Sora', sans-serif;
          font-weight: 700;
          font-size: 1.15rem;
          color: #1B2333;
        }
        .role-desc {
          color: #667085;
          font-size: 0.88rem;
          margin-top: 2px;
        }
        .role-tags {
          display: flex;
          gap: 8px;
          margin-top: 16px;
          flex-wrap: wrap;
        }
        .tag {
          padding: 5px 12px;
          border-radius: 999px;
          font-size: 0.76rem;
          font-weight: 600;
        }
        .tag-topics { background: rgba(59,91,253,0.1); color: #3B5BFD; }
        .tag-level { background: rgba(18,183,106,0.12); color: #12B76A; }
        .role-arrow {
          position: absolute;
          top: 26px; right: 22px;
          width: 34px; height: 34px;
          border-radius: 11px;
          background: white;
          display: flex; align-items: center; justify-content: center;
          color: #3B5BFD;
          box-shadow: 0 4px 12px rgba(30,41,59,0.08);
          transition: transform 0.3s ease;
        }
        .role-card:hover .role-arrow { transform: translateX(3px); }

        .empty-state {
          text-align: center;
          padding: 60px 20px;
          color: #667085;
        }

        /* Detail view */
        .detail-header {
          border-radius: 26px;
          padding: 30px 32px;
          margin-bottom: 32px;
        }
        .detail-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 20px;
        }
        .detail-title {
          font-family: 'Sora', sans-serif;
          font-weight: 800;
          font-size: 1.8rem;
          color: #1B2333;
        }
        .detail-meta {
          color: #667085;
          font-size: 0.9rem;
          margin-top: 4px;
        }
        .progress-track {
          width: 100%;
          height: 10px;
          border-radius: 999px;
          background: #E4E7EC;
          margin-top: 20px;
          overflow: hidden;
        }
        .progress-fill {
          height: 100%;
          border-radius: 999px;
          background: linear-gradient(90deg, #3B5BFD, #12B76A);
          transition: width 0.5s ease;
        }
        .progress-label {
          display: flex;
          justify-content: space-between;
          margin-top: 10px;
          font-size: 0.85rem;
          color: #667085;
        }
        .progress-label .num {
          font-family: 'JetBrains Mono', monospace;
          font-weight: 600;
          color: #1B2333;
        }

        .road-row {
          display: flex;
          gap: 20px;
        }
        .road-marker-col {
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 40px;
          flex-shrink: 0;
        }
        .waypoint {
          width: 36px; height: 36px;
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-family: 'JetBrains Mono', monospace;
          font-weight: 600;
          font-size: 0.85rem;
          border: 2.5px solid #D0D5DD;
          background: white;
          color: #667085;
          flex-shrink: 0;
          z-index: 1;
          transition: all 0.3s ease;
        }
        .waypoint.done {
          border-color: #12B76A;
          background: #12B76A;
          color: white;
          box-shadow: 0 0 0 5px rgba(18,183,106,0.14);
        }
        .connector {
          width: 3px;
          flex: 1;
          background: #E4E7EC;
          margin: 4px 0;
          border-radius: 2px;
          transition: background 0.3s ease;
        }
        .connector.filled { background: #12B76A; }

        .topic-card {
          flex: 1;
          border-radius: 20px;
          padding: 20px 22px;
          margin-bottom: 22px;
          background: rgba(255,255,255,0.7);
          border: 1px solid rgba(255,255,255,0.9);
          box-shadow: 0 8px 22px rgba(30,41,59,0.05);
          cursor: pointer;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
          transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
        }
        .topic-card:hover {
          transform: translateX(4px);
          box-shadow: 0 14px 34px rgba(59,91,253,0.12);
          border-color: rgba(59,91,253,0.2);
        }
        .topic-card.done {
          background: rgba(18,183,106,0.06);
          border-color: rgba(18,183,106,0.25);
        }
        .topic-title {
          font-family: 'Sora', sans-serif;
          font-weight: 700;
          font-size: 1.02rem;
          color: #1B2333;
        }
        .topic-title.done { text-decoration: line-through; text-decoration-color: #98A2B3; color: #667085; }
        .topic-desc {
          color: #667085;
          font-size: 0.87rem;
          margin-top: 3px;
        }
        .check-icon { color: #D0D5DD; flex-shrink: 0; }
        .check-icon.done { color: #12B76A; }

        @media (max-width: 720px) {
          .stats-row { grid-template-columns: 1fr 1fr; }
          .role-grid { grid-template-columns: 1fr; }
          .hero-title { font-size: 2rem; }
          .hero-card, .detail-header { padding: 28px 22px; }
          .detail-top { flex-direction: column; }
        }
      `}</style>

      <div className="bg-blob blob-a" />
      <div className="bg-blob blob-b" />
      <div className="bg-blob blob-c" />

      <div className="topbar">
        <div className="brand">
          <div className="brand-badge"><MapPin size={18} /></div>
          Technology Roadmaps
        </div>
        <button className="back-btn" onClick={() => window.location.href = "/dashboard"}>
          <ArrowLeft size={16} /> Dashboard
        </button>
      </div>

      <div className="content">
        {!selectedRole ? (
          <>
            
            {filteredRoles.length > 0 ? (
              <div className="role-grid">
                {filteredRoles.map((role) => {
                  const Icon = ROLE_ICONS[role] || Code2;
                  const progress = getProgress(role);
                  return (
                    <button key={role} className="role-card" onClick={() => setSelectedRole(role)}>
                      <div className="role-arrow"><ArrowRight size={16} /></div>
                      <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                        <div className="role-icon"><Icon size={24} /></div>
                        <div>
                          <div className="role-name">{role}</div>
                          <div className="role-desc">Structured learning roadmap</div>
                          <div className="role-tags">
                            <span className="tag tag-topics">{roadmaps[role].length} topics</span>
                            <span className="tag tag-level">Beginner → Advanced</span>
                            {progress > 0 && <span className="tag tag-level">{progress}% done</span>}
                          </div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="glass empty-state" style={{ borderRadius: 24 }}>
                <p>No roadmaps match "{query}". Try a different search.</p>
              </div>
            )}
          </>
        ) : (
          <div>
            <div className="detail-header glass">
              <div className="detail-top">
                <div>
                  <div className="detail-title">{selectedRole}</div>
                  <div className="detail-meta">{roadmaps[selectedRole].length} topics · self-paced</div>
                </div>
                <button className="back-btn" onClick={() => setSelectedRole("")}>
                  <ArrowLeft size={16} /> All roadmaps
                </button>
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${getProgress(selectedRole)}%` }} />
              </div>
              <div className="progress-label">
                <span>Your progress</span>
                <span className="num">{getProgress(selectedRole)}% complete</span>
              </div>
            </div>

            <div>
              {roadmaps[selectedRole].map((item, index) => {
                const done = completedTopics.includes(item.topic);
                const isLast = index === roadmaps[selectedRole].length - 1;
                return (
                  <div className="road-row" key={item.topic}>
                    <div className="road-marker-col">
                      <div className={`waypoint ${done ? 'done' : ''}`}>
                        {done ? <CheckCircle2 size={17} /> : index + 1}
                      </div>
                      {!isLast && <div className={`connector ${done ? 'filled' : ''}`} />}
                    </div>
                    <div
                      className={`topic-card ${done ? 'done' : ''}`}
                      onClick={() => toggleComplete(item.topic)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => { if (e.key === 'Enter') toggleComplete(item.topic); }}
                    >
                      <div>
                        <div className={`topic-title ${done ? 'done' : ''}`}>{item.topic}</div>
                        <div className="topic-desc">{item.desc}</div>
                      </div>
                      {done ? <CheckCircle2 className="check-icon done" size={22} /> : <Circle className="check-icon" size={22} />}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Roadmap;