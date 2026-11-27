import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api';
import useCursorGlint from '../hooks/useCursorGlint';
import Alert from '../components/Alert';
import Badge from '../components/Badge';
import Cursor from '../components/Cursor';
import Field from '../components/Field';
import Gem from '../components/Gem';
import GoldButton from '../components/GoldButton';
import LoginSuccess from '../components/LoginSuccess';

const loginGems = [
  { className: 'd-none d-sm-block', style: { top: '22%', left: '8%', width: 92, height: 92 }, core: '#38f2ff', mid: '#0d8fd8', edge: '#06326b', rim: '#5ce8ff' },
  { className: 'd-none d-md-block', style: { top: '42%', left: '17%', width: 64, height: 64 }, core: '#ff7aa2', mid: '#c42b63', edge: '#520c29', rim: '#ff9ebb' },
  { className: 'd-none d-md-block', style: { top: '14%', left: '61%', width: 112, height: 112 }, core: '#ffd166', mid: '#b87a1c', edge: '#452806', rim: '#ffe299' },
  { className: 'd-none d-sm-block', style: { top: '24%', right: '8%', width: 78, height: 78 }, core: '#ff9e80', mid: '#bd533b', edge: '#4d1912', rim: '#ffc2ad' },
  { className: 'd-none d-md-block', style: { top: '46%', right: '18%', width: 96, height: 96 }, core: '#9d7bff', mid: '#5632c4', edge: '#220e61', rim: '#c2abff' },
  { className: 'd-none d-lg-block', style: { right: '8%', bottom: '26%', width: 56, height: 56 }, core: '#ffbe55', mid: '#b56e14', edge: '#422204', rim: '#ffd68a' },
  { className: 'd-none d-md-block', style: { bottom: '12%', left: '19%', width: 128, height: 128 }, core: '#ff6b9d', mid: '#a82258', edge: '#420822', rim: '#ff99bc' },
  { className: 'd-none d-md-block', style: { right: '18%', bottom: '10%', width: 128, height: 128 }, core: '#b68cff', mid: '#6438b8', edge: '#271059', rim: '#d4b8ff' },
];

const bgStyle =
  'radial-gradient(circle at 14% 22%, rgba(13, 148, 136, 0.42) 0%, transparent 45%), radial-gradient(circle at 86% 24%, rgba(126, 34, 206, 0.36) 0%, transparent 48%), radial-gradient(circle at 50% 95%, rgba(88, 28, 135, 0.45) 0%, transparent 55%), linear-gradient(135deg, #0b2436 0%, #14193d 52%, #1d0f33 100%)';

const borderStyle =
  'linear-gradient(125deg, rgba(255,255,255,0.45) 0%, rgba(255,195,145,0.34) 16%, rgba(92,232,255,0.36) 34%, rgba(194,171,255,0.3) 52%, transparent 68%, rgba(255,205,155,0.32) 82%, rgba(92,232,255,0.4) 94%, rgba(255,255,255,0.48) 100%)';

const glintStyle =
  'radial-gradient(280px circle at var(--mx) var(--my), rgba(255, 245, 232, 0.34), rgba(92, 232, 255, 0.16) 45%, transparent 75%)';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const [userName, setUserName] = useState('');

  const navigate = useNavigate();
  const cardRef = useRef(null);
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const timerRef = useRef(null);

  useCursorGlint(cardRef, dotRef, ringRef);

  useEffect(() => {
    return () => clearTimeout(timerRef.current);
  }, []);

  function goToDashboard() {
    clearTimeout(timerRef.current);
    navigate('/dashboard');
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await api.post('/login', { email, password });
      if (res.data?.token) {
        localStorage.setItem('token', res.data.token);
      }
      setUserName(res.data?.user?.name || res.data?.name || '');
      setLoggedIn(true);
      timerRef.current = setTimeout(() => navigate('/dashboard'), 2100);
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="position-relative min-vh-100 d-flex align-items-center justify-content-center overflow-hidden px-3 py-4 py-md-5"
      style={{ background: bgStyle }}
    >
      <Cursor dotRef={dotRef} ringRef={ringRef} />

      {loginGems.map((gem, idx) => (
        <Gem key={idx} {...gem} />
      ))}

      <div
        ref={cardRef}
        className="position-relative w-100 p-2 p-sm-3 p-md-4 glass-outer-frame"
        style={{
          zIndex: 10,
          maxWidth: 490,
          borderRadius: 32,
          '--mx': '50%',
          '--my': '20%',
          '--glint-opacity': 0,
        }}
      >
        <div
          aria-hidden="true"
          className="position-absolute top-0 start-0 w-100 h-100 pointer-events-none"
          style={{ background: borderStyle, borderRadius: 32, opacity: 0.85 }}
        />
        <div
          aria-hidden="true"
          className="position-absolute top-0 start-0 w-100 h-100 pointer-events-none"
          style={{ opacity: 'var(--glint-opacity)', background: glintStyle, borderRadius: 32 }}
        />

        <div
          className="position-relative overflow-hidden px-3 py-4 px-sm-4 px-md-5 glass-inner-blue"
          style={{ borderRadius: 22, zIndex: 1 }}
        >
          {loggedIn ? (
            <LoginSuccess email={email} userName={userName} onContinue={goToDashboard} />
          ) : (
            <>
              <Badge
                size={110}
                innerStyle={{
                  background: 'radial-gradient(circle at 35% 28%, #43388a, #241e59 68%, #131033)',
                }}
              >
                <i
                  className="bi bi-box-arrow-in-right"
                  style={{ fontSize: 'clamp(1.8rem, 6vw, 2.5rem)', color: '#f6dcc0' }}
                  aria-hidden="true"
                />
              </Badge>

              <div className="mt-3 text-center">
                <h1 className="fw-bolder text-white mb-1" style={{ fontSize: 'clamp(1.65rem, 5.5vw, 2.25rem)' }}>
                  Login
                </h1>
                <p className="mb-0 fw-medium small" style={{ color: '#cbd5e1' }}>
                  Welcome back
                </p>
              </div>

              <form onSubmit={handleSubmit} className="mt-4 d-flex flex-column gap-3">
                {error && <Alert type="error">{error}</Alert>}

                <Field
                  tone="blue"
                  label="Email"
                  icon="bi-envelope"
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  autoComplete="email"
                  labelClassName="text-light"
                />

                <div className="d-flex flex-column gap-1">
                  <Field
                    tone="blue"
                    label="Password"
                    icon="bi-lock"
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    showToggle
                    visible={showPassword}
                    onToggle={() => setShowPassword(!showPassword)}
                    labelClassName="text-light"
                  />

                  <Link
                    to="/forgot-password"
                    className="align-self-end small fw-medium text-decoration-underline mt-1"
                    style={{ color: '#cbd5e1' }}
                  >
                    Forgot password?
                  </Link>
                </div>

                <div className="pt-2">
                  <GoldButton type="submit" loading={loading} plus className="py-3 fs-6 fw-bold">
                    {loading ? 'Signing in...' : 'Login'}
                  </GoldButton>
                </div>
              </form>

              <div className="pt-4 text-center small" style={{ color: '#cbd5e1' }}>
                Don&apos;t have an account?{' '}
                <Link to="/signup" className="fw-medium text-decoration-underline" style={{ color: '#f2c89b' }}>
                  Create account
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Login;