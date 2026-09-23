import React, { useState, useEffect, useMemo } from 'react';
import axios from 'axios';
import interview from '../assets/pp.jpg';
import {
  ArrowLeft,
  Search,
  Plus,
  X,
  ChevronDown,
  Building2,
  Briefcase,
  Calendar as CalendarIcon,
  Hourglass,
  Gift,
  MoreHorizontal,
} from 'lucide-react';

/* ---------------------------------------------------------------
   Design tokens
   A pipeline log for a job search, rendered as frosted glass over
   the workspace photo: paper-and-ink base, pine for forward motion,
   amber for "still in motion," slate for closed loops. No red — a
   rejection is information, not an alarm.
---------------------------------------------------------------- */
const C = {
  ink: '#1B221D',
  muted: '#6C766F',
  faint: '#9AA29C',
  hairline: 'rgba(27,34,29,0.09)',
  hairlineStrong: 'rgba(27,34,29,0.14)',
  pine: '#2F6A5B',
  pineSoft: 'rgba(47,106,91,0.14)',
  amber: '#B07F22',
  amberSoft: 'rgba(176,127,34,0.16)',
  slate: '#5C6862',
  slateSoft: 'rgba(92,104,98,0.14)',
  danger: '#A24B3A',
  glass: 'rgba(255,255,255,0.62)',
  glassStrong: 'rgba(255,255,255,0.82)',
  glassFaint: 'rgba(255,255,255,0.38)',
};

const FONT_IMPORT =
  "@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap');";

const API_BASE = 'http://localhost:8080';

/* Sample pipeline shown only if the API at localhost:8080 can't be
   reached — e.g. while previewing this design, or backend is down.
   Swap-in is intentional and flagged to the user via a banner. */
const DEMO_DATA = [
  {
    interviewId: 'd1',
    companyName: 'Google',
    role: 'Software Engineer',
    interviewDate: '2026-06-14',
    difficulty: 'Hard',
    result: '',
    status: 'UPCOMING',
    questionsAsked: '',
  },
  {
    interviewId: 'd2',
    companyName: 'Google',
    role: 'Software Engineer',
    interviewDate: '2026-06-14',
    difficulty: 'Hard',
    result: '',
    status: 'UPCOMING',
    questionsAsked: '',
  },
  {
    interviewId: 'd3',
    companyName: 'Microsoft',
    role: 'Frontend Developer',
    interviewDate: '2026-06-12',
    difficulty: 'Medium',
    result: 'Pending',
    status: 'COMPLETED',
    questionsAsked:
      'System design: design a rate limiter. Behavioral: tell me about a conflict with a teammate.',
  },
  {
    interviewId: 'd4',
    companyName: 'Amazon',
    role: 'Backend Engineer',
    interviewDate: '2026-06-08',
    difficulty: 'Easy',
    result: 'Selected',
    status: 'COMPLETED',
    questionsAsked: 'Implement an LRU cache. Discuss the architecture of a past project.',
  },
  {
    interviewId: 'd5',
    companyName: 'Infosys',
    role: 'Full Stack Developer',
    interviewDate: '2026-06-02',
    difficulty: 'Medium',
    result: 'Rejected',
    status: 'COMPLETED',
    questionsAsked: 'Walk through your resume. Reverse a linked list.',
  },
];

/* ---------------------------------------------------------------
   Derived pipeline stage — built only from fields the backend
   already stores (status + result), so no API change is required.
---------------------------------------------------------------- */
function getStage(i) {
  if (i.status !== 'COMPLETED') {
    return { step: 0, label: 'Scheduled', tone: 'pine' };
  }
  if (!i.result || i.result === 'Pending') {
    return { step: 1, label: 'Awaiting result', tone: 'amber' };
  }
  if (i.result === 'Selected') {
    return { step: 2, label: 'Selected', tone: 'pine' };
  }
  return { step: 2, label: 'Rejected', tone: 'slate' };
}

const TONE_COLOR = { pine: C.pine, amber: C.amber, slate: C.slate };
const TONE_SOFT = { pine: C.pineSoft, amber: C.amberSoft, slate: C.slateSoft };

