// Check token validity as soon as the reset page loads
function LoginSuccess({ email, userName, onContinue }) {
  return (
    <div role="status" aria-live="polite" className="d-flex flex-column align-items-center py-2 text-center">
      <div
        className="d-flex align-items-center justify-content-center rounded-circle mb-4"
        style={{
          width: 112,
          height: 112,
          border: '3px solid #a7f3d0',
          background: 'radial-gradient(circle at 30% 22%, #d1fae5, #34d399 52%, #059669)',
          boxShadow: '0 0 36px rgba(52, 211, 153, 0.45), 0 14px 26px rgba(6, 10, 32, 0.6)',
          animation: 'successPop 0.55s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        }}
      >
        <div
          className="rounded-circle d-flex align-items-center justify-content-center"
          style={{
            width: 92,
            height: 92,
            border: '1px solid rgba(167, 243, 208, 0.7)',
            background: 'radial-gradient(circle at 35% 28%, #134e4a, #064e3b 68%, #022c22)',
          }}
        >
          <i className="bi bi-check-lg" style={{ fontSize: 48, color: '#6ee7b7' }} aria-hidden="true" />
        </div>
      </div>

      <span
        className="badge rounded-pill px-3 py-2 text-uppercase mb-2"
        style={{
          background: 'rgba(52, 211, 153, 0.18)',
          color: '#a7f3d0',
          border: '1px solid rgba(110, 231, 183, 0.35)',
        }}
      >
        Verified Session
      </span>

      <h1 className="fw-bolder text-white mb-1" style={{ fontSize: '2rem' }}>
        Login Successful!
      </h1>

      <p className="mb-3" style={{ color: '#cbd5e1', maxWidth: 300 }}>
        Welcome back{userName ? `, ${userName}` : ''}! Your workspace is unlocked and ready.
      </p>

      {email && (
        <div
          className="d-inline-flex align-items-center gap-2 rounded-3 px-3 py-2 mb-4 small fw-medium"
          style={{
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.2)',
            color: '#f2c89b',
          }}
        >
          <i className="bi bi-person-check" style={{ color: '#6ee7b7' }} aria-hidden="true" />
          <span className="text-truncate" style={{ maxWidth: 220 }}>
            {email}
          </span>
        </div>
      )}

      <div className="w-100 mb-4">
        <div className="d-flex justify-content-between small mb-2" style={{ color: '#cbd5e1' }}>
          <span>Redirecting to your dashboard...</span>
          <span style={{ color: '#6ee7b7' }}>100%</span>
        </div>
        <div className="progress" style={{ height: 8, backgroundColor: 'rgba(255,255,255,0.15)' }}>
          <div
            className="progress-bar"
            role="progressbar"
            style={{
              width: '100%',
              background: 'linear-gradient(90deg, #34d399, #5ce8ff, #f2c89b)',
              animation: 'progressFill 2s linear forwards',
            }}
          />
        </div>
      </div>

      <button
        type="button"
        onClick={onContinue}
        className="btn gold-btn w-100 py-3 fw-bold d-flex align-items-center justify-content-center gap-2"
      >
        <span>Continue to Dashboard</span>
        <i className="bi bi-arrow-right" aria-hidden="true" />
      </button>
    </div>
  );
}

export default LoginSuccess;