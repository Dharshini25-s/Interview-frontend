import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import {
  FaRocket, FaCalendarAlt, FaBullseye, FaChartLine,
  FaClock, FaBuilding, FaArrowRight
} from 'react-icons/fa';
import bgImage from '../assets/onboarding.png';

/* ── styles defined ONCE at top — no confusion ── */
const fieldWrapStyle = { marginBottom: 18 };

const labelRowStyle = { display: 'flex', alignItems: 'center', gap: 9, marginBottom: 8 };

const iconChipStyle = {
  width: 26, height: 26, borderRadius: 8,
  background: 'rgba(255,255,255,0.2)',   // glass icon chip
  color: '#ffffffe3',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  fontSize: '0.72rem', flexShrink: 0
};

const labelTextStyle = {
  fontSize: '0.83rem', fontWeight: 600,
  color: '#0d0d0d'                          // white label on glass
};

const baseFieldStyle = {
  width: '100%',
  border: '1.5px solid rgba(255,255,255,0.3)',
  borderRadius: 14,
  padding: '12px 14px', fontSize: '0.92rem', outline: 'none',
  boxSizing: 'border-box', fontFamily: 'inherit',
  color: '#ffffff',
  background: 'rgba(255,255,255,0.12)',   // glass input
  transition: 'border-color 0.15s, box-shadow 0.15s, background 0.15s'
};

const selectStyle = {
  ...baseFieldStyle,
  appearance: 'none',
  backgroundImage: "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23ffffff' stroke-width='2'><path d='M6 9l6 6 6-6'/></svg>\"), linear-gradient(rgba(255,255,255,0.12),rgba(255,255,255,0.12))",
  backgroundRepeat: 'no-repeat',
  backgroundPosition: 'right 14px center, 0 0',
  backgroundSize: '20px, auto'
};

function focusOn(e) {
  e.target.style.borderColor = '#fff';
  e.target.style.background = 'rgba(255,255,255,0.22)';
  e.target.style.boxShadow = '0 0 0 3px rgba(255,255,255,0.15)';
}
function focusOff(e) {
  e.target.style.borderColor = 'rgba(255,255,255,0.3)';
  e.target.style.background = 'rgba(255,255,255,0.12)';
  e.target.style.boxShadow = 'none';
}

function Field({ icon, label, optional, children }) {
  return (
    <div style={fieldWrapStyle}>
      <div style={labelRowStyle}>
        <div style={iconChipStyle}>{icon}</div>
        <span style={labelTextStyle}>
          {label}{optional && <span style={{ color: 'rgba(255,255,255,0.5)', fontWeight: 400 }}> (optional)</span>}
        </span>
      </div>
      {children}
    </div>
  );
}

