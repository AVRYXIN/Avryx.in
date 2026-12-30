'use client';
import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const IDLE_MS = 180;     // no scroll events for this long = the row has stopped
const DRAG_START = 6;    // px the mouse must move before a click becomes a drag
const NUDGE = 0.2;       // scroll further than this share of a card and it moves on to the next
const DRIFT = 30;        // px per second the row moves by itself when nobody is using it
const REST_MS = 1500;    // wait this long after the last touch before drifting again

// A normal sideways scroller (trackpad, touch, mouse drag, arrows) that never runs out:
// it scrolls freely, then settles with whole cards in the middle.
// `copies` identical sets of cards sit in a row, and whenever it stops we jump back to
// the same card in the middle set, which looks identical.
// Left alone it drifts slowly; hovering, touching, scrolling or tabbing into it pauses that.
export default function WorkRail({ copies, children }) {
  const railRef = useRef(null);
  const moveRef = useRef(() => {});

  useEffect(() => {
    const rail = railRef.current;
    const cards = rail.firstElementChild.children;
    const perSet = cards.length / copies;
    const home = Math.floor(copies / 2) * perSet;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

    let index = home;      // first full card at rest (a fraction while drifting)
    let target = null;     // card a smooth scroll is heading for
    let glideEnd = 0;      // give up waiting for that smooth scroll after this time
    let drag = null;
    let dragged = false;   // the click that follows a drag must not open the card
    let touching = false;
    let timer;
    let width = rail.clientWidth;
    let hovering = false;
    let onScreen = false;
    let quietFrom = 0;     // no drifting before this time
    let frame;
    let lastFrame = 0;
    const carousel = rail.parentElement;
    const hold = () => { quietFrom = performance.now() + REST_MS; };

    // Averaged over the row: offsetLeft is whole pixels, card widths are not
    const step = () => (cards[cards.length - 1].offsetLeft - cards[0].offsetLeft) / (cards.length - 1);
    // Scroll position that puts card i in the first full slot (--show: how many are full)
    const posOf = i => {
      const show = Number(getComputedStyle(rail).getPropertyValue('--show')) || 1;
      const full = step() * (show - 1) + cards[0].offsetWidth;
      return cards[0].offsetLeft + i * step() - (rail.clientWidth - full) / 2;
    };
    const nearest = () => Math.round((rail.scrollLeft - posOf(0)) / step());
    const toMiddle = i => home + (((i % perSet) + perSet) % perSet);
    const jump = left => rail.scrollTo({ left, behavior: 'instant' });
    // Hop a whole number of sets back to the middle: looks the same, leaves room both ways
    const recentre = () => {
      const now = nearest();
      const shift = toMiddle(now) - now;
      if (!shift) return;
      index += shift;
      jump(rail.scrollLeft + shift * step());
    };
    const glide = i => {
      target = i;
      glideEnd = performance.now() + 1500;
      rail.scrollTo({ left: posOf(i), behavior: reduced.matches ? 'instant' : 'smooth' });
      settleSoon();
    };

    const settle = () => {
      if (drag || touching) return;
      if (rail.clientWidth !== width) return; // mid-resize: the observer below puts it right
      if (target === null) {
        recentre();
        // Free scroll has stopped: carry on to a whole card, in the direction of travel
        const at = (rail.scrollLeft - posOf(0)) / step();
        glide(at > index ? Math.ceil(at - NUDGE) : Math.floor(at + NUDGE));
        return;
      }
      if (Math.abs(rail.scrollLeft - posOf(target)) > 2 && performance.now() < glideEnd) {
        settleSoon(); // still on its way
        return;
      }
      index = toMiddle(target);
      if (index !== target) jump(posOf(index));
      target = null;
      hold();
    };
    const settleSoon = () => { clearTimeout(timer); timer = setTimeout(settle, IDLE_MS); };

    const drift = now => {
      frame = requestAnimationFrame(drift);
      const dt = Math.min(now - lastFrame, 100);
      lastFrame = now;
      if (!onScreen || hovering || touching || drag || target !== null || now < quietFrom
        || reduced.matches || carousel.querySelector(':focus-visible')) return;
      index += (DRIFT * dt) / 1000 / step();
      if (index >= home + perSet) index -= perSet;
      jump(posOf(index));
    };

    moveRef.current = dir => {
      const from = target ?? nearest();
      const base = toMiddle(from);
      if (base !== from) jump(rail.scrollLeft + (base - from) * step());
      glide(base + dir);
    };

    // Mouse drag. Touch and trackpads already scroll natively.
    const onDown = e => {
      dragged = false;
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      drag = { id: e.pointerId, x: e.clientX, left: rail.scrollLeft, lastX: e.clientX, lastT: e.timeStamp, v: 0 };
    };
    const onMove = e => {
      if (!drag || e.pointerId !== drag.id) return;
      const dx = e.clientX - drag.x;
      if (!dragged) {
        if (Math.abs(dx) < DRAG_START) return;
        dragged = true;
        target = null;
        rail.classList.add('is-dragging');
        rail.setPointerCapture(drag.id);
      }
      const dt = e.timeStamp - drag.lastT;
      if (dt > 0) drag.v = 0.7 * ((e.clientX - drag.lastX) / dt) + 0.3 * drag.v;
      drag.lastX = e.clientX;
      drag.lastT = e.timeStamp;
      jump(drag.left - dx);
    };
    const onUp = e => {
      if (!drag || e.pointerId !== drag.id) return;
      const flick = e.timeStamp - drag.lastT < 80 ? drag.v * 220 : 0;
      drag = null;
      hold();
      rail.classList.remove('is-dragging');
      if (dragged) glide(Math.round((rail.scrollLeft - flick - posOf(0)) / step()));
    };
    const onClick = e => {
      if (!dragged) return;
      dragged = false;
      e.preventDefault();
      e.stopPropagation();
    };
    const onScroll = () => {
      if (target !== null || Math.abs(rail.scrollLeft - posOf(index)) > 2) {
        hold();
        settleSoon();
      }
    };
    // Taking hold of the row cancels wherever it was heading
    const onWheel = e => {
      if (!e.deltaX && !e.shiftKey) return;
      hold();
      target = null;
      const now = nearest();
      if (now < 3 || now > cards.length - 5) recentre(); // long swipe: never reach the end
      settleSoon();
    };
    const onTouchStart = () => { touching = true; target = null; };
    const onTouchEnd = () => { touching = false; hold(); settleSoon(); };

    // Card sizes change with the window, so keep the same card in place
    const ro = new ResizeObserver(() => {
      width = rail.clientWidth;
      clearTimeout(timer);
      target = null;
      jump(posOf(index));
    });
    ro.observe(rail);
    ro.observe(rail.firstElementChild); // the gap between cards can update after the rail does
    const io = new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; });
    io.observe(rail);
    frame = requestAnimationFrame(drift);

    // On the whole carousel, so the arrows count too
    const onEnter = e => { if (e.pointerType === 'mouse') hovering = true; };
    const onLeave = () => { hovering = false; hold(); };
    carousel.addEventListener('pointerenter', onEnter);
    carousel.addEventListener('pointerleave', onLeave);

    const on = [
      ['scroll', onScroll], ['wheel', onWheel], ['pointerdown', onDown], ['pointermove', onMove],
      ['pointerup', onUp], ['pointercancel', onUp], ['touchstart', onTouchStart],
      ['touchend', onTouchEnd], ['touchcancel', onTouchEnd],
    ];
    on.forEach(([type, fn]) => rail.addEventListener(type, fn, { passive: true }));
    rail.addEventListener('click', onClick, true);

    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
      carousel.removeEventListener('pointerenter', onEnter);
      carousel.removeEventListener('pointerleave', onLeave);
      on.forEach(([type, fn]) => rail.removeEventListener(type, fn));
      rail.removeEventListener('click', onClick, true);
    };
  }, [copies]);

  return (
    <div className="work-carousel">
      {/* data-lenis-…: leave sideways trackpad swipes to the browser */}
      <div className="work-rail" ref={railRef} data-lenis-prevent-horizontal="">
        <div className="work-track" id="workTrack">{children}</div>
      </div>
      <button type="button" className="work-arrow is-prev" aria-label="Previous project" onClick={() => moveRef.current(-1)}>
        <ChevronLeft size={22} />
      </button>
      <button type="button" className="work-arrow is-next" aria-label="Next project" onClick={() => moveRef.current(1)}>
        <ChevronRight size={22} />
      </button>
    </div>
  );
}
