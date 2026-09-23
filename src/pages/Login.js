import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { FaEnvelope, FaLock, FaCode, FaBriefcase, FaComments, FaFolderOpen } from 'react-icons/fa';
import { MdVisibility, MdVisibilityOff } from 'react-icons/md';
//import heroVideo from './istockphoto-1283520528-640_adpp_is.mp4';

// ── Swap this for an env var before deploying (CRA: process.env.REACT_APP_API_URL) ──
const API_BASE_URL =
  (typeof process !== 'undefined' && process.env && process.env.REACT_APP_API_URL) ||
  'http://localhost:8080';

// ── Design tokens — kept in one place so the palette/type system stays consistent ──
const colors = {
  ink: '#14161F',        // primary text / dark surfaces
  inkSoft: '#3A3D4A',    // secondary text on light bg
  paper: '#FAF8F4',      // page background, warm off-white
  card: '#FFFFFF',
  amber: '#C2862B',      // primary accent
  amberDeep: '#96651D',  // hover state
  amberSoft: '#E8B94D',  // highlighter motif
  slate: '#6B7280',      // muted text
  line: '#E5E0D6',       // hairline dividers
  successBg: '#EFF6EF',
  successText: '#2F7D52',
  errorBg: '#FDF2F1',
  errorText: '#B3261E',
};

const fontDisplay = "'Fraunces', 'Iowan Old Style', Georgia, serif";
const fontBody = "'Inter', 'Segoe UI', sans-serif";
const fontMono = "'IBM Plex Mono', 'SFMono-Regular', Consolas, monospace";

// ── Each topic now carries 3 images (instead of 1 unused img + a video that
//    never showed). These feed the fanned TopicPhotoStack below — the same
//    visual treatment "Projects" already had, applied consistently to all 4. ──
const topicRows = [
  {
    eyebrow: 'Soft skills',
    title: 'Communication',
    text: 'Practice answering behavioral questions out loud and learn to present your ideas with confidence under pressure.',
    imgLeft: true,
    images: [
      'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=900&q=80',
      'https://images.unsplash.com/photo-1543269865-cbf427effbad?w=900&q=80',
      'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=900&q=80',
    ],
  },
  {
    eyebrow: 'Algorithms',
    title: 'DSA Preparation',
    text: 'Work through curated data structure and algorithm problems, ordered from fundamentals to the patterns interviewers actually ask.',
    imgLeft: false,
     video: '/videos/dsa-bg.mp4',
    images: [
      'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=900&q=80',
      'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=900&q=80',
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=900&q=80',
    ],
  },
  {
    eyebrow: 'Interview',
    title: 'HR Interview',
    text: 'Get ready for the questions that decide offers: salary talks, "tell me about yourself," and the stories that show who you are.',
    imgLeft: true,
    images: [
      'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=900&q=80',
      'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=900&q=80',
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=900&q=80',
    ],
  },
  {
    eyebrow: 'Portfolio',
    title: 'Projects',
    text: 'Build and document real projects that prove your skills on paper, before you ever have to prove them in a room.',
    imgLeft: false,
    images: [
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900&q=80',
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900&q=80',
      'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=900&q=80',
    ],
  },
];

const stats = [
  { num: '500+', label: 'DSA Problems' },
  { num: 'AI', label: 'Mock Interviews' },
  { num: '95%', label: 'Success Rate' },
];

// ── The 4 hero stack cards — same topics as topicRows, in the same order,
//    so the hero stack visually "is" the sections below it ──
const heroTopics = [
  { key: 'dsa', label: 'DSA Prep', tag: '500+ problems', Icon: FaCode, accent: colors.amber, dark: false, rotate: -14, left: 0, top: 26 },
  { key: 'hr', label: 'HR Interview', tag: 'Salary talks, behavioral Qs', Icon: FaBriefcase, accent: colors.ink, dark: true, rotate: 11, left: 168, top: 4 },
  { key: 'comm', label: 'Communication', tag: 'Think out loud, stay sharp', Icon: FaComments, accent: '#3FA873', dark: false, rotate: -5, left: 30, top: 132 },
  { key: 'proj', label: 'Projects', tag: 'Prove it on paper first', Icon: FaFolderOpen, accent: '#6B7DB8', dark: false, rotate: 4, left: 158, top: 160 },
];

// ── Scroll reveal, respects reduced-motion ──
function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
      },
      {
        threshold: 0.2,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  return [ref, visible];
}

// ── Tracks how far the user has scrolled through the hero, 0 → 1.
//    Drives the "stack peels apart" effect. Disabled under reduced-motion. ──
function useHeroScrollProgress(heroRef) {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    let frame = null;
    const compute = () => {
      const heroHeight = heroRef.current ? heroRef.current.offsetHeight : 1;
      const p = Math.min(Math.max(window.scrollY / Math.max(heroHeight, 1), 0), 1);
      setProgress(p);
    };
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => { compute(); frame = null; });
    };
    compute();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [heroRef]);
  return progress;
}

function RevealCard({ children, delay = 0 }) {
  const [ref, visible] = useReveal();

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible
          ? 'translateY(0px) scale(1)'
          : 'translateY(48px) scale(0.965)',
        transition: `
          opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s,
          transform 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s
        `,
        willChange: 'transform, opacity',
      }}
    >
      {children}
    </div>
  );
}
function AnimatedHeading({
  text,
  as = 'h2',
  style = {},
  wordDelay = 0.08,
  duration = 0.55,
}) {
  const [ref, visible] = useReveal();
  const Tag = as;
  const words = text.split(' ');

  return (
    <Tag ref={ref} style={{ ...style, overflow: 'visible' }}>
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          style={{
            display: 'inline-block',
            marginRight: '0.32em',
            whiteSpace: 'pre',
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0px)' : 'translateY(12px)',
            filter: visible ? 'blur(0px)' : 'blur(6px)',
            transition: `
              opacity ${duration}s cubic-bezier(0.22, 1, 0.36, 1) ${i * wordDelay}s,
              transform ${duration}s cubic-bezier(0.22, 1, 0.36, 1) ${i * wordDelay}s,
              filter ${duration}s cubic-bezier(0.22, 1, 0.36, 1) ${i * wordDelay}s
            `,
          }}
        >
          {word}
        </span>
      ))}
    </Tag>
  );
}

