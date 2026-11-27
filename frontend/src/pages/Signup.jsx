import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api';
import Alert from '../components/Alert';
import Badge from '../components/Badge';
import Field from '../components/Field';
import GlassFrame from '../components/GlassFrame';
import GoldButton from '../components/GoldButton';

function UserPlusIcon() {
  return (
    <svg viewBox="0 0 64 64" width="52" height="52" aria-hidden="true">
      <defs>
        <linearGradient id="avatarGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fae0c3" />
          <stop offset="55%" stopColor="#d49b6a" />
          <stop offset="100%" stopColor="#995e37" />
        </linearGradient>
      </defs>
      <circle cx="27" cy="22" r="9.5" fill="url(#avatarGold)" stroke="#f6dcc0" strokeWidth="1.4" />
      <path
        d="M11 47c0-8.2 7.2-14 16-14s16 5.8 16 14"
        fill="url(#avatarGold)"
        stroke="#f6dcc0"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <g stroke="#f6dcc0" strokeWidth="3.2" strokeLinecap="round">
        <line x1="49" y1="23" x2="49" y2="35" />
        <line x1="43" y1="29" x2="55" y2="29" />
      </g>
    </svg>
  );
}

function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage('');
    setError('');
    setLoading(true);

    try {
      const res = await api.post('/signup', { name, email, password });
      setMessage(res.data.message);
      setTimeout(() => navigate('/login'), 1500);
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  }

  return (
    <GlassFrame>
      <Badge
        size={108}
        innerStyle={{
          background: 'radial-gradient(circle at 35% 28%, #4c3b6e, #2b2147 68%, #18122b)',
        }}
      >
        <UserPlusIcon />
      </Badge>

      <div className="mt-3 text-center">
        <h1 className="fw-bolder mb-1" style={{ fontSize: 'clamp(1.6rem, 5.5vw, 2.15rem)', color: '#f8fafc' }}>
          Sign Up
        </h1>
        <p className="mb-0 fw-medium small" style={{ color: '#e6d6d0' }}>
          Create your account
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-4 d-flex flex-column gap-3">
        {message && <Alert type="success">{message}</Alert>}
        {error && <Alert type="error">{error}</Alert>}

        <Field
          label="Name"
          icon="bi-person"
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
          autoComplete="name"
          labelClassName="text-white"
        />

        <Field
          label="Email"
          icon="bi-envelope"
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          autoComplete="email"
          labelClassName="text-white"
        />

        <Field
          label="Password"
          icon="bi-lock"
          id="password"
          type={showPassword ? 'text' : 'password'}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Minimum 6 characters"
          autoComplete="new-password"
          minLength={6}
          showToggle
          visible={showPassword}
          onToggle={() => setShowPassword(!showPassword)}
          labelClassName="text-white"
        />

        <div className="pt-2">
          <GoldButton type="submit" loading={loading} className="py-3 fs-6 fw-semibold">
            {loading ? 'Please wait...' : 'Sign Up'}
          </GoldButton>
        </div>
      </form>

      <div className="pt-4 text-center small" style={{ color: '#e6d6d0' }}>
        Already have an account?{' '}
        <Link to="/login" className="fw-medium text-decoration-underline" style={{ color: '#f2c89b' }}>
          Login
        </Link>
      </div>
    </GlassFrame>
  );
}

export default Signup;