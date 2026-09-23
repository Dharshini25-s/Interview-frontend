import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { FaUser, FaEnvelope, FaLock, FaRocket, FaGoogle, FaFacebook, FaGithub } from 'react-icons/fa';
import { MdVisibility, MdVisibilityOff } from 'react-icons/md';
import registerBg from '../assets/Register.png';

function Register() {
  const navigate = useNavigate();
  const [name, setName]                 = useState('');
  const [email, setEmail]               = useState('');
  const [password, setPassword]         = useState('');
  const [message, setMessage]           = useState('');
  const [loading, setLoading]           = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  const getBorderColor = (field) =>
    focusedField === field ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.25)';

  const handleRegister = () => {
    if (!name || !email || !password) { setMessage('Please fill all fields'); return; }
    setLoading(true); setMessage('');
    axios.post('http://localhost:8080/register', { name, email, password })
      .then(response => {
        if (response.data && response.data.id) {
          localStorage.setItem('userId', response.data.id);
          localStorage.setItem('userName', response.data.name);
          setMessage('Registration successful! Welcome ' + response.data.name);
          setLoading(false);
          navigate('/onboarding');
        } else {
          setMessage('Email already registered!');
          setLoading(false);
        }
      })
      .catch(() => { setMessage('Registration failed. Please try again.'); setLoading(false); });
  };

  /* ── Glass input style ── */
  const inputStyle = (field) => ({
    width: '100%',
    background: 'rgba(255,255,255,0.12)',
    border: `1.5px solid ${getBorderColor(field)}`,
    borderRadius: 12,
    padding: '12px 14px 12px 40px',
    fontSize: '0.9rem',
    outline: 'none',
    boxSizing: 'border-box',
    fontFamily: 'inherit',
    color: '#fff',
    caretColor: '#fff',
    backdropFilter: 'blur(4px)',
    WebkitBackdropFilter: 'blur(4px)',
    transition: 'border-color 0.2s ease, background 0.2s ease',
  });

  const iconStyle = {
    position: 'absolute',
    left: 13,
    top: '50%',
    transform: 'translateY(-50%)',
    color: 'rgba(255,255,255,0.55)',
    fontSize: '0.85rem',
    pointerEvents: 'none',
  };

  const labelStyle = {
    fontSize: '0.82rem',
    fontWeight: 600,
    display: 'block',
    marginBottom: 6,
    color: 'rgba(255,255,255,0.85)',
    letterSpacing: '0.02em',
  };

  /* ── Glass social button ── */
  const socialButtonStyle = {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    padding: '11px 14px',
    borderRadius: 12,
    border: '1.5px solid rgba(255,255,255,0.22)',
    background: 'rgba(255,255,255,0.10)',
    fontSize: '0.88rem',
    fontWeight: 600,
    color: '#fff',
    cursor: 'pointer',
    fontFamily: 'inherit',
    transition: 'all 0.15s ease',
    boxSizing: 'border-box',
    backdropFilter: 'blur(4px)',
    WebkitBackdropFilter: 'blur(4px)',
  };

  const handleSocialHover = (e, enter) => {
    e.currentTarget.style.background  = enter ? 'rgba(255,255,255,0.20)' : 'rgba(255,255,255,0.10)';
    e.currentTarget.style.borderColor = enter ? 'rgba(255,255,255,0.50)' : 'rgba(255,255,255,0.22)';
  };

  return (
    <div style={{
      fontFamily: "'Inter', 'Segoe UI', sans-serif",
      /* ── BG FIX: use position:fixed pseudo trick via wrapper ── */
      position: 'relative',
      minHeight: '100vh',
      width: '100%',
      overflow: 'visible',
    }}>

      {/* ── FULL BG IMAGE — fixed behind everything ── */}
      <div style={{
        position: 'fixed',
        inset: 3,
        zIndex: 2,
        backgroundImage: `url(${registerBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center ',
        backgroundRepeat: 'no-repeat',
      }} />

      {/* ── DARK OVERLAY on top of bg ── */}
      <div style={{
        position: 'fixed',
        inset: 4,
        zIndex: 0,
        background: 'linear-gradient(135deg, rgba(51, 66, 141, 0.55) 0%, rgba(80,40,140,0.35) 100%)',
      }} />

      {/* ── ALL CONTENT above overlay ── */}
      <div style={{ position: 'relative', zIndex: 2, minHeight: '100vh', flexDirection: 'column',}}>

        {/* ── NAVBAR ── */}
        <nav style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '0 48px', height: '70px',
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 300,
          background: 'transparent',
          backdropFilter: 'none',
          WebkitBackdropFilter: 'none',
          borderBottom: 'none',
        }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
            <div style={{
              width: 34, height: 34, borderRadius: 9,
              background: 'rgba(124,58,237,0.85)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 2px 12px rgba(124,58,237,0.5)',
            }}>
              <FaRocket style={{ color: '#fff', fontSize: '0.95rem' }} />
            </div>
            <span style={{ fontWeight: 800, fontSize: '1.2rem', color: '#fff', letterSpacing: -0.3 }}>
              Prep<span style={{ color: '#4ade80' }}>Flow</span>
            </span>
          </Link>

          <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
            <span style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.88rem' }}>
              Already have an account?
            </span>
            <Link to="/" style={{
              background: 'rgba(255,255,255,0.12)',
              border: '1.5px solid rgba(255,255,255,0.3)',
              color: '#fff', padding: '8px 20px', borderRadius: 8,
              fontWeight: 600, textDecoration: 'none', fontSize: '0.88rem',
              backdropFilter: 'blur(6px)', WebkitBackdropFilter: 'blur(6px)',
            }}>
              Login
            </Link>
          </div>
        </nav>

        {/* ── REGISTER CARD (glass) ── */}
        <div style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-end',       /* right-aligned like original */
          padding: '70px 80px 40px 40px',
        }}>
          <div style={{
            /* ── GLASSMORPHISM ── */
            background: 'rgba(255,255,255,0.10)',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
            border: '1.5px solid rgba(255,255,255,0.22)',
            borderRadius: 24,
            padding: '40px 36px',
            width: '100%',
            maxWidth: 420,
            boxSizing: 'border-box',
            boxShadow: '0 8px 40px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.15)',
          }}>

            {/* Brand */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
              <FaRocket style={{ color: '#a78bfa', fontSize: '1.2rem' }} />
              <span style={{ fontWeight: 800, fontSize: '1.1rem', color: '#fff' }}>PrepFlow</span>
            </div>

            <h2 style={{ fontSize: '1.7rem', fontWeight: 800, margin: '0 0 4px', color: '#fff' }}>
              Create your account 🚀
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.60)', margin: '4px 0 26px', fontSize: '0.88rem' }}>
              Start your interview prep journey today
            </p>

            {/* Full Name */}
            <div style={{ marginBottom: 16 }}>
              <label htmlFor="fullName" style={labelStyle}>Full Name</label>
              <div style={{ position: 'relative' }}>
                <FaUser style={iconStyle} aria-hidden="true" />
                <input
                  id="fullName" type="text" placeholder="Enter your name" value={name}
                  onChange={e => setName(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleRegister()}
                  onFocus={() => setFocusedField('name')}
                  onBlur={() => setFocusedField(null)}
                  style={inputStyle('name')}
                />
              </div>
            </div>

            {/* Email */}
            <div style={{ marginBottom: 16 }}>
              <label htmlFor="email" style={labelStyle}>Email Address</label>
              <div style={{ position: 'relative' }}>
                <FaEnvelope style={iconStyle} aria-hidden="true" />
                <input
                  id="email" type="email" placeholder="Enter your email" value={email}
                  onChange={e => setEmail(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleRegister()}
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField(null)}
                  style={inputStyle('email')}
                />
              </div>
            </div>

            {/* Password */}
            <div style={{ marginBottom: 20 }}>
              <label htmlFor="password" style={labelStyle}>Password</label>
              <div style={{ position: 'relative' }}>
                <FaLock style={iconStyle} aria-hidden="true" />
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Create a password" value={password}
                  onChange={e => setPassword(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleRegister()}
                  onFocus={() => setFocusedField('password')}
                  onBlur={() => setFocusedField(null)}
                  style={{ ...inputStyle('password'), paddingRight: 42 }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  style={{
                    position: 'absolute', right: 12, top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none', border: 'none',
                    cursor: 'pointer', color: 'rgba(255,255,255,0.6)', padding: 0,
                  }}
                >
                  {showPassword ? <MdVisibilityOff size={19} /> : <MdVisibility size={19} />}
                </button>
              </div>
            </div>

            {/* Message */}
            {message && (
              <div style={{
                background: message.toLowerCase().includes('success')
                  ? 'rgba(16,185,129,0.15)' : 'rgba(239,68,68,0.15)',
                color: message.toLowerCase().includes('success') ? '#6ee7b7' : '#fca5a5',
                border: `1px solid ${message.toLowerCase().includes('success') ? 'rgba(110,231,183,0.3)' : 'rgba(252,165,165,0.3)'}`,
                padding: '10px 14px', borderRadius: 10, marginBottom: 14, fontSize: '0.83rem',
              }}>
                {message.toLowerCase().includes('success') ? '✓ ' : '⚠️ '}{message}
              </div>
            )}

            {/* Submit */}
            <button
              onClick={handleRegister} disabled={loading}
              style={{
                width: '100%',
                background: 'linear-gradient(135deg, #7c3aed, #6366f1)',
                color: '#fff', padding: '13px', borderRadius: 12,
                fontWeight: 700, fontSize: '0.95rem', border: 'none',
                cursor: loading ? 'not-allowed' : 'pointer',
                opacity: loading ? 0.7 : 1,
                boxShadow: '0 6px 24px rgba(124,58,237,0.45)',
                fontFamily: 'inherit', boxSizing: 'border-box',
                transition: 'opacity 0.15s ease, transform 0.1s ease',
              }}
            >
              {loading ? 'Creating account...' : 'Create Account →'}
            </button>

            {/* Divider */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '20px 0' }}>
              <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.18)' }} />
              <span style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.8rem' }}>or continue with</span>
              <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.18)' }} />
            </div>

            {/* Social Buttons */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 22 }}>
              {[
                { icon: <FaGoogle style={{ color: '#EA4335', fontSize: '1rem' }} aria-hidden="true" />, label: 'Continue with Google' },
                { icon: <FaFacebook style={{ color: '#1877F2', fontSize: '1rem' }} aria-hidden="true" />, label: 'Continue with Facebook' },
                { icon: <FaGithub style={{ color: '#fff', fontSize: '1rem' }} aria-hidden="true" />, label: 'Continue with GitHub' },
              ].map(({ icon, label }) => (
                <button
                  key={label}
                  type="button"
                  style={socialButtonStyle}
                  onMouseEnter={e => handleSocialHover(e, true)}
                  onMouseLeave={e => handleSocialHover(e, false)}
                >
                  {icon}{label}
                </button>
              ))}
            </div>

            {/* Footer */}
            <p style={{ textAlign: 'center', color: 'rgba(255,255,255,0.55)', fontSize: '0.86rem', margin: 0 }}>
              Already have an account?{' '}
              <Link to="/" style={{ color: '#a78bfa', fontWeight: 700, textDecoration: 'none' }}>
                Login →
              </Link>
            </p>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;