// ── Generalized 3-photo fanned stack. Used for ALL FOUR topic rows now
//    (previously this exact treatment only existed for "Projects" — the
//    other three topics had no working visual at all). Pass `flip: true`
//    to mirror the fan for rows where the image sits on the right. ──
function DSAVideoStack({ flip = false }) {
  const [ref, visible] = useReveal();

  const cards = flip
    ? [
        {
          left: 300,
          top: 40,
          rotate: -12,
          img: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900&q=80',
          label: 'Projects',
        },
        {
          left: 150,
          top: 110,
          rotate: 8,
          img: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=900&q=80',
          label: 'DSA Prep',
        },
        {
          left: 20,
          top: 20,
          rotate: -4,
          img: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=900&q=80',
          label: 'Interview',
        },
      ]
    : [
        {
          left: 20,
          top: 40,
          rotate: -12,
          img: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900&q=80',
          label: 'Projects',
        },
        {
          left: 160,
          top: 110,
          rotate: 8,
          img: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=900&q=80',
          label: 'DSA Prep',
        },
        {
          left: 310,
          top: 20,
          rotate: -4,
          img: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=900&q=80',
          label: 'Interview',
        },
      ];

  return (
    <div
      ref={ref}
      style={{
        flex: '1 1 420px',
        minHeight: 430,
        position: 'relative',
        perspective: '1600px',
      }}
    >
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: 420,
          opacity: visible ? 1 : 0,
          transform: visible
            ? 'translateY(0px) scale(1)'
            : 'translateY(60px) scale(0.92)',
          transition:
            'opacity 1s cubic-bezier(0.16,1,0.3,1), transform 1s cubic-bezier(0.16,1,0.3,1)',
        }}
      >
        {cards.map((card, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: card.left,
              top: card.top,
              width: 240,
              height: 300,
              borderRadius: 22,
              overflow: 'hidden',
              transform: `rotate(${card.rotate}deg)`,
              boxShadow: '0 30px 80px rgba(0,0,0,0.22)',
              border: '1px solid rgba(255,255,255,0.25)',
              background: '#fff',
              transition: '0.4s ease',
            }}
          >
            <img
              src={card.img}
              alt=""
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
              }}
            />

            {/* dark overlay */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(to top, rgba(0,0,0,0.75), rgba(0,0,0,0.1))',
              }}
            />

            {/* text */}
            <div
              style={{
                position: 'absolute',
                bottom: 18,
                left: 18,
                color: '#fff',
              }}
            >
              <div
                style={{
                  fontSize: '1rem',
                  fontWeight: 700,
                  marginBottom: 4,
                }}
              >
                {card.label}
              </div>

              <div
                style={{
                  fontSize: '0.78rem',
                  opacity: 0.8,
                }}
              >
                Premium preparation
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
function TopicPhotoStack({ images, flip = false }) {
  const [ref, visible] = useReveal();

  const wrapStyle = {
    flex: '1 1 420px',
    minHeight: 420,
    position: 'relative',
    perspective: '1600px',
  };

  const stackStyle = {
    position: 'relative',
    width: '100%',
    height: 420,
    transformStyle: 'preserve-3d',
    opacity: visible ? 1 : 0,
    transform: visible
      ? 'translateY(0px) scale(1) rotateX(0deg) rotateY(0deg) rotateZ(0deg)'
      : 'translateY(80px) scale(0.9) rotateX(16deg) rotateY(-10deg) rotateZ(-6deg)',
    transition: `
      opacity 1s cubic-bezier(0.16, 1, 0.3, 1),
      transform 1.15s cubic-bezier(0.16, 1, 0.3, 1)
    `,
    willChange: 'transform, opacity',
  };

  const photoBase = {
    position: 'absolute',
    width: 230,
    height: 280,
    objectFit: 'cover',
    borderRadius: 18,
    display: 'block',
    background: '#fff',
    padding: 10,
    boxShadow: '0 30px 80px rgba(10,15,30,0.22)',
    border: '1px solid rgba(20,22,31,0.06)',
    transition: 'transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
    transformStyle: 'preserve-3d',
  };

  const positions = flip
    ? [
        { left: 295, top: 55, rotate: -10, hiddenRotate: -16, z: 0, zIndex: 1 },
        { left: 160, top: 110, rotate: 8, hiddenRotate: 14, z: 50, zIndex: 3 },
        { left: 20, top: 30, rotate: -4, hiddenRotate: -10, z: 20, zIndex: 2 },
      ]
    : [
        { left: 10, top: 55, rotate: -10, hiddenRotate: -16, z: 0, zIndex: 1 },
        { left: 145, top: 110, rotate: 8, hiddenRotate: 14, z: 50, zIndex: 3 },
        { left: 285, top: 30, rotate: -4, hiddenRotate: -10, z: 20, zIndex: 2 },
      ];

  return (
    <div ref={ref} className="project-photo-stack" style={wrapStyle}>
      <div style={stackStyle}>
        {images.slice(0, 3).map((src, i) => {
          const p = positions[i];
          const hiddenZ = p.z > 0 ? p.z - 70 : -40;

          return (
            <img
              key={i}
              src={src}
              alt=""
              loading="lazy"
              style={{
                ...photoBase,
                left: p.left,
                top: p.top,
                zIndex: p.zIndex,
                transform: visible
                  ? `rotate(${p.rotate}deg) translateZ(${p.z}px)`
                  : `rotate(${p.hiddenRotate}deg) translateZ(${hiddenZ}px)`,
              }}
            />
          );
        })}
      </div>
    </div>
  );
}

