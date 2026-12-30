import { FORMSPREE_ENDPOINT } from './config';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Error text for one field, or '' when it is fine
export function check(name, value) {
  const v = (value || '').trim();
  if (!v) return 'This field is required.';
  if (name === 'email' && !EMAIL_RE.test(v)) return 'Enter a valid email address.';
  if (name === 'phone') {
    const digits = v.replace(/\D/g, '').length;
    if (!/^[+\d\s().-]+$/.test(v) || digits < 7 || digits > 15) return 'Enter a valid phone number.';
  }
  return '';
}

// The contact form and the booking page both send through here, so they reach the same inbox
export async function sendForm(fields) {
  const res = await fetch(FORMSPREE_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(fields),
  });
  if (!res.ok) throw new Error('Request failed');
}
