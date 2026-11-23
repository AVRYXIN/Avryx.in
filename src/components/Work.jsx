import Reveal from './Reveal';
import { WORK } from '@/lib/content';

const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 17L17 7M17 7H7M17 7V17" />
  </svg>
);

function Card({ w, hidden }) {
  return (
    <a className="work-card" href="#contact" aria-hidden={hidden ? 'true' : undefined} tabIndex={hidden ? -1 : undefined}>
      <div className="work-banner ph"><span>{w.name}</span><div className="work-tag">{w.tag}</div></div>
      <div className="work-body"><p>{w.text}</p></div>
      <div className="work-chat">
        <div className="bubble client">{w.client}<small>{w.name}</small></div>
        <div className="bubble us">{w.us}<small>Avryx</small></div>
      </div>
      <div className="work-foot">
        <div className="avatar">{w.initials}</div>
        <div className="who"><b>Client Name</b><span>{w.role}</span></div>
        <div className="arrow"><Arrow /></div>
      </div>
    </a>
  );
}

export default function Work() {
  return (
    <section className="work" id="work">
      <div className="work-head">
        <Reveal className="eyebrow" index={0}>Our <span>&middot;</span> Work</Reveal>
        <Reveal as="h2" index={1}>Systems we&apos;ve shipped.</Reveal>
        <Reveal as="p" className="work-sub" index={2}>Sites, apps and automations built for teams that needed the pipeline working yesterday.</Reveal>
      </div>

      <div className="work-rail">
        {/* Cards are listed twice so the -50% CSS scroll loop is seamless. */}
        <div className="work-track" id="workTrack">
          {WORK.map(w => <Card key={w.name} w={w} />)}
          {WORK.map(w => <Card key={`${w.name}-copy`} w={w} hidden />)}
        </div>
      </div>
    </section>
  );
}
