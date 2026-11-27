function Badge({ size = 110, innerStyle = {}, children }) {
  return (
    <div
      className="mx-auto rounded-circle d-flex align-items-center justify-content-center position-relative"
      style={{
        width: size,
        height: size,
        border: '3px solid #f2c89b',
        background: 'radial-gradient(circle at 30% 22%, #f7dcc0, #cf9562 54%, #8d532b)',
        boxShadow:
          '0 12px 22px rgba(16, 5, 8, 0.6), inset 0 5px 10px rgba(255, 245, 232, 0.72), inset 0 -6px 12px rgba(68, 32, 14, 0.5)',
      }}
    >
      <div
        aria-hidden="true"
        className="position-absolute rounded-circle"
        style={{
          inset: '8px',
          border: '1px solid rgba(245, 211, 172, 0.65)',
          boxShadow: 'inset 0 4px 10px rgba(0, 0, 0, 0.5)',
          ...innerStyle,
        }}
      />
      <div className="position-relative d-flex align-items-center justify-content-center" style={{ zIndex: 2 }}>
        {children}
      </div>
    </div>
  );
}

export default Badge;