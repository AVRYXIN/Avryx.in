'use client';
import { useEffect, useRef, useState } from 'react';

// Fades and lifts an element into view once. Keeps the element's own class and tag,
// so grid/flex layouts are untouched. Reveal classes are dropped when finished, so
// hover transitions are not delayed or overridden afterwards.
export default function Reveal({ as: Tag = 'div', className = '', index = 0, children, ...rest }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      setShown(true);
      setDone(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!shown) return;
    const t = setTimeout(() => setDone(true), 1800 + index * 90);
    return () => clearTimeout(t);
  }, [shown, index]);

  const cls = done ? className : `${className} rv${shown ? ' rv-in' : ''}`;
  return (
    <Tag ref={ref} className={cls} style={done ? undefined : { '--i': index }} {...rest}>
      {children}
    </Tag>
  );
}
