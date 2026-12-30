import '@fontsource-variable/geist';
import 'lenis/dist/lenis.css';
import './globals.css';
import './soft.css';
import './polish.css';
import './responsive.css';
import './glass.css';
import './theme.css';
import './buttons.css';
import SmoothScroll from '@/components/SmoothScroll';
import { SITE_URL } from '@/lib/config';
import { themeScript } from '@/lib/theme';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Avryx — Automation & Growth Systems',
  description:
    'Avryx builds connected growth systems for lean, fast-moving teams: automation, web and app development, lead generation, outbound and Meta Ads.',
  openGraph: { type: 'website', siteName: 'Avryx', locale: 'en_IN' },
  twitter: { card: 'summary_large_image' },
};

export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#EAF0F8' };

// Runs before first paint: marks JS as available (scroll-reveal effects only hide content when JS runs)
// and applies the saved or device theme.
const earlyScript = `document.documentElement.classList.add('js');${themeScript}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: earlyScript }} />
      </head>
      <body className="revealed" suppressHydrationWarning>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
