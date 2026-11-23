import { CONTACT_EMAIL } from '@/lib/config';

export default function Footer() {
  return <footer className="mini-footer">&copy; {new Date().getFullYear()} Avryx &mdash; {CONTACT_EMAIL}</footer>;
}
