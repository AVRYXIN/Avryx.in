'use client';
import './Booking.css';
import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { CalendarDays, Check, ChevronLeft, ChevronRight, Clock } from 'lucide-react';
import { CONTACT_EMAIL } from '@/lib/config';
import { BOOKING, slotsOn } from '@/lib/booking';
import { check, sendForm } from '@/lib/sendForm';

const WEEK = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const REQUIRED = ['name', 'email', 'phone'];

const longDate = (d, timeZone) => d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone });
const clock = (d, timeZone) => d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', timeZone });

// The month as rows starting on Monday; null fills the days before the 1st
function monthDays(month) {
  const y = month.getFullYear(), m = month.getMonth();
  const lead = (new Date(y, m, 1).getDay() + 6) % 7;
  const count = new Date(y, m + 1, 0).getDate();
  return [...Array(lead).fill(null), ...Array.from({ length: count }, (_, i) => new Date(y, m, i + 1))];
}

export default function Booking() {
  // The page is prerendered, so "today" is only known in the browser
  const [now, setNow] = useState(null);
  const [month, setMonth] = useState(null);
  const [day, setDay] = useState(null);
  const [slot, setSlot] = useState(null);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: '', msg: '' });
  const [booked, setBooked] = useState(null);
  const timesRef = useRef(null);
  const formRef = useRef(null);
  const doneRef = useRef(null);

  useEffect(() => {
    const t = new Date();
    setNow(t);
    // Open on the first month that still has a free day
    for (let i = 0; i <= BOOKING.daysAhead; i++) {
      const d = new Date(t.getFullYear(), t.getMonth(), t.getDate() + i);
      if (slotsOn(d, t).length) { setMonth(new Date(d.getFullYear(), d.getMonth(), 1)); return; }
    }
    setMonth(new Date(t.getFullYear(), t.getMonth(), 1));
  }, []);

  useEffect(() => { if (booked) doneRef.current?.focus(); }, [booked]);

  const days = useMemo(
    () => (now && month ? monthDays(month).map(d => d && { d, open: slotsOn(d, now).length > 0 }) : []),
    [now, month]
  );
  const slots = day ? slotsOn(day, now) : [];
  const zone = now ? Intl.DateTimeFormat().resolvedOptions().timeZone : '';
  const abroad = now && -now.getTimezoneOffset() !== BOOKING.utcOffset;

  const canPrev = month && now && month > now;
  // Only as far as there are open days
  const canNext = useMemo(
    () => !!(now && month) && monthDays(new Date(month.getFullYear(), month.getMonth() + 1, 1)).some(d => d && slotsOn(d, now).length),
    [now, month]
  );
  const turn = n => setMonth(m => new Date(m.getFullYear(), m.getMonth() + n, 1));

  // On phones the next step is below the fold, so bring it into view
  const reveal = ref => {
    if (!window.matchMedia('(max-width: 980px)').matches) return;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    requestAnimationFrame(() => ref.current?.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' }));
  };
  const pickDay = d => { setDay(d); setSlot(null); reveal(timesRef); };
  const pickSlot = s => { setSlot(s); setErrors(e => ({ ...e, slot: '' })); reveal(formRef); };

  const validateOne = e => {
    const { name, value } = e.target;
    if (REQUIRED.includes(name)) setErrors(prev => ({ ...prev, [name]: check(name, value) }));
  };
  const revalidate = e => { if (errors[e.target.name]) validateOne(e); };

  async function onSubmit(e) {
    e.preventDefault();
    if (status.type === 'pending') return;
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    const next = { slot: slot ? '' : 'Pick a day and time first.' };
    REQUIRED.forEach(n => { next[n] = check(n, data[n]); });
    // The page may have been open for a while
    if (slot && !slotsOn(day, new Date()).some(s => s.getTime() === slot.getTime())) {
      next.slot = 'That time has just passed. Please pick another.';
      setNow(new Date());
      setSlot(null);
    }
    setErrors(next);
    setStatus({ type: '', msg: '' });
    if (next.slot) { reveal(timesRef); return; }
    const bad = REQUIRED.find(n => next[n]);
    if (bad) { form.elements[bad].focus(); return; }
    if (data._gotcha) return; // honeypot: bots fill this, people don't

    const ours = `${longDate(slot, BOOKING.zone)}, ${clock(slot, BOOKING.zone)} ${BOOKING.zoneLabel}`;
    setStatus({ type: 'pending', msg: 'Sending...' });
    try {
      await sendForm({
        name: data.name.trim(),
        email: data.email.trim(),
        phone: data.phone.trim(),
        meeting: ours,
        length: `${BOOKING.minutes} minutes`,
        visitor_time: `${longDate(slot)}, ${clock(slot)} (${zone})`,
        message: data.message.trim() || 'No note added.',
        _subject: `Meeting request: ${ours} (${data.name.trim()})`,
      });
      setStatus({ type: '', msg: '' });
      setBooked({ slot, email: data.email.trim() });
    } catch (err) {
      setStatus({ type: 'error', msg: `Something went wrong. Please email us at ${CONTACT_EMAIL}.` });
    }
  }

  if (booked) {
    return (
      <main className="book">
        <div className="book-shell book-done">
          <span className="book-tick"><Check size={30} aria-hidden="true" /></span>
          <h1 ref={doneRef} tabIndex={-1}>Your request is in.</h1>
          <p className="book-when">{longDate(booked.slot)}<br />{clock(booked.slot)}{abroad ? ' your time' : ` ${BOOKING.zoneLabel}`}</p>
          <p>We&apos;ll confirm the time and send the meeting details to <strong>{booked.email}</strong>.</p>
          <Link href="/" className="btn-primary">Back to home</Link>
        </div>
      </main>
    );
  }

  const field = (name, id, label, control) => (
    <div className={`field${errors[name] ? ' invalid' : ''}`}>
      <label htmlFor={id}>{label}</label>
      {control}
      <em className="field-error" id={`${id}Error`}>{errors[name] || ''}</em>
    </div>
  );
  const props = (name, id) => ({
    name, id, onBlur: validateOne, onChange: revalidate,
    'aria-invalid': errors[name] ? 'true' : 'false', 'aria-describedby': `${id}Error`,
  });

  return (
    <main className="book">
      <div className="book-head">
        <div className="eyebrow">Book <span>&middot;</span> Avryx</div>
        <h1>Book a meeting.</h1>
        <p>Pick a day and time that suits you. It&apos;s a {BOOKING.minutes}-minute call about what you want to build.</p>
      </div>

      <div className="book-shell">
        <section className="book-cal" aria-labelledby="bookMonth">
          <div className="cal-top">
            <h2 id="bookMonth" aria-live="polite">{month ? month.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' }) : 'Loading dates'}</h2>
            <button type="button" aria-label="Previous month" disabled={!canPrev} onClick={() => turn(-1)}><ChevronLeft size={20} /></button>
            <button type="button" aria-label="Next month" disabled={!canNext} onClick={() => turn(1)}><ChevronRight size={20} /></button>
          </div>
          <div className="cal-grid cal-week" aria-hidden="true">{WEEK.map(w => <span key={w}>{w}</span>)}</div>
          <div className="cal-grid cal-days">
            {days.map((c, i) => c ? (
              <button
                key={c.d.getTime()}
                type="button"
                disabled={!c.open}
                aria-label={longDate(c.d)}
                aria-pressed={day?.getTime() === c.d.getTime()}
                className={c.d.toDateString() === now.toDateString() ? 'is-today' : undefined}
                onClick={() => pickDay(c.d)}
              >{c.d.getDate()}</button>
            ) : <span key={`e${i}`} />)}
          </div>
        </section>

        <section className="book-times" ref={timesRef} aria-labelledby="bookTimes">
          <h2 id="bookTimes">{day ? day.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }) : 'Times'}</h2>
          {day ? (
            <>
              <p className="book-zone">{abroad ? `Your time (${zone.replace(/_/g, ' ')})` : `India time (${BOOKING.zoneLabel})`}</p>
              <div className="time-list">
                {slots.map(s => (
                  <button key={s.getTime()} type="button" aria-pressed={slot?.getTime() === s.getTime()} onClick={() => pickSlot(s)}>{clock(s)}</button>
                ))}
              </div>
            </>
          ) : <p className="book-zone">Choose a day to see the open times.</p>}
        </section>

        <form className="book-form" ref={formRef} noValidate onSubmit={onSubmit}>
          <h2>Your details</h2>
          <div className={`book-pick${slot ? ' is-set' : ''}`} aria-live="polite">
            {slot ? (
              <>
                <span><CalendarDays size={18} aria-hidden="true" /> {longDate(slot)}</span>
                <span><Clock size={18} aria-hidden="true" /> {clock(slot)}, {BOOKING.minutes} minutes</span>
              </>
            ) : <span className={errors.slot ? 'is-error' : undefined}><CalendarDays size={18} aria-hidden="true" /> {errors.slot || 'No time picked yet'}</span>}
          </div>
          {field('name', 'bName', 'Your name', <input type="text" autoComplete="name" placeholder="Jane Doe" {...props('name', 'bName')} />)}
          {field('email', 'bEmail', 'Email', <input type="email" autoComplete="email" placeholder="you@company.com" {...props('email', 'bEmail')} />)}
          {field('phone', 'bPhone', 'Phone number', <input type="tel" autoComplete="tel" placeholder="+91 98765 43210" {...props('phone', 'bPhone')} />)}
          {field('message', 'bNote', 'What’s it about? (optional)', <textarea rows={3} placeholder="A line or two helps us prepare" {...props('message', 'bNote')} />)}
          <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px', opacity: 0 }} />
          <button type="submit" className="btn-primary" disabled={status.type === 'pending'}>{status.type === 'pending' ? 'Sending...' : 'Book meeting'}</button>
          <p className={`form-status${status.type === 'error' ? ' error' : ''}`} role="status" aria-live="polite">{status.msg}</p>
        </form>
      </div>
    </main>
  );
}
