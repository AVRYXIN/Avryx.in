'use client';
import { useEffect, useRef, useState } from 'react';
import { NAV } from '@/lib/content';

const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 17L17 7M17 7H7M17 7V17" />
  </svg>
);

export default function Header() {
  const barRef = useRef(null);
  const btnRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('#');

  // Scrolled state + active link
  useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      setScrolled(window.scrollY > 8);
      let cur = '#';
      for (const [, href] of NAV) {
        if (href === '#') continue;
        const el = document.querySelector(href);
        if (el && el.getBoundingClientRect().top <= 160) cur = href;
      }
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) cur = '#contact';
      setActive(cur);
    };
    const onScroll = () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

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
        <img src="/Images/Logo.JPG" alt="Avryx logo" />
        <span className="brand-name">Avryx</span>
      </div>

      <nav className="liquid-nav" id="primaryNav" aria-label="Primary" onClick={e => { if (e.target.closest('a')) setOpen(false); }}>
        {NAV.map(([label, href]) => (
          <a key={href} href={href} className={active === href ? 'active' : undefined}>{label}</a>
        ))}
      </nav>

      <a href="#contact" className="connect-btn">Connect <Arrow /></a>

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
