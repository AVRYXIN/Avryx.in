'use client';
import { useRef } from 'react';

// Holds the glass cards. Tells the card under the mouse where the pointer is, so the
// highlight in About.css can follow it.
export default function GlassStage({ className, children }) {
  const frame = useRef(0);

  const onPointerMove = e => {
    if (e.pointerType !== 'mouse') return;
    const card = e.target.closest('.lg');
    const { clientX, clientY } = e;
    cancelAnimationFrame(frame.current);
    if (!card) return;
    frame.current = requestAnimationFrame(() => {
      const box = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${clientX - box.left}px`);
      card.style.setProperty('--my', `${clientY - box.top}px`);
    });
  };

  return <div className={className} onPointerMove={onPointerMove}>{children}</div>;
}
