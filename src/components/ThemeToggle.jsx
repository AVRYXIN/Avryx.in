'use client';
import { useEffect, useSyncExternalStore } from 'react';
import { Moon, Sun } from 'lucide-react';
import { THEME_COLORS, getTheme, onThemeChange, setTheme } from '@/lib/theme';

// Sun/moon button. Which icon shows is decided in CSS from <html data-theme>,
// so it is right from the first paint.
export default function ThemeToggle() {
  const theme = useSyncExternalStore(onThemeChange, getTheme, () => 'light');
  useEffect(() => {
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[theme]);
  }, [theme]);
  return (
    <button
      type="button"
      className="theme-toggle"
      aria-label="Dark mode"
      aria-pressed={theme === 'dark'}
      title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      onClick={() => setTheme(getTheme() === 'dark' ? 'light' : 'dark')}
    >
      <Moon className="tt-moon" size={18} strokeWidth={2} aria-hidden="true" />
      <Sun className="tt-sun" size={18} strokeWidth={2} aria-hidden="true" />
    </button>
  );
}
