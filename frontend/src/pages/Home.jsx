import { useState } from 'react';
import { Link } from 'react-router-dom';

function Home() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
// small 3D tilt effect when mouse moves over the card
  function handleMove(e) {
    const box = e.currentTarget.getBoundingClientRect();
    const offsetX = e.clientX - box.left;
    const offsetY = e.clientY - box.top;

    setTilt({
      x: ((offsetY - box.height / 2) / (box.height / 2)) * -5,
      y: ((offsetX - box.width / 2) / (box.width / 2)) * 5,
    });
  }

  function resetTilt() {
    setTilt({ x: 0, y: 0 });
  }

  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center p-4 overflow-hidden position-relative"
      style={{
        background: 'linear-gradient(120deg, #fadcec, #ece3f7 40%, #d4e9f8 75%, #dcecf9)',
        perspective: 1300,
      }}
    >
      <div
        onMouseMove={handleMove}
        onMouseLeave={resetTilt}
        className="w-100 p-1 position-relative"
        style={{
          zIndex: 10,
          maxWidth: 360,
          borderRadius: 30,
          background: 'linear-gradient(135deg, #ff9ab8, #ffd27a, #9be8b8, #8ccbff, #c4a6ff, #ff9ab8)',
          boxShadow: '0 25px 60px -18px rgba(80, 70, 140, 0.4)',
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transition: 'transform 0.2s ease-out',
        }}
      >
        <div
          className="px-4 pt-5 pb-4 text-center position-relative"
          style={{
            borderRadius: 28,
            backgroundColor: 'rgba(255, 255, 255, 0.55)',
            backdropFilter: 'blur(16px)',
          }}
        >
          <i
            className="bi bi-shield-lock-fill d-block mb-3"
            style={{ fontSize: '4rem', color: '#6d4aff' }}
            aria-hidden="true"
          />

          <h1 className="fw-bold text-dark mb-2" style={{ fontSize: '1.95rem' }}>
            Welcome
          </h1>
          <p className="text-secondary small mx-auto mb-4" style={{ maxWidth: 230 }}>
            Sign in to your workspace or create a new account
          </p>

          <Link
            to="/login"
            className="btn btn-primary w-100 py-3 mb-3 fw-semibold rounded-3"
            style={{
              background: 'linear-gradient(90deg, #ff4d7d, #ff8a3d, #8b5cf6)',
              border: '1px solid rgba(255,255,255,0.7)',
            }}
          >
            Login to Account
          </Link>

          <Link to="/signup" className="btn btn-light w-100 py-3 mb-4 fw-semibold rounded-3 border">
            Create Account
          </Link>

          <Link
            to="/forgot-password"
            className="d-inline-flex align-items-center justify-content-center gap-2 small text-secondary text-decoration-none"
          >
            <i className="bi bi-key fs-5" aria-hidden="true" />
            <span className="text-decoration-underline">Forgot your password?</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Home;