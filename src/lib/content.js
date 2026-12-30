export const NAV = [
  ['Home', '#'],
  ['Service', '#service'],
  ['Work', '#work'],
  ['About', '#about'],
  ['Contact', '#contact'],
];

export const STRIP = ['Automation', 'Web Development', 'App Development', 'Lead Generation', 'Outbound', 'Meta Ads'];

export const REVIEWS = [
  {
    side: 'left',
    initials: 'EM',
    name: 'Elysiann Marketing.',
    text: 'We needed a website for Elysiann that actually represents our work and handles client inquiries smoothly. The Avryx team delivered exactly that—sleek design, fast loading, and seamless lead integration. Communication throughout the project was super clear.',
  },
  {
    side: 'right',
    initials: 'B',
    name: 'Manager, Bajaj.',
    text: 'Avryx delivered our app way faster than we expected. From our initial discussion to having a live product in hand, the process was smooth and hassle-free. Clean code, solid UX, and excellent execution.',
  },
];

export const SERVICES = [
  { title: 'Web Development', img: 'Web.jpg', text: 'Fast, clean websites built to convert visitors into leads, not just look good.' },
  { title: 'App Development', img: 'App.jpg', text: 'Custom web and mobile apps that fit how your team actually works.' },
  { title: 'AI Automations', img: 'AI.png', text: 'We connect your tools and automate the busywork between them, end to end.' },
  { title: 'Meta Ads', img: 'Meta.png', text: 'Facebook and Instagram campaigns built, tested, and optimized for real return.' },
  { title: 'Filming & Editing', img: 'Editing.jpg', text: 'Ad-ready, scroll-stopping edits for social, product, and brand content.' },
  { title: 'Digital Marketing & SEO', img: 'Marketing.png', text: 'Strategy across search, social, and content to keep your pipeline full.' },
  { title: 'Outbound', img: 'Outbound.png', text: 'Targeted cold outreach across email and LinkedIn that books real meetings.' },
  { title: 'AI Telecalling & Voice Agents', img: 'AI calling.png', text: 'AI voice agents that call, qualify and follow up with leads around the clock, so no enquiry goes cold.' },
  // \u2060 (word joiner) stops the title breaking at the hyphens, e.g. never "Cross- / Platform"
  { title: 'Multi-\u2060User Usability & Cross-\u2060Platform UI/UX Testing', img: 'Testing.png', text: 'Real users test your product across devices and platforms, so UI/UX issues are fixed before launch.' },
];

// Work cards. art: 'site' | 'app' | 'ads' | 'flow' | 'tower' | 'game' | 'chat' | 'test' picks the icon, colours and drawing (src/components/Work.jsx).
// text: keep to two short lines. tag: read out by screen readers.
// img: optional, replaces the drawing, e.g. '/Images/work/my-project.jpg' (put files in public/Images/work/)
// cover: optional, a tall picture that fills the whole card behind the text
// url: optional, a live site (opens in a new tab) or a page here, e.g. '/automations'. Without it the card goes to the contact section
export const WORK = [
  { name: 'Avryx Residences', tag: 'Web Development', art: 'tower', text: 'A luxury real estate website for 3BHK homes in Hyderabad.', cover: '/Images/work/residences.webp', url: 'https://3bhk.avryx.in/' },
  { name: 'MindRyze', tag: 'App Development', art: 'game', text: 'A brain games app that learns you as you play.', cover: '/Images/work/mindryze.webp', url: 'https://mindryze.app/' },
  { name: 'Automations', tag: 'WhatsApp and Instagram', art: 'chat', text: 'WhatsApp and Instagram replies on autopilot for creators.', url: '/automations' },
  { name: 'App Testing', tag: 'Usability and UI/UX testing', art: 'test', text: 'MindRyze, tested by real people on over 40 screens.', cover: '/Images/work/testing.webp', url: '/testing' },
];

export const STEPS = [
  { n: '01', title: 'Map it', text: 'We look at how leads, tools and people move today and find where deals leak.' },
  { n: '02', title: 'Wire it', text: 'We build the site, app, automations and campaigns so they run as one system.' },
  { n: '03', title: 'Scale it', text: "We watch the numbers, fix what's slow and add more of what's paying off." },
];

export const STATS = [
  { n: 9, label: 'Services under one roof' },
  { n: 4, label: 'Systems shipped' },
  { n: 1, label: 'Connected pipeline' },
];

export const FORM_SERVICES = [
  'Web Development', 'App Development', 'AI Automations', 'Meta Ads', 'Video Editing',
  'Digital Marketing & SEO', 'Outbound', 'AI Telecalling & Voice Agents', 'Multi-User Usability & Cross-Platform UI/UX Testing', 'Not sure yet',
];
