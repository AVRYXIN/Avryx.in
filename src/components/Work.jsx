import './Work.css';
import Link from 'next/link';
import { ClipboardCheck, Bot, Brain, Building2, ChevronRight, Globe, Home, Megaphone, Smartphone, Ticket, User, Workflow } from 'lucide-react';
import Reveal from './Reveal';
import WorkRail from './WorkRail';
import { WORK } from '@/lib/content';

// The set of cards is repeated so you can keep scrolling either way (see WorkRail.jsx).
// Only the middle set is real to screen readers and the keyboard. Keep this odd.
const COPIES = 5;
const MIDDLE = Math.floor(COPIES / 2);

/* ---- Artwork: one drawing per `art` value in WORK (src/lib/content.js) ---- */

// Website: a glowing globe over a starfield, with the build stages underneath
function SiteArt() {
  return (
    <>
      <span className="wk-stars" />
      <svg className="wk-line wk-globe" viewBox="0 0 360 330" preserveAspectRatio="xMidYMin slice">
        <circle cx="180" cy="188" r="164" strokeWidth="2.5" />
        <g opacity=".5">
          <ellipse cx="180" cy="188" rx="112" ry="164" />
          <ellipse cx="180" cy="188" rx="48" ry="164" />
          <path d="M44 96C120 128 240 128 316 96M16 188H344M44 280C120 248 240 248 316 280" />
        </g>
      </svg>
      <div className="wk-stages">
        <svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" strokeDasharray="5 5.47" /></svg>
        <svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" /></svg>
        <svg viewBox="0 0 48 48" className="is-half"><circle cx="24" cy="24" r="20" /><path d="M24 13a11 11 0 0 1 0 22Z" /></svg>
        <svg viewBox="0 0 48 48" className="is-done"><circle cx="24" cy="24" r="21" /><path d="M15.5 25l6 6L33 18" /></svg>
      </div>
    </>
  );
}

// App: a monochrome cover with a mirror ball, above an app tab bar
function AppArt() {
  return (
    <div className="wk-screen">
      <svg className="wk-cover" viewBox="0 0 212 204" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="wk-wall" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#F4F4F2" /><stop offset="1" stopColor="#B9BBB9" />
          </linearGradient>
          <radialGradient id="wk-ball" cx=".34" cy=".28" r=".8">
            <stop stopColor="#FFFFFF" /><stop offset=".35" stopColor="#8D9190" /><stop offset="1" stopColor="#121514" />
          </radialGradient>
        </defs>
        <path fill="url(#wk-wall)" d="M0 0H212V204H0Z" />
        <path fill="#fff" opacity=".5" d="M106 98L0 26V66ZM106 98L212 8V44ZM106 98L20 204H64ZM106 98L160 204H200Z" />
        <path stroke="#2A2D2C" strokeWidth="1.5" d="M106 0V42" />
        <circle cx="106" cy="100" r="58" fill="url(#wk-ball)" />
        <g fill="none" stroke="#0E1110" strokeOpacity=".45">
          <ellipse cx="106" cy="100" rx="42" ry="58" /><ellipse cx="106" cy="100" rx="22" ry="58" />
          <path d="M106 42V158M48 100H164M52 80H160M52 120H160M63 61H149M63 139H149" />
        </g>
      </svg>
      <div className="wk-tabs">
        <Home size={24} />
        <span><Ticket size={22} /></span>
        <User size={24} />
      </div>
    </div>
  );
}

// Ads: rows of formats and audiences running off the card. [text, bright?]
const AD_ROWS = [
  [['Carousel ads', 1], ['Collection', 0]],
  [['Lookalikes', 0], ['Story placements', 1]],
  [['Reels creative', 1], ['Retargeting', 0]],
  [['Catalogue', 0], ['Creative testing', 1]],
  [['Shop the drop', 1], ['Instagram feed', 1]],
  [['Broad reach', 0], ['Warm audiences', 1]],
  [['Lead forms', 0], ['Conversion ads', 1]],
];
function AdsArt() {
  return (
    <div className="wk-words">
      {AD_ROWS.map((row, i) => (
        <p key={i}>{row.map(([text, bright]) => <span key={text} className={bright ? 'is-bright' : undefined}>{text}</span>)}</p>
      ))}
    </div>
  );
}

// Automation: one glowing path through the pipeline, with a step menu on top
function FlowArt() {
  return (
    <>
      <svg className="wk-line wk-pipe" viewBox="0 0 360 330" preserveAspectRatio="xMidYMin slice">
        <defs>
          <linearGradient id="wk-flow" gradientUnits="userSpaceOnUse" x1="50" y1="260" x2="310" y2="60">
            <stop stopColor="#2A1FE0" /><stop offset=".45" stopColor="#FF4166" /><stop offset="1" stopColor="#C08A86" />
          </linearGradient>
        </defs>
        <g stroke="url(#wk-flow)" strokeWidth="4">
          <rect x="126" y="28" width="108" height="60" rx="30" />
          <rect x="36" y="136" width="108" height="60" rx="30" />
          <rect x="216" y="136" width="108" height="60" rx="30" />
          <rect x="66" y="244" width="108" height="60" rx="30" />
          <path d="M180 88V94C180 112 168 112 150 112H120C100 112 90 116 90 136M180 94C180 112 192 112 210 112H240C260 112 270 116 270 136M90 196C90 226 120 214 120 244M270 196C270 274 230 274 174 274" />
        </g>
      </svg>
      <ul className="wk-menu">
        <li>New lead</li><li>Qualify</li><li>Follow up</li><li>Book a call</li>
      </ul>
    </>
  );
}

