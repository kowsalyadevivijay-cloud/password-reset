function Alert({ type, children }) {
  const alertClass = type === 'error' ? 'alert-danger' : 'alert-success';

  return (
    <div
      role={type === 'error' ? 'alert' : 'status'}
      className={`alert ${alertClass} py-2 px-3 rounded-3 small fw-medium mb-0 text-break`}
    >
      {children}
    </div>
  );
}

export default Alert;