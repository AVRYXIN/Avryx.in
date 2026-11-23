'use client';
import { useEffect, useRef, useState } from 'react';

// MacBook-style opening animation. Plays once per browser session and can be skipped.
export default function Intro() {
  const [closing, setClosing] = useState(false);
  const [gone, setGone] = useState(false);
  const skipRef = useRef(() => {});

  useEffect(() => {
    const body = document.body;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let seen = false;
    try { seen = sessionStorage.getItem('avryx-intro') === '1'; } catch (e) {}

    if (reduce || seen) {
      body.classList.add('revealed');
      setGone(true);
      return;
    }

    let removeT;
    const finish = () => {
      if (body.classList.contains('revealed')) return;
      body.classList.add('revealed');
      try { sessionStorage.setItem('avryx-intro', '1'); } catch (e) {}
      setClosing(true);
      removeT = setTimeout(() => setGone(true), 1000);
    };
    const t = setTimeout(finish, 4500);
    const skip = () => { clearTimeout(t); finish(); };
    skipRef.current = skip;
    document.addEventListener('keydown', skip, { once: true });

    return () => {
      clearTimeout(t);
      clearTimeout(removeT);
      document.removeEventListener('keydown', skip);
    };
  }, []);

  if (gone) return null;

  return (
    <div className={`intro${closing ? ' closing' : ''}`} id="intro" onClick={() => skipRef.current()}>
      <button className="intro-skip" type="button">Skip</button>
      <div className="laptop">
        <div className="laptop-lid">
          <div className="laptop-screen">
            <div className="screen-glow"><img src="/Images/logo.png" alt="" /></div>
          </div>
        </div>
        <div className="laptop-base" />
      </div>
      <div className="intro-caption">Booting Avryx</div>
    </div>
  );
}