// ── Small CSS-only 3D cube, no extra libraries — floats and slowly spins near the headline ──
function FloatingGem() {
  const size = 64;
  const half = size / 2;
  const faceBase = {
    position: 'absolute',
    width: size,
    height: size,
    borderRadius: 10,
    border: '1px solid rgba(255,255,255,0.35)',
  };
  return (
    <div className="floating-gem" aria-hidden="true" style={{ position: 'absolute', top: -26, right: 18, width: size, height: size, zIndex: 5 }}>
      <div className="gem-rotor" style={{ position: 'relative', width: '100%', height: '100%', transformStyle: 'preserve-3d' }}>
        <div style={{ ...faceBase, background: `linear-gradient(135deg, ${colors.amberSoft}, ${colors.amber})`, transform: `translateZ(${half}px)` }} />
        <div style={{ ...faceBase, background: `linear-gradient(135deg, ${colors.amber}, ${colors.amberDeep})`, transform: `rotateY(180deg) translateZ(${half}px)` }} />
        <div style={{ ...faceBase, background: colors.amberDeep, transform: `rotateY(90deg) translateZ(${half}px)` }} />
        <div style={{ ...faceBase, background: colors.amber, transform: `rotateY(-90deg) translateZ(${half}px)` }} />
        <div style={{ ...faceBase, background: colors.amberSoft, transform: `rotateX(90deg) translateZ(${half}px)` }} />
        <div style={{ ...faceBase, background: colors.amberDeep, transform: `rotateX(-90deg) translateZ(${half}px)` }} />
      </div>
    </div>
  );
}

