import './About.css';
import Reveal from './Reveal';
import Counter from './Counter';
import GlassStage from './GlassStage';
import { STEPS, STATS } from '@/lib/content';

// The Avryx mark as a clear glass tube, behind the whole section. The pictures come from
// scripts/render-logo-glass.py. Only the one for the current theme is shown, so only it loads.
function LogoGlass() {
  return (
    <div className="about-logo" aria-hidden="true">
      {['light', 'dark'].map(theme => (
        <img key={theme} className={`is-${theme}`} src={`/Images/about/logo-glass-${theme}.webp`} alt="" width="1800" height="1824" loading="lazy" decoding="async" />
      ))}
    </div>
  );
}

export default function About() {
  return (
    <section className="about" id="about">
      <LogoGlass />
      <div className="about-head">
        <Reveal className="eyebrow" index={0}>About <span>&middot;</span> Avryx</Reveal>
        <Reveal as="h2" index={1}>A small team running one connected system.</Reveal>
        <Reveal as="p" className="sub" index={2}>We&apos;re a lean studio that builds the websites, apps, automations and ad systems growing businesses usually juggle across five different vendors.</Reveal>
      </div>

      <GlassStage className="about-stage">
        <div className="about-grid">
          <Reveal as="article" className="about-story lg" index={0}>
            <h3>Why Avryx exists</h3>
            <p>Most teams lose deals in the gaps: a lead that sits unanswered, an ad report nobody trusts, a tool that doesn&apos;t talk to the next one. We started Avryx to close those gaps.</p>
            <p>Every project we take on plugs into the same pipeline. The site captures the lead, automation routes it, outbound and Meta Ads keep it filling, and you see what&apos;s working in one place.</p>
            <p>You work directly with the people building your system. No account managers, no hand-offs, no waiting a week for an answer.</p>
          </Reveal>

          <Reveal as="aside" className="about-panel lg" index={1} aria-label="Avryx at a glance">
            <div className="panel-status"><i className="pulse-dot" /> Accepting new projects</div>
            <div className="stat-grid">
              {STATS.map(s => (
                <div className="stat" key={s.label}><Counter to={s.n} /><span>{s.label}</span></div>
              ))}
            </div>
            <p className="panel-note">Built for lean, fast-moving teams.</p>
          </Reveal>
        </div>

        <div className="about-steps">
          {STEPS.map((s, i) => (
            <Reveal className="step lg" key={s.n} index={i}>
              <div className="step-num">{s.n}</div>
              <h4>{s.title}</h4>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </div>
      </GlassStage>
    </section>
  );
}
