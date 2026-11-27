import { useRef } from 'react';
import useCursorGlint from '../hooks/useCursorGlint';
import Cursor from './Cursor';
import Gem from './Gem';

const frameGems = [
  { style: { top: '15%', left: '9%', width: 88, height: 88 }, core: '#e8385c', mid: '#9e1231', edge: '#420512', rim: '#ff7894' },
  { className: 'd-none d-md-block', style: { top: '37%', left: '19%', width: 52, height: 52 }, core: '#9e2424', mid: '#5c0d0d', edge: '#240303', rim: '#d94e4e' },
  { className: 'd-none d-md-block', style: { top: '6%', left: '59%', width: 116, height: 116 }, core: '#e6b655', mid: '#9c6f22', edge: '#3d2707', rim: '#ffd885' },
  { style: { top: '18%', right: '8%', width: 62, height: 62 }, core: '#8a6d4b', mid: '#4f3b25', edge: '#21170d', rim: '#c4a27a' },
  { className: 'd-none d-md-block', style: { top: '41%', right: '19%', width: 96, height: 96 }, core: '#f5dfd7', mid: '#c2a39b', edge: '#5e4742', rim: '#ffffff' },
  { className: 'd-none d-md-block', style: { right: '8%', bottom: '25%', width: 48, height: 48 }, core: '#7d5e3f', mid: '#45301d', edge: '#1c1108', rim: '#b58f69' },
  { className: 'd-none d-md-block', style: { bottom: '8%', left: '19%', width: 126, height: 126 }, core: '#ebd086', mid: '#ad8a3e', edge: '#42310f', rim: '#fff0bd' },
  { className: 'd-none d-md-block', style: { right: '18%', bottom: '6%', width: 118, height: 118 }, core: '#e62e52', mid: '#99102c', edge: '#3d0410', rim: '#ff708d' },
];

const borderGradient =
  'linear-gradient(125deg, rgba(255,255,255,0.45) 0%, rgba(245,195,145,0.34) 15%, rgba(215,175,205,0.28) 30%, rgba(240,205,155,0.26) 46%, transparent 64%, rgba(245,195,145,0.32) 80%, rgba(255,235,210,0.38) 93%, rgba(255,255,255,0.48) 100%)';

const glowGradient =
  'radial-gradient(280px circle at var(--mx) var(--my), rgba(255, 244, 228, 0.34), rgba(242, 190, 140, 0.16) 45%, transparent 75%)';

function GlassFrame({ children }) {
  const cardRef = useRef(null);
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useCursorGlint(cardRef, dotRef, ringRef);

  return (
    <div
      className="position-relative min-vh-100 d-flex align-items-center justify-content-center overflow-hidden px-3 py-4"
      style={{
        background: 'radial-gradient(circle at 18% 22%, #5e0c1b 0%, #330914 38%, #140c14 74%, #0c0d14 100%)',
      }}
    >
      <Cursor dotRef={dotRef} ringRef={ringRef} />

      {frameGems.map((gem, idx) => (
        <Gem key={idx} {...gem} />
      ))}

      <div
        ref={cardRef}
        className="position-relative w-100 p-3 p-sm-4 glass-outer-frame"
        style={{
          zIndex: 10,
          maxWidth: 490,
          borderRadius: 34,
          '--mx': '50%',
          '--my': '20%',
          '--glint-opacity': 0,
        }}
      >
        <div
          aria-hidden="true"
          className="position-absolute top-0 start-0 w-100 h-100 pointer-events-none"
          style={{ background: borderGradient, borderRadius: 34, opacity: 0.85 }}
        />
        <div
          aria-hidden="true"
          className="position-absolute top-0 start-0 w-100 h-100 pointer-events-none"
          style={{ opacity: 'var(--glint-opacity)', background: glowGradient, borderRadius: 34 }}
        />

        <div
          className="position-relative overflow-hidden px-4 py-4 px-sm-5 glass-inner-warm"
          style={{ borderRadius: 22, zIndex: 1 }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

export default GlassFrame;