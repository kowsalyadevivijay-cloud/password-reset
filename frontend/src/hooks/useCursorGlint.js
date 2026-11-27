import { useEffect } from 'react';
function useCursorGlint(cardRef, dotRef, ringRef) {
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let ringX = x;
    let ringY = y;
    let overInteractive = false;
    let visible = false;
    let frameId;

    const handleMove = (e) => {
      x = e.clientX;
      y = e.clientY;
      visible = true;
      overInteractive = Boolean(e.target.closest('button, a, input'));

      const card = cardRef.current;
      if (card) {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${x - rect.left}px`);
        card.style.setProperty('--my', `${y - rect.top}px`);
        card.style.setProperty('--glint-opacity', '1');
      }
    };

    const handleLeave = () => {
      visible = false;
      cardRef.current?.style.setProperty('--glint-opacity', '0');
    };

    const animate = () => {
    
      ringX += (x - ringX) * 0.18;
      ringY += (y - ringY) * 0.18;

      if (dotRef.current && ringRef.current) {
        const opacity = visible ? '1' : '0';
        const scale = overInteractive ? 1.55 : 1;

        dotRef.current.style.opacity = opacity;
        dotRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;

        ringRef.current.style.opacity = opacity;
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${scale})`;
      }

      frameId = requestAnimationFrame(animate);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('pointerleave', handleLeave);
    frameId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('pointerleave', handleLeave);
      cancelAnimationFrame(frameId);
    };
  }, [cardRef, dotRef, ringRef]);
}

export default useCursorGlint;
