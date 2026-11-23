import './HeroGlow.css';
import { DiagramFlowHorizontal, Bot, Database, AppWindow, Rocket, CircleFadingPlay } from 'lucide-react';

// Edit this list to change the glowing badges.
// tone: coral | blue | gold   Icon: any icon from https://lucide.dev/icons
const GLOW = [
  { label: 'Automation', tone: 'coral', Icon: DiagramFlowHorizontal },
  { label: 'AI Agents',  tone: 'blue',  Icon: Bot },
  { label: 'RAG',        tone: 'gold',  Icon: Database },
  { label: 'Web & Apps', tone: 'coral', Icon: AppWindow },
  { label: 'Lead Gen',   tone: 'blue',  Icon: Rocket },
  { label: 'Meta Ads',   tone: 'gold',  Icon: CircleFadingPlay},
];

export default function Hero() {
  return (
    <main className="hero">
      <div className="eyebrow">Automation <span>&middot;</span> Web &amp; App <span>&middot;</span> Growth Systems</div>

      <h1 className="wordmark">AVRYX<span className="accent-dot">.</span></h1>

      <div className="taglines">
        <p className="lead"><span>Focus on the big picture. We&apos;ll wire the rest.</span></p>
        <p className="sub">Automation, web &amp; app development, lead generation, outbound and Meta Ads — engineered into one connected growth system for lean, fast-moving teams.</p>
      </div>

      <div className="hero-cta">
        <a href="#contact" className="btn-primary">Start a project</a>
        <a href="#work" className="btn-secondary">Our work</a>
      </div>

      <ul className="hero-glow" aria-label="What we build">
        {GLOW.map((g, i) => (
          <li key={g.label} className="glow-badge" data-tone={g.tone} style={{ '--d': i }}>
            <span className="gb-orb">
              <g.Icon size={32} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <span className="gb-label">{g.label}</span>
          </li>
        ))}
      </ul>
    </main>
  );
}
