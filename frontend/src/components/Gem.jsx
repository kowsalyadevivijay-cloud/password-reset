function Gem({ style = {}, className = '', core, mid, edge, rim }) {
  return (
    <div
      aria-hidden="true"
      className={className}
      style={{
        position: 'absolute',
        borderRadius: '50%',
        pointerEvents: 'none',
        background: `
          radial-gradient(circle at 32% 24%, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.4) 9%, rgba(255,255,255,0) 24%),
          radial-gradient(circle at 68% 80%, ${rim} 0%, transparent 55%),
          radial-gradient(circle at 42% 38%, ${core} 0%, ${mid} 56%, ${edge} 100%)
        `,
        boxShadow: `
          0 22px 45px -10px rgba(8, 3, 6, 0.82),
          inset 0 2px 6px rgba(255, 255, 255, 0.58),
          inset 0 -8px 18px rgba(0, 0, 0, 0.45),
          0 0 28px ${rim}40
        `,
        ...style,
      }}
    />
  );
}

export default Gem;