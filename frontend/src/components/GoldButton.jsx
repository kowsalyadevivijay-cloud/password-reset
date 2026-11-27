import { Link } from 'react-router-dom';

function GoldButton({
  children,
  plus = false,
  loading = false,
  type = 'button',
  onClick,
  to,
  className = '',
}) {
  const body = (
    <>
      <span>{plus ? '+' : ''}</span>
      <span>{children}</span>
      <span>{plus ? '+' : ''}</span>
    </>
  );

  if (to) {
    return (
      <Link
        to={to}
        className={`btn gold-btn w-100 d-flex align-items-center justify-content-between px-4 text-decoration-none ${className}`}
      >
        {body}
      </Link>
    );
  }

  return (
    <button
      type={type}
      disabled={loading}
      onClick={onClick}
      className={`btn gold-btn w-100 d-flex align-items-center justify-content-between px-4 ${className}`}
    >
      {body}
    </button>
  );
}

export default GoldButton;