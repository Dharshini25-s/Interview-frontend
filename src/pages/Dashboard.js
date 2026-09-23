import React, { useState, useEffect, useMemo } from 'react';
import axios from 'axios';
import {
    Code2, Briefcase, PhoneCall, Brain, Mic, Sprout, Map, Video,
    CalendarDays, Flame, Trophy, LayoutDashboard,
    FolderOpen, Menu, X, AlertTriangle, Search, Bell, ChevronDown,
    ChevronLeft, ChevronRight, ArrowRight, Star, Rocket, Crown,
    Trophy as TrophyIcon, BarChart3
} from 'lucide-react';

const T = {
    canvas: '#F8F7F4',
    surface: '#FFFFFF',
    surfaceAlt: '#F1F0EB',
    ink: '#1C1D1B',
    inkSoft: '#6F716C',
    inkFaint: '#B5B3AC',
    line: '#E7E5DF',
    primary: '#34405E',
    primarySoft: '#E7EAF0',
    accent: '#B4752E',
    accentSoft: '#F5EBDA',
    danger: '#B3261E',
    dangerSoft: '#F7E8E6',
    blue: '#2563eb',
    blueMid: '#3b82f6',
    blueLight: '#60a5fa',
    blueSoft: '#eff6ff',
    purple: '#7c3aed',
    purpleLight: '#a78bfa',
};

/* ── ACTIVITY HEATMAP ── */
function buildActivityHeatmap(activityDates) {
    const countByDate = {};
    activityDates.forEach(dateStr => {
        if (!dateStr) return;
        countByDate[dateStr] = (countByDate[dateStr] || 0) + 1;
    });

    const MS_DAY = 86400000;
    const end = new Date(); end.setHours(0, 0, 0, 0);
    const start = new Date(end.getTime() - 364 * MS_DAY);
    start.setDate(start.getDate() - start.getDay());

    const allDays = [];
    const cursor = new Date(start);
    while (cursor <= end) {
        const key = `${cursor.getFullYear()}-${String(cursor.getMonth() + 1).padStart(2, '0')}-${String(cursor.getDate()).padStart(2, '0')}`;
        allDays.push({ date: new Date(cursor), count: countByDate[key] || 0 });
        cursor.setDate(cursor.getDate() + 1);
    }

    let totalSubmissions = 0, activeDays = 0, maxStreak = 0, runningStreak = 0;
    allDays.forEach(day => {
        if (day.count > 0) {
            totalSubmissions += day.count;
            activeDays += 1;
            runningStreak += 1;
            if (runningStreak > maxStreak) maxStreak = runningStreak;
        } else {
            runningStreak = 0;
        }
    });

    let currentStreak = 0;
    for (let i = allDays.length - 1; i >= 0; i--) {
        if (allDays[i].count > 0) currentStreak += 1;
        else break;
    }

    const weeks = [];
    for (let i = 0; i < allDays.length; i += 7) {
        weeks.push(allDays.slice(i, i + 7));
    }
    const lastWeek = weeks[weeks.length - 1];
    while (lastWeek && lastWeek.length < 7) lastWeek.push(null);

    const monthLabels = weeks.map(week => {
        const firstOfMonth = week.find(d => d && d.date.getDate() === 1);
        return firstOfMonth ? firstOfMonth.date.toLocaleDateString('en-US', { month: 'short' }) : null;
    });

    return { weeks, monthLabels, totalSubmissions, activeDays, maxStreak, currentStreak };
}

const heatColors = ['#ebedf8', '#c7d2f9', '#8b9df0', '#4f5fd6', '#2f3ba8'];
function heatLevel(count) {
    if (!count) return 0;
    if (count <= 1) return 1;
    if (count <= 3) return 2;
    if (count <= 5) return 3;
    return 4;
}