function StatusPill({ interview }) {
  const stage = getStage(interview);
  return (
    <span
      className="inline-flex items-center px-3 py-1 rounded-full"
      style={{
        backgroundColor: TONE_SOFT[stage.tone],
        color: TONE_COLOR[stage.tone],
        fontFamily: "'Inter', sans-serif",
        fontSize: 12.5,
        fontWeight: 600,
      }}
    >
      {stage.label}
    </span>
  );
}

function StageRail({ interview }) {
  const stage = getStage(interview);
  const nodeLabels = ['Scheduled', 'Awaiting result', 'Decision'];
  const activeColor = TONE_COLOR[stage.tone];

  return (
    <div className="flex items-center w-full max-w-[390px]" aria-label={`Pipeline stage: ${stage.label}`}>
      {[0, 1, 2].map((idx) => {
        const done = idx < stage.step;
        const current = idx === stage.step;
        const color = done ? C.pine : current ? activeColor : C.faint;
        return (
          <React.Fragment key={idx}>
            <div className="flex flex-col items-center" style={{ width: 78 }}>
              <div
                className="rounded-full flex items-center justify-center"
                style={{
                  width: 11,
                  height: 11,
                  backgroundColor: done || current ? color : 'transparent',
                  border: `2px solid ${color}`,
                }}
              />
              <span
                className="mt-1.5 text-center leading-tight"
                style={{
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: 9.5,
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase',
                  color: current || done ? color : C.faint,
                  fontWeight: current ? 500 : 400,
                }}
              >
                {nodeLabels[idx]}
              </span>
            </div>
            {idx < 2 && (
              <div
                className="flex-1 h-[2px] -mt-4"
                style={{ backgroundColor: idx < stage.step ? C.pine : C.hairlineStrong }}
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}

const DIFFICULTY_TONE = { Easy: 'pine', Medium: 'amber', Hard: 'slate' };

function DifficultyBadge({ level }) {
  if (!level) return null;
  const tone = DIFFICULTY_TONE[level] || 'slate';
  return (
    <span
      className="inline-flex items-center px-2.5 py-1 rounded-full"
      style={{
        backgroundColor: TONE_SOFT[tone],
        color: TONE_COLOR[tone],
        fontFamily: "'IBM Plex Mono', monospace",
        fontSize: 10.5,
        letterSpacing: '0.04em',
        textTransform: 'uppercase',
        fontWeight: 500,
      }}
    >
      {level}
    </span>
  );
}

function StatBlock({ icon, value, label }) {
  return (
    <div
      className="flex-1 rounded-2xl p-5"
      style={{ backgroundColor: C.glass, border: `1px solid ${C.hairline}`, backdropFilter: 'blur(18px)' }}
    >
      <div
        className="rounded-xl flex items-center justify-center mb-3"
        style={{ width: 36, height: 36, backgroundColor: C.pineSoft }}
      >
        {icon}
      </div>
      <div
        style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: 28,
          fontWeight: 600,
          color: C.ink,
          lineHeight: 1,
        }}
      >
        {value}
      </div>
      <div
        className="mt-1.5"
        style={{
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: 10.5,
          letterSpacing: '0.05em',
          textTransform: 'uppercase',
          color: C.muted,
        }}
      >
        {label}
      </div>
    </div>
  );
}

function SegmentedControl({ options, value, onChange }) {
  return (
    <div
      className="inline-flex p-1 rounded-xl"
      style={{ backgroundColor: C.glassFaint, border: `1px solid ${C.hairline}`, backdropFilter: 'blur(12px)' }}
    >
      {options.map((opt) => {
        const active = value === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className="px-4 py-1.5 rounded-lg transition-colors focus:outline-none focus-visible:ring-2"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 13.5,
              fontWeight: 500,
              color: active ? '#fff' : C.muted,
              backgroundColor: active ? C.pine : 'transparent',
              ['--tw-ring-color']: C.pine,
            }}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div className="mb-4">
      <label
        className="block mb-1.5"
        style={{
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: 11,
          letterSpacing: '0.04em',
          textTransform: 'uppercase',
          color: C.muted,
        }}
      >
        {label}
      </label>
      {children}
    </div>
  );
}

const inputStyle = {
  fontFamily: "'Inter', sans-serif",
  fontSize: 14.5,
  color: C.ink,
  border: `1px solid ${C.hairline}`,
  backgroundColor: 'rgba(255,255,255,0.7)',
};

function Interviews() {
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [offline, setOffline] = useState(false);

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('ALL');
  const [expandedId, setExpandedId] = useState(null);
  const [panelOpen, setPanelOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const [companyName, setCompanyName] = useState('');
  const [role, setRole] = useState('');
  const [interviewDate, setInterviewDate] = useState('');
  const [difficulty, setDifficulty] = useState('Medium');
  const [statusField, setStatusField] = useState('UPCOMING');
  const [result, setResult] = useState('');
  const [questionsAsked, setQuestionsAsked] = useState('');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    loadInterviews();
  }, []);

  const showToast = (text) => {
    setToast(text);
    window.clearTimeout(window.__toastTimer);
    window.__toastTimer = window.setTimeout(() => setToast(null), 3200);
  };

  const loadInterviews = () => {
    setLoading(true);
    axios
      .get(`${API_BASE}/viewinterview`)
      .then((response) => {
        setInterviews(response.data || []);
        setOffline(false);
        setLoading(false);
      })
      .catch(() => {
        // Backend not reachable — show sample data with a clear banner
        // rather than a blank screen.
        setInterviews((prev) => (prev.length ? prev : DEMO_DATA));
        setOffline(true);
        setLoading(false);
      });
  };

  const resetForm = () => {
    setCompanyName('');
    setRole('');
    setInterviewDate('');
    setDifficulty('Medium');
    setStatusField('UPCOMING');
    setResult('');
    setQuestionsAsked('');
    setFormError('');
  };

  const handleAdd = () => {
    if (!companyName.trim() || !role.trim() || !interviewDate) {
      setFormError('Company, role, and date are required.');
      return;
    }
    const payload = {
      companyName: companyName.trim(),
      role: role.trim(),
      interviewDate,
      difficulty,
      result,
      status: statusField,
      questionsAsked,
    };

    axios
      .post(`${API_BASE}/addinterview`, payload)
      .then(() => {
        loadInterviews();
        showToast(`Added ${payload.companyName} to your pipeline`);
        setPanelOpen(false);
        resetForm();
      })
      .catch(() => {
        // No backend reachable right now — keep the entry locally so
        // the flow is still usable, and say so plainly.
        setInterviews((prev) => [{ ...payload, interviewId: `local-${Date.now()}` }, ...prev]);
        setOffline(true);
        showToast(`Saved ${payload.companyName} locally — couldn't reach the API`);
        setPanelOpen(false);
        resetForm();
      });
  };

  const filtered = useMemo(() => {
    return interviews
      .filter((i) => (filter === 'ALL' ? true : i.status === filter))
      .filter((i) => {
        const q = search.trim().toLowerCase();
        if (!q) return true;
        return (
          i.companyName?.toLowerCase().includes(q) || i.role?.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => (a.interviewDate < b.interviewDate ? 1 : -1));
  }, [interviews, filter, search]);

  const stats = useMemo(() => {
    const total = interviews.length;
    const upcoming = interviews.filter((i) => i.status === 'UPCOMING').length;
    const awaiting = interviews.filter(
      (i) => i.status === 'COMPLETED' && (!i.result || i.result === 'Pending')
    ).length;
    const decided = interviews.filter(
      (i) => i.status === 'COMPLETED' && (i.result === 'Selected' || i.result === 'Rejected')
    );
    const offers = decided.filter((i) => i.result === 'Selected').length;
    const offerRate = decided.length ? Math.round((offers / decided.length) * 100) : null;
    return { total, upcoming, awaiting, offerRate };
  }, [interviews]);

  return (
    <div
      className="min-h-screen px-4 py-5 sm:px-8 sm:py-8"
      style={{
        backgroundImage: `url(${interview})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      <style>{`
        ${FONT_IMPORT}
        * { font-family: 'Inter', sans-serif; }
        ::placeholder { color: ${C.faint}; }
      `}</style>

      <div
       className="w-full max-w-[1360px] mx-auto rounded-[30px] overflow-hidden"
        style={{
         backgroundColor: 'rgba(255,255,255,0.68)',
backdropFilter: 'blur(22px)',
WebkitBackdropFilter: 'blur(22px)',
border: '1px solid rgba(255,255,255,0.8)',
boxShadow: '0 25px 70px rgba(20,30,25,0.22)',
        }}
      >
        {/* Header */}
        <div
className="px-7 sm:px-10 py-5 sm:py-6 flex items-center justify-between"          style={{ backgroundColor: 'rgba(255,255,255,0.55)', borderBottom: `1px solid ${C.hairline}` }}
        >
          <div className="flex items-center gap-4">
            <button
              onClick={() => (window.location.href = '/dashboard')}
              className="flex items-center justify-center rounded-full transition-colors focus:outline-none focus-visible:ring-2"
              style={{ width: 34, height: 34, color: C.muted, ['--tw-ring-color']: C.pine }}
              aria-label="Back to dashboard"
            >
              <ArrowLeft size={19} />
            </button>
            <div>
              <div
                style={{
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: 11,
                  letterSpacing: '0.08em',
                  color: C.pine,
                  fontWeight: 500,
                }}
              >
                PIPELINE LOG
              </div>
              <h1
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: 28,
                  fontWeight: 700,
                  color: C.ink,
                }}
              >
                Interview Tracker
              </h1>
            </div>
          </div>
          <button
            onClick={() => setPanelOpen(true)}
            className="flex items-center gap-2 px-5 py-3 rounded-2xl"
            style={{
              backgroundColor: C.pine,
              color: '#fff',
              fontSize: 14,
              fontWeight: 500,
              ['--tw-ring-color']: C.pine,
            }}
          >
            <Plus size={17} />
            Add interview
          </button>
        </div>

        {offline && (
          <div
            className="px-8 py-2 text-center"
            style={{ backgroundColor: 'rgba(176,127,34,0.16)', color: '#7A5A18', fontSize: 13 }}
          >
            Showing sample data — couldn't reach the API at {API_BASE}. New entries are saved
            locally until it's back.
          </div>
        )}

        <div className="px-8 py-7">
          {/* Stats strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
<StatBlock
  icon={<Briefcase size={18} color={C.pine} />}
  value={stats.total}
  label="In pipeline"
  trend="↑ 12% this month"
/>

<StatBlock
  icon={<CalendarIcon size={18} color={C.pine} />}
  value={stats.upcoming}
  label="Scheduled"
  trend="↑ 8% this month"
/>

<StatBlock
  icon={<Hourglass size={18} color={C.pine} />}
  value={stats.awaiting}
  label="Awaiting result"
  trend="↑ 5% this month"
/>

<StatBlock
  icon={<Gift size={18} color={C.pine} />}
  value={stats.offerRate === null ? '—' : `${stats.offerRate}%`}
  label="Offer rate"
  trend="↑ 3% this month"
/>
          </div>

          {/* Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <SegmentedControl
              value={filter}
              onChange={setFilter}
              options={[
                { value: 'ALL', label: 'All' },
                { value: 'UPCOMING', label: 'Scheduled' },
                { value: 'COMPLETED', label: 'Completed' },
              ]}
            />
            <div
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl flex-1 sm:flex-none sm:w-[-375px]"
              style={{ backgroundColor: 'rgba(255,255,255,0.7)', border: `1px solid ${C.hairline}` }}
            >
              <Search size={15} color={C.faint} />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search company or role"
                className="flex-1 bg-transparent focus:outline-none"
                style={{ fontSize: 13.5, color: C.ink }}
              />
            </div>
          </div>

          {/* List */}
          {loading ? (
            <div className="text-center py-16" style={{ color: C.muted, fontSize: 14 }}>
              Loading your pipeline…
            </div>
          ) : filtered.length === 0 ? (
            <div
              className="text-center rounded-2xl py-14 px-6"
              style={{ backgroundColor: C.glass, border: `1px dashed ${C.hairlineStrong}` }}
            >
              <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 17, color: C.ink }}>
                {interviews.length === 0 ? 'Nothing in the pipeline yet' : 'No matches'}
              </p>
              <p className="mt-1.5" style={{ fontSize: 13.5, color: C.muted }}>
                {interviews.length === 0
                  ? 'Add your first interview to start tracking it end to end.'
                  : 'Try a different search or filter.'}
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-3.5">
              {filtered.map((i) => {
                const expanded = expandedId === i.interviewId;
                return (
                  <div
                    key={i.interviewId}
                    className="rounded-[22px] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
                    style={{
                      backgroundColor: 'rgba(255,255,255,0.90)',
                      border: `1px solid ${C.hairline}`,
                     backdropFilter: 'blur(10px)',
WebkitBackdropFilter: 'blur(10px)',
boxShadow: '0 8px 25px rgba(27,34,29,0.06)',
                    }}
                  >
                    <div className="w-full px-6 sm:px-7 py-5 flex flex-col gap-5">
                      <div className="flex items-start justify-between gap-4">
                        <button
                          type="button"
                          onClick={() => setExpandedId(expanded ? null : i.interviewId)}
                          aria-expanded={expanded}
                          className="flex items-start gap-3 min-w-0 flex-1 text-left focus:outline-none"
                        >
                          <div
                            className="rounded-lg flex items-center justify-center shrink-0"
                            style={{ width: 44, height: 44, backgroundColor: C.pineSoft ,borderRadius:'14px'}}
                          >
                            <Building2 size={20} color={C.pine} />
                          </div>
                          <div className="min-w-0">
                            <div
                              style={{
                                fontFamily: "'Space Grotesk', sans-serif",
                                fontSize: 18,
                                fontWeight: 700,
                                color: C.ink,
                              }}
                            >
                              {i.companyName}
                            </div>
                            <div
                              className="flex items-center gap-3 mt-0.5 flex-wrap"
                              style={{ fontSize: 13, color: C.muted }}
                            >
                              <span className="flex items-center gap-1">
                                <Briefcase size={12} /> {i.role}
                              </span>
                              <span
                                className="flex items-center gap-1"
                                style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 12 }}
                              >
                                <CalendarIcon size={12} /> {i.interviewDate}
                              </span>
                            </div>
                          </div>
                        </button>
                        <div className="flex items-center gap-3 shrink-0">
                          <DifficultyBadge level={i.difficulty} />
                          <button
                            type="button"
                            aria-label="More options"
                            className="flex items-center justify-center rounded-full focus:outline-none focus-visible:ring-2"
                            style={{ width: 26, height: 26, color: C.faint, ['--tw-ring-color']: C.pine }}
                          >
                            <MoreHorizontal size={16} />
                          </button>
                          <button
                            type="button"
                            onClick={() => setExpandedId(expanded ? null : i.interviewId)}
                            aria-label="Toggle details"
                            className="flex items-center justify-center focus:outline-none"
                          >
                            <ChevronDown
                              size={16}
                              color={C.faint}
                              style={{
                                transform: expanded ? 'rotate(180deg)' : 'none',
                                transition: 'transform 0.15s',
                              }}
                            />
                          </button>
                        </div>
                      </div>
                      <div className="flex items-center justify-between gap-4">
                        <StageRail interview={i} />
                        <StatusPill interview={i} />
                      </div>
                    </div>

                    {expanded && (
                      <div
                        className="px-5 pb-5 -mt-1"
                        style={{ borderTop: `1px solid ${C.hairline}` }}
                      >
                        <div
                          className="mt-4 pt-0.5"
                          style={{
                            fontFamily: "'IBM Plex Mono', monospace",
                            fontSize: 10.5,
                            letterSpacing: '0.04em',
                            textTransform: 'uppercase',
                            color: C.muted,
                          }}
                        >
                          Prep notes &amp; questions asked
                        </div>
                        <p className="mt-2" style={{ fontSize: 14, color: C.ink, lineHeight: 1.6 }}>
                          {i.questionsAsked || 'Nothing logged for this one yet.'}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Add panel */}
      {panelOpen && (
        <div className="fixed inset-0 z-40">
          <div
            className="absolute inset-0"
            style={{ backgroundColor: 'rgba(27,34,29,0.35)', backdropFilter: 'blur(4px)' }}
            onClick={() => setPanelOpen(false)}
          />
          <div
            className="absolute right-0 top-0 h-full w-full sm:w-[420px] overflow-y-auto"
            style={{ backgroundColor: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(24px)' }}
          >
            <div
              className="flex items-center justify-between px-6 py-5"
              style={{ borderBottom: `1px solid ${C.hairline}` }}
            >
              <h2
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: 18,
                  fontWeight: 600,
                  color: C.ink,
                }}
              >
                New interview
              </h2>
              <button
                onClick={() => setPanelOpen(false)}
                className="rounded-full focus:outline-none"
                style={{ color: C.muted }}
                aria-label="Close"
              >
                <X size={20} />
              </button>
            </div>

            <div className="px-6 py-5">
              <Field label="Company name">
                <input
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Brightwave Labs"
                  className="w-full rounded-lg px-3.5 py-2.5 focus:outline-none focus-visible:ring-2"
                  style={{ ...inputStyle, ['--tw-ring-color']: C.pine }}
                />
              </Field>
              <Field label="Role">
                <input
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder="Senior Frontend Engineer"
                  className="w-full rounded-lg px-3.5 py-2.5 focus:outline-none focus-visible:ring-2"
                  style={{ ...inputStyle, ['--tw-ring-color']: C.pine }}
                />
              </Field>
              <Field label="Interview date">
                <input
                  type="date"
                  value={interviewDate}
                  onChange={(e) => setInterviewDate(e.target.value)}
                  className="w-full rounded-lg px-3.5 py-2.5 focus:outline-none focus-visible:ring-2"
                  style={{ ...inputStyle, ['--tw-ring-color']: C.pine }}
                />
              </Field>
              <Field label="Status">
                <SegmentedControl
                  value={statusField}
                  onChange={setStatusField}
                  options={[
                    { value: 'UPCOMING', label: 'Scheduled' },
                    { value: 'COMPLETED', label: 'Completed' },
                  ]}
                />
              </Field>
              {statusField === 'COMPLETED' && (
                <Field label="Result">
                  <SegmentedControl
                    value={result}
                    onChange={setResult}
                    options={[
                      { value: 'Pending', label: 'Pending' },
                      { value: 'Selected', label: 'Selected' },
                      { value: 'Rejected', label: 'Rejected' },
                    ]}
                  />
                </Field>
              )}
              <Field label="Difficulty">
                <SegmentedControl
                  value={difficulty}
                  onChange={setDifficulty}
                  options={[
                    { value: 'Easy', label: 'Easy' },
                    { value: 'Medium', label: 'Medium' },
                    { value: 'Hard', label: 'Hard' },
                  ]}
                />
              </Field>
              <Field label="Prep notes / questions asked">
                <textarea
                  value={questionsAsked}
                  onChange={(e) => setQuestionsAsked(e.target.value)}
                  placeholder="System design: rate limiter. Behavioral: a time you disagreed with a teammate."
                  rows={4}
                  className="w-full rounded-lg px-3.5 py-2.5 focus:outline-none focus-visible:ring-2 resize-none"
                  style={{ ...inputStyle, ['--tw-ring-color']: C.pine }}
                />
              </Field>

              {formError && (
                <p className="mb-3" style={{ fontSize: 13, color: C.danger }}>
                  {formError}
                </p>
              )}

              <button
                onClick={handleAdd}
                className="w-full py-3 rounded-xl mt-1 transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2"
                style={{
                  backgroundColor: C.ink,
                  color: '#fff',
                  fontSize: 14.5,
                  fontWeight: 500,
                  ['--tw-ring-color']: C.pine,
                }}
              >
                Add to pipeline
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div
          className="fixed bottom-6 left-1/2 -translate-x-1/2 px-5 py-3 rounded-xl z-50"
          style={{ backgroundColor: C.ink, color: '#fff', fontSize: 13.5 }}
        >
          {toast}
        </div>
      )}
    </div>
  );
}

export default Interviews;