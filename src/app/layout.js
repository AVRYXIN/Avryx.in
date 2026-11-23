import '@fontsource-variable/bricolage-grotesque';
import '@fontsource-variable/manrope';
import 'lenis/dist/lenis.css';
import './globals.css';
import './soft.css';
import SmoothScroll from '@/components/SmoothScroll';

export const metadata = {
  title: 'Avryx — Automation & Growth Systems',
  description:
    'Avryx builds connected growth systems for lean, fast-moving teams: automation, web and app development, lead generation, outbound and Meta Ads.',
  icons: { icon: '/Images/logo.png' },
};

export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#FAF3E3' };

// Runs before first paint: marks JS as available and skips the intro for returning visitors.
const earlyScript = `(function(){var d=document.documentElement;d.classList.add('js');try{if(sessionStorage.getItem('avryx-intro')==='1')d.classList.add('intro-seen')}catch(e){}})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: earlyScript }} />
      </head>
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
