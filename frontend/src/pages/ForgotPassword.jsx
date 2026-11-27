import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import useCursorGlint from '../hooks/useCursorGlint';
import Alert from '../components/Alert';
import Cursor from '../components/Cursor';
import Gem from '../components/Gem';

const GEMS = [
  { style: { top: '14%', left: '7%', width: 96, height: 96 }, core: '#f04265', mid: '#b5173a', edge: '#4f081e', rim: '#ff7a95' },
  { className: 'd-none d-md-block', style: { top: '35%', left: '17%', width: 72, height: 72 }, core: '#599bff', mid: '#2454c7', edge: '#0e1e63', rim: '#8cc2ff' },
  { className: 'd-none d-md-block', style: { top: '8%', left: '61%', width: 126, height: 126 }, core: '#b85ce6', mid: '#7626b5', edge: '#2f0b59', rim: '#e2a8ff' },
  { style: { top: '17%', right: '8%', width: 84, height: 84 }, core: '#45d196', mid: '#177d56', edge: '#08362b', rim: '#7ef5c2' },
  { className: 'd-none d-md-block', style: { top: '39%', right: '18%', width: 112, height: 112 }, core: '#b84de0', mid: '#751fb0', edge: '#2e0854', rim: '#e39eff' },
  { className: 'd-none d-md-block', style: { right: '8%', bottom: '27%', width: 58, height: 58 }, core: '#45d196', mid: '#177d56', edge: '#08362b', rim: '#7ef5c2' },
  { className: 'd-none d-md-block', style: { bottom: '12%', left: '20%', width: 142, height: 142 }, core: '#42c990', mid: '#177853', edge: '#073329', rim: '#7af2be' },
  { className: 'd-none d-md-block', style: { right: '18%', bottom: '7%', width: 146, height: 146 }, core: '#ab3ed9', mid: '#6a1ba3', edge: '#28074d', rim: '#d98cff' },
];

const FRAME_BORDER =
  'linear-gradient(125deg, rgba(255,255,255,0.45) 0%, rgba(255,190,120,0.35) 14%, rgba(130,225,255,0.38) 28%, rgba(215,150,255,0.28) 44%, transparent 62%, rgba(255,210,150,0.32) 78%, rgba(130,225,255,0.45) 92%, rgba(255,255,255,0.5) 100%)';

const FRAME_GLOW =
  'radial-gradient(280px circle at var(--mx) var(--my), rgba(255, 245, 232, 0.34), rgba(143, 227, 240, 0.14) 45%, transparent 75%)';