// ── Hero stack — the 4 topic cards, fanned out. As the page scrolls past the hero
//    they peel apart and fall away one by one, handing off to the matching
//    sections (topicRows) which reveal in turn further down the page ──
function HeroTopicStack({ progress }) {
  const [ref, visible] = useReveal();

  const segment = 1 / heroTopics.length;

  return (
    <div ref={ref} className="hero-card-stack" style={{ flex: '1 1 420px', minWidth: 300, minHeight: 440, position: 'relative', perspective: '1600px' }}>
      <FloatingGem />
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: 440,
          transformStyle: 'preserve-3d',
          opacity: visible ? 1 : 0,
          transform: visible
            ? 'translateY(0px) scale(1) rotateY(0deg)'
            : 'translateY(60px) scale(0.92) rotateY(-10deg)',
          transition: 'opacity 1s cubic-bezier(0.16,1,0.3,1), transform 1.1s cubic-bezier(0.16,1,0.3,1)',
        }}
      >
        {heroTopics.map((t, i) => {
          const start = i * segment;
          const end = start + segment * 1.15;
          let local = (progress - start) / (end - start);
          local = Math.min(Math.max(local, 0), 1);
          const dir = i % 2 === 0 ? -1 : 1;
          const fallY = local * 480;
          const driftX = dir * local * 50;
          const rotate = t.rotate + local * dir * -16;
          const opacity = 1 - local;

          return (
            <div
              key={t.key}
              style={{
                position: 'absolute',
                left: t.left,
                top: t.top,
                width: 220,
                borderRadius: 16,
                overflow: 'hidden',
                boxShadow: '0 26px 60px rgba(20,22,31,0.20)',
                border: '1px solid rgba(20,22,31,0.07)',
                background: t.dark ? colors.ink : '#fff',
                zIndex: heroTopics.length - i,
                opacity,
                transform: `translate(${driftX}px, ${fallY}px) rotate(${rotate}deg)`,
                transition: progress === 0 ? 'transform 0.6s cubic-bezier(0.16,1,0.3,1)' : 'none',
              }}
            >
              <div style={{ padding: '18px 18px 20px' }}>
                <div style={{
                  width: 36, height: 36, borderRadius: 10, marginBottom: 12,
                  background: t.dark ? 'rgba(255,255,255,0.12)' : `${t.accent}1A`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <t.Icon size={15} color={t.dark ? colors.amberSoft : t.accent} />
                </div>
                <div style={{ fontFamily: fontDisplay, fontSize: '1.05rem', fontWeight: 600, color: t.dark ? '#fff' : colors.ink, marginBottom: 4 }}>
                  {t.label}
                </div>
                <div style={{ fontSize: '0.76rem', color: t.dark ? 'rgba(255,255,255,0.6)' : colors.slate, lineHeight: 1.4 }}>
                  {t.tag}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── Recurring "highlighter" accent — the one signature flourish, used sparingly ──
function Highlight({ children }) {
  return (
    <span style={{ position: 'relative', whiteSpace: 'nowrap', padding: '0 2px' }}>
      <span
        aria-hidden="true"
        style={{
          position: 'absolute', left: -3, right: -3, bottom: 3, height: '40%',
          background: colors.amberSoft, opacity: 0.65, transform: 'rotate(-1deg)',
          borderRadius: 2, zIndex: 0,
        }}
      />
      <span style={{ position: 'relative', zIndex: 1 }}>{children}</span>
    </span>
  );
}

// Shared input style for the glass modal — translucent dark glass, light text
const fieldStyle = {
  width: '100%',
  background: 'rgba(255,255,255,0.07)',
  border: '1px solid rgba(255,255,255,0.16)',
  color: '#fff',
  borderRadius: 12,
  padding: '13px 16px 13px 42px',
  fontSize: '0.95rem',
  fontFamily: fontBody,
  outline: 'none',
  backdropFilter: 'blur(6px)',
  WebkitBackdropFilter: 'blur(6px)',
  transition: 'border-color 0.2s ease, box-shadow 0.2s ease, background 0.2s ease',
};

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const emailInputRef = useRef(null);
  const heroRef = useRef(null);
  const heroProgress = useHeroScrollProgress(heroRef);
  useEffect(() => {
  const script = document.createElement('script');

  script.src =
    'https://unpkg.com/@studio-freight/lenis@1.0.42/bundled/lenis.min.js';

  let lenis;
  let rafId;

  script.onload = () => {
    lenis = new window.Lenis({
      duration: 1.2,
      smoothWheel: true,
    });

    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };

    rafId = requestAnimationFrame(raf);
  };

  document.body.appendChild(script);

  return () => {
    cancelAnimationFrame(rafId);

    if (lenis) {
      lenis.destroy();
    }

    document.body.removeChild(script);
  };
}, []);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);

    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => {

  const cards = document.querySelectorAll('.interactive-card');

  cards.forEach((card) => {

    const inner = card.querySelector('.interactive-inner');
    if (!inner) return;

    const handleMove = (e) => {

      const rect = card.getBoundingClientRect();

      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const rotateY =
        ((x / rect.width) - 0.5) * 18;

      const rotateX =
        ((y / rect.height) - 0.5) * -18;

      inner.style.transform = `
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        scale(1.03)
      `;
    };

    const reset = () => {

      inner.style.transform =
        `rotateX(0deg) rotateY(0deg) scale(1)`;

    };

    card.addEventListener('mousemove', handleMove);

    card.addEventListener('mouseleave', reset);

  });

}, []);

  // Focus the first field and let Escape close the modal
  useEffect(() => {
    if (!showModal) return;
    const focusTimer = setTimeout(() => emailInputRef.current?.focus(), 60);
    const onKeyDown = (e) => { if (e.key === 'Escape') setShowModal(false); };
    window.addEventListener('keydown', onKeyDown);
    return () => { clearTimeout(focusTimer); window.removeEventListener('keydown', onKeyDown); };
  }, [showModal]);

  const handleLogin = () => {
    const cleanEmail = email.trim();
    const cleanPassword = password.trim();
    if (!cleanEmail || !cleanPassword) { setMessage('Please fill in both fields.'); return; }
    if (!/^\S+@\S+\.\S+$/.test(cleanEmail)) { setMessage('That email address doesn\u2019t look right.'); return; }

    setLoading(true); setMessage('');
    axios.post(`${API_BASE_URL}/login`, { email: cleanEmail, password: cleanPassword })
      .then(response => {
        if (response.data && response.data.id) {
          localStorage.setItem('userName', response.data.name);
          localStorage.setItem('userId', response.data.id);
          localStorage.setItem('token', response.data.token);
          setLoading(false);
          navigate('/dashboard');
        } else {
          setMessage('Invalid email or password.');
          setLoading(false);
        }
      })
      .catch(() => { setMessage('Login failed. Check your credentials and try again.'); setLoading(false); });
  };

  const focusField = (e) => {
    e.target.style.borderColor = colors.amberSoft;
    e.target.style.background = 'rgba(255,255,255,0.1)';
    e.target.style.boxShadow = `0 0 0 3px rgba(232,185,77,0.2)`;
  };
  const blurField = (e) => {
    e.target.style.borderColor = 'rgba(255,255,255,0.16)';
    e.target.style.background = 'rgba(255,255,255,0.07)';
    e.target.style.boxShadow = 'none';
  };

  return (
    <div style={{
      fontFamily: fontBody,
      minHeight: '100vh',
      position: 'relative',
      
    }}>

      {/* ── Ambient blurred color blobs — now slowly drifting, so the page feels alive ── */}
      <div aria-hidden="true" style={{ position: 'fixed', inset: 0, zIndex: -1, overflow: 'hidden', pointerEvents: 'none' }}>
<div className="blob-a" style={{ position: 'absolute', top: '8%', left: '4%', width: 380, height: 380, borderRadius: '50%', background: darkMode ? '#7B5EA7' : colors.amberSoft, opacity: 0.55, filter: 'blur(60px)' }} />
<div className="blob-b" style={{ position: 'absolute', top: '28%', right: '6%', width: 420, height: 420, borderRadius: '50%', background: darkMode ? '#2D6A4F' : '#B7E0CB', opacity: 0.55, filter: 'blur(65px)' }} />
<div className="blob-c" style={{ position: 'absolute', bottom: '4%', left: '30%', width: 460, height: 460, borderRadius: '50%', background: darkMode ? '#1A4F8A' : '#D9C2EE', opacity: 0.5, filter: 'blur(70px)' }} />
      {[...Array(18)].map((_, i) => (
  <div key={i} style={{
    position: 'absolute',
    width: i % 3 === 0 ? 6 : 4,
    height: i % 3 === 0 ? 6 : 4,
    borderRadius: '50%',
    background: colors.amber,
    opacity: 0.25,
    left: `${(i * 23 + 7) % 95}%`,
    top: `${(i * 17 + 11) % 90}%`,
    animation: `particleDrift ${8 + (i % 5)}s ease-in-out infinite`,
    animationDelay: `${i * 0.4}s`,
  }} />
))}
      </div>

      {/* ── NAVBAR — glass once scrolled, transparent over hero ── */}
      <nav className="prepflow-nav" style={{
background: scrolled
  ? darkMode ? 'rgba(18,17,26,0.75)' : 'rgba(255,255,255,0.55)'
  : 'transparent',
backdropFilter: scrolled ? 'blur(18px) saturate(160%)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(18px) saturate(160%)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.5)' : 'none',
        boxShadow: scrolled ? '0 4px 24px rgba(20,22,31,0.06)' : 'none',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 48px', height: '70px', position: 'fixed', top: 0,
        left: 0, right: 0, zIndex: 200,
        transition: 'background 0.3s ease, border-bottom 0.3s ease, box-shadow 0.3s ease'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <button onClick={() => setDarkMode(!darkMode)} style={{
  background: 'transparent',
  border: '1px solid rgba(20,22,31,0.15)',
  borderRadius: '50%', width: 36, height: 36,
  cursor: 'pointer', fontSize: '1rem',
  display: 'flex', alignItems: 'center', justifyContent: 'center'
}}>
  {darkMode ? '☀️' : '🌙'}
</button>
          <div style={{
            width: 34, height: 34, borderRadius: 9,
            background: colors.ink,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <span style={{ color: '#fff', fontFamily: fontMono, fontWeight: 700, fontSize: '0.85rem' }}>PF</span>
          </div>
          <span style={{
            fontWeight: 800, fontSize: '1.25rem', letterSpacing: -0.3, fontFamily: fontDisplay,
            color: colors.ink,
          }}>
            Prep<span style={{ color: colors.amber }}>Flow</span>
          </span>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <button onClick={() => setShowModal(true)} style={{
            background: 'transparent', border: 'none',
            color: colors.inkSoft,
            padding: '10px 18px', borderRadius: 8,
            fontWeight: 600, cursor: 'pointer', fontSize: '0.9rem', fontFamily: 'inherit',
            transition: 'background 0.2s'
          }}
            onMouseOver={e => { e.currentTarget.style.background = colors.paper; }}
            onMouseOut={e => { e.currentTarget.style.background = 'transparent'; }}
          >
            Login
          </button>
          <Link to="/register" style={{
            background: colors.ink,
            color: '#fff',
            border: 'none',
            borderRadius: 10,
            padding: '10px 20px',
            fontWeight: 700,
            fontSize: '0.9rem',
            letterSpacing: 0.2,
            textDecoration: 'none',
            whiteSpace: 'nowrap',
            transition: 'background 0.2s ease',
          }}
            onMouseOver={e => { e.currentTarget.style.background = colors.amberDeep; }}
            onMouseOut={e => { e.currentTarget.style.background = colors.ink; }}
          >
            Sign up →
          </Link>
        </div>
      </nav>

      {/* ── HERO — copy + CTA on the left; on the right, the 4 topic cards fanned out,
          which peel apart one by one as you scroll, handing off to the sections below.
          The bg video is now actually positioned as a background (it had zero layout
          styles before, so it was rendering as a tiny default-size video box). ── */}
     <section
  ref={heroRef}
  className="hero-section"
  style={{
    position: 'relative',
    width: '100%',
    minHeight: '96vh',
    overflow: 'hidden',
    display: 'flex',
    alignItems: 'center',
    padding: '150px 48px 70px',

  }}
>
  <video
    autoPlay
    muted
    loop
    playsInline
    className="hero-bg-video"
  >
    <source src="/videos/istockphoto-1283520528-640_adpp_is.mp4" type="video/mp4" />
  </video>
  <div className="hero-bg-overlay" />
          {/* Copy */}
          <div style={{ flex: '1 1 460px', minWidth: 300, position: 'relative',zIndex: 2  }}>
            <RevealCard delay={0}>
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                background: 'rgba(255,255,255,0.65)',
                border: '1px solid rgba(20,22,31,0.08)',
                borderRadius: 999, padding: '7px 14px 7px 10px',
                marginBottom: 22, fontSize: '0.82rem', fontWeight: 600, color: colors.inkSoft,
                boxShadow: '0 4px 16px rgba(20,22,31,0.05)'
              }}>
                <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#3FA873', display: 'inline-block' }} />
                Built for placement season '26
              </div>
            </RevealCard>

            {/* Two-tone headline: light line, then bold line — same pattern as the reference clip */}
            <AnimatedHeading
              text="Walk into every interview"
              as="h1"
              style={{
                fontFamily: fontDisplay,
                fontSize: 'clamp(2rem, 4.3vw, 3.3rem)',
                fontWeight: 500,
                letterSpacing: -0.5,
                lineHeight: 1.08,
                color: colors.slate,
                margin: 0,
                maxWidth: 560,
              }}
              wordDelay={0.06}
              duration={0.55}
            />
            <AnimatedHeading
              text="fully prepared."
              as="div"
              style={{
                fontFamily: fontDisplay,
                fontSize: 'clamp(2rem, 4.3vw, 3.3rem)',
                fontWeight: 700,
                letterSpacing: -0.5,
                lineHeight: 1.12,
                color: colors.ink,
                marginBottom: 20,
                maxWidth: 560,
              }}
              wordDelay={0.06}
              duration={0.55}
            />

            <RevealCard delay={0.15}>
              <p style={{ fontSize: '1.05rem', lineHeight: 1.65, maxWidth: 460, marginBottom: 32 }}>
                <span style={{ color: colors.ink, fontWeight: 700 }}>Track your DSA practice, sharpen communication, and rehearse HR rounds.</span>{' '}
                <span style={{ color: colors.slate, fontWeight: 400 }}>All your interview prep, <Highlight>in one place</Highlight>.</span>
              </p>
            </RevealCard>

            <RevealCard delay={0.25}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 22, flexWrap: 'wrap' }}>
                <button onClick={() => setShowModal(true)} style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  background: colors.ink, color: '#fff',
                  padding: '7px 28px 7px 7px', borderRadius: 999, border: 'none',
                  fontWeight: 700, fontSize: '0.97rem', cursor: 'pointer',
                  fontFamily: 'inherit', letterSpacing: 0.2,
                  boxShadow: '0 14px 30px rgba(20,22,31,0.18)',
                  transition: 'background 0.2s ease, transform 0.2s ease',
                }}
                  onMouseOver={e => { e.currentTarget.style.background = colors.amberDeep; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                  onMouseOut={e => { e.currentTarget.style.background = colors.ink; e.currentTarget.style.transform = 'translateY(0)'; }}
                >
                  <span style={{
                    width: 34, height: 34, borderRadius: '50%',
                    background: `linear-gradient(135deg, ${colors.amber}, ${colors.amberDeep})`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#fff', fontFamily: fontMono, fontWeight: 700, fontSize: '0.68rem',
                  }}>AI</span>
                  Start preparing →
                </button>

                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ display: 'flex' }}>
                    {[
                      { c: '#C2862B', i: 'A' },
                      { c: '#3FA873', i: 'R' },
                      { c: '#6B7DB8', i: 'S' },
                      { c: '#B86B6B', i: 'K' },
                    ].map((a, i) => (
                      <div key={i} style={{
                        width: 34, height: 34, borderRadius: '50%',
                        background: a.c, border: '2px solid #FAF8F4',
                        marginLeft: i === 0 ? 0 : -10,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        color: '#fff', fontSize: '0.7rem', fontWeight: 700, fontFamily: fontMono,
                      }}>{a.i}</div>
                    ))}
                  </div>
                  <div>
                    <div style={{ color: colors.amber, fontSize: '0.78rem', letterSpacing: 1 }}>★★★★★</div>
                    <div style={{ color: colors.slate, fontSize: '0.78rem', fontWeight: 600 }}>500+ students preparing</div>
                  </div>
                </div>
              </div>
            </RevealCard>
          </div>

          {/* Floating, peeling card stack */}
          <div style={{ position: 'relative' }}>

  <img
    src="https://cdn-icons-png.flaticon.com/512/4712/4712109.png"
    alt="AI Robot"
    loading="lazy"
    className="robot"
  />
          <HeroTopicStack progress={heroProgress} />
        </div>
      </section>

      {/* ── MAIN CONTENT ── */}
      <main style={{ maxWidth: 1160, margin: '0 auto', padding: '40px 24px 60px' }}>

        <RevealCard delay={0}>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <div style={{ fontFamily: fontMono, fontSize: '0.78rem', color: colors.amber, letterSpacing: 1.5, marginBottom: 10 }}>
              WHAT YOU'LL PRACTICE
            </div>
            <AnimatedHeading
  text="Everything it takes to land the offer"
  as="h2"
  style={{
    fontFamily: fontDisplay,
    fontSize: '2.3rem',
    fontWeight: 600,
    letterSpacing: -0.5,
    lineHeight: 1.15,
    color: colors.ink,
    marginBottom: 10,
  }}
/>
            <p style={{ color: colors.slate, fontSize: '1rem' }}>
              Four pillars, one tracker — built around how real interviews actually go.
            </p>
          </div>
        </RevealCard>

        {/* Topic rows — alternating image / text. All four now use the same
            3-photo fanned stack (previously only "Projects" had this; the
            other three had an unstyled <video> with no source file behind it). */}
        <div style={{ marginBottom: 24 }}>
          {topicRows.map((t, i) => (
            <RevealCard key={i} delay={i * 0.1}>
              <div className="topic-row" style={{
                display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 48,
                marginBottom: 72,
                flexDirection: t.imgLeft ? 'row' : 'row-reverse'
              }}>
                {/* 👇 only this line changes */}
             {t.video
               ? <DSAVideoStack flip={!t.imgLeft} />
                :<TopicPhotoStack images={t.images} flip={!t.imgLeft} />
             }
                <div style={{ flex: '1 1 320px' }}>
                  <div style={{
                    fontFamily: fontMono, fontSize: '0.74rem', color: colors.amber,
                    letterSpacing: 1.2, marginBottom: 8, textTransform: 'uppercase'
                  }}>
                    {t.eyebrow}
                  </div>
                  <AnimatedHeading
  text={t.title}
  as="h3"
  style={{
    fontFamily: fontDisplay,
    fontSize: '1.6rem',
    fontWeight: 600,
    color: colors.ink,
    marginBottom: 14,
  }}
  wordDelay={0.07}
  duration={0.5}
/>

                  <p style={{ color: colors.inkSoft, fontSize: '0.97rem', fontWeight: 400, lineHeight: 1.8 }}>
                    {t.text}
                  </p>
                </div>
              </div>
            </RevealCard>
          ))}
        </div>

        {/* Stats row */}
        <RevealCard delay={0}>
          <div style={{
            display: 'flex', justifyContent: 'center',
            background: 'rgba(255,255,255,0.45)',
            backdropFilter: 'blur(20px) saturate(160%)',
            WebkitBackdropFilter: 'blur(20px) saturate(160%)',
            border: '1px solid rgba(255,255,255,0.6)',
            borderRadius: 20,
            boxShadow: '0 8px 32px rgba(20,22,31,0.06)',
            padding: '36px 0'
          }}>
            {stats.map((s, i) => (
              <div key={i} style={{
                flex: 1, textAlign: 'center', padding: '0 24px',
                borderLeft: i > 0 ? '1px solid rgba(20,22,31,0.1)' : 'none'
              }}>
                <div style={{ fontFamily: fontMono, fontSize: '2rem', fontWeight: 700, color: colors.ink }}>{s.num}</div>
                <div style={{
                  fontSize: '0.8rem', color: colors.slate, marginTop: 6,
                  textTransform: 'uppercase', letterSpacing: 1, fontWeight: 600
                }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </RevealCard>

        {/* Quote banner */}
        <RevealCard delay={0.1}>
          <div style={{
            marginTop: 48,
            background: 'rgba(255,255,255,0.45)',
            backdropFilter: 'blur(20px) saturate(160%)',
            WebkitBackdropFilter: 'blur(20px) saturate(160%)',
            border: '1px solid rgba(255,255,255,0.6)',
            borderRadius: 20,
            padding: '40px 48px', textAlign: 'center',
            boxShadow: '0 8px 32px rgba(20,22,31,0.07)',
            borderLeft: `5px solid ${colors.amber}`
          }}>
            <p style={{ fontFamily: fontDisplay, fontSize: '1.35rem', fontWeight: 500, color: colors.ink, marginBottom: 10 }}>
              "The secret to getting ahead is getting started."
            </p>
            <p style={{ color: colors.slate, fontSize: '0.9rem' }}>
              Join the students who tracked their way to a dream offer with PrepFlow.
            </p>
            <button onClick={() => setShowModal(true)} style={{
              marginTop: 24, background: colors.ink,
              color: '#fff', padding: '13px 36px', borderRadius: 10,
              fontWeight: 600, fontSize: '0.95rem', border: 'none',
              cursor: 'pointer', fontFamily: 'inherit', letterSpacing: 0.2,
              transition: 'background 0.2s'
            }}
              onMouseOver={e => e.currentTarget.style.background = colors.amberDeep}
              onMouseOut={e => e.currentTarget.style.background = colors.ink}
            >
              Start preparing now →
            </button>
          </div>
        </RevealCard>
      </main>

      {/* ── LOGIN MODAL ── */}
      {showModal && (
        <div
          onClick={() => setShowModal(false)}
          role="presentation"
          style={{
            position: 'fixed', inset: 0, background: 'rgba(20,22,31,0.65)',
            zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24
          }}
        >
          <div
            onClick={e => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="login-modal-title"
            style={{
              background: 'rgba(255,255,255,0.08)',
              backdropFilter: 'blur(28px) saturate(150%)',
              WebkitBackdropFilter: 'blur(28px) saturate(150%)',
              border: '1px solid rgba(255,255,255,0.16)',
              borderRadius: 24, padding: '40px',
              width: '100%', maxWidth: 420,
              boxShadow: '0 24px 64px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.12)',
              position: 'relative', animation: 'popIn 0.3s ease'
            }}
          >
            <button
              onClick={() => setShowModal(false)}
              aria-label="Close login dialog"
              style={{
                position: 'absolute', top: 14, right: 18, background: 'none',
                border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: 'rgba(255,255,255,0.6)', lineHeight: 1
              }}
            >×</button>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
              <span style={{
                fontFamily: fontMono, fontWeight: 700, fontSize: '0.78rem', color: colors.ink,
                background: colors.amberSoft, borderRadius: 6, padding: '4px 7px'
              }}>PF</span>
              <span style={{ fontWeight: 700, fontSize: '1.05rem', color: '#fff', fontFamily: fontDisplay }}>PrepFlow</span>
            </div>

            <h2 id="login-modal-title" style={{ fontFamily: fontDisplay, fontSize: '1.6rem', fontWeight: 600, marginBottom: 4, color: '#fff' }}>
              Welcome back
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.65)', marginBottom: 28, fontSize: '0.88rem' }}>Log in to keep your prep streak going.</p>

            {/* Email */}
            <div style={{ marginBottom: 16 }}>
              <label htmlFor="login-email" style={{ fontSize: '0.82rem', fontWeight: 600, display: 'block', marginBottom: 6, color: 'rgba(255,255,255,0.82)' }}>
                Email address
              </label>
              <div style={{ position: 'relative' }}>
                <FaEnvelope style={{ position: 'absolute', left: 15, top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.55)', fontSize: '0.85rem' }} />
                <input
                  ref={emailInputRef}
                  id="login-email"
                  className="glass-input"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleLogin()}
                  onFocus={focusField}
                  onBlur={blurField}
                  style={fieldStyle}
                />
              </div>
            </div>

            {/* Password */}
            <div style={{ marginBottom: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <label htmlFor="login-password" style={{ fontSize: '0.82rem', fontWeight: 600, color: 'rgba(255,255,255,0.82)' }}>Password</label>
                <Link to="/forgot-password" onClick={() => setShowModal(false)} style={{ fontSize: '0.78rem', color: colors.amberSoft, textDecoration: 'none' }}>
                  Forgot password?
                </Link>
              </div>
              <div style={{ position: 'relative' }}>
                <FaLock style={{ position: 'absolute', left: 15, top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.55)', fontSize: '0.85rem' }} />
                <input
                  id="login-password"
                  className="glass-input"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleLogin()}
                  onFocus={focusField}
                  onBlur={blurField}
                  style={{ ...fieldStyle, paddingRight: 42 }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  style={{
                    position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
                    background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.55)'
                  }}
                >
                  {showPassword ? <MdVisibilityOff size={19} /> : <MdVisibility size={19} />}
                </button>
              </div>
            </div>

            {message && (
              <div role="alert" aria-live="polite" style={{ background: 'rgba(248,113,113,0.14)', border: '1px solid rgba(248,113,113,0.25)', color: '#FCA5A5', padding: '10px 14px', borderRadius: 10, marginBottom: 14, fontSize: '0.83rem' }}>
                {message}
              </div>
            )}

            <button onClick={handleLogin} disabled={loading} style={{
              width: '100%', background: `linear-gradient(135deg, ${colors.amber}, ${colors.amberDeep})`,
              color: '#fff', padding: '13px', borderRadius: 12, fontWeight: 700,
              fontSize: '0.95rem', border: 'none', cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.7 : 1, boxShadow: '0 10px 28px rgba(194,134,43,0.35)',
              fontFamily: 'inherit', transition: 'filter 0.2s'
            }}
              onMouseOver={e => { if (!loading) e.currentTarget.style.filter = 'brightness(1.1)'; }}
              onMouseOut={e => { if (!loading) e.currentTarget.style.filter = 'brightness(1)'; }}
            >
              {loading ? 'Logging in…' : 'Log in to PrepFlow →'}
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '18px 0' }}>
              <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.16)' }} />
              <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.8rem' }}>or</span>
              <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.16)' }} />
            </div>

            <p style={{ textAlign: 'center', color: 'rgba(255,255,255,0.65)', fontSize: '0.86rem' }}>
              New to PrepFlow?{' '}
              <Link to="/register" onClick={() => setShowModal(false)} style={{ color: colors.amberSoft, fontWeight: 700, textDecoration: 'none' }}>
                Create your account →
              </Link>
            </p>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer style={{
        borderTop: '1px solid rgba(255,255,255,0.5)',
        background: 'rgba(255,255,255,0.45)',
        backdropFilter: 'blur(20px) saturate(160%)',
        WebkitBackdropFilter: 'blur(20px) saturate(160%)',
        textAlign: 'center', padding: '24px', fontSize: '0.82rem', color: colors.slate
      }}>
        © 2026 PrepFlow — built for Dharshini's interview prep journey.
      </footer>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=IBM+Plex+Mono:wght@500;700&display=swap');

        * { box-sizing: border-box; }

        button:focus-visible, a:focus-visible, input:focus-visible {
          outline: 2px solid ${colors.amber};
          outline-offset: 2px;
        }

        .glass-input::placeholder {
          color: rgba(255,255,255,0.4);
        }

        /* Hero background video — this previously had NO layout styles at all,
           so it rendered as a tiny default-size <video> box instead of a
           full-bleed background. Now it's pinned behind the hero content. */
  .hero-bg-video {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.5;
  filter: brightness(2) saturate(0.9) opacity(1.5);
  z-index: 1;
  pointer-events: none;
}

.hero-bg-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    135deg,
    rgba(152, 224, 227, 0.75) 0%,
    rgba(21, 152, 192, 0.55) 40%,
    rgba(238, 195, 234, 0.4) 100%
  );
  z-index: 1;
  pointer-events: none;
}

.hero-section > *:not(.hero-bg-video):not(.hero-bg-overlay) {
  position: relative;
  z-index: 2;
}

        /* Slowly drifting ambient background blobs */
        @keyframes blobDriftA { 0%, 100% { transform: translate(0,0) scale(1); } 50% { transform: translate(30px,-22px) scale(1.08); } }
        @keyframes blobDriftB { 0%, 100% { transform: translate(0,0) scale(1); } 50% { transform: translate(-26px,24px) scale(0.95); } }
        @keyframes blobDriftC { 0%, 100% { transform: translate(0,0) scale(1); } 50% { transform: translate(20px,16px) scale(1.05); } }
        .blob-a { animation: blobDriftA 22s ease-in-out infinite; }
        .blob-b { animation: blobDriftB 26s ease-in-out infinite; }
        .blob-c { animation: blobDriftC 19s ease-in-out infinite; }

        /* Floating 3D gem near the headline */
        @keyframes gemFloat { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-14px); } }
        @keyframes gemSpin { from { transform: rotateX(-18deg) rotateY(0deg); } to { transform: rotateX(-18deg) rotateY(360deg); } }
        .floating-gem { animation: gemFloat 5s ease-in-out infinite; }
        .gem-rotor { animation: gemSpin 9s linear infinite; }

        @media (max-width: 760px) {
          .topic-row { flex-direction: column !important; }
          .prepflow-nav { padding: 0 18px !important; gap: 4px; }
          .hero-section { padding: 130px 20px 50px !important; min-height: auto !important; }
          .hero-grid { flex-direction: column !important; text-align: center; gap: 64px !important; }
          .hero-card-stack { min-height: 380px !important; }
          .floating-gem { display: none; }

  .project-photo-stack {
    min-height: 920px !important;
  }
        }

        @media (prefers-reduced-motion: reduce) {
          * { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
        }
@keyframes floatImg {
  0%, 100% { transform: translateY(0px) scale(1); }
  50% { transform: translateY(-12px) scale(1.02); }
}

@keyframes particleDrift {
  0%, 100% { transform: translateY(0px) translateX(0px); }
  33% { transform: translateY(-18px) translateX(10px); }
  66% { transform: translateY(10px) translateX(-8px); }
}
        @keyframes popIn {
          from { opacity: 0; transform: scale(0.92) translateY(20px); }
          to   { opacity: 1; transform: scale(1) translateY(0); }
        }
          .robot{
  width:180px;
  position:absolute;
  right:-20px;
  top:-20px;
  z-index:20;

  animation:robotFloat 5s ease-in-out infinite;
}

@keyframes robotFloat{
  0%,100%{
    transform:translateY(0px);
  }

  50%{
    transform:translateY(-20px);
  }
}
      `}</style>
    </div>
  );
}

export default Login;