function Onboarding() {
  const navigate = useNavigate();
  const [month, setMonth]           = useState('');
  const [goal, setGoal]             = useState('');
  const [companies, setCompanies]   = useState('');
  const [experience, setExperience] = useState('');
  const [hours, setHours]           = useState('');
  const [message, setMessage]       = useState('');
  const [loading, setLoading]       = useState(false);

  const handleSubmit = () => {
    if (!month || !goal || !experience || !hours) {
      setMessage('Please answer all questions to continue');
      return;
    }
    setMessage('');
    setLoading(true);
    const userId = localStorage.getItem('userId');
    axios.put('http://localhost:8080/updateuser/' + userId, {
      startMonth: month, goal, targetCompanies: companies, experience, hoursPerDay: hours
    })
      .then(res => {
        if (res.data) { navigate('/dashboard'); }
        else { setMessage('Something went wrong. Please try again.'); setLoading(false); }
      })
      .catch(() => { setMessage('Could not save your details. Please try again.'); setLoading(false); });
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@600;700;800&display=swap');

        /* FIX: bg fixed to viewport — only card scrolls */
        .pf-bg {
          position: fixed;
          inset: 0;
          background-image: url('${bgImage}');
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          z-index: 0;
        }

        /* subtle dark tint so white text is readable on blue bg */
        .pf-overlay {
          position: fixed;
          inset: 0;
          background: rgba(10, 30, 60, 0.35);
          z-index: 1;
        }

        .pf-page {
          position: relative;
          z-index: 4;
          min-height: 100vh;
          font-family: 'Inter', 'Segoe UI', sans-serif;
        }

        @keyframes pf-card-in {
          from { opacity: 0; transform: translateY(18px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes pf-nav-in {
          from { opacity: 0; transform: translateY(-10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .pf-card { animation: pf-card-in 0.55s cubic-bezier(0.16,1,0.3,1); }
        .pf-nav  { animation: pf-nav-in 0.5s ease-out; }

        .pf-submit:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 10px 28px rgba(255,255,255,0.2) !important;
        }

        /* white placeholder text in glass inputs */
        .pf-card input::placeholder { color: rgba(255,255,255,0.5); }
        .pf-card select option { color: #1e293b; background: #fff; }

        @media (prefers-reduced-motion: reduce) {
          .pf-card, .pf-nav { animation: none !important; }
        }
        @media (max-width: 480px) {
          .pf-card { padding: 28px 22px !important; }
        }
      `}</style>

      {/* FIX: BG stays fixed — never scrolls */}
      <div className="pf-bg" style={{ backgroundImage: `url(${bgImage})` }} />
  

      <div className="pf-page">

        {/* ── NAVBAR ── */}
        <nav className="pf-nav" style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 300,
          height: 70,
          background: 'rgba(10,30,60,0.15)',
          backdropFilter: 'none', WebkitBackdropFilter: 'none',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '0 48px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 34, height: 34, borderRadius: 9,
              background: 'rgba(255,255,255,0.18)',
              border: '1.5px solid rgba(255,255,255,0.35)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 2px 10px rgba(0,0,0,0.18)'
            }}>
              <FaRocket style={{ color: '#fff', fontSize: '0.95rem' }} />
            </div>
            <span style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 800, fontSize: '1.25rem', color: '#fff', letterSpacing: -0.3,
            }}>
              Prep<span style={{ color: '#86efac' }}>Flow</span>
            </span>
          </div>
        </nav>

        {/* ── CARD — right-center, only this scrolls ── */}
        <div style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-end',      /* RIGHT side */
          padding: '90px 80px 40px 40px',  /* top=navbar height, right=80px gap */
        }}>
          <div className="pf-card" style={{
            /* ── GLASSMORPHISM ── */
            background: 'rgba(255,255,255,0.12)',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
            border: '1.5px solid rgba(255,255,255,0.28)',
            borderRadius: 28,
            padding: '38px 40px',
            width: '100%', maxWidth: 440,
            boxSizing: 'border-box',
            boxShadow: '0 8px 40px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.2)',
            position: 'relative',
          }}>



            <h2 style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: '1.6rem', fontWeight: 800,
              margin: '0 0 5px', color: '#fff',
              textAlign: 'center', letterSpacing: -0.4
            }}>
              Let's set up your prep 🌱
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.70)', margin: '0 0 26px', fontSize: '0.87rem', textAlign: 'center' }}>
              Tell us about your goals so we can tailor your plan
            </p>

            <Field icon={<FaCalendarAlt />} label="Which month are you starting?">
              <select value={month} onChange={e => setMonth(e.target.value)}
                style={selectStyle} onFocus={focusOn} onBlur={focusOff}>
                <option value="">Select a month</option>
                <option value="June">June</option>
                <option value="July">July</option>
                <option value="August">August</option>
                <option value="September">September</option>
              </select>
            </Field>

            <Field icon={<FaBullseye />} label="What is your goal?">
              <select value={goal} onChange={e => setGoal(e.target.value)}
                style={selectStyle} onFocus={focusOn} onBlur={focusOff}>
                <option value="">Select a goal</option>
                <option value="Internship">Internship</option>
                <option value="FullTime">Full-time job</option>
              </select>
            </Field>

            <Field icon={<FaChartLine />} label="Experience level">
              <select value={experience} onChange={e => setExperience(e.target.value)}
                style={selectStyle} onFocus={focusOn} onBlur={focusOff}>
                <option value="">Select your level</option>
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </Field>

            <Field icon={<FaClock />} label="Hours per day you can practice">
              <select value={hours} onChange={e => setHours(e.target.value)}
                style={selectStyle} onFocus={focusOn} onBlur={focusOff}>
                <option value="">Select hours</option>
                <option value="1hr">1 hour</option>
                <option value="2hrs">2 hours</option>
                <option value="3hrs">3 hours</option>
                <option value="4hrs+">4+ hours</option>
              </select>
            </Field>

            <Field icon={<FaBuilding />} label="Target companies" optional>
              <input
                type="text" placeholder="e.g. Google, TCS, Amazon"
                value={companies} onChange={e => setCompanies(e.target.value)}
                style={baseFieldStyle} onFocus={focusOn} onBlur={focusOff}
              />
            </Field>

            {message && (
              <div style={{
                background: 'rgba(239,68,68,0.15)', color: '#fca5a5',
                border: '1px solid rgba(252,165,165,0.3)',
                padding: '10px 14px', borderRadius: 10, marginBottom: 16, fontSize: '0.83rem'
              }}>
                ⚠️ {message}
              </div>
            )}

            <button className="pf-submit" onClick={handleSubmit} disabled={loading} style={{
              width: '100%',
              background: 'rgba(255,255,255,0.18)',
              border: '1.5px solid rgba(255,255,255,0.4)',
              color: '#fff', padding: '14px', borderRadius: 50, fontWeight: 700,
              fontSize: '0.95rem', cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.7 : 1,
              boxShadow: '0 4px 16px rgba(0,0,0,0.2)',
              fontFamily: 'inherit',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              transition: 'transform 0.18s, box-shadow 0.18s',
              backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)',
            }}>
              {loading ? 'Setting things up...' : <>Let's start <FaArrowRight style={{ fontSize: '0.85rem' }} /></>}
            </button>

            <p style={{ textAlign: 'center', color: 'rgba(255,255,255,0.45)', fontSize: '0.76rem', marginTop: 14, marginBottom: 0 }}>
              Takes less than a minute · you can change this anytime
            </p>

          </div>
        </div>
      </div>
    </>
  );
}

export default Onboarding;