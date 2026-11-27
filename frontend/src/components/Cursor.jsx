function Cursor({ dotRef, ringRef }) {
  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className="position-fixed top-0 start-0 rounded-circle d-none d-lg-block pointer-events-none"
        style={{
          zIndex: 50,
          width: 36,
          height: 36,
          border: '1px solid rgba(242, 200, 155, 0.75)',
          backgroundColor: 'rgba(255, 255, 255, 0.04)',
          opacity: 0,
          boxShadow: '0 0 16px rgba(242, 200, 155, 0.35)',
          transition: 'width 0.2s ease, height 0.2s ease, border-color 0.2s ease, opacity 0.2s ease',
        }}
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        className="position-fixed top-0 start-0 rounded-circle d-none d-lg-block pointer-events-none"
        style={{
          zIndex: 50,
          width: 6,
          height: 6,
          backgroundColor: '#f7dcc0',
          opacity: 0,
          boxShadow: '0 0 8px #fff',
        }}
      />
    </>
  );
}

export default Cursor;