/* ── SPARKLINE ── */
function Sparkline({ points, color }) {
    if (!points || points.length === 0) return null;
    const w = 100, h = 36, pad = 3;
    const max = Math.max(1, ...points);
    const step = (w - pad * 2) / Math.max(1, points.length - 1);
    const coords = points.map((v, i) => [pad + i * step, h - pad - (v / max) * (h - pad * 2)]);
    const path = coords.map((c, i) => (i === 0 ? `M${c[0]},${c[1]}` : `L${c[0]},${c[1]}`)).join(' ');
    const areaPath = `${path} L${coords[coords.length - 1][0]},${h} L${coords[0][0]},${h} Z`;
    return (
        <svg width="100%" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" style={{ display: 'block' }}>
            <defs>
                <linearGradient id={`sg-${color.replace('#', '')}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={color} stopOpacity="0.3" />
                    <stop offset="100%" stopColor={color} stopOpacity="0" />
                </linearGradient>
            </defs>
            <path d={areaPath} fill={`url(#sg-${color.replace('#', '')})`} />
            <path d={path} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

/* ── HERO ILLUSTRATION (books + laptop + mug, flat vector style) ── */
function HeroIllustration() {
    return (
        <svg viewBox="0 0 420 300" width="100%" height="100%" style={{ maxWidth: 420, display: 'block', overflow: 'visible' }}>
            <defs>
                <linearGradient id="hi-laptop" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#eef2ff" />
                    <stop offset="100%" stopColor="#c7d2fe" />
                </linearGradient>
                <linearGradient id="hi-screen" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#1e1b4b" />
                    <stop offset="100%" stopColor="#312e81" />
                </linearGradient>
            </defs>

           {/* floating orbs */}
<circle cx="60" cy="40" r="6" fill="rgba(255,255,255,0.4)" />
<circle cx="390" cy="70" r="10" fill="rgba(255,255,255,0.25)" />
<circle cx="30" cy="230" r="5" fill="rgba(255,255,255,0.35)" />
            {/* book stack */}
            <g transform="translate(30,150)">
                <rect x="0" y="60" width="170" height="26" rx="6" fill="#fbbf24" />
                <text x="14" y="78" fontFamily="Inter, sans-serif" fontSize="14" fontWeight="700" fill="#78350f">Interviews</text>
                <rect x="6" y="32" width="158" height="26" rx="6" fill="#34d399" />
                <text x="20" y="50" fontFamily="Inter, sans-serif" fontSize="14" fontWeight="700" fill="#065f46">Projects</text>
                <rect x="0" y="4" width="170" height="26" rx="6" fill="#818cf8" />
                <text x="14" y="22" fontFamily="Inter, sans-serif" fontSize="14" fontWeight="700" fill="#1e1b4b">System Design</text>
                <rect x="10" y="-24" width="150" height="26" rx="6" fill="#f472b6" />
                <text x="24" y="-6" fontFamily="Inter, sans-serif" fontSize="14" fontWeight="700" fill="#831843">DSA</text>
            </g>

            {/* laptop */}
            <g transform="translate(190,90)">
                <rect x="0" y="0" width="200" height="130" rx="14" fill="url(#hi-screen)" />
                <rect x="12" y="12" width="176" height="106" rx="6" fill="#0f172a" />
                <rect x="24" y="26" width="70" height="8" rx="4" fill="#60a5fa" />
                <rect x="24" y="42" width="110" height="8" rx="4" fill="#34d399" />
                <rect x="24" y="58" width="90" height="8" rx="4" fill="#f472b6" />
                <rect x="24" y="74" width="130" height="8" rx="4" fill="#facc15" />
                <rect x="24" y="90" width="60" height="8" rx="4" fill="#a78bfa" />
                <path d="M-16,130 L216,130 L232,158 L-32,158 Z" fill="url(#hi-laptop)" />
            </g>

           {/* coffee mug */}
<g transform="translate(330,190) scale(0.75)">
    <path d="M0,10 Q-10,0 0,-8 Q40,-16 55,-4 Q65,4 55,14 L48,44 Q46,54 36,54 L14,54 Q4,54 2,44 Z" fill="#e9d5ff" />
    <path d="M55,4 Q72,4 72,18 Q72,32 55,30" fill="none" stroke="#e9d5ff" strokeWidth="6" strokeLinecap="round" />
    <path d="M14,-8 Q18,-20 12,-30" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="3" strokeLinecap="round" />
    <path d="M28,-8 Q32,-22 26,-34" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="3" strokeLinecap="round" />
</g>

            {/* small plant */}
            <g transform="translate(140,60)scale(0.7)">
                <rect x="0" y="30" width="28" height="24" rx="4" fill="#fde68a" />
                <path d="M14,30 C14,10 -6,4 -6,-14 C10,-8 22,4 14,30 Z" fill="#34d399" />
                <path d="M14,30 C14,14 30,8 30,-8 C16,0 4,10 14,30 Z" fill="#10b981" />
            </g>
        </svg>
    );
}

/* ── DASHBOARD ── */
function Dashboard() {
    const userName = localStorage.getItem('userName') || 'Student';
    const [problemCount, setProblemCount] = useState(0);
    const [projectCount, setProjectCount] = useState(0);
    const [interviewCount, setInterviewCount] = useState(0);
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [problemDates, setProblemDates] = useState([]);
    const [projectDates, setProjectDates] = useState([]);
    const [loadError, setLoadError] = useState(false);
    const [calOffset, setCalOffset] = useState(0);
    const [profileOpen, setProfileOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        axios.get('http://localhost:8080/viewproblem').then(res => {
            setProblemCount(res.data.length);
            setProblemDates(res.data.map(p => p.solvedDate));
        }).catch(() => setLoadError(true));
        axios.get('http://localhost:8080/viewproject').then(res => {
            setProjectCount(res.data.length);
            setProjectDates(res.data.map(p => p.createdDate));
        }).catch(() => setLoadError(true));
        axios.get('http://localhost:8080/viewinterview').then(res => setInterviewCount(res.data.length)).catch(() => setLoadError(true));
    }, []);

    const getGreeting = () => {
        const h = new Date().getHours();
        if (h < 12) return 'Good morning';
        if (h < 17) return 'Good afternoon';
        return 'Good evening';
    };

    const goals = { problems: 60, projects: 12, interviews: 8 };
    const pct = (c, g) => Math.min(100, Math.round((c / g) * 100));
    const totalActivity = problemCount + projectCount * 2 + interviewCount * 3;
    const level = Math.max(1, Math.floor(totalActivity / 15) + 1);
    const initials = userName.slice(0, 1).toUpperCase();
    const heatmap = useMemo(() => buildActivityHeatmap([...problemDates, ...projectDates]), [problemDates, projectDates]);
    const streak = heatmap.currentStreak;

    // Sparkline data (dummy weekly buckets from dates)
    const problemSpark = useMemo(() => {
        const buckets = new Array(8).fill(0);
        const now = Date.now();
        problemDates.forEach(ds => {
            const d = new Date(ds); if (isNaN(d)) return;
            const wk = 7 - Math.floor((now - d.getTime()) / 86400000 / 7);
            if (wk >= 0 && wk < 8) buckets[wk]++;
        });
        return buckets;
    }, [problemDates]);

    const projectSpark = useMemo(() => {
        const buckets = new Array(8).fill(0);
        const now = Date.now();
        projectDates.forEach(ds => {
            const d = new Date(ds); if (isNaN(d)) return;
            const wk = 7 - Math.floor((now - d.getTime()) / 86400000 / 7);
            if (wk >= 0 && wk < 8) buckets[wk]++;
        });
        return buckets;
    }, [projectDates]);

    const now = new Date();
    const viewDate = new Date(now.getFullYear(), now.getMonth() + calOffset, 1);
    const today = now.getDate();
    const isCurrentMonth = calOffset === 0;
    const calMonth = viewDate.getMonth();
    const calYear = viewDate.getFullYear();
    const monthLabel = viewDate.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
    const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
    const firstDayOfMonth = new Date(calYear, calMonth, 1).getDay();
    const calDays = Array.from({ length: 42 }, (_, i) => {
        const d = i - firstDayOfMonth + 1;
        return d > 0 && d <= daysInMonth ? d : null;
    });
    const dayLabels = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

    const navMenu = [
        { label: 'Dashboard', icon: <LayoutDashboard size={18} />, href: '/dashboard', active: true },
        { label: 'Problems', icon: <Code2 size={18} />, href: '/problems' },
        { label: 'Projects', icon: <FolderOpen size={18} />, href: '/projects' },
        { label: 'Interviews', icon: <PhoneCall size={18} />, href: '/interviews' },
    ];
    const navPractice = [
        { label: 'Smart Quiz', icon: <Brain size={18} />, href: '/quiz' },
        { label: 'Mock Interview', icon: <Mic size={18} />, href: '/mockinterview' },
        { label: 'Growth Game', icon: <Sprout size={18} />, href: '/growthgame' },
        { label: 'Roadmap', icon: <Map size={18} />, href: '/roadmap' },
    ];
    const navAnalytics = [
        { label: 'Calendar', icon: <CalendarDays size={18} />, href: '/calendar' },
        { label: 'Activity', icon: <BarChart3 size={18} />, href: '/activity' },
        { label: 'Achievements', icon: <TrophyIcon size={18} />, href: '/achievements' },
    ];

    const categories = [
    { title: 'DSA Problems', sub: `${problemCount} solved`, href: '/problems', icon: <Code2 size={22} />, grad: 'linear-gradient(135deg,#6366f1,#8b5cf6)', img: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=600&q=80' },
    { title: 'Projects', sub: `${projectCount} built`, href: '/projects', icon: <FolderOpen size={22} />, grad: 'linear-gradient(135deg,#06b6d4,#3b82f6)', img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80' },
    { title: 'Interviews', sub: `${interviewCount} done`, href: '/interviews', icon: <PhoneCall size={22} />, grad: 'linear-gradient(135deg,#f97316,#ef4444)', img: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&q=80' },
];

    const quickActions = [
        { label: 'Smart Quiz', sub: 'Test your skills', href: '/quiz', icon: <Brain size={20} />, color: '#6366f1', bg: '#eef2ff' },
        { label: 'Mock Interview', sub: 'Live practice', href: '/mockinterview', icon: <Mic size={20} />, color: '#0891b2', bg: '#ecfeff' },
        { label: 'Growth Game', sub: 'Earn rewards', href: '/growthgame', icon: <Sprout size={20} />, color: '#16a34a', bg: '#f0fdf4' },
        { label: 'Roadmap', sub: 'Plan your path', href: '/roadmap', icon: <Map size={20} />, color: '#d97706', bg: '#fffbeb' },
    ];

    const statCards = [
        { count: problemCount, goal: goals.problems, label: 'Problems', sub: 'Keep solving!', icon: <Code2 size={20} />, color: '#6366f1', soft: '#eef2ff', spark: problemSpark },
        { count: projectCount, goal: goals.projects, label: 'Projects', sub: 'Build more!', icon: <Briefcase size={20} />, color: '#10b981', soft: '#ecfdf5', spark: projectSpark },
        { count: interviewCount, goal: goals.interviews, label: 'Interviews', sub: 'Ace your rounds!', icon: <PhoneCall size={20} />, color: '#f97316', soft: '#fff7ed', spark: [0,0,0,0,0,0,0,interviewCount] },
    ];

    return (
        
        <div className="pf-dashboard-scope">
            
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@500;600;700&display=swap');
                .pf-dashboard-scope *, .pf-dashboard-scope *::before, .pf-dashboard-scope *::after { font-family: 'Inter', sans-serif; box-sizing: border-box; margin: 0; padding: 0; }

                .pf-dashboard-scope { background: #f0f4ff; }

                /* ── BACKGROUND ── */
                .pf-dashboard-scope .pf-bg, .pf-dashboard-scope.pf-bg {
                    position: fixed; inset: 0; z-index: 0; overflow: hidden;
                    background: linear-gradient(135deg, #e8eeff 0%, #f0f0ff 40%, #e8f4ff 100%);
                }
                .pf-dashboard-scope .pf-bg-blob, .pf-dashboard-scope.pf-bg-blob {
                    position: absolute; border-radius: 50%;
                    filter: blur(80px); opacity: 0.6;
                    animation: blobFloat 16s ease-in-out infinite alternate;
                }
                .pf-dashboard-scope .pf-bg-blob:nth-child(1), .pf-dashboard-scope.pf-bg-blob:nth-child(1) { width:500px;height:500px;background:#c7d2fe;top:-150px;left:-150px; }
                .pf-dashboard-scope .pf-bg-blob:nth-child(2), .pf-dashboard-scope.pf-bg-blob:nth-child(2) { width:400px;height:400px;background:#bfdbfe;bottom:-100px;right:-100px;animation-delay:4s; }
                .pf-dashboard-scope .pf-bg-blob:nth-child(3), .pf-dashboard-scope.pf-bg-blob:nth-child(3) { width:300px;height:300px;background:#ddd6fe;top:40%;left:40%;animation-delay:8s; }
                .pf-dashboard-scope .pf-bg-grid, .pf-dashboard-scope.pf-bg-grid {
                    position: absolute; inset: 0;
                    background-image: linear-gradient(rgba(99,102,241,.05) 1px,transparent 1px), linear-gradient(90deg,rgba(99,102,241,.05) 1px,transparent 1px);
                    background-size: 44px 44px;
                }
                @keyframes blobFloat {
                    0% { transform: translate(0,0) scale(1); }
                    50% { transform: translate(60px,-40px) scale(1.1); }
                    100% { transform: translate(-40px,60px) scale(0.95); }
                }

                /* ── ROOT ── */
                .pf-dashboard-scope .pf-root, .pf-dashboard-scope.pf-root { position: relative; z-index: 2; min-height: 100vh; overflow-x: hidden; }
                .pf-dashboard-scope, .pf-dashboard-scope { overflow-x: hidden; }

                /* ── SIDEBAR ── */
                .pf-dashboard-scope .pf-sidebar, .pf-dashboard-scope.pf-sidebar {
                    position: fixed; top: 16px; left: 16px;
                    width: 260px; height: calc(100vh - 32px);
                    background: rgba(255,255,255,0.85);
                    backdrop-filter: blur(24px);
                    border: 1px solid rgba(255,255,255,0.7);
                    border-radius: 24px;
                    box-shadow: 0 20px 60px rgba(99,102,241,0.12);
                    display: flex; flex-direction: column;
                    z-index: 100; overflow: hidden;
                    transition: transform 0.35s cubic-bezier(0.16,1,0.3,1);
                }

                /* on desktop the sidebar is permanently docked; on mobile it slides in/out */
                @media (max-width: 900px) {
                    .pf-dashboard-scope .pf-sidebar, .pf-dashboard-scope.pf-sidebar { transform: translateX(-120%); }
                    .pf-dashboard-scope .pf-sidebar.open, .pf-dashboard-scope.pf-sidebar.open { transform: translateX(0); }
                    .pf-dashboard-scope .pf-sidebar-close, .pf-dashboard-scope.pf-sidebar-close { display: flex !important; }
                }
                .pf-dashboard-scope .pf-sidebar-close, .pf-dashboard-scope.pf-sidebar-close { width: 180px; max-width: 40vw; }

                .pf-dashboard-scope .pf-sidebar-logo, .pf-dashboard-scope.pf-sidebar-logo {
                    padding: 22px 24px 16px;
                    border-bottom: 1px solid rgba(99,102,241,0.1);
                    display: flex; align-items: center; gap: 10px;
                    justify-content: space-between;
                }
                .pf-dashboard-scope .pf-logo-icon, .pf-dashboard-scope.pf-logo-icon {
                    width: 36px; height: 36px; border-radius: 10px;
                    background: linear-gradient(135deg,#6366f1,#3b82f6);
                    display: flex; align-items: center; justify-content: center;
                    color: white; font-weight: 800; font-size: 16px;
                }
                .pf-dashboard-scope .pf-logo-text, .pf-dashboard-scope.pf-logo-text { font-size: 20px; font-weight: 800; color: #1e1b4b; }
                .pf-dashboard-scope .pf-logo-sub, .pf-dashboard-scope.pf-logo-sub { font-size: 11px; color: #94a3b8; font-weight: 500; }

                .pf-dashboard-scope .pf-nav-section, .pf-dashboard-scope.pf-nav-section { font-size: 10px; font-weight: 700; color: #94a3b8; letter-spacing: 0.12em; text-transform: uppercase; padding: 4px 20px 4px; }
                .pf-dashboard-scope .pf-nav-link, .pf-dashboard-scope.pf-nav-link {
                    display: flex; align-items: center; gap: 12px;
                    padding: 7px 14px; margin: 1px 10px; border-radius: 10px;
                    cursor: pointer; text-decoration: none;
                    font-size: 13.5px; font-weight: 600; color: #475569;
                    transition: all 0.2s; white-space: nowrap;
                }
                .pf-dashboard-scope .pf-nav-link:hover, .pf-dashboard-scope.pf-nav-link:hover { background: #f1f5f9; color: #1e1b4b; transform: translateX(2px); }
                .pf-dashboard-scope .pf-nav-link.active, .pf-dashboard-scope.pf-nav-link.active {
                    background: linear-gradient(135deg,#6366f1,#3b82f6);
                    color: white;
                    box-shadow: 0 6px 20px rgba(99,102,241,0.35);
                }

                .pf-dashboard-scope .pf-sidebar-premium, .pf-dashboard-scope.pf-sidebar-premium {
                    margin: 10px 12px; border-radius: 18px;
                    background: linear-gradient(135deg,#4f46e5,#3b82f6);
                    padding: 16px 18px; color: white; flex-shrink: 0;
                }
                .pf-dashboard-scope .pf-sidebar-profile, .pf-dashboard-scope.pf-sidebar-profile {
                    padding: 16px 20px; border-top: 1px solid rgba(99,102,241,0.1);
                    display: flex; align-items: center; gap: 12px;
                }
                .pf-dashboard-scope .pf-avatar, .pf-dashboard-scope.pf-avatar {
                    width: 40px; height: 40px; border-radius: 50%;
                    background: linear-gradient(135deg,#6366f1,#3b82f6);
                    color: white; display: flex; align-items: center; justify-content: center;
                    font-weight: 700; font-size: 16px; flex-shrink: 0;
                }

                /* ── MAIN AREA ── */
                .pf-dashboard-scope .pf-main, .pf-dashboard-scope.pf-main { flex: 1; min-width: 0; }
                @media (min-width: 901px) {
                    .pf-dashboard-scope .pf-main, .pf-dashboard-scope.pf-main { margin-left: 292px; }
                }

                /* ── TOPBAR ── */
                .pf-dashboard-scope .pf-topbar, .pf-dashboard-scope.pf-topbar {
                    position: sticky; top: 0; z-index: 50;
                    background: rgba(240,244,255,0.9);
                    backdrop-filter: blur(16px);
                    border-bottom: 1px solid rgba(99,102,241,0.1);
                    height: 64px; padding: 0 28px;
                    display: flex; align-items: center; gap: 16px;
                }
                .pf-dashboard-scope .pf-menu-btn, .pf-dashboard-scope.pf-menu-btn { display: flex; }
                @media (min-width: 901px) { .pf-menu-btn { display: none; } }
                .pf-dashboard-scope .pf-search, .pf-dashboard-scope.pf-search {
                    flex: 1; max-width: 420px;
                    background: rgba(255,255,255,0.9);
                    border: 1px solid rgba(99,102,241,0.15);
                    border-radius: 14px; padding: 10px 16px;
                    display: flex; align-items: center; gap: 10px;
                    box-shadow: 0 2px 8px rgba(99,102,241,0.06);
                }
                .pf-dashboard-scope .pf-search input, .pf-dashboard-scope.pf-search input { border: none; outline: none; background: transparent; font-size: 14px; color: #1e293b; width: 100%; }
                .pf-dashboard-scope .pf-search input::placeholder, .pf-dashboard-scope.pf-search input::placeholder { color: #94a3b8; }
                .pf-dashboard-scope .pf-notif-btn, .pf-dashboard-scope.pf-notif-btn {
                    width: 42px; height: 42px; border-radius: 12px;
                    background: rgba(255,255,255,0.9); border: 1px solid rgba(99,102,241,0.15);
                    display: flex; align-items: center; justify-content: center;
                    cursor: pointer; position: relative;
                    box-shadow: 0 2px 8px rgba(99,102,241,0.06);
                    transition: all 0.2s;
                }
                .pf-dashboard-scope .pf-notif-btn:hover, .pf-dashboard-scope.pf-notif-btn:hover { transform: translateY(-2px); box-shadow: 0 6px 16px rgba(99,102,241,0.15); }
                .pf-dashboard-scope .pf-notif-dot, .pf-dashboard-scope.pf-notif-dot {
                    position: absolute; top: 9px; right: 9px;
                    width: 8px; height: 8px; border-radius: 50%;
                    background: #ef4444; border: 2px solid white;
                }
                .pf-dashboard-scope .pf-profile-btn, .pf-dashboard-scope.pf-profile-btn {
                    display: flex; align-items: center; gap: 10px;
                    background: rgba(255,255,255,0.9); border: 1px solid rgba(99,102,241,0.15);
                    border-radius: 14px; padding: 8px 14px; cursor: pointer;
                    box-shadow: 0 2px 8px rgba(99,102,241,0.06);
                    transition: all 0.2s;
                }
                .pf-dashboard-scope .pf-profile-btn:hover, .pf-dashboard-scope.pf-profile-btn:hover { transform: translateY(-2px); box-shadow: 0 6px 16px rgba(99,102,241,0.15); }

                /* ── CONTENT ── */
                .pf-dashboard-scope .pf-content, .pf-dashboard-scope.pf-content { padding: 24px 28px; max-width: 1280px; margin: 0 auto; }

                /* ── HERO ── */
                .pf-dashboard-scope .pf-hero, .pf-dashboard-scope.pf-hero {
                    position: relative; border-radius: 28px; overflow: hidden;
                    margin-bottom: 24px; min-height: 300px;
                    background: linear-gradient(
90deg,
#0f4cff 0%,
#2563eb 35%,
#4f46e5 70%,
#7c3aed 100%
);
                    box-shadow: 0 30px 80px rgba(37,99,235,0.35);
                }
                .pf-dashboard-scope .pf-hero-orb, .pf-dashboard-scope.pf-hero-orb {
                    position: absolute; border-radius: 50%; filter: blur(60px); pointer-events: none;
                }
                .pf-dashboard-scope .pf-hero-inner, .pf-dashboard-scope.pf-hero-inner {
                    position: relative; z-index: 2;
                    display: flex; align-items: center; justify-content: space-between;
                    padding: 32px 40px ; gap: 20px; flex-wrap: wrap; min-height: 260px;
                }
                .pf-dashboard-scope .pf-hero-illustration, .pf-dashboard-scope.pf-hero-illustration {
                    flex-shrink: 0; width: 260px; max-width: 30vw;
                    display: flex; align-items: center; justify-content: center;
                    animation: heroFloat 6s ease-in-out infinite;
                }
                    .pf-dashboard-scope .pf-hero-image,
.pf-dashboard-scope.pf-hero-image{
    width:100%;
    height:auto;
    object-fit:contain;
    filter:drop-shadow(0 30px 50px rgba(0,0,0,.35));
}
                @keyframes heroFloat {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-10px); }
                }
                .pf-dashboard-scope .pf-hero-badge, .pf-dashboard-scope.pf-hero-badge {
                    display: inline-flex; align-items: center; gap: 8px;
                    background: rgba(255,255,255,0.16); backdrop-filter: blur(12px);
                    border: 1px solid rgba(255,255,255,0.25);
                    border-radius: 50px; padding: 8px 18px;
                    color: white; font-size: 13px; font-weight: 600;
                    margin-bottom: 20px;
                }
                .pf-dashboard-scope .pf-hero-title, .pf-dashboard-scope.pf-hero-title {
                    font-size: 40px; font-weight: 900; color: white; line-height: 1.15;
                    margin-bottom: 14px; text-shadow: 0 2px 20px rgba(0,0,0,0.15);
                }
                .pf-dashboard-scope .pf-hero-title span, .pf-dashboard-scope.pf-hero-title span { color: #93c5fd; }
                .pf-dashboard-scope .pf-hero-sub, .pf-dashboard-scope.pf-hero-sub { font-size: 16px; color: rgba(255,255,255,0.85); line-height: 1.7; max-width: 460px; margin-bottom: 28px; }
                .pf-dashboard-scope .pf-hero-cta, .pf-dashboard-scope.pf-hero-cta {
                    display: inline-flex; align-items: center; gap: 8px;
                    background: white; color: #2563eb;
                    padding: 13px 26px; border-radius: 14px;
                    font-size: 15px; font-weight: 700; cursor: pointer;
                    border: none; box-shadow: 0 8px 24px rgba(0,0,0,0.15);
                    transition: all 0.2s;
                }
                .pf-dashboard-scope .pf-hero-cta:hover, .pf-dashboard-scope.pf-hero-cta:hover { transform: translateY(-2px); box-shadow: 0 14px 32px rgba(0,0,0,0.2); }

                /* Streak / Level cards */
                .pf-dashboard-scope .pf-hero-stats, .pf-dashboard-scope.pf-hero-stats { display: flex; flex-direction: column; gap: 14px; flex-shrink: 0; }
                .pf-dashboard-scope .pf-hero-stat-card, .pf-dashboard-scope.pf-hero-stat-card {
                    background: rgba(255,255,255,0.14); backdrop-filter: blur(16px);
                    border: 1px solid rgba(255,255,255,0.25);
                    border-radius: 18px; padding: 14px 18px;
                    display: flex; align-items: center; gap: 12px; min-width: 170px;
                    transition: transform 0.2s;
                }
                .pf-dashboard-scope .pf-hero-stat-card:hover, .pf-dashboard-scope.pf-hero-stat-card:hover { transform: translateY(-3px); }
                .pf-dashboard-scope .pf-hero-stat-icon, .pf-dashboard-scope.pf-hero-stat-icon {
                    width: 42px; height: 42px; border-radius: 12px;
                    background: rgba(255,255,255,0.2);
                    display: flex; align-items: center; justify-content: center;
                    font-size: 20px;
                }
                .pf-dashboard-scope .pf-hero-stat-label, .pf-dashboard-scope.pf-hero-stat-label { font-size: 11px; color: rgba(255,255,255,0.7); font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; }
                .pf-dashboard-scope .pf-hero-stat-val, .pf-dashboard-scope.pf-hero-stat-val { font-size: 24px; font-weight: 800; color: white; line-height: 1; }
                .pf-dashboard-scope .pf-hero-stat-sub, .pf-dashboard-scope.pf-hero-stat-sub { font-size: 12px; color: rgba(255,255,255,0.65); margin-top: 2px; }

                /* ── STAT CARDS ── */
                .pf-dashboard-scope .pf-stat-card, .pf-dashboard-scope.pf-stat-card {
                    background: rgba(255,255,255,0.9); backdrop-filter: blur(16px);
                    border: 1px solid rgba(255,255,255,0.7);
                    border-radius: 20px; padding: 18px;
                    box-shadow: 0 8px 32px rgba(99,102,241,0.08);
                    overflow: hidden; position: relative;
                }
                .pf-dashboard-scope .pf-stat-card:hover, .pf-dashboard-scope.pf-stat-card:hover {
                    transform: translateY(-6px);
                    box-shadow: 0 20px 48px rgba(99,102,241,0.18);
                }
                .pf-dashboard-scope .pf-stat-icon, .pf-dashboard-scope.pf-stat-icon {
                    width: 40px; height: 40px; border-radius: 12px;
                    display: flex; align-items: center; justify-content: center;
                    margin-bottom: 12px;
                }
                .pf-dashboard-scope .pf-stat-count, .pf-dashboard-scope.pf-stat-count { font-size: 26px; font-weight: 800; color: #1e1b4b; line-height: 1; }
                .pf-dashboard-scope .pf-stat-goal, .pf-dashboard-scope.pf-stat-goal { font-size: 14px; color: #94a3b8; font-weight: 500; }
                .pf-dashboard-scope .pf-stat-label, .pf-dashboard-scope.pf-stat-label { font-size: 14px; font-weight: 700; color: #475569; margin: 6px 0; }
                .pf-dashboard-scope .pf-stat-pct, .pf-dashboard-scope.pf-stat-pct { font-size: 12px; font-weight: 700; }
                .pf-dashboard-scope .pf-progress, .pf-dashboard-scope.pf-progress { height: 6px; border-radius: 99px; overflow: hidden; margin: 10px 0; }
                .pf-dashboard-scope .pf-progress-bar, .pf-dashboard-scope.pf-progress-bar { height: 100%; border-radius: 99px; transition: width 0.8s cubic-bezier(0.16,1,0.3,1); }
                .pf-dashboard-scope .pf-stat-sub, .pf-dashboard-scope.pf-stat-sub { font-size: 11px; color: #94a3b8; font-weight: 500; }

                /* ── CARD BASE ── */
                .pf-dashboard-scope .pf-card, .pf-dashboard-scope.pf-card {
                    background: rgba(255,255,255,0.9); backdrop-filter: blur(16px);
                    border: 1px solid rgba(255,255,255,0.7);
                    border-radius: 22px;
                    box-shadow: 0 8px 32px rgba(99,102,241,0.06);
                }

                /* ── CALENDAR ── */
                .pf-dashboard-scope .pf-cal-day, .pf-dashboard-scope.pf-cal-day {
                    width: 30px; height: 30px; border-radius: 50%;
                    display: flex; align-items: center; justify-content: center;
                    margin: 0 auto; font-size: 12px; font-weight: 500; color: #475569;
                    cursor: default; transition: all 0.15s;
                }
                .pf-dashboard-scope .pf-cal-day.today, .pf-dashboard-scope.pf-cal-day.today {
                    background: linear-gradient(135deg,#6366f1,#3b82f6);
                    color: white; font-weight: 700;
                    box-shadow: 0 4px 12px rgba(99,102,241,0.4);
                }
                .pf-dashboard-scope .pf-cal-day.empty, .pf-dashboard-scope.pf-cal-day.empty { opacity: 0; }
                .pf-dashboard-scope .pf-cal-nav-btn, .pf-dashboard-scope.pf-cal-nav-btn {
                    width: 26px; height: 26px; border-radius: 8px; border: 1px solid #e2e8f0;
                    background: white; display: flex; align-items: center; justify-content: center;
                    cursor: pointer; color: #475569; transition: all 0.15s;
                }
                .pf-dashboard-scope .pf-cal-nav-btn:hover, .pf-dashboard-scope.pf-cal-nav-btn:hover { background: #eef2ff; border-color: #c7d2fe; color: #4f46e5; }

                /* ── HEATMAP ── */
                .pf-dashboard-scope .pf-heat-cell, .pf-dashboard-scope.pf-heat-cell {
                    width: 12px; height: 12px; border-radius: 3px;
                    transition: transform 0.15s;
                }
                .pf-dashboard-scope .pf-heat-cell:hover, .pf-dashboard-scope.pf-heat-cell:hover { transform: scale(1.4); }

                /* ── CATEGORY CARD ── */
                .pf-dashboard-scope .pf-cat-card, .pf-dashboard-scope.pf-cat-card {
                    border-radius: 22px; overflow: hidden; cursor: pointer;
                    box-shadow: 0 8px 32px rgba(99,102,241,0.1);
                    transition: all 0.3s; flex: 1; min-width: 200px;
                }
                .pf-dashboard-scope .pf-cat-card:hover, .pf-dashboard-scope.pf-cat-card:hover { transform: translateY(-6px); box-shadow: 0 20px 48px rgba(99,102,241,0.2); }

                /* ── QUICK ACTION ── */
                .pf-dashboard-scope .pf-qa-row, .pf-dashboard-scope.pf-qa-row {
                    display: flex; align-items: center; gap: 10px;
                    padding: 14px 12px; border-radius: 16px;
                    cursor: pointer; transition: all 0.2s;
                    text-decoration: none;min-width: 0; overflow: hidden;
                }
                .pf-dashboard-scope .pf-qa-row:hover, .pf-dashboard-scope.pf-qa-row:hover { background: rgba(99,102,241,0.05); transform: translateX(3px); }

                /* ── OVERLAY ── */
                .pf-dashboard-scope .pf-overlay, .pf-dashboard-scope.pf-overlay {
                    position: fixed; inset: 0; z-index: 90;
                    background: rgba(30,27,75,0.3); backdrop-filter: blur(4px);
                }

                /* ── SCROLLBAR ── */
                .pf-dashboard-scope ::-webkit-scrollbar, .pf-dashboard-scope::-webkit-scrollbar { width: 5px; }
                .pf-dashboard-scope ::-webkit-scrollbar-thumb, .pf-dashboard-scope::-webkit-scrollbar-thumb { background: #c7d2fe; border-radius: 99px; }

                /* ── RESPONSIVE ── */
                @media (max-width: 900px) {
                    .pf-dashboard-scope .pf-stats-grid, .pf-dashboard-scope.pf-stats-grid { grid-template-columns: 1fr !important; }
                    .pf-dashboard-scope .pf-main-grid, .pf-dashboard-scope.pf-main-grid { grid-template-columns: 1fr !important; }
                    .pf-dashboard-scope .pf-cat-actions-grid, .pf-dashboard-scope.pf-cat-actions-grid { grid-template-columns: 1fr !important; }
                    .pf-dashboard-scope .pf-qa-grid, .pf-dashboard-scope.pf-qa-grid { grid-template-columns: 1fr !important; }
                    .pf-dashboard-scope .pf-hero-illustration, .pf-dashboard-scope.pf-hero-illustration { display: none; }
                }
                @media (max-width: 640px) {
                    .pf-dashboard-scope .pf-content, .pf-dashboard-scope.pf-content { padding: 16px; }
                    .pf-dashboard-scope .pf-hero-inner, .pf-dashboard-scope.pf-hero-inner { padding: 28px 24px; }
                    .pf-dashboard-scope .pf-hero-title, .pf-dashboard-scope.pf-hero-title { font-size: 28px; }
                    .pf-dashboard-scope .pf-hero-stats, .pf-dashboard-scope.pf-hero-stats { flex-direction: row; }
                }
            `}</style>

            {/* ── BACKGROUND ── */}
            <div className="pf-bg">
                <div className="pf-bg-blob" />
                <div className="pf-bg-blob" />
                <div className="pf-bg-blob" />
                <div className="pf-bg-grid" />
            </div>

            <div className="pf-root">

                {/* ── SIDEBAR OVERLAY (mobile only) ── */}
                {sidebarOpen && <div className="pf-overlay" onClick={() => setSidebarOpen(false)} />}

                {/* ── SIDEBAR ── */}
                <aside className={`pf-sidebar${sidebarOpen ? ' open' : ''}`}>
                    <div className="pf-sidebar-logo">
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                            <div className="pf-logo-icon">P</div>
                            <div>
                                <div className="pf-logo-text">PrepFlow</div>
                                <div className="pf-logo-sub">Interview Tracker</div>
                            </div>
                        </div>
                        <button className="pf-sidebar-close" onClick={() => setSidebarOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8', alignItems: 'center', justifyContent: 'center' }}>
                            <X size={18} />
                        </button>
                    </div>

                    <div style={{ flex: 1, overflowY: 'auto', paddingTop: 14 }}>
                        <div className="pf-nav-section">Overview</div>
                        {navMenu.map((l, i) => (
                            <a key={i} href={l.href} className={`pf-nav-link${l.active ? ' active' : ''}`}>
                                {l.icon} {l.label}
                            </a>
                        ))}
                        <div className="pf-nav-section" style={{ marginTop: 16 }}>Practice</div>
                        {navPractice.map((l, i) => (
                            <a key={i} href={l.href} className="pf-nav-link">
                                {l.icon} {l.label}
                            </a>
                        ))}
                        
                    </div>

                    

                    {/* Profile */}
                    <div className="pf-sidebar-profile">
                        <div className="pf-avatar">{initials}</div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ fontWeight: 700, fontSize: 14, color: '#1e1b4b', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{userName}</div>
                            <div style={{ fontSize: 12, color: '#94a3b8' }}>Level {level} · Expert</div>
                        </div>
                        <button onClick={() => { localStorage.clear(); window.location.href = '/'; }} style={{
                            background: '#fee2e2', border: 'none', color: '#ef4444',
                            borderRadius: 8, padding: '6px 10px', fontSize: 11, fontWeight: 700, cursor: 'pointer', flexShrink: 0,
                        }}>Log out</button>
                    </div>
                </aside>

                {/* ── MAIN ── */}
                <div className="pf-main">

                    {/* ── TOPBAR ── */}
                    <header className="pf-topbar">
                        <button className="pf-menu-btn" onClick={() => setSidebarOpen(true)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#475569', alignItems: 'center', flexShrink: 0 }}>
                            <Menu size={22} />
                        </button>
                       <div className="pf-search">
    <Search size={16} color="#94a3b8" />
    <input
        placeholder="Search problems, projects, interviews..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        onKeyDown={(e) => {
            if (e.key === 'Enter' && searchQuery.trim()) {
                window.location.href = `/problems?q=${encodeURIComponent(searchQuery)}`;
            }
        }}
    />
</div>
                       <div style={{ flex: 1 }} />
<div style={{
    display: 'flex', alignItems: 'center', gap: 6,
    background: '#fff3e0', border: '1px solid #fed7aa',
    borderRadius: 12, padding: '9px 16px',
    fontWeight: 700, fontSize: 14, color: '#c2410c',
}}>
    🔥 {streak}
</div>
<div className="pf-notif-btn">
                            <Bell size={18} color="#475569" />
                            <div className="pf-notif-dot" />
                        </div>
                    </header>

                    {/* ── CONTENT ── */}
                    <div className="pf-content">

                        {/* Error banner */}
                        {loadError && (
                            <div style={{
                                display: 'flex', alignItems: 'center', gap: 8,
                                background: '#fef2f2', border: '1px solid #fecaca',
                                color: '#ef4444', padding: '10px 16px', borderRadius: 12,
                                fontSize: 13, fontWeight: 600, marginBottom: 20,
                            }}>
                                <AlertTriangle size={15} />
                                Couldn't reach the backend at localhost:8080 — some numbers may be out of date.
                            </div>
                        )}

                        {/* ── HERO ── */}
                        <div className="pf-hero">
                            {/* Decorative orbs */}
                            <div className="pf-hero-orb" style={{ width: 500, height: 500, background: 'rgba(255,255,255,0.1)', top: -200, right: -150 }} />
                            <div className="pf-hero-orb" style={{ width: 300, height: 300, background: 'rgba(147,197,253,0.15)', bottom: -100, left: 100 }} />
                            <div className="pf-hero-orb" style={{ width: 200, height: 200, background: 'rgba(167,139,250,0.2)', top: 20, right: 280 }} />

                            <div className="pf-hero-inner">
                                {/* Left text */}
                                <div style={{ flex: 1, minWidth: 280 }}>
                                    <div className="pf-hero-badge"><Rocket size={14} /> Interview prep, tracked</div>
                                    <h1 className="pf-hero-title">
                                        {getGreeting()},<br />
                                        <span>{userName}!</span> 👋
                                    </h1>
                                    <p className="pf-hero-sub">
                                        Stay consistent and your prep compounds —<br />keep the streak going.
                                    </p>
                                    <button
    className="pf-hero-cta"
    onClick={() => window.location.href = "/problems"}
>
    Start Practicing
    <ArrowRight size={18} />
</button>
                                </div>

                                {/* Center illustration */}
                               <div className="pf-hero-illustration">
    <HeroIllustration />
</div>
    
                                {/* Right stat cards */}
                                <div className="pf-hero-stats">
    <div className="pf-hero-stat-card">
        <div className="pf-hero-stat-icon">🔥</div>
        <div>
            <div className="pf-hero-stat-label">Streak</div>
            <div className="pf-hero-stat-val">{streak}</div>
            <div className="pf-hero-stat-sub">Days</div>
        </div>
    </div>
    <div className="pf-hero-stat-card">
        <div className="pf-hero-stat-icon">🏆</div>
        <div>
            <div className="pf-hero-stat-label">Level</div>
            <div className="pf-hero-stat-val">S{level}</div>
            <div className="pf-hero-stat-sub">Expert</div>
        </div>
    </div>
</div>
                                
                            </div>
                        </div>

                        {/* ── STATS + CALENDAR ROW ── */}
                        <div className="pf-main-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: 20, marginBottom: 22, alignItems: 'start' }}>

                            {/* Stat cards */}
                            <div>
                                <div style={{ fontSize: 15, fontWeight: 700, color: '#1e1b4b', marginBottom: 14 }}>Your stats</div>
                                <div className="pf-stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16,alignItems: 'start' }}>
                                    {statCards.map((s, i) => (
                                        <div key={i} className="pf-stat-card">
                                            <div className="pf-stat-icon" style={{ background: s.soft, color: s.color }}>
                                                {s.icon}
                                            </div>
                                            <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
                                                <span className="pf-stat-count">{s.count}</span>
                                                <span className="pf-stat-goal">/ {s.goal}</span>
                                            </div>
                                            <div className="pf-stat-label">{s.label}</div>
                                            <div className="pf-progress" style={{ background: s.soft }}>
                                                <div className="pf-progress-bar" style={{ width: `${pct(s.count, s.goal)}%`, background: s.color }} />
                                            </div>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                                                <span className="pf-stat-sub">{s.sub}</span>
                                                <span className="pf-stat-pct" style={{ color: s.color }}>{pct(s.count, s.goal)}%</span>
                                            </div>
                                            
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Calendar */}
                            <div>
                                <div style={{ fontSize: 15, fontWeight: 700, color: '#1e1b4b', marginBottom: 14 }}>This week</div>
                                <div className="pf-card" style={{ padding: 20 }}>
                                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
                                        <div style={{ fontSize: 13, fontWeight: 700, color: '#1e1b4b' }}>{monthLabel}</div>
                                        <div style={{ display: 'flex', gap: 4 }}>
                                            <button className="pf-cal-nav-btn" onClick={() => setCalOffset(o => o - 1)}><ChevronLeft size={13} /></button>
                                            <button className="pf-cal-nav-btn" onClick={() => setCalOffset(o => o + 1)}><ChevronRight size={13} /></button>
                                        </div>
                                    </div>
                                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', textAlign: 'center', marginBottom: 8 }}>
                                        {dayLabels.map((d, i) => (
                                            <div key={i} style={{ fontSize: 10, fontWeight: 700, color: '#94a3b8', paddingBottom: 6 }}>{d}</div>
                                        ))}
                                        {calDays.slice(0, 14).map((d, i) => (
                                            <div key={i} className={`pf-cal-day${d === today && isCurrentMonth ? ' today' : ''}${!d ? ' empty' : ''}`}>
                                                {d || ''}
                                            </div>
                                        ))}
                                    </div>
                                    <div style={{
                                        display: 'flex', alignItems: 'center', gap: 10,
                                        padding: '12px 14px',
                                        background: 'linear-gradient(135deg,#eff6ff,#eef2ff)',
                                        borderRadius: 14, borderLeft: '3px solid #6366f1',
                                        marginTop: 10,
                                    }}>
                                        <CalendarDays size={15} style={{ color: '#6366f1', flexShrink: 0 }} />
                                        <div>
                                            <div style={{ fontSize: 12, fontWeight: 700, color: '#1e1b4b' }}>Nothing scheduled</div>
                                            <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 2 }}>Add a session to plan ahead</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* ── ACTIVITY HEATMAP ── */}
                        <div className="pf-card" style={{ padding: 28, marginBottom: 22 }}>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 14, marginBottom: 20 }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                    <Flame size={20} color="#f97316" />
                                    <span style={{ fontSize: 16, fontWeight: 700, color: '#1e1b4b' }}>Activity Heatmap</span>
                                </div>
                                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                                    <span style={{ fontSize: 13, fontWeight: 600, color: '#475569', background: '#f1f5f9', padding: '6px 14px', borderRadius: 99 }}>
                                        Total active days <b style={{ color: '#1e1b4b' }}>{heatmap.activeDays}</b>
                                    </span>
                                    <span style={{ fontSize: 13, fontWeight: 600, color: '#475569', background: '#f1f5f9', padding: '6px 14px', borderRadius: 99 }}>
                                        Max streak 🔥 <b style={{ color: '#1e1b4b' }}>{heatmap.maxStreak}</b>
                                    </span>
                                </div>
                            </div>
                            <div style={{ fontSize: 34, fontWeight: 800, color: '#1e1b4b', marginBottom: 20 }}>
                                {heatmap.totalSubmissions}
                                <span style={{ fontSize: 15, fontWeight: 500, color: '#94a3b8', marginLeft: 10 }}>submissions in the past year</span>
                            </div>
                            <div style={{ overflowX: 'auto' }}>
                                <div style={{ display: 'inline-flex', gap: '3px' }}>
                                    {heatmap.weeks.map((week, w) => (
                                        <div key={w} style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                                            <div style={{ height: 14, fontSize: 10, color: '#94a3b8', whiteSpace: 'nowrap', marginBottom: 2 }}>
                                                {heatmap.monthLabels[w] || ''}
                                            </div>
                                            {week.map((d, i) => (
                                                <div
                                                    key={i}
                                                    className="pf-heat-cell"
                                                    title={d ? `${d.date.toDateString()}: ${d.count} submissions` : ''}
                                                    style={{ background: d ? heatColors[heatLevel(d.count)] : '#f1f5f9' }}
                                                />
                                            ))}
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 14, justifyContent: 'flex-end' }}>
                                <span style={{ fontSize: 11, color: '#94a3b8' }}>Less</span>
                                {heatColors.map((c, i) => <div key={i} style={{ width: 12, height: 12, borderRadius: 3, background: c }} />)}
                                <span style={{ fontSize: 11, color: '#94a3b8' }}>More</span>
                            </div>
                        </div>

                        {/* ── CATEGORIES + QUICK ACTIONS ── */}
                        <div className="pf-cat-actions-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 20, marginBottom: 32 }}>

                            {/* Categories */}
                            <div>
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
                                    <div style={{ fontSize: 15, fontWeight: 700, color: '#1e1b4b' }}>Categories</div>
                                    <a href="#" style={{ fontSize: 13, fontWeight: 600, color: '#6366f1', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 4 }}>View All <ArrowRight size={13} /></a>
                                </div>
                                <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
                                    {categories.map((c, i) => (
                                        <div key={i} className="pf-cat-card" onClick={() => window.location.href = c.href}>
                                            <div style={{ position: 'relative', aspectRatio: '4/3', overflow: 'hidden' }}>
                                                <img src={c.img} alt={c.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                                <div style={{ position: 'absolute', inset: 0, background: c.grad, opacity: 0.2,mixBlendMode: 'multiply'  }} />
                                                <div style={{
                                                    position: 'absolute', top: 12, left: 12,
                                                    width: 36, height: 36, borderRadius: 10,
                                                    background: 'rgba(255,255,255,0.92)',
                                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                    color: '#6366f1',
                                                }}>{c.icon}</div>
                                                <div style={{ position: 'absolute', bottom: 14, left: 14, right: 14 }}>
                                                    <div style={{ fontSize: 16, fontWeight: 800, color: 'white' }}>{c.title}</div>
                                                    <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.85)', marginTop: 2 }}>{c.sub}</div>
                                                </div>
                                                <div style={{ position: 'absolute', bottom: 14, right: 14, width: 30, height: 30, borderRadius: '50%', background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                    <ArrowRight size={14} color="white" />
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Quick actions */}
                            <div>
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
                                    <div style={{ fontSize: 15, fontWeight: 700, color: '#1e1b4b' }}>Quick Actions</div>
                                    <a href="#" style={{ fontSize: 13, fontWeight: 600, color: '#6366f1', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 4 }}>View All <ArrowRight size={13} /></a>
                                </div>
                                <div className="pf-card" style={{ padding: 10 }}>
                                    <div className="pf-qa-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4, minWidth: 0 }}>
                                        {quickActions.map((a, i) => (
                                            <a key={i} href={a.href} className="pf-qa-row" style={i === quickActions.length - 1 ? { gridColumn: '1 / -1',maxWidth: '50%'  } : undefined}>
                                                <div style={{ width: 36, height: 36, borderRadius: 11, background: a.bg, color: a.color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                                    {a.icon}
                                                </div>
                                                <div style={{ flex: 1, minWidth: 0 }}>
                                                    <div style={{ fontSize: 13, fontWeight: 700, color: '#1e1b4b', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{a.label}</div>
                                                    <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{a.sub}</div>
                                                </div>
                                                <ArrowRight size={14} color="#94a3b8" style={{ flexShrink: 0 }} />
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            </div>

                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
}

export default Dashboard;