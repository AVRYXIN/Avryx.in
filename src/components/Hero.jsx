import './HeroGlow.css';
import Link from 'next/link';
import { DiagramFlowHorizontal, Bot, Database, AppWindow, Rocket, CircleFadingPlay, CalendarDays } from 'lucide-react';

// Edit this list to change the glowing badges.
// tone: blue | lavender | aqua   Icon: any icon from https://lucide.dev/icons
const GLOW = [
  { label: 'Automation', tone: 'blue', Icon: DiagramFlowHorizontal },
  { label: 'AI Agents',  tone: 'lavender',  Icon: Bot },
  { label: 'RAG',        tone: 'aqua',  Icon: Database },
  { label: 'Web & Apps', tone: 'blue', Icon: AppWindow },
  { label: 'Lead Gen',   tone: 'lavender',  Icon: Rocket },
  { label: 'Meta Ads',   tone: 'aqua',  Icon: CircleFadingPlay},
];

export default function Hero() {
  return (
    <main className="hero">
      <div className="eyebrow">Automation <span>&middot;</span> Web &amp; App <span>&middot;</span> Growth Systems</div>

      <h1 className="wordmark">AVRYX<span className="accent-dot" aria-hidden="true" /></h1>

      <p className="hero-sub">Automation, web &amp; app development, lead generation, outbound and Meta Ads — engineered into one connected growth system for lean, fast-moving teams.</p>

      <div className="taglines">
        <p className="lead"><span>Focus on the big picture.<br /> We&apos;ll wire the rest.</span></p>
      </div>

      <div className="hero-cta">
        <Link href="/book" className="btn-primary"><CalendarDays size={18} aria-hidden="true" /> Book a meeting</Link>
      </div>

      <ul className="hero-glow" aria-label="What we build">
        {GLOW.map((g, i) => (
          <li key={g.label} className="glow-badge" data-tone={g.tone} style={{ '--d': i }} aria-label={g.label}>
            <span className="gb-orb">
              <g.Icon size={32} strokeWidth={1.8} aria-hidden="true" />
            </span>
          </li>
        ))}
      </ul>
    </main>
  );
}
