'use client';
import './HeroBackdrop.css';
import { useEffect, useRef } from 'react';
import { getTheme, onThemeChange } from '@/lib/theme';

// Slow 3D glass ribbon behind the first screen only.
// A still of frame 1 (CSS background) shows straight away; the video fades in on top
// once it plays. Reduced motion, data saver or blocked autoplay keep the still.
export default function HeroBackdrop() {
  const ref = useRef(null);

  useEffect(() => {
    const video = ref.current;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData) return;

    const size = window.matchMedia('(max-width: 720px)').matches ? '-sm' : '';
    let onScreen = true;
    const play = () => { if (onScreen) video.play().catch(() => {}); };
    const load = () => {
      video.parentElement.classList.remove('is-playing');
      video.src = `/Images/hero/ribbon-${getTheme()}${size}.mp4`;
      play();
    };
    const onPlaying = () => video.parentElement.classList.add('is-playing');
    video.addEventListener('playing', onPlaying);

    // No decoding while the hero is scrolled away
    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen) play(); else video.pause();
    });
    io.observe(video);

    load();
    const off = onThemeChange(load);
    return () => {
      off();
      io.disconnect();
      video.removeEventListener('playing', onPlaying);
      video.pause();
    };
  }, []);

  return (
    <div className="hero-backdrop" aria-hidden="true">
      <video ref={ref} muted loop playsInline preload="none" tabIndex={-1} disablePictureInPicture />
    </div>
  );
}