function ShieldKeyIcon() {
  return (
    <div
      className="mx-auto rounded-circle d-flex align-items-center justify-content-center"
      style={{
        width: 132,
        height: 132,
        border: '3px solid #f6d9bc',
        background: 'radial-gradient(circle at 30% 22%, #fae2c8, #d69b6c 54%, #9e5e32)',
        boxShadow: '0 14px 26px rgba(38, 14, 4, 0.48), inset 0 6px 12px rgba(255, 245, 232, 0.75)',
      }}
    >
      <svg viewBox="0 0 64 76" width="68" height="80" aria-hidden="true">
        <defs>
          <linearGradient id="shieldMetal" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fae0c3" />
            <stop offset="50%" stopColor="#d79b6e" />
            <stop offset="100%" stopColor="#ad6d3f" />
          </linearGradient>
          <linearGradient id="keyBlue" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#729bff" />
            <stop offset="52%" stopColor="#355ce0" />
            <stop offset="100%" stopColor="#162d8c" />
          </linearGradient>
        </defs>
        <path
          d="M32 2 58 12v26c0 16-12 28-26 36C18 66 6 54 6 38V12Z"
          fill="url(#shieldMetal)"
          stroke="#f8d8b6"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <g transform="rotate(38 32 38)" fill="url(#keyBlue)" stroke="#122778" strokeWidth="0.9">
          <circle cx="32" cy="22" r="9.5" />
          <circle cx="32" cy="22" r="3.6" fill="#d79b6e" stroke="none" />
          <rect x="29.8" y="30" width="4.4" height="30" rx="1.5" />
          <rect x="34" y="48" width="8" height="4.5" rx="1.2" />
          <rect x="34" y="55.5" width="6" height="4.5" rx="1.2" />
        </g>
      </svg>
    </div>
  );
}

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const cardRef = useRef(null);
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useCursorGlint(cardRef, dotRef, ringRef);

  const onFormSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    setSubmitting(true);

    try {
      const { data } = await api.post('/forgot-password', { email });
      setMessage(data?.message || 'Reset link sent to your email.');
    } catch (err) {
      const serverMsg = err.response?.data?.message;
      const fallbackMsg = err.request
        ? 'Unable to reach server. Check if backend is running.'
        : 'Something went wrong';
      setError(serverMsg || fallbackMsg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="position-relative min-vh-100 d-flex align-items-center justify-content-center overflow-hidden px-3 py-5"
      style={{
        background: 'radial-gradient(circle at 25% 15%, #541152 0%, #341763 42%, #1d256b 82%, #182966 100%)',
      }}
    >
      <Cursor dotRef={dotRef} ringRef={ringRef} />

      {GEMS.map((gem, index) => (
        <Gem key={index} {...gem} />
      ))}

      <div
        ref={cardRef}
        className="position-relative w-100 p-3 p-sm-4 glass-outer-frame"
        style={{
          zIndex: 10,
          maxWidth: 540,
          borderRadius: 36,
          '--mx': '50%',
          '--my': '20%',
          '--glint-opacity': 0,
        }}
      >
        <div
          aria-hidden="true"
          className="position-absolute top-0 start-0 w-100 h-100 pointer-events-none"
          style={{ background: FRAME_BORDER, borderRadius: 36, opacity: 0.85 }}
        />
        <div
          aria-hidden="true"
          className="position-absolute top-0 start-0 w-100 h-100 pointer-events-none"
          style={{ opacity: 'var(--glint-opacity)', background: FRAME_GLOW, borderRadius: 36 }}
        />

        <div
          className="position-relative overflow-hidden px-4 py-4 px-sm-5"
          style={{
            borderRadius: 24,
            zIndex: 1,
            background:
              'linear-gradient(168deg, rgba(224,186,152,0.9) 0%, rgba(198,158,128,0.82) 52%, rgba(148,166,184,0.72) 100%)',
            border: '1px solid rgba(255,255,255,0.45)',
          }}
        >
          <ShieldKeyIcon />

          <div className="mt-3 text-center">
            <h1 className="fw-bolder mb-1" style={{ fontSize: '2.25rem', color: '#4c2817' }}>
              Forgot Password
            </h1>
            <p className="mb-0 fw-medium" style={{ color: '#5c3926' }}>
              Enter your email to get a reset link
            </p>
          </div>

          <form onSubmit={onFormSubmit} className="mt-4 d-flex flex-column gap-3">
            {message && <Alert type="success">{message}</Alert>}
            {error && <Alert type="error">{error}</Alert>}

            <div className="d-flex flex-column gap-1">
              <label htmlFor="email" className="form-label mb-0 fw-medium" style={{ color: '#4c2817' }}>
                Email
              </label>
              <div className="input-group overflow-hidden rounded-3 auth-input-warm">
                <span className="input-group-text border-0 bg-transparent px-3 text-white">
                  <i className="bi bi-envelope" aria-hidden="true" />
                </span>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  autoComplete="email"
                  className="form-control border-0 bg-transparent text-white shadow-none"
                  required
                />
              </div>
            </div>

            <div className="pt-2">
              <button type="submit" disabled={submitting} className="btn gold-btn w-100 py-3 fs-5 fw-semibold">
                {submitting ? 'Sending...' : 'Send Reset Link'}
              </button>
            </div>
          </form>

          <div className="pt-4 text-center">
            <Link to="/login" className="fs-6 fw-medium text-decoration-underline" style={{ color: '#4c2817' }}>
              Back to Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}