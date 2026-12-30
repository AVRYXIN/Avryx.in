'use client';
import './LegacyIntro.css';
import { useEffect, useRef, useState } from 'react';

// OLD LOADER, kept for easy revert: use <LegacyIntro /> instead of <Loader /> in src/app/page.js.
// MacBook-style opening animation. Plays once per browser session and can be skipped.
const seenScript = `try{if(sessionStorage.getItem('avryx-intro')==='1')document.documentElement.classList.add('intro-seen')}catch(e){}`;

export default function LegacyIntro() {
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
    let finished = false; // <body> is always `revealed` now, so track this here
    const finish = () => {
      if (finished) return;
      finished = true;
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
    <>
    <script dangerouslySetInnerHTML={{ __html: seenScript }} />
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
    </>
  );
}
