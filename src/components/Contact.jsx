'use client';
import { useState } from 'react';
import Reveal from './Reveal';
import { FORMSPREE_ENDPOINT, CONTACT_EMAIL } from '@/lib/config';
import { FORM_SERVICES } from '@/lib/content';

const Icon = ({ children }) => (
  <span className="ci-icon">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{children}</svg>
  </span>
);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function check(name, value) {
  const v = (value || '').trim();
  if (!v) return 'This field is required.';
  if (name === 'email' && !EMAIL_RE.test(v)) return 'Enter a valid email address.';
  return '';
}

export default function Contact() {
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: '', msg: '' });
  const [sending, setSending] = useState(false);

  const validateOne = e => {
    const { name, value } = e.target;
    setErrors(prev => ({ ...prev, [name]: check(name, value) }));
  };
  const revalidateIfInvalid = e => {
    if (errors[e.target.name]) validateOne(e);
  };

  async function onSubmit(e) {
    e.preventDefault();
    setStatus({ type: '', msg: '' });
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    const names = ['name', 'email', 'service', 'message'];
    const next = {};
    names.forEach(n => { next[n] = check(n, data[n]); });
    setErrors(next);
    const firstBad = names.find(n => next[n]);
    if (firstBad) { form.elements[firstBad].focus(); return; }

    if (data._gotcha) return; // honeypot: bots fill this, people don't

    setSending(true);
    setStatus({ type: 'pending', msg: 'Sending...' });
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: data.name.trim(),
          email: data.email.trim(),
          service: data.service,
          message: data.message.trim(),
          _subject: `New project enquiry: ${data.service} (${data.name.trim()})`,
        }),
      });
      if (!res.ok) throw new Error('Request failed');
      setStatus({ type: 'ok', msg: 'Thanks! Your message is in. We’ll reply soon.' });
      form.reset();
      setErrors({});
    } catch (err) {
      setStatus({ type: 'error', msg: `Something went wrong. Please email us at ${CONTACT_EMAIL}.` });
    } finally {
      setSending(false);
    }
  }

  const field = (name, id, label, control) => (
    <div className={`field${errors[name] ? ' invalid' : ''}`}>
      <label htmlFor={id}>{label}</label>
      {control}
      <em className="field-error" data-for={id}>{errors[name] || ''}</em>
    </div>
  );
  const common = id => ({ id, onBlur: validateOne, onInput: revalidateIfInvalid, onChange: revalidateIfInvalid });
  const invalid = name => (errors[name] ? 'true' : 'false');

  return (
    <section className="contact" id="contact">
      <div className="contact-shell">
        <div className="contact-info">
          <Reveal className="eyebrow" index={0}>Contact <span>&middot;</span> Avryx</Reveal>
          <Reveal as="h2" index={1}>Tell us what to wire up.</Reveal>
          <Reveal as="p" className="sub" index={2}>Share a few details and we&apos;ll reply with next steps and a plan for your pipeline.</Reveal>

          <Reveal as="ul" className="contact-list" index={3}>
            <li>
              <Icon><rect x="3" y="5" width="18" height="14" rx="3" /><path d="M3 7l9 6 9-6" /></Icon>
              <div><small>Email</small><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></div>
            </li>
            <li>
              <Icon><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></Icon>
              <div><small>Reply time</small><span>Usually within one working day</span></div>
            </li>
            <li>
              <Icon><path d="M4 6h16M4 12h10M4 18h14" /></Icon>
              <div><small>Best for</small><span>Automation, web &amp; app builds, ads and outbound</span></div>
            </li>
          </Reveal>
        </div>

        <Reveal as="form" className="contact-form" index={1} id="contactForm" noValidate onSubmit={onSubmit}>
          {field('name', 'cName', 'Your name',
            <input name="name" type="text" autoComplete="name" placeholder="Jane Doe" aria-invalid={invalid('name')} {...common('cName')} />)}
          {field('email', 'cEmail', 'Email',
            <input name="email" type="email" autoComplete="email" placeholder="you@company.com" aria-invalid={invalid('email')} {...common('cEmail')} />)}
          {field('service', 'cService', 'What do you need?',
            <select name="service" defaultValue="" aria-invalid={invalid('service')} {...common('cService')}>
              <option value="" disabled>Choose a service</option>
              {FORM_SERVICES.map(s => <option key={s}>{s}</option>)}
            </select>)}
          {field('message', 'cMessage', 'Project details',
            <textarea name="message" rows={5} placeholder="What are you building, and what's slowing you down today?" aria-invalid={invalid('message')} {...common('cMessage')} />)}

          <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px', opacity: 0 }} />

          <button type="submit" className="btn-primary" disabled={sending}>
            {sending ? 'Sending...' : 'Send message'}
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M17 7H7M17 7V17" /></svg>
          </button>
          <p className={`form-status${status.type === 'ok' ? ' ok' : status.type === 'error' ? ' error' : ''}`} id="formStatus" role="status" aria-live="polite">{status.msg}</p>
        </Reveal>
      </div>
    </section>
  );
}
