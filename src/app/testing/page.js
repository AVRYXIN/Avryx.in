import '../automations/automations.css'; // same panels and cards as the Automations page
import './testing.css';
import Link from 'next/link';
import { ArrowUpRight, CalendarDays, MonitorSmartphone, UsersRound } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'App testing for MindRyze — Avryx',
  description: 'How Avryx tested the MindRyze brain games app: multi-user usability and cross-platform UI/UX testing across more than 40 screens.',
  alternates: { canonical: '/testing' },
};

// [picture in public/Images/testing, name of the game]
const SCREENS = [
  ['poporder', 'Pop Order'], ['fliprecall', 'Flip & Recall'], ['dots', 'Connect the Dots'], ['echoback', 'Echo Back'],
  ['blast', 'Blast Blocks'], ['memory', 'Memory Sequence'], ['hexafit', 'Hexa Fit'], ['keeneye', 'Keen Eye'],
  ['math', 'Math Sprint'], ['patternforge', 'Pattern Forge'], ['attention', 'Reflex Slider'], ['snapcheck', 'Snap Check'],
  ['puzzle', 'Word & Number Puzzles'], ['stroop', 'Color Rush'],
];
const src = name => `/Images/testing/${name}.webp`;

const FACTS = [
  ['40+', 'different screens checked'],
  ['2', 'kinds of testing, side by side'],
  ['Real', 'people, and plenty of them'],
];

export default function TestingPage() {
  return (
    <>
      <div className="aurora" aria-hidden="true"><i /><i /><i /></div>
      <div className="page auto-page">
        <PageHeader />
        <main className="auto test">
          <div className="auto-head">
            <div className="test-brand"><img src="/Images/testing/mindryze-logo.png" alt="" width="44" height="44" /> MindRyze</div>
            <h1>Tested by real people, on over 40 screens.</h1>
            <p>MindRyze is a brain games app. We ran Multi-User Usability and Cross-Platform UI/UX Testing on it, with a wide mix of people, so it works for everyone.</p>
          </div>

          <div className="test-wall" role="group" aria-label="Some of the MindRyze screens">
            <div className="test-track">
              {[0, 1].map(copy => SCREENS.map(([file, name]) => (
                <img key={`${file}${copy}`} src={src(file)} alt={copy ? '' : `${name} game screen`} width="400" height="866" loading="lazy" />
              )))}
            </div>
          </div>

          <dl className="test-facts">
            {FACTS.map(([big, text]) => <div key={text}><dt>{text}</dt><dd>{big}</dd></div>)}
          </dl>

          <section className="auto-panel is-people" aria-labelledby="people">
            <div className="auto-copy">
              <span className="auto-icon"><UsersRound size={26} aria-hidden="true" /></span>
              <h2 id="people">Multi-user usability</h2>
              <p>We put the app in many different hands and watched how each person got on with it.</p>
              <ul>
                <li>Can they start a game without any help?</li>
                <li>Do the rules make sense the first time?</li>
                <li>Where do they pause, or tap the wrong thing?</li>
              </ul>
            </div>
            <div className="test-taps" aria-hidden="true">
              <img src={src('memory')} alt="" width="400" height="866" loading="lazy" />
              {['Person 1', 'Person 2', 'Person 3', 'Person 4'].map(p => <span key={p}>{p}</span>)}
            </div>
          </section>

          <section className="auto-panel is-instagram is-devices" aria-labelledby="devices">
            <div className="auto-copy">
              <span className="auto-icon"><MonitorSmartphone size={26} aria-hidden="true" /></span>
              <h2 id="devices"><span className="nobr">Cross-platform</span> UI/UX</h2>
              <p>The same game has to look right and feel right wherever it is opened.</p>
              <ul>
                <li>Layouts that fit small and large screens</li>
                <li>Text that is easy to read, buttons that are easy to tap</li>
                <li>The same look and behaviour on every platform</li>
              </ul>
            </div>
            <div className="test-devices" aria-hidden="true">
              {['laptop', 'tablet', 'phone'].map(d => (
                <span key={d} className={`is-${d}`} style={{ '--shot': `url(${src('patternforge')})` }}><img src={src('patternforge')} alt="" width="400" height="866" loading="lazy" /></span>
              ))}
            </div>
          </section>

          <div className="auto-cta">
            <h2>Want your app tested like this?</h2>
            <p>We&apos;ll put it in front of real people and show you what to fix before your users find it.</p>
            <div className="test-actions">
              <Link href="/book" className="btn-primary"><CalendarDays size={18} aria-hidden="true" /> Book a meeting</Link>
              <a href="https://mindryze.app/" target="_blank" rel="noopener" className="btn-secondary">See MindRyze <ArrowUpRight size={18} aria-hidden="true" /></a>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}
