import './automations.css';
import Link from 'next/link';
import { CalendarDays, Camera, MessageCircle, Sparkles, UserRound } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'WhatsApp & Instagram automations — Avryx',
  description: 'Avryx has built WhatsApp and Instagram automations for individuals and influencers, so messages get answered without the busywork.',
  alternates: { canonical: '/automations' },
};

// Edit the wording here. chat: [who, text], where who is 'them' (a visitor) or 'auto' (the automation)
const CHANNELS = [
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    Icon: MessageCircle,
    text: 'Every enquiry gets an answer straight away, even when nobody is at the phone.',
    points: ['Instant replies to common questions', 'Details collected and saved for you', 'Reminders and follow-ups sent on time'],
    chat: [['them', 'Hi, are you free this Saturday?'], ['auto', 'Hi! Yes, two slots are open: 11 AM or 4 PM. Which suits you?'], ['them', '4 PM please'], ['auto', 'Done. I’ll send a reminder on the day.']],
  },
  {
    id: 'instagram',
    name: 'Instagram',
    Icon: Camera,
    text: 'Comments and DMs turn into conversations, without scrolling through hundreds of them.',
    points: ['A DM sent when someone comments a keyword', 'Story replies and DMs answered', 'Brand enquiries sorted from fan messages'],
    chat: [['them', 'Commented “GUIDE” on your reel'], ['auto', 'Thanks for watching! Here’s the guide you asked for.'], ['them', 'Love it, do you do collabs?'], ['auto', 'I do! Share your brand and budget and I’ll get back to you.']],
  },
];

const PEOPLE = [
  { Icon: UserRound, title: 'Individuals', text: 'People running things on their own, who needed enquiries, bookings and follow-ups handled without hiring someone.' },
  { Icon: Sparkles, title: 'Influencers', text: 'Creators whose comments and DMs grew faster than they could reply, and who didn’t want to miss fans or brand deals.' },
];

export default function AutomationsPage() {
  return (
    <>
      <div className="aurora" aria-hidden="true"><i /><i /><i /></div>
      <div className="page auto-page">
        <PageHeader />
        <main className="auto">
          <div className="auto-head">
            <div className="eyebrow">Automations <span>&middot;</span> Avryx</div>
            <h1>Messages that answer themselves.</h1>
            <p>We&apos;ve built WhatsApp and Instagram automations for individuals and influencers, so every message gets a reply while they get on with their day.</p>
          </div>

          {CHANNELS.map(({ id, name, Icon, text, points, chat }) => (
            <section className={`auto-panel is-${id}`} key={id} aria-labelledby={id}>
              <div className="auto-copy">
                <span className="auto-icon"><Icon size={26} aria-hidden="true" /></span>
                <h2 id={id}>{name}</h2>
                <p>{text}</p>
                <ul>{points.map(p => <li key={p}>{p}</li>)}</ul>
              </div>
              <figure className="auto-chat">
                <figcaption>Example {name} chat</figcaption>
                {chat.map(([who, line]) => (
                  <p key={line} className={`is-${who}`}><span className="sr">{who === 'auto' ? 'Automatic reply: ' : 'Visitor: '}</span>{line}</p>
                ))}
              </figure>
            </section>
          ))}

          <h2 className="auto-title">Who we&apos;ve built them for</h2>
          <div className="auto-people">
            {PEOPLE.map(({ Icon, title, text }) => (
              <article key={title}>
                <span className="auto-icon"><Icon size={24} aria-hidden="true" /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>

          <div className="auto-cta">
            <h2>Want one for your inbox?</h2>
            <p>Tell us which messages take up your day and we&apos;ll show you what can be automated.</p>
            <Link href="/book" className="btn-primary"><CalendarDays size={18} aria-hidden="true" /> Book a meeting</Link>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}