// Chat automation: a robot arm dropping replies into a phone
function ChatArt() {
  return (
    <svg className="wk-robot" viewBox="0 0 360 330" preserveAspectRatio="xMidYMax slice">
      <defs>
        <linearGradient id="wk-arm" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#FFE45C" /><stop offset="1" stopColor="#E9AE0B" /></linearGradient>
        <radialGradient id="wk-joint" cx=".35" cy=".3" r=".8"><stop stopColor="#F4F6FF" /><stop offset=".45" stopColor="#8D93B5" /><stop offset="1" stopColor="#2B2F52" /></radialGradient>
        <linearGradient id="wk-insta" x1="0" y1="1" x2="1" y2="0"><stop stopColor="#F9A03F" /><stop offset=".5" stopColor="#DE3A7E" /><stop offset="1" stopColor="#7E3FD0" /></linearGradient>
      </defs>
      <ellipse cx="84" cy="322" rx="78" ry="12" fill="#23265C" opacity=".35" />
      {/* phone */}
      <g transform="rotate(5 258 190)">
        <rect x="178" y="26" width="158" height="340" rx="28" fill="#20234A" />
        <rect x="185" y="33" width="144" height="340" rx="22" fill="#F3F5FF" />
        <rect x="234" y="42" width="46" height="9" rx="4.5" fill="#20234A" />
        <rect x="197" y="68" width="84" height="28" rx="14" fill="#D5DAF3" />
        <rect x="209" y="79" width="58" height="6" rx="3" fill="#8A91BC" />
        <rect x="223" y="106" width="94" height="42" rx="16" fill="#27B36A" />
        <path d="M236 121H303M236 133H283" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
        <rect x="197" y="158" width="70" height="28" rx="14" fill="#D5DAF3" />
        <rect x="209" y="169" width="44" height="6" rx="3" fill="#8A91BC" />
        <rect x="215" y="254" width="102" height="42" rx="16" fill="url(#wk-insta)" />
        <path d="M228 269H303M228 281H270" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
      </g>
      {/* arm */}
      <path d="M38 330L48 286Q50 276 60 276H104Q114 276 116 286L126 330Z" fill="url(#wk-arm)" />
      <g fill="none" strokeLinecap="round">
        <path d="M82 278L56 164" stroke="#E9AE0B" strokeWidth="42" />
        <path d="M76 274L51 166" stroke="#FFE45C" strokeWidth="18" />
        <path d="M56 160L142 104" stroke="#E9AE0B" strokeWidth="36" />
        <path d="M54 154L138 99" stroke="#FFE45C" strokeWidth="14" />
        <path d="M150 108L178 158" stroke="#8D93B5" strokeWidth="22" />
        <path d="M146 110L172 156" stroke="#E6E9FA" strokeWidth="7" />
      </g>
      <circle cx="82" cy="278" r="25" fill="url(#wk-joint)" /><circle cx="82" cy="278" r="10" fill="#20234A" />
      <circle cx="56" cy="160" r="27" fill="url(#wk-joint)" /><circle cx="56" cy="160" r="11" fill="#20234A" />
      <circle cx="146" cy="102" r="21" fill="url(#wk-joint)" /><circle cx="146" cy="102" r="8" fill="#20234A" />
      {/* gripper, holding the next reply */}
      <g transform="rotate(-8 200 208)">
        <rect x="150" y="190" width="104" height="46" rx="18" fill="#fff" />
        <path d="M168 236L164 252L186 236Z" fill="#fff" />
        <circle cx="180" cy="213" r="6" fill="#5C63C9" /><circle cx="202" cy="213" r="6" fill="#5C63C9" /><circle cx="224" cy="213" r="6" fill="#5C63C9" />
      </g>
      <path d="M160 168Q146 184 160 202M196 158Q216 166 212 188M160 168L196 158" fill="none" stroke="#20234A" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const ART = {
  site: [Globe, SiteArt],
  app: [Smartphone, AppArt],
  ads: [Megaphone, AdsArt],
  flow: [Workflow, FlowArt],
  // These use the card's `cover` picture instead of a drawing
  tower: [Building2, () => null],
  game: [Brain, () => null],
  test: [ClipboardCheck, () => null],
  chat: [Bot, ChatArt],
};

function Card({ w, hidden }) {
  const [Icon, Art] = ART[w.art];
  const away = w.url?.startsWith('http'); // another site: new tab
  const Tag = w.url && !away ? Link : 'a';
  return (
    <Tag
      className={`wk-card wk-${w.art}`}
      href={w.url || '#contact'}
      {...(away && { target: '_blank', rel: 'noopener' })}
      draggable={false}
      aria-label={`${w.name} (${w.tag}): ${w.text}${away ? ' Opens in a new tab.' : ''}`}
      aria-hidden={hidden ? 'true' : undefined}
      tabIndex={hidden ? -1 : undefined}
    >
      {w.cover && <img className="wk-bg" src={w.cover} alt="" loading="lazy" draggable={false} />}
      <span className="wk-top">
        <span className="wk-icon"><Icon size={24} /></span>
        <span className="wk-name">{w.name}</span>
        <span className="wk-go"><ChevronRight size={18} /></span>
      </span>
      <span className="wk-text">{w.text}</span>
      <div className="wk-art" aria-hidden="true">
        {w.img ? <img src={w.img} alt="" loading="lazy" draggable={false} /> : <Art />}
      </div>
    </Tag>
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

      <WorkRail copies={COPIES}>
        {Array.from({ length: COPIES }, (_, c) =>
          WORK.map(w => <Card key={`${w.name}-${c}`} w={w} hidden={c !== MIDDLE} />)
        )}
      </WorkRail>
    </section>
  );
}
