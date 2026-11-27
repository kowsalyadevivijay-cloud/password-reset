import { useEffect } from 'react';

// Updates card light glint and custom cursor only on fine pointer devices
function useCursorGlint(cardRef, dotRef, ringRef) {
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;

    let pointerX = window.innerWidth / 2;
    let pointerY = window.innerHeight / 2;
    let smoothX = pointerX;
    let smoothY = pointerY;
    let hoveringLinkOrButton = false;
    let isInside = false;
    let rafId;

    const onPointerMove = (e) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
      isInside = true;
      hoveringLinkOrButton = Boolean(e.target.closest('button, a, input'));

      const card = cardRef.current;
      if (card) {
        const bounds = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${pointerX - bounds.left}px`);
        card.style.setProperty('--my', `${pointerY - bounds.top}px`);
        card.style.setProperty('--glint-opacity', '1');
      }
    };

    const onPointerLeave = () => {
      isInside = false;
      cardRef.current?.style.setProperty('--glint-opacity', '0');
    };

    const tick = () => {
      smoothX += (pointerX - smoothX) * 0.18;
      smoothY += (pointerY - smoothY) * 0.18;

      if (dotRef.current && ringRef.current) {
        const opacity = isInside ? '1' : '0';
        const scale = hoveringLinkOrButton ? 1.55 : 1;

        dotRef.current.style.opacity = opacity;
        dotRef.current.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0) translate(-50%, -50%)`;

        ringRef.current.style.opacity = opacity;
        ringRef.current.style.transform = `translate3d(${smoothX}px, ${smoothY}px, 0) translate(-50%, -50%) scale(${scale})`;
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
      cancelAnimationFrame(rafId);
    };
  }, [cardRef, dotRef, ringRef]);
}

export default useCursorGlint;