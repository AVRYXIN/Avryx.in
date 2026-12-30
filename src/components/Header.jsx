'use client';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { NAV } from '@/lib/content';
import ThemeToggle from './ThemeToggle';

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 17L17 7M17 7H7M17 7V17" />
  </svg>
);

export default function Header() {
  const barRef = useRef(null);
  const btnRef = useRef(null);
  const navRef = useRef(null);
  const pillRef = useRef(null);
  const goingTo = useRef(null); // link clicked in the nav, until the page gets there
  const settle = useRef(() => {});
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('#');

  // Scrolled state + active link
  useEffect(() => {
    let ticking = false;
    let timer;
    const current = () => {
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) return '#contact';
      let cur = '#';
      for (const [, href] of NAV) {
        if (href === '#') continue;
        const sec = document.querySelector(href);
        const el = sec && (sec.closest('.screen') || sec);
        if (el && el.getBoundingClientRect().top <= 160) cur = href;
      }
      return cur;
    };
    const update = () => {
      ticking = false;
      setScrolled(window.scrollY > 8);
      if (!goingTo.current) setActive(current());
    };
    // After a nav click the pill stays on that link, not on the sections passing by, until the
    // page has come to rest there. `tries` is a limit in case it never does.
    settle.current = (ms, tries = 12) => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (tries > 0 && current() !== goingTo.current) { settle.current(200, tries - 1); return; }
        release();
      }, ms);
    };
    const release = () => {
      if (!goingTo.current) return;
      clearTimeout(timer);
      goingTo.current = null;
      update();
    };
    const onScroll = () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    };
    // Scrolling by hand takes over straight away
    window.addEventListener('wheel', release, { passive: true });
    window.addEventListener('touchmove', release, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
    return () => {
      clearTimeout(timer);
      window.removeEventListener('wheel', release);
      window.removeEventListener('touchmove', release);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // The highlight is one pill that slides to the active link
  useIsoLayoutEffect(() => {
    const pill = pillRef.current;
    const place = () => {
      const a = navRef.current.querySelector('a.active');
      if (!a) return;
      pill.style.width = `${a.offsetWidth}px`;
      pill.style.height = `${a.offsetHeight}px`;
      pill.style.transform = `translate(${a.offsetLeft}px, ${a.offsetTop}px)`;
    };
    place();
    // Resized or font loaded: move it at once, without the slide
    let first = true;
    const ro = new ResizeObserver(() => {
      if (first) { first = false; return; }
      pill.style.transition = 'none';
      place();
      pill.getBoundingClientRect();
      pill.style.transition = '';
    });
    ro.observe(navRef.current);
    return () => ro.disconnect();
  }, [active]);

  const onNavClick = e => {
    const a = e.target.closest('a');
    if (!a) return;
    setOpen(false);
    goingTo.current = a.getAttribute('href');
    setActive(goingTo.current);
    settle.current(1000); // the smooth scroll takes 0.9s
  };

  // Mobile menu: outside click, Escape, widen past breakpoint
  useEffect(() => {
    const onDoc = e => { if (barRef.current && !barRef.current.contains(e.target)) setOpen(false); };
    const onKey = e => { if (e.key === 'Escape') { setOpen(false); btnRef.current?.focus(); } };
    const mq = window.matchMedia('(min-width: 981px)');
    const onMq = () => setOpen(false);
    document.addEventListener('click', onDoc);
    document.addEventListener('keydown', onKey);
    mq.addEventListener('change', onMq);
    return () => {
      document.removeEventListener('click', onDoc);
      document.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onMq);
    };
  }, []);

  return (
    <header ref={barRef} className={`topbar${scrolled ? ' scrolled' : ''}${open ? ' nav-open' : ''}`}>
      <div className="brand">
        <img src="/Images/logo-small.png" alt="Avryx logo" />
        <span className="brand-name">Avryx</span>
      </div>

      <nav ref={navRef} className="liquid-nav" id="primaryNav" aria-label="Primary" onClick={onNavClick}>
        <span ref={pillRef} className="nav-pill" aria-hidden="true" />
        {NAV.map(([label, href]) => (
          <a key={href} href={href} className={active === href ? 'active' : undefined} aria-current={active === href ? 'true' : undefined}>{label}</a>
        ))}
      </nav>

      <div className="nav-actions">
        <ThemeToggle />
        <a href="#contact" className="connect-btn">Connect <Arrow /></a>
      </div>

      <button
        ref={btnRef}
        className="nav-toggle"
        type="button"
        aria-expanded={open}
        aria-controls="primaryNav"
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen(o => !o)}
      >
        <span /><span />
      </button>
    </header>
  );
}
