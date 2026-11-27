import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api from '../api';
import Alert from '../components/Alert';
import Badge from '../components/Badge';
import Field from '../components/Field';
import GlassFrame from '../components/GlassFrame';
import GoldButton from '../components/GoldButton';

function PadlockIcon() {
  return (
    <svg viewBox="0 0 64 64" width="52" height="52" aria-hidden="true">
      <defs>
        <linearGradient id="lockGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fae0c3" />
          <stop offset="55%" stopColor="#d49b6a" />
          <stop offset="100%" stopColor="#995e37" />
        </linearGradient>
      </defs>
      <path d="M20 27v-7a9 9 0 0 1 18 0v7" fill="none" stroke="#f6dcc0" strokeWidth="3.5" strokeLinecap="round" />
      <rect x="14" y="27" width="28" height="24" rx="5" fill="url(#lockGold)" stroke="#f6dcc0" strokeWidth="1.4" />
      <circle cx="28" cy="36.5" r="2.6" fill="#2b2147" />
      <path d="M28 38.5v5" stroke="#2b2147" strokeWidth="2.4" strokeLinecap="round" />
      <g fill="url(#lockGold)" stroke="#2b2147" strokeWidth="1.2">
        <circle cx="46" cy="30" r="6" />
        <circle cx="46" cy="30" r="2" fill="#2b2147" stroke="none" />
        <rect x="44.3" y="35.5" width="3.4" height="14" rx="1.2" />
        <rect x="47.5" y="42" width="4.5" height="2.6" rx="0.8" />
        <rect x="47.5" y="46.5" width="3.8" height="2.6" rx="0.8" />
      </g>
    </svg>
  );
}

function ResetBadge({ status }) {
  return (
    <Badge
      size={108}
      innerStyle={{
        background: 'radial-gradient(circle at 35% 28%, #4c3b6e, #2b2147 68%, #18122b)',
      }}
    >
      {status === 'checking' && <i className="bi bi-hourglass-split text-light" style={{ fontSize: 34 }} aria-hidden="true" />}
      {status === 'invalid' && <i className="bi bi-x-circle text-danger" style={{ fontSize: 36 }} aria-hidden="true" />}
      {status === 'valid' && <PadlockIcon />}
    </Badge>
  );
}

function ResetPassword() {
  const { token } = useParams();
  const navigate = useNavigate();

  const [linkStatus, setLinkStatus] = useState('checking');
  const [linkError, setLinkError] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Check token validity as soon as the reset page loads
  useEffect(() => {
    let active = true;

    api
      .get('/verify-token/' + token)
      .then(() => {
        if (active) setLinkStatus('valid');
      })
      .catch((err) => {
        if (active) {
          const msg = err.response?.data?.message || 'This reset link has expired or is invalid.';
          setLinkError(msg);
          setLinkStatus('invalid');
          window.alert(msg);
        }
      });

    return () => {
      active = false;
    };
  }, [token]);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);
    try {
      const res = await api.post('/reset-password', { token, password });
      setMessage(res.data.message);
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      const msg = err.response?.data?.message || 'Reset link expired. Please request a new link.';
      setError(msg);
      if (err.response?.status === 400 || err.response?.status === 401) {
        window.alert(msg);
      }
    } finally {
      setLoading(false);
    }
  }

  if (linkStatus === 'checking') {
    return (
      <GlassFrame>
        <ResetBadge status="checking" />
        <div className="mt-3 text-center">
          <h1 className="fw-bolder text-white mb-1" style={{ fontSize: 'clamp(1.5rem, 5vw, 2rem)' }}>
            Checking link
          </h1>
          <p className="mb-4 small" style={{ color: '#d6c7c2' }}>
            Verifying your reset token...
          </p>
          <div className="spinner-border text-warning" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </GlassFrame>
    );
  }

  if (linkStatus === 'invalid') {
    return (
      <GlassFrame>
        <ResetBadge status="invalid" />
        <div className="mt-3 text-center">
          <h1 className="fw-bolder text-white mb-1" style={{ fontSize: 'clamp(1.5rem, 5vw, 2rem)' }}>
            Link not valid
          </h1>
          <p className="mb-3 small" style={{ color: '#d6c7c2' }}>
            This reset link may have expired
          </p>
        </div>

        <div className="d-flex flex-column gap-3 mt-3">
          <Alert type="error">{linkError}</Alert>
          <GoldButton to="/forgot-password" plus className="py-3 fs-6 fw-semibold">
            Get a new link
          </GoldButton>
        </div>

        <div className="pt-4 text-center small">
          <Link to="/login" className="fw-medium text-decoration-underline" style={{ color: '#f2c89b' }}>
            Back to Login
          </Link>
        </div>
      </GlassFrame>
    );
  }

  return (
    <GlassFrame>
      <ResetBadge status="valid" />

      <div className="mt-3 text-center">
        <h1 className="fw-bolder text-white mb-1" style={{ fontSize: 'clamp(1.6rem, 5.5vw, 2.15rem)' }}>
          Reset Password
        </h1>
        <p className="mb-0 fw-medium small" style={{ color: '#d6c7c2' }}>
          Create a new password
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-4 d-flex flex-column gap-3">
        {message && <Alert type="success">{message}</Alert>}
        {error && <Alert type="error">{error}</Alert>}

        <Field
          label="New Password"
          icon="bi-lock"
          id="new-password"
          type={showPassword ? 'text' : 'password'}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="New password"
          autoComplete="new-password"
          minLength={6}
          showToggle
          visible={showPassword}
          onToggle={() => setShowPassword(!showPassword)}
          labelClassName="text-light"
        />

        <Field
          label="Confirm Password"
          icon="bi-lock"
          id="confirm-password"
          type={showConfirm ? 'text' : 'password'}
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          placeholder="Confirm password"
          autoComplete="new-password"
          showToggle
          visible={showConfirm}
          onToggle={() => setShowConfirm(!showConfirm)}
          labelClassName="text-light"
        />

        <div className="pt-2">
          <GoldButton type="submit" loading={loading} plus className="py-3 fs-6 fw-semibold">
            {loading ? 'Saving...' : 'Reset Password'}
          </GoldButton>
        </div>
      </form>

      <div className="pt-4 text-center small">
        <Link to="/login" className="fw-medium text-decoration-underline" style={{ color: '#f2c89b' }}>
          Back to Login
        </Link>
      </div>
    </GlassFrame>
  );
}

export default ResetPassword;