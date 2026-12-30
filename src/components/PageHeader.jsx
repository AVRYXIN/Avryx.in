import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

// Header for the pages outside the homepage: logo, theme switch and a way back
export default function PageHeader() {
  return (
    <header className="topbar page-topbar">
      <Link href="/" className="brand" aria-label="Avryx home">
        <img src="/Images/logo-small.png" alt="" />
        <span className="brand-name">Avryx</span>
      </Link>
      <div className="nav-actions">
        <ThemeToggle />
        <Link href="/" className="connect-btn"><ArrowLeft size={16} aria-hidden="true" /> Back to home</Link>
      </div>
    </header>
  );